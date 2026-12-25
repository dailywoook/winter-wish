// 소원 저장소: Supabase 함수를 불러 소원을 읽고, 두고, 지운다
import { SUPABASE_KEY, SUPABASE_URL } from './config.js';

const EVERY = 30000, LONGEST = 60000; // 다른 사람이 둔 불빛을 다시 살피는 간격
export const ready = !!(SUPABASE_URL && SUPABASE_KEY);

// 이 기기가 둔 소원을 지울 수 있게 해 주는 표식. 저장소에는 되돌릴 수 없게 바뀐 값만 남는다
let mark = null;
const device = () => {
  if (mark) return mark;
  try { mark = localStorage.getItem('device'); } catch {}
  if (!/^[a-f0-9]{32}$/.test(mark || '')) { mark = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('device', mark); } catch {} }
  return mark;
};
async function call(name, args) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: SUPABASE_KEY, 'content-type': 'application/json' }, body: JSON.stringify(args), signal: AbortSignal.timeout?.(12000) });
  const body = await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(new Error(body?.message || 'HTTP ' + r.status), { why: body?.code === 'P0001' ? body.message : 'offline' });
  return body;
}
export const read = path => call('winter_read', { p_path: path });
export const leave = w => call('winter_leave', { p_path: w.path, p_text: w.text, p_kind: w.kind, p_x: w.x, p_z: w.z, p_device: device() });
export const remove = id => call('winter_remove', { p_id: id, p_device: device() });

// 관리자인지 묻는다. 비밀번호를 주면 이 기기를 관리자로 올리고, 처음 한 번은 ticket으로 비밀번호를 정한다
export const admin = (pass = null, ticket = null) => call('winter_admin', { p_pass: pass, p_ticket: ticket, p_device: device() });

// 다녀간 것을 센다. 수는 관리자의 기기만 받고, 다른 기기는 null을 받는다
export const visit = () => call('winter_visit', { p_device: device() });
export const visits = () => call('winter_visits', { p_device: device() });

// 길 하나를 지켜본다. 화면을 보고 있을 때만 다시 읽는다
export function watch(path, got, failed) {
  let live = true, timer = 0, busy = false, last = '', wait = EVERY; // 바뀐 것이 없으면 화면을 다시 맞추지 않고, 다음에는 조금 더 있다가 살핀다
  const look = async () => {
    clearTimeout(timer); if (!live || busy) return; busy = true;
    try { if (!document.hidden) { const r = await read(path), now = JSON.stringify(r); wait = now === last ? Math.min(LONGEST, wait * 1.4) : EVERY; if (live && now !== last) { got(r); last = now; } } } catch (e) { if (live) failed(e); }
    busy = false; if (live) timer = setTimeout(look, wait);
  };
  const back = () => { if (!document.hidden) { wait = EVERY; look(); } };
  document.addEventListener('visibilitychange', back); look();
  return () => { live = false; clearTimeout(timer); document.removeEventListener('visibilitychange', back); };
}
