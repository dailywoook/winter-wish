// 두고 가는 저녁, 겨울 소원: 겨울 길에 짧은 소원을 등불이나 선물 상자로 두고 간다
// 장면은 '네 계절'의 겨울을 눈 덮인 들판과 언 강으로 넓힌 것이고, 소원은 그 위에 붙는 작은 불빛으로 그린다
import * as THREE from 'three';
import * as db from './store.js';
import { makeEdge } from './edge.js';
import { PAGES } from './scribe.js';
import { makeWalker } from './walker.js';
import { walkTogether } from './together.js';
import { TOGETHER as ON } from './config.js';
import { myLook } from './look.js';

const BASE = location.origin + location.pathname; // 친구에게 보내는 링크의 앞부분
const HELLO = 'hello'; // 초대 링크로 들어왔다는 표시
const PLAZA = 'everyone', SHOWN = 40, LONG = 200; // LONG: 소원 글자 수. db/schema.sql의 두 곳과 함께 바꾼다
const $ = id => document.getElementById(id);
const canvas = $('view'), layer = $('lamps');

/* ---------- 작은 도구 ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const ago = at => {
  const s = Math.max(0, (Date.now() - at) / 1000);
  if (s < 60) return '방금'; if (s < 3600) return Math.floor(s / 60) + '분 전'; if (s < 86400) return Math.floor(s / 3600) + '시간 전';
  const d = new Date(at); return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
};
// 저장소가 돌려준 까닭을 사람 말로
const WHY = { slow_down: '조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요', refused: '링크나 전화번호, 거친 말은 둘 수 없어요', no_path: '이 길을 찾을 수 없어요', bad_text: '글을 다시 확인해 주세요' };
const clean = s => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, LONG);
let toastT = 0;
const toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); };
const who = w => mine.has(w.id) ? '익명 (나)' : '익명'; // '나'는 쓴 기기에서만 보인다
const KIND = { lamp: '등불', gift: '선물 상자' };
const icon = kind => `<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${kind === 'gift' ? 'giftShape' : 'lampShape'}"/></svg>`;

/* ---------- 시트 ---------- */
const open = id => { closeAll(); const s = $(id); s.classList.add('show'); s.setAttribute('aria-hidden', 'false'); };
const closeAll = () => document.querySelectorAll('.sheet.show').forEach(s => { s.classList.remove('show'); s.setAttribute('aria-hidden', 'true'); });
document.querySelectorAll('.sheet').forEach(s => s.addEventListener('click', e => { if (e.target === s || s.id === 'shot' && e.target === s.firstElementChild || e.target.closest('[data-close]')) closeAll(); }));
addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); hideCard(); stopPlacing(); } });

/* ---------- 상태 ---------- */
let view = null, drew = true;
let path = { id: PLAZA, name: '' }; // 지금 보고 있는 길. 예전에 만든 친구 길(p-로 시작하는 주소)도 계속 열린다
let invited = false; // 초대 링크로 들어와 아직 소원 쓰기나 들판을 누르지 않았다
let wishes = []; // {id, path, text, kind, x, z, at, local?}
const mine = new Set(store.get('mine', []));
const myPath = () => store.get('myPath', null);
const local = () => store.get('local', []);
let keeper = null, plate = null; // 들판에 늘 있는 dailywook과 그 이름표
const els = new Map(); // 소원 id → 화면의 불빛

function setTitle() {
  const named = path.id !== PLAZA; // 길 이름은 친구 길에서만 보인다
  $('title').hidden = !named; document.body.classList.toggle('named', named); $('name').textContent = named ? path.name + '의 겨울 길' : '';
  const n = wishes.length;
  $('tally').innerHTML = n ? `불빛 <b>${n}</b>개` : '아직 불빛이 없어요';
  const ask = $('ask'), visiting = path.id === PLAZA ? invited : myPath()?.id !== path.id;
  ask.classList.toggle('show', visiting && !wishes.some(w => mine.has(w.id)));
  $('askText').textContent = path.id === PLAZA ? '친구가 소원을 남겨 달래요.' : (path.name === '친구' ? '친구가' : path.name + '님이') + ' 이 길에 불빛 하나 두고 가 달래요.';
}

/* ---------- 화면의 불빛 ---------- */
function draw() {
  const keep = new Set(wishes.slice(-SHOWN).map(w => w.id));
  for (const [id, el] of els) if (!keep.has(id)) { el.remove(); els.delete(id); }
  for (const w of wishes) {
    if (!keep.has(w.id) || els.has(w.id)) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lamp';
    b.setAttribute('aria-label', (KIND[w.kind] || '등불') + ': ' + w.text);
    
    b.addEventListener('click', e => { e.stopPropagation(); showCard(w); });
    layer.append(b); els.set(w.id, b);
  }
  setTitle(); arrange(); place();
}
// 등불과 선물 상자는 장면 속 3D로 그린다. 단추는 그 위에 놓인 보이지 않는 누를 자리다
function arrange() { view?.world?.()?.show(wishes.slice(-SHOWN)); }
const v3 = new THREE.Vector3();
function place() {
  const world = view?.world?.(); if (!world) return; hangPlate(world); cry(world);
  const cam = world.camera, W = canvas.clientWidth, H = canvas.clientHeight;
  for (const w of world.wishes) {
    const el = els.get(w.id); if (!el) continue;
    v3.set(w.x, w.y + .24 + w.up, w.z).project(cam);
    const off = v3.z > 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.05; el.hidden = off; if (off) continue;
    const s = Math.max(1, Math.min(2.4, 33 / cam.position.distanceTo(v3.set(w.x, w.y + w.up, w.z)) * H / (2 * 33 * Math.tan(cam.fov * Math.PI / 360)) * .62 / 44)); // 당겨 보면 누를 자리도 커진다
    v3.set(w.x, w.y + .24 + w.up, w.z).project(cam);
    const to = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * H).toFixed(1)}px) scale(${s.toFixed(2)})`; if (el.at !== to) el.style.transform = el.at = to;
  }
}

function showCard(w) {
  $('cardWho').textContent = who(w);
  $('cardText').textContent = w.text;
  $('cardWhen').textContent = ago(w.at) + (w.local ? ' · 이 기기에만 남아 있어요' : '');
  shown = w; sure = 0; dress();
  $('card').classList.add('show');
  view?.world?.()?.mark(w.id);
}
const hideCard = () => $('card').classList.remove('show');
document.addEventListener('pointerdown', e => { if (!e.target.closest('#card,.lamp')) hideCard(); }, true);

/* ---------- 첫 화면 ---------- */
// 장면, 소원, 글꼴이 모두 준비되면 가림막을 서서히 걷는다. 첫 카메라 움직임도 그때 시작한다
let listed; const firstList = new Promise(r => { listed = r; });
const upTo = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const frames = n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); });
async function unveil(world) {
  if (world) {
    world.shut = true;
    await Promise.all([upTo(firstList, 2500), upTo(Promise.resolve(self.letters).then(() => document.fonts.ready), 1500), upTo(frames(12), 3000)]); // 처음 몇 장은 느리게 그려지니 가린 채로 넘긴다
    world.shut = false;
  }
  self.lift?.();
}

/* ---------- 불러오기 ---------- */
let unsub = null, fresh = []; // fresh: 방금 둔 소원. 그 전에 읽기 시작한 목록이 늦게 와도 사라지지 않게 한다
function listen() {
  unsub?.(); unsub = null; wishes = []; for (const el of els.values()) el.remove(); els.clear();
  const mix = list => {
    fresh = fresh.filter(w => performance.now() - w.since < 15000);
    const here = [...local(), ...fresh].filter(w => w.path === path.id);
    wishes = [...list, ...here.filter(h => !list.some(w => w.id === h.id))].sort((a, b) => a.at - b.at);
    draw(); listed();
  };
  if (!db.ready) { mix([]); return; }
  $('tally').textContent = '불빛을 불러오는 중';
  const tidy = list => list.map(w => ({ id: w.id, path: path.id, text: clean(w.text), kind: w.kind === 'gift' ? 'gift' : 'lamp', x: +w.x, z: +w.z, at: +w.at || 0 })).filter(w => isFinite(w.x) && isFinite(w.z));
  let had = false;
  unsub = db.watch(path.id, r => {
    had = true; if (r.name) path.name = r.name;
    mix(tidy(r.wishes));
  }, () => { if (!had) { mix([]); $('tally').textContent = '불빛을 아직 불러오지 못했어요'; } });
}
function go(hash) {
  const id = /^p-[a-z0-9]{12,24}$/.test(hash) ? hash : PLAZA; invited = hash === HELLO;
  path = { id, name: '' };
  if (id !== PLAZA) {
    const known = myPath()?.id === id ? myPath().name : null;
    path.name = known || '친구';
  }
  setTitle(); listen(); company?.move(path.id);
}
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h.startsWith('admin')) askAdmin(h); else go(h); });

/* ---------- 소원 쓰기와 두기 ---------- */
const text = $('wishText'); text.maxLength = LONG;
const onText = () => { $('wishCount').textContent = text.value.length + ' / ' + LONG; $('wishCount').classList.toggle('near', text.value.length >= LONG - 20); $('send').setAttribute('aria-disabled', !clean(text.value)); };
text.addEventListener('input', onText);
// 자판이 올라오면 남은 화면의 가운데로 편지지를 옮긴다(아이폰은 자판이 떠도 화면 높이를 줄이지 않는다)
const eye = window.visualViewport;
const fit = () => { if (!eye || eye.scale > 1.01) return; const s = $('write').style; s.setProperty('--top', eye.offsetTop + 'px'); s.setProperty('--tall', eye.height + 'px'); s.setProperty('--full', innerHeight + 'px'); };
eye?.addEventListener('resize', fit); eye?.addEventListener('scroll', fit);
$('leave').addEventListener('click', () => { hideCard(); $('writeSub').textContent = !db.ready ? '지금은 저장할 수 없어 이 기기에만 남아요.' : path.id === PLAZA ? '이름 없이 남아요.' : (path.name === '친구' ? '친구의' : path.name + '님의') + ' 길에 이름 없이 남아요.'; $('writeSub').textContent += ' 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.'; onText(); fit(); open('write'); if (!db.ready) toast('지금은 저장할 수 없어 이 기기에만 남아요'); setTimeout(() => text.focus({ preventScroll: true }), 300); });
$('askGo').addEventListener('click', () => $('leave').click());
// 초대 안내는 소원을 쓰거나 들판을 누르면 사라진다
const greeted = () => { if (invited) { invited = false; setTitle(); } };
$('leave').addEventListener('click', greeted); canvas.addEventListener('pointerdown', greeted);

let placing = null; // {text, kind, tapped:[x,z], at}
// 다 쓰고 남기기나 엔터를 누르거나 자판을 내리면 자리 고르기로 넘어간다
function seal() {
  const t = clean(text.value); if (!t || !$('write').classList.contains('show')) return;
  view?.world?.()?.take(); placing = { text: t, kind: Math.random() < .5 ? 'lamp' : 'gift' };
  closeAll(); text.blur(); $('hint').classList.add('show'); $('bar').style.visibility = 'hidden';
}
// 한글은 마지막 글자를 조합하는 중에 엔터를 누른다. 글자가 다 들어온 뒤에 넘어간다. 일본어처럼 엔터로 변환을 확정하는 자판은 그대로 둔다
const hangul = s => /[ㄱ-ㆎ가-힣]$/.test(s ?? '');
let sealing = false, touched = 0, lastKey = '';
text.addEventListener('keydown', e => {
  lastKey = e.key; if (e.key !== 'Enter') return;
  if (!e.isComposing && e.keyCode !== 229) { e.preventDefault(); seal(); }
  else if (hangul(text.value.slice(0, text.selectionEnd))) { if (e.isComposing) sealing = true; else setTimeout(seal); }
});
text.addEventListener('compositionend', () => { if (sealing) setTimeout(seal); sealing = false; });
// 휴대폰 자판은 엔터를 글쇠 대신 줄바꿈으로 알릴 때가 있다
text.addEventListener('beforeinput', e => { if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') { e.preventDefault(); setTimeout(seal); } });
// 아이폰 자판 위의 완료는 자판만 내린다. 화면을 누르거나 탭 글쇠, 다른 앱으로 옮긴 때가 아니면 다 쓴 것으로 본다
addEventListener('pointerdown', () => { touched = performance.now(); lastKey = ''; }, true);
text.addEventListener('blur', () => { if (performance.now() - touched > 600 && lastKey !== 'Tab' && document.visibilityState === 'visible' && document.hasFocus()) seal(); });
// 편지지의 뜯긴 가장자리: 네 변을 따라가며 조금씩 들쭉날쭉한 모양을 한 번만 만든다
{ let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const side = (n, wide) => { const a = rnd() * 6, b = rnd() * 6; let nick = 0; return Array.from({ length: n }, (_, i) => { nick = rnd() < .05 ? 1.6 + rnd() * 1.8 : nick * .45; return [i / n * 100, 1.7 + .8 * Math.sin(i * wide + a) + .5 * Math.sin(i * wide * 2.7 + b) + rnd() * 1.1 + nick, .7 + rnd() * 1.3]; }); };
  const four = [side(70, .21), side(56, .24), side(70, .19), side(56, .22)];
  const shape = k => 'polygon(' + four.map((s, i) => s.slice(1).map(([at, deep, rim]) => { const d = (deep + rim * k).toFixed(2) + 'px', far = `calc(100% - ${d})`, p = at.toFixed(2) + '%', q = (100 - at).toFixed(2) + '%'; return [`${p} ${d}`, `${far} ${p}`, `${q} ${far}`, `${d} ${q}`][i]; }).join()).join() + ')';
  $('paper').style.setProperty('--torn', shape(0)); $('paper').style.setProperty('--face', shape(1)); }
$('send').addEventListener('mousedown', e => e.preventDefault()); // 누르는 동안 자판이 내려가 단추가 움직이지 않게 한다
$('send').addEventListener('click', () => clean(text.value) ? seal() : text.focus({ preventScroll: true }));
// 편지지 어디를 눌러도 다시 쓸 수 있다
$('write').firstElementChild.addEventListener('click', e => { if (e.target !== text && e.target !== $('send')) text.focus({ preventScroll: true }); });
function stopPlacing() { if (placing) view?.world?.()?.cancel(); placing = null; $('hint').classList.remove('show'); $('bar').style.visibility = ''; }
$('unhint').addEventListener('click', stopPlacing);

// 장면을 누르면 사람이 그 자리로 가서 불빛을 둔다. 가는 길에 다른 곳을 누르면 그쪽에 둔다
function tapped(e) {
  if (!placing) return;
  const world = view?.world?.(); if (!world) return;
  placing.at = performance.now(); $('hint').classList.remove('show');
  const b = canvas.getBoundingClientRect(), ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), world.camera);
  const o = ray.ray.origin, d = ray.ray.direction, k = -o.y / d.y; placing.tapped = k > 0 ? [o.x + d.x * k, o.z + d.z * k] : [0, 0];
}
function watch() {
  if (!placing?.at) return;
  const world = view?.world?.(); if (!world) return;
  const put = world.take(), late = performance.now() - placing.at > 34000; // 걸어가 불빛을 둘 때까지 기다린다
  if (!put && !late) return;
  const [x, z] = put ? [put.x, put.z] : [Math.max(-world.field.x, Math.min(world.field.x, placing.tapped[0])), Math.max(-world.field.z, Math.min(world.field.z, placing.tapped[1]))];
  const w = { path: path.id, text: placing.text, kind: placing.kind, x: +x.toFixed(3), z: +z.toFixed(3), at: Date.now() };
  stopPlacing(); save(w);
}
async function save(w) {
  let got = null, why = '';
  if (db.ready) try { got = await db.leave(w); } catch (e) { why = WHY[e.why] || '불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요'; }
  if (why) { view?.world?.()?.undo(); arrange(); toast(why); return; } // 쓴 글은 그대로 두어 다시 해 볼 수 있게 한다
  const n = got ? { ...w, id: got.id, text: got.text, at: got.at } : { ...w, id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), local: true };
  mine.add(n.id); store.set('mine', [...mine].slice(-200));
  text.value = ''; onText();
  if (!got) store.set('local', [...local(), n].slice(-60));
  if (got) fresh.push({ ...n, since: performance.now() });
  if (n.path === path.id && !wishes.some(x => x.id === n.id)) { wishes.push(n); draw(); }
  toast(got ? (KIND[w.kind] + '을 두고 왔어요').replace('상자을', '상자를') : '이 기기에만 남겨 두었어요');
  setTitle();
}

/* ---------- 지우기와 신고 ---------- */
// 지우기는 관리자에게만 보인다(서버도 관리자의 기기인지 다시 확인한다). 다른 사람은 남의 소원을 신고할 수 있다
let shown = null, sure = 0, admin = false;
function dress() { $('cardDo').hidden = !admin && (shown.local || mine.has(shown.id)); $('cardDo').textContent = admin ? (sure ? '정말 지우기' : '지우기') : (sure ? '신고 보내기' : '신고'); }
$('cardDo').addEventListener('click', async () => {
  const w = shown; if (!w) return;
  if (!sure) { sure = 1; dress(); return; } // 한 번 더 눌러야 한다
  hideCard();
  let done = 'removed';
  if (!w.local) try { done = await db.remove(w.id); } catch (e) { toast(WHY[e.why] ? '조금 뒤에 다시 해 주세요' : '지금은 할 수 없어요. 잠시 뒤 다시 해 주세요'); return; }
  if (done === 'reported') { toast('신고했어요. 여러 사람이 신고하면 가려져요'); return; }
  if (w.local) store.set('local', local().filter(x => x.id !== w.id));
  fresh = fresh.filter(x => x.id !== w.id); wishes = wishes.filter(x => x.id !== w.id); draw(); toast('지웠어요');
});

/* ---------- 관리자 ---------- */
// 주소 끝에 #admin을 붙이면 비밀번호를 묻는다. #admin-번호는 비밀번호를 처음 정할 때 한 번만 쓰는 주소다
let ticket = null;
const isAdmin = on => { admin = on; store.set('admin', on); };
if (store.get('admin', false) && db.ready) db.admin().then(r => isAdmin(r === 'ok')).catch(() => {});
function askAdmin(hash) {
  const m = /^admin(?:-([a-f0-9]{32}))?$/.exec(hash); if (!m) return;
  ticket = m[1] || null; history.replaceState(null, '', location.pathname + location.search);
  $('adminSub').textContent = ticket ? '관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.' : '관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.';
  $('adminPass').autocomplete = ticket ? 'new-password' : 'current-password'; $('adminPass').value = '';
  count(null); open('admin');
  if (!ticket && store.get('admin', false)) db.visits().then(n => { if (n && !ticket) count(n); }).catch(() => {}); // 이미 관리자인 기기에는 비밀번호를 묻지 않고 바로 보인다
}
// 방문자 수. 서버가 관리자의 기기에만 준다. n이 없으면 비밀번호 칸을 보인다
function count(n) {
  $('adminForm').hidden = !!n; $('visits').hidden = !n; if (!n) return;
  $('adminSub').textContent = '이 기기에서 소원을 지울 수 있어요.';
  $('visitToday').textContent = n.today.toLocaleString('ko-KR') + '명'; $('visitAll').textContent = n.all.toLocaleString('ko-KR') + '명';
}
// 화면을 실제로 보고 있을 때 한 번 센다. 자동으로 도는 브라우저와 ?count=0은 세지 않는다
if (db.ready && !navigator.webdriver && new URLSearchParams(location.search).get('count') !== '0') {
  const come = () => { if (document.hidden) return; document.removeEventListener('visibilitychange', come); setTimeout(() => db.visit().catch(() => {}), 3000); };
  document.addEventListener('visibilitychange', come); come();
}
$('adminForm').addEventListener('submit', async e => {
  e.preventDefault(); const pass = $('adminPass').value, go = $('adminGo');
  if (pass.length < 8) { toast('비밀번호는 8자 이상이에요'); return; }
  go.disabled = true;
  try {
    const r = await db.admin(pass, ticket);
    if (r === 'ok') { isAdmin(true); ticket = null; $('adminPass').value = ''; $('adminPass').blur(); const n = await db.visits().catch(() => null); if (n) count(n); else { closeAll(); toast('이제 이 기기에서 소원을 지울 수 있어요'); } }
    else toast(ticket ? '이미 썼거나 기한이 지난 주소예요' : '비밀번호가 맞지 않아요');
  } catch (e) { toast(e.why === 'slow_down' ? '여러 번 틀렸어요. 10분 뒤에 다시 해 주세요' : '지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요'); }
  go.disabled = false;
});

/* ---------- 시간 바꾸기: 누구나 자기 화면에서만. 새로 열면 실제 시간으로 돌아간다 ---------- */
let day = null, held = null; // day: evening.js
const asked = parseFloat(new URLSearchParams(location.search).get('hour')); // 주소의 ?hour=15.5로도 정한다
const said = h => { const m = Math.round(h * 60) % 1440, H = m / 60 | 0; return `${H < 6 ? '새벽' : H < 12 ? '오전' : H < 18 ? '오후' : '밤'} ${H % 12 || 12}:${String(m % 60).padStart(2, '0')}`; };
function setTime(h, now = false) {
  if (h === held && h == null) return; held = h; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  day?.holdHour(h, now || calm); if (calm) view?.world?.()?.draw(.03); showTime();
}
function showTime() {
  const d = new Date(), h = held ?? d.getHours() + d.getMinutes() / 60; $('timeNow').textContent = held == null ? `실제 시간 ${said(h)}` : said(h); $('timeBar').value = h; $('timeBar').setAttribute('aria-valuetext', said(h));
  $('timeBtn').classList.toggle('set', held != null); for (const b of $('times').children) b.setAttribute('aria-pressed', String(b.value === '' ? held == null : held === +b.value));
}
$('timeBtn').addEventListener('click', () => { hideCard(); open('time'); showTime(); });
$('times').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTime(b.value === '' ? null : +b.value); });
$('timeBar').addEventListener('input', e => setTime(+e.target.value, true));
if (isFinite(asked)) setTime(asked, true);

/* ---------- 구경하기 ---------- */
$('seeBtn').addEventListener('click', () => {
  hideCard();
  const ul = $('seeList'); ul.textContent = '';
  $('seeH').textContent = path.id === PLAZA ? '남겨진 소원' : path.name + '님의 길에 남겨진 소원';
  $('seeSub').textContent = (wishes.length ? `불빛 ${wishes.length}개 · ` : '') + '누가 썼는지는 보이지 않아요.';
  if (!wishes.length) { const p = document.createElement('li'); p.className = 'empty'; p.textContent = /중$|못했/.test($('tally').textContent) ? $('tally').textContent : '아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.'; ul.append(p); }
  for (const w of [...wishes].reverse()) {
    const li = document.createElement('li'), b = document.createElement('button'), q = document.createElement('q'), s = document.createElement('small'), d = document.createElement('div');
    b.type = 'button'; b.innerHTML = icon(w.kind); q.textContent = w.text;
    s.textContent = who(w) + ' · ' + ago(w.at) + (w.local ? ' · 이 기기에만' : '');
    d.append(q, s); b.append(d); li.append(b); ul.append(li);
    b.addEventListener('click', () => { closeAll(); showCard(w); });
  }
  open('see');
});

/* ---------- 친구 초대하기 ---------- */
// 길을 따로 만들지 않고 모두가 함께 쓰는 이 공간의 주소를 보낸다. 휴대폰에서는 공유 창을 바로 연다
const LINK = BASE + '#' + HELLO, INVITE = '겨울 들판에 소원 하나 남겨 줘';
$('askBtn').addEventListener('click', async () => {
  hideCard();
  if (matchMedia('(pointer:coarse)').matches && navigator.share) {
    try { await navigator.share({ title: document.title, text: INVITE, url: LINK }); return; } catch (e) { if (e?.name === 'AbortError') return; }
  }
  $('linkText').value = LINK; open('share');
});
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(INVITE + '\n' + LINK); toast('메시지와 링크를 복사했어요'); }
  catch { const i = $('linkText'); i.focus(); i.select(); toast('링크를 길게 눌러 복사해 주세요'); }
});

/* ---------- 스토리용 장면 ---------- */
let shotBlob = null, shotUrl = '';
async function story() {
  const world = view?.world?.(); if (!world) { toast('장면이 아직 준비 중이에요'); return; }
  try { await document.fonts.load('700 64px "Gowun Batang"'); } catch {}
  const out = document.createElement('canvas'); out.width = 1080; out.height = 1920; const g = out.getContext('2d');
  world.photo(c => g.drawImage(c, 0, 0, 1080, 1920)); // 트리의 별과 사람이 함께 들어오는 구도로 새로 그린다
  // 글자가 읽히도록 위아래를 살짝 어둡게
  let sh2 = g.createLinearGradient(0, 0, 0, 520); sh2.addColorStop(0, 'rgba(36,22,58,.78)'); sh2.addColorStop(1, 'rgba(36,22,58,0)'); g.fillStyle = sh2; g.fillRect(0, 0, 1080, 520);
  sh2 = g.createLinearGradient(0, 1600, 0, 1920); sh2.addColorStop(0, 'rgba(36,22,58,0)'); sh2.addColorStop(1, 'rgba(36,22,58,.55)'); g.fillStyle = sh2; g.fillRect(0, 1600, 1080, 320);
  g.textAlign = 'center'; g.fillStyle = '#fff3e6'; g.shadowColor = 'rgba(30,16,50,.45)'; g.shadowBlur = 22;
  g.font = '700 76px "Gowun Batang", serif'; g.fillText(path.id === PLAZA ? '두고 가는 저녁' : $('name').textContent, 540, 250);
  g.font = '400 42px "Gowun Batang", serif'; g.fillStyle = '#ffd2a6';
  g.fillText(wishes.length ? `불빛 ${wishes.length}개가 놓였어요` : '첫 불빛을 기다리는 중', 540, 330);
  g.font = '400 34px "Gowun Batang", serif'; g.fillStyle = 'rgba(255,243,230,.85)';
  if (path.id !== PLAZA) g.fillText('두고 가는 저녁', 540, 1830);
  shotBlob = await new Promise(r => out.toBlob(r, 'image/png'));
  if (shotUrl) URL.revokeObjectURL(shotUrl);
  shotUrl = shotBlob ? URL.createObjectURL(shotBlob) : out.toDataURL('image/png');
  const img = $('shotImg'); img.src = shotUrl; await img.decode?.().catch(() => {});
  open('shot'); snap(img);
}
// 화면을 가득 채운 장면이 한 번 번쩍한 뒤, 잠깐 머물렀다가 0.7 크기로 줄어들며 제자리에 놓인다
function snap(img) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !img.animate) return;
  const r = img.getBoundingClientRect(), W = innerWidth, H = innerHeight, k = W < H ? Math.max(W / r.width, H / r.height) : H / r.height; // 세로 화면은 빈틈없이 채운다
  const full = `translate(${W / 2 - r.left - r.width / 2}px,${H / 2 - r.top - r.height / 2}px) scale(${k})`, T = 1050, hold = .36;
  img.animate([{ transform: full, borderRadius: '0px' }, { transform: full, borderRadius: '0px', offset: hold, easing: 'cubic-bezier(.3,.7,.2,1)' }, { transform: 'none', borderRadius: '14px' }], { duration: T });
  $('flash').animate([{ opacity: 0 }, { opacity: .85, offset: .18, easing: 'ease-out' }, { opacity: 0 }], { duration: 520 });
  for (const el of $('shot').querySelectorAll('.sub,.row')) el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 0, transform: 'translateY(10px)', offset: .62 }, { opacity: 1, transform: 'none' }], { duration: T + 150, easing: 'ease-out' });
}
$('shotBtn').addEventListener('click', () => { hideCard(); story().catch(e => { console.error(e); toast('장면을 담지 못했어요'); }); });
$('saveShot').addEventListener('click', async () => {
  if (!shotBlob) return;
  const name = '두고가는저녁_겨울길.png', file = new File([shotBlob], name, { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) { // 휴대폰: 공유 창에서 사진에 저장하거나 바로 스토리에 올린다
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = shotUrl; a.download = name; a.click();
});

/* ---------- 장면 시작 ---------- */
// 밝은 시간에는 유리 단추를 조금 더 어둡게 해 흰 글자가 읽히게 한다
let tint = ''; const glass = light => { const v = light.glass.toFixed(2); if (v !== tint) document.documentElement.style.setProperty('--glass', tint = v); };
const edge = makeEdge();
// 같은 시간에 들어온 사람들이 서로 보인다. 연결하지 못하면 아무 표시 없이 혼자 걷는다. 주소에 ?together=0을 붙이면 끈다
const TOGETHER = ON && new URLSearchParams(location.search).get('together') !== '0'; let company = null;
const HOME = [.7, .8], KEEPER = 'explorer'; // 들판에 늘 있는 dailywook: 모닥불 앞에서 시작해 마을을 두루 돌아다닌다. 모습은 keeper.js
const SPOTS = [[.2, .7, 1], [-5.4, .2, 1], [2.2, -4.6, 1], [3, -2.2, .8], [-9.4, 1, .8], [-5.4, 4.2, 1.4], [-2.2, 2.7, .9]]; // 모닥불 앞, 트리 앞, 오두막 앞, 썰매 옆, 왼쪽 오두막, 앞쪽 눈밭, 강가
const YEAR = new Date().getFullYear() + (new Date().getMonth() > 5 ? 1 : 0);
const NOTES = ['Merry Xmas', String(YEAR), 'Be happy', '♥'], FIRESIDE = [.05, -.35, -1.3, -.75], TREESIDE = [-2.6, -3.7, -6, -4.7]; // 눈에 쓰는 말과, 불을 쬐고 트리를 올려다보는 자리
function gather(world) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (world && !keeper) {
    keeper = makeWalker({ id: 'dailywook', look: KEEPER, home: HOME, spots: SPOTS, pages: PAGES, words: NOTES, fire: FIRESIDE, tree: TREESIDE, walk: 1.15, world }); keeper.tick(); const g = world.guests.all.find(g => g.npc); if (calm && g) g.show = 1;
    plate = document.createElement('button'); plate.id = 'plate'; plate.type = 'button'; plate.innerHTML = '<b aria-live="polite">dailywook</b>'; plate.addEventListener('click', greet); layer.append(plate); world.onBump = who => { if (who === keeper.id) keeper.bump(); else company?.bump(who); };
  }
  if (!TOGETHER || company || !world || calm) return;
  world.scatter(); const g = world.guests;
  company = walkTogether({
    look: myLook()[0], field: world.field, hear: g.hear, leave: g.leave, clear: g.clear, bumped: world.bumped,
    state: () => { const s = world.here(); s.vx *= 1.2; s.vz *= 1.2; return s; }, // 장면은 1.2배로 흐른다(main.js의 LIVELY). 실제 시간의 빠르기로 알린다
    nearest: () => g.nearest(world.here()),
  });
  company.move(path.id);
}
// dailywook이나 이름표를 누르면 이름표가 잠시 인사말로 바뀐다. 한 바퀴를 다 돌 때까지 같은 말은 나오지 않는다
const WORDS = ['Merry Christmas!', 'Happy New Year!', 'You did great this year.', 'Thank you for this year.', 'Be happy, always.', 'May your new year be warm.', 'Good things are coming.', 'See you next year!']; let bag = [], lastWord = '', hush = 0;
function greet() {
  if (!plate) return; hideCard(); if (!bag.length) { bag = WORDS.map(w => [Math.random(), w]).sort((a, b) => a[0] - b[0]).map(w => w[1]); if (bag.at(-1) === lastWord) bag.reverse(); }
  if (plate.sore) return; tellName(lastWord = bag.pop()); clearTimeout(hush); hush = setTimeout(() => tellName('dailywook'), 5500); keeper.greet(view.world().camera.position);
}
function tellName(text) { const b = plate.firstChild; b.textContent = text; plate.classList.toggle('says', text !== 'dailywook'); b.style.animation = 'none'; b.offsetWidth; b.style.animation = ''; plate.wide = plate.offsetWidth; place(); }
// 누른 자리가 dailywook의 몸 위인가. 작게 보일 때에도 손가락으로 누를 수 있는 너비를 둔다
function onKeeper(e, world) {
  const g = world?.guests.all.find(g => g.npc); if (!g) return false; const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, at = () => { v3.project(world.camera); return [(v3.x + 1) / 2 * r.width, (1 - v3.y) / 2 * r.height]; };
  v3.set(g.x, g.y, g.z); const a = at(); world.guests.above(g, v3); const b = at(), dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1, k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l));
  return Math.hypot(a[0] + dx * k - x, a[1] + dy * k - y) < Math.max(20, Math.sqrt(l) * .24);
}
// 넘어진 사람의 머리 위에 잠시 "아야!"가 뜬다. dailywook은 이름표가 대신 바뀐다
const hurts = p => p.fall > .3 && p.fall < 2.3, ouches = new Map();
function cry(world) {
  for (const p of [world.me, ...world.guests.all]) if (!p.npc && hurts(p) && !ouches.has(p)) { const el = document.createElement('p'); el.className = 'ouch'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<b>아야!</b>'; layer.append(el); ouches.set(p, el); }
  for (const [p, el] of ouches) {
    if (!hurts(p) || p.leaving) { el.remove(); ouches.delete(p); continue; }
    if (p === world.me) world.crown(v3); else world.guests.above(p, v3); mist(el, world, p); v3.project(world.camera); el.hidden = v3.z > 1 || Math.abs(v3.x) > 1.1 || Math.abs(v3.y) > 1.1;
    el.style.transform = `translate(${((v3.x + 1) / 2 * canvas.clientWidth).toFixed(1)}px,${((1 - v3.y) / 2 * canvas.clientHeight).toFixed(1)}px) translate(-50%,-100%) rotate(${p === world.me ? 3 : -3}deg)`;
  }
}
// 멀어지면 이름표와 쪽지도 풍경과 같은 만큼 흐려진다
function mist(el, world, p) { const b = Math.round(world.haze(p) * 10) / 10, to = b < .15 ? '' : `blur(${b}px)`; if (el.mist !== to) el.style.filter = el.mist = to; }
// 이름표: 머리 위를 따라다니며 늘 화면을 바라본다. 당겨 보면 조금 커지고, 인사말을 할 때는 화면 밖으로 잘리지 않는다
function hangPlate(world) {
  const g = world.guests.all.find(g => g.npc); if (!plate || !g) return; const sore = hurts(g); if (sore !== plate.sore) { plate.sore = sore; clearTimeout(hush); tellName(sore ? '아야!' : 'dailywook'); } const cam = world.camera, W = canvas.clientWidth, H = canvas.clientHeight;
  world.guests.above(g, v3); const d = cam.position.distanceTo(v3); mist(plate, world, g); v3.project(cam); const off = v3.z > 1 || Math.abs(v3.x) > 1.2 || Math.abs(v3.y) > 1.2; if (plate.hidden !== off) plate.hidden = off; if (off) return;
  const k = Math.min(1.4, .85 + H / (2 * d * Math.tan(cam.fov * Math.PI / 360)) / 250), half = (plate.wide || 0) * k / 2 + 8; let x = (v3.x + 1) / 2 * W; if (plate.classList.contains('says') && Math.abs(v3.x) < 1.05) x = Math.max(half, Math.min(W - half, x));
  const to = `translate(${x.toFixed(1)}px,${((1 - v3.y) / 2 * H).toFixed(1)}px) translate(-50%,-100%) rotate(-2deg) scale(${k.toFixed(2)})`; if (plate.at !== to) plate.style.transform = plate.at = to;
}
// 비치는 단추의 글자색: 단추 뒤의 풍경이 밝으면 어둡게, 어두우면 희게. 0.6초마다 그 자리의 색을 읽는다
const legible = (() => {
  const lin = v => (v / 255) ** 2.2; let at = 0, busy = false;
  return async world => {
    const t = performance.now(); if (busy || t - at < 600 || !world?.colorAt) return; at = t; busy = true;
    try {
      const b = $('leave').getBoundingClientRect(), v = canvas.getBoundingClientRect(); if (!b.width || !v.width) return;
      const d = await world.colorAt((b.left + b.width * .25 - v.left) / v.width, 1 - (b.bottom - v.top) / v.height, b.width * .5 / v.width, b.height / v.height); // 글자가 놓인 가운데만
      const root = document.documentElement, fade = root.classList.contains('band') ? .6 : 0, floor = fade ? root.style.getPropertyValue('--floor').match(/\d+/g).map(Number) : []; // 띠가 있는 화면에서는 단추 뒤에 띠의 색이 이만큼 덮여 있다
      let sum = 0; for (let i = 0; i < 64; i += 4) { const over = j => lin((d[i + j] * (1 - fade) + (floor[j] || 0) * fade) * .7 + 76.5); sum += (.2126 * over(0) + .7152 * over(1) + .0722 * over(2)) / 16; } // 흰 바탕 0.3을 얹은 색으로
      $('leave').classList.toggle('day', sum > ($('leave').classList.contains('day') ? .25 : .29));
    } catch {} finally { busy = false; }
  };
})();
(async () => {
  try {
    const [{ start }, { makeSound }, { makeCarol }, light] = await Promise.all([import('./main.js'), import('./sound.js'), import('./carol.js'), import('./evening.js')]), sound = makeSound(makeCarol); day = light; if (held != null) day.holdHour(held, true);
    view = start(canvas, {
      seasons: ['winter'], first: 'winter',
      onFrame: (dt, w, name, light) => { drew = true; sound?.frame(dt, w.ear, name); glass(light); edge.frame(light.hour); company?.tick(); keeper?.tick(); legible(view?.world?.()); },
      onReady: e => { if (e) { canvas.remove(); unveil(); return; } canvas.classList.add('on'); gather(view.world()); arrange(); place(); unveil(view.world()); },
    });
    const btn = $('sound');
    if (!sound) btn.remove(); else {
      const show = () => btn.setAttribute('aria-pressed', sound.on);
      try { if (localStorage.getItem('sound2') === 'off') sound.set(false); } catch {} show();
      for (const n of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(n, () => sound.wake(), { capture: true, passive: true });
      btn.addEventListener('click', () => { sound.set(sound.on && sound.fresh || !sound.on); // 첫 손길이 이 단추이면 끄지 않고 켠다
        show(); try { localStorage.setItem('sound2', sound.on ? 'on' : 'off'); } catch {}
        toast(sound.on ? '소리를 켰어요' : '소리를 껐어요'); if (sound.on) setTimeout(() => { if (sound.on && !sound.ready && !document.hidden) toast(`소리를 켜지 못했어요 (${sound.state})`); }, 2500); });
      document.addEventListener('visibilitychange', () => sound.hide(document.hidden));
    }
    // 손가락 하나로 끌면 들판을 옮겨 본다. 두 손가락은 함께 밀거나 비틀면 각도를 돌리고, 벌리고 오므리면 당기고 민다. 마우스는 오른쪽 단추로 돌린다. 움직이지 않고 짧게 눌렀다 뗄 때만 그 자리로 걸어간다
    const fingers = new Map(); let from = null, dragged = 0, two = null, pressed = 0, lifted = 0;
    const cam = () => view.world?.()?.cam, turnBy = (dx, dy, twist = 0) => view.look(twist - dx * .0062, dy * .005, 1);
    // 소원 위에서 시작한 손짓도 들판에서와 똑같이 받는다
    for (const el of [canvas, $('lamps')]) el.addEventListener('pointerdown', e => {
      fingers.set(e.pointerId, [e.clientX, e.clientY]); if (el === canvas) try { canvas.setPointerCapture(e.pointerId); } catch {}
      if (fingers.size === 1) { from = [e.clientX, e.clientY]; dragged = 0; pressed = performance.now(); } else { dragged = 2; two = null; }
    });
    addEventListener('pointermove', e => {
      const was = fingers.get(e.pointerId); if (!was) return; const now = [e.clientX, e.clientY], c = cam(); fingers.set(e.pointerId, now); if (!c) return;
      if (fingers.size >= 2) {
        const [a, b2] = [...fingers.values()], x = (a[0] + b2[0]) / 2, y = (a[1] + b2[1]) / 2, gap = Math.max(1, Math.hypot(a[0] - b2[0], a[1] - b2[1])), lean = Math.atan2(b2[1] - a[1], b2[0] - a[0]);
        if (!two) { two = { x, y, gap, lean, x0: x, y0: y, gap0: gap, spun: 0, turning: false, pinching: false }; return; }
        const twist = Math.atan2(Math.sin(lean - two.lean), Math.cos(lean - two.lean)); two.spun += twist;
        // 조금 움직인 것만으로는 돌거나 커지지 않게 해, 확대하다가 각도가 틀어지지 않는다
        if (!two.turning && (Math.hypot(x - two.x0, y - two.y0) > 12 || Math.abs(two.spun) > .14)) two.turning = true; else if (two.turning) turnBy(x - two.x, y - two.y, twist);
        if (!two.pinching && Math.abs(Math.log(gap / two.gap0)) > .09) two.pinching = true; else if (two.pinching) c.zoom(gap / two.gap, x, y);
        Object.assign(two, { x, y, gap, lean }); return;
      }
      if (dragged === 2) return; // 두 손가락 가운데 하나만 뗀 뒤에는 남은 손가락을 따르지 않는다
      const first = !dragged; if (first && Math.hypot(now[0] - from[0], now[1] - from[1]) <= 6) return; dragged = 1;
      const [dx, dy] = first ? [now[0] - from[0], now[1] - from[1]] : [now[0] - was[0], now[1] - was[1]];
      if (e.buttons & 2) turnBy(dx, dy); else c.pan(dx, dy);
    });
    const lift = e => { if (!fingers.has(e.pointerId)) return; lifted = performance.now(); fingers.delete(e.pointerId); if (fingers.size < 2) two = null; if (!fingers.size && dragged) dragged = performance.now(); };
    addEventListener('pointerup', lift); addEventListener('pointercancel', lift); canvas.addEventListener('contextmenu', e => e.preventDefault());
    canvas.addEventListener('wheel', e => { e.preventDefault(); cam()?.zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), e.clientX, e.clientY); }, { passive: false });
    const swept = () => dragged > 2 && performance.now() - dragged < 400;
    $('lamps').addEventListener('click', e => { if (swept()) { e.stopPropagation(); e.preventDefault(); } }, true); // 끌고 난 손이 소원을 열지 않게
    canvas.addEventListener('click', e => {
      if (swept()) return; // 끌거나 벌렸다 뗀 손은 걸음으로 치지 않는다
      if (lifted - pressed > 450 && e.pointerType !== 'mouse') return; // 옮기려고 짚었다가 그대로 뗀 손도
      hideCard(); const w = view.world?.(); if (!placing && onKeeper(e, w)) { greet(); return; } if (w) w.drop = placing ? placing.kind : false; tapped(e); view.tap(e); // 소원을 둘 때만 불빛을 내려놓는다
    });
    canvas.addEventListener('keydown', e => view.key(e));
    // 휴대폰은 메모리가 모자라면 그림 장치를 거두어 간다. 미리 그려 둔 무늬까지 사라지므로 처음부터 다시 연다. 쓰던 글이 있으면 다 쓸 때까지 기다린다
    canvas.addEventListener('webglcontextlost', () => {
      const again = () => {
        if (document.hidden || self.writing()) return; clearInterval(timer);
        try { if (Date.now() - (+sessionStorage.getItem('renewed') || 0) < 60000) return; sessionStorage.setItem('renewed', Date.now()); } catch { return; } // 거듭 실패하면 되풀이하지 않는다
        location.reload();
      }, timer = setInterval(again, 1000);
    });
    // 장면은 1초에 서른 장쯤 그린다. 불빛을 누르는 자리도 새로 그린 때에만 옮긴다(움직임을 줄인 기기에서는 장면이 저절로 그려지지 않으므로 늘 살핀다)
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), loop = () => { requestAnimationFrame(loop); if (!drew && !calm.matches) return; drew = false; place(); watch(); };
    requestAnimationFrame(loop);
  } catch (e) { console.error(e); canvas.remove(); unveil(); } // WebGL이 안 되면 정지 그림 위에 불빛 목록만 쓴다
})();

/* ---------- 저장소 ---------- */
go(location.hash.slice(1)); askAdmin(location.hash.slice(1));
