// 같은 시간에 들어온 사람들의 자리를 주고받는다(Supabase Realtime의 브로드캐스트). 어디에도 저장하지 않고, 글은 주고받지 않는다. 실패해도 혼자 걷는 데는 영향이 없다
// 무료 요금제는 프로젝트 전체에서 동시 접속 200, 1초에 메시지 100개(보낸 것 하나와 받은 사람 수만큼)까지다. 그래서 여덟 명씩 방을 나누고, 사람이 많을수록 드물게 보낸다
import { SUPABASE_KEY, SUPABASE_URL } from './config.js';
import { GUESTS } from './guests.js';
import { LOOKS } from './look.js';
const FULL = GUESTS + 1, ROOMS = 2, IDLE = 30000, GONE = 70000, AWAY = 600000, LATER = 300000; // 방의 정원, 방의 수, 서 있을 때 알리는 간격, 소식이 끊긴 사람을 지우는 때, 오래 만지지 않으면 끊는 때, 자리가 없거나 거듭 실패할 때 다시 살피는 간격
const every = (n, d) => d < 5 ? Math.max(220, n * n * 25) : Math.max(400, n * n * 30) * (d > 16 ? 3 : 1); // 걷는 동안 보내는 간격(ms). 다 함께 걸어도 한 방이 1초에 35개를 넘지 않는다. 가까이 있으면 부딪히는 때를 맞추려고 자주, 모두 멀리 있어 화면에 보이지 않으면 더 드물게 보낸다
const known = new Set(LOOKS.map(l => l[0])), num = (v, a) => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= a, round = (v, n) => +v.toFixed(n);

export function walkTogether({ look, state, hear, leave, clear, bumped, field, nearest }) {
  const id = [...crypto.getRandomValues(new Uint8Array(4))].map(b => b.toString(16).padStart(2, '0')).join(''), people = new Map(); // id → 마지막으로 들은 때
  let path = 'everyone', room = 0, ws = null, joined = false, ref = 0, tries = 0, retry = 0, beat = 0, asked = 0, answer = 0, sent = 0, last = null, touched = performance.now(), stopped = false, alive = true, refused = 0, fresh = false, full = false;
  const topic = () => `realtime:winter-walk-${path}-${room}`;
  const push = (event, payload, to = topic()) => { if (ws?.readyState === 1) ws.send(JSON.stringify({ topic: to, event, payload, ref: String(++ref), join_ref: '1' })); };
  function say(extra) { const s = state(); if (!s || !joined) return; last = s; sent = performance.now(); push('broadcast', { type: 'broadcast', event: 'p', payload: { i: id, l: look, t: round(sent / 1000, 2), x: round(s.x, 2), z: round(s.z, 2), a: round(s.a, 2), u: round(s.vx, 2), w: round(s.vz, 2), f: s.f, ...(s.f === 3 && s.d != null && { d: round(s.d, 2) }), ...extra } }); }
  // 누구나 보낼 수 있는 통로라 형식과 범위가 맞는 값만 받는다
  function take(m) {
    if (!m || typeof m !== 'object' || typeof m.i !== 'string' || !/^[a-f0-9]{8}$/.test(m.i) || m.i === id) return;
    if (m.q === 1) { if (fresh) full = true; return; }
    if (m.b === 1) { if (people.delete(m.i)) { leave(m.i); } return; }
    if (!known.has(m.l) || !num(m.t, 1e8) || !num(m.x, field.x + .5) || !num(m.z, field.z + .5) || !num(m.a, 7) || !num(m.u, 12) || !num(m.w, 12) || ![0, 1, 2, 3, 4, 5].includes(m.f) || m.d !== undefined && !num(m.d, 3.2)) return;
    const now = performance.now(), p = people.get(m.i); if (!p && people.size >= GUESTS) { if (m.h === 1 && id < [...people.keys()].sort()[0] && now - refused > 1000) { refused = now; push('broadcast', { type: 'broadcast', event: 'p', payload: { i: id, q: 1 } }); } return; } // 방이 찼다고 한 사람만 대표로 알린다
    if (p) { p.room = Math.min(6, p.room + (now - p.at) / 180) - 1; if (p.room < 0) { p.room = 0; return; } p.at = now; } else { people.set(m.i, { at: now, room: 5 }); }
    hear({ id: m.i, look: m.l, t: m.t, x: m.x, z: m.z, a: m.a, vx: m.u, vz: m.w, f: m.f, d: m.d });
    if (m.f === 3 && m.o === id) bumped(m.i, m.d, m.i < id);
    if (m.h === 1 && !answer) answer = setTimeout(() => { answer = 0; say(); }, 100 + Math.random() * 500); // 새로 온 사람에게 내 자리를 알린다
  }
  function forget() { for (const p of people.keys()) leave(p); people.clear(); clear(); }
  function close(quiet) { clearTimeout(retry); clearInterval(beat); clearTimeout(asked); clearTimeout(answer); answer = 0; const w = ws; ws = null; if (w) { w.onclose = w.onmessage = w.onerror = w.onopen = null; if (joined && !quiet && w.readyState === 1) try { w.send(JSON.stringify({ topic: topic(), event: 'broadcast', payload: { type: 'broadcast', event: 'p', payload: { i: id, b: 1 } }, ref: String(++ref), join_ref: '1' })); } catch {} try { w.close(); } catch {} } joined = false; forget(); }
  function again(ms) { close(true); if (stopped || !alive) return; retry = setTimeout(open, ms ?? Math.min(LATER, 2000 * 2 ** tries++) * (.7 + Math.random() * .6)); }
  function open() {
    if (ws || stopped || !alive || document.hidden) return;
    try { ws = new WebSocket(`${SUPABASE_URL.replace('http', 'ws')}/realtime/v1/websocket?apikey=${SUPABASE_KEY}&vsn=1.0.0`); } catch { return again(); }
    asked = setTimeout(again, 12000); let heard = true;
    ws.onopen = () => push('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { enabled: false }, private: false } });
    ws.onclose = ws.onerror = () => again();
    ws.onmessage = e => {
      heard = true; if (typeof e.data !== 'string' || e.data.length > 1000) return; let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m?.topic !== topic()) return;
      if (m.event === 'broadcast') { if (joined && m.payload?.event === 'p') take(m.payload.payload); }
      else if (m.event === 'phx_reply' && !joined && m.ref === '1') {
        if (m.payload?.status !== 'ok') return again(); clearTimeout(asked); joined = fresh = true; full = false; say({ h: 1 });
        asked = setTimeout(() => { tries = 0; fresh = false; if (!full) return; if (room + 1 < ROOMS) { room++; again(100); } else { room = 0; again(LATER); } }, 1800); // 방이 찼으면 옆방으로 간다. 옆방도 차 있으면 혼자 걷다가 5분 뒤에 다시 살핀다
      } else if (m.event === 'phx_error' || m.event === 'phx_close') again();
    };
    ref = 0; beat = setInterval(() => { if (!heard) return again(); heard = false; push('heartbeat', {}, 'phoenix'); }, 25000);
  }
  const wake = () => { touched = performance.now(); if (!alive) { alive = true; open(); } };
  for (const n of ['pointerdown', 'keydown']) addEventListener(n, wake, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) close(); else { tries = 0; open(); } }); addEventListener('pagehide', () => close()); addEventListener('pageshow', e => { if (e.persisted) open(); });
  open();
  return {
    id, move(to) { if (to === path) return; close(); path = to; room = 0; tries = 0; open(); },
    bump(who) { if (people.has(who)) say({ o: who }); }, // 나와 부딪힌 사람에게 곧바로 알린다
    stop() { stopped = true; close(); },
    // 한 장을 그릴 때마다 부른다. 걷는 동안에는 가끔, 움직임이 바뀌면 곧바로 보낸다
    tick() {
      if (!joined) return; const now = performance.now();
      for (const [p, v] of people) if (now - v.at > GONE) { people.delete(p); leave(p); }
      if (now - touched > AWAY) { alive = false; close(); return; }
      const s = state(); if (!s || !last || !people.size && now - sent < IDLE) return; // 혼자일 때는 걸어도 보내지 않는다
      const go = Math.hypot(s.vx, s.vz) > .12, went = Math.hypot(last.vx, last.vz) > .12, gap = every(people.size + 1, nearest?.() ?? 9), turn = go && went && Math.abs(Math.atan2(s.vx * last.vz - s.vz * last.vx, s.vx * last.vx + s.vz * last.vz)) > .5;
      if (now - sent > (go ? gap : IDLE) || now - sent > gap * .45 && (go !== went || turn || s.f !== last.f)) say();
    },
  };
}
