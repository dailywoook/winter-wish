// 보는 사람이 정하는 카메라: 옆으로 돌리고, 높이를 바꾸고, 당기고 민다. 네 계절이 같은 값을 쓴다
const { min, max, abs, sin, cos, exp, log, hypot, atan, PI } = Math, clamp = (a, b, x) => min(b, max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const SIDE = 1.05, NEAR = 2.3, FAR = .85;             // 옆으로 도는 한계(라디안), 당기고 미는 한계
export const orbit = { yaw: 0, pitch: 0, zoom: 1, busy: false };
const to = { yaw: 0, pitch: 0, zoom: 1 }; let range = [-.3, .5];
export const turnCamera = (yaw, pitch, scale = 1) => { to.yaw = clamp(-SIDE, SIDE, to.yaw + yaw); to.pitch = clamp(...range, to.pitch + pitch); to.zoom = clamp(FAR, NEAR, to.zoom * scale); };
export const resetCamera = () => { to.yaw = to.pitch = 0; to.zoom = 1; };
export function stepCamera(dt, now) { // 손을 부드럽게 따라가고, 놓으면 서서히 멈춘다
  const k = now ? 1 : 1 - exp(-dt * 8); orbit.busy = abs(to.yaw - orbit.yaw) + abs(to.pitch - orbit.pitch) + abs(to.zoom - orbit.zoom) > .004;
  for (const n of ['yaw', 'pitch', 'zoom']) orbit[n] = orbit.busy ? orbit[n] + (to[n] - orbit[n]) * k : to[n];
}
// 처음 구도에서 벗어날수록 사람을 가운데에 두고 돈다
export function makeRig(low, top) {
  const eye = { x: 0, z: 0 }; let seen = '';
  // pan: 손으로 옮겨 본 만큼. free: 돌린 각도를 얼마나 따를지(첫 장면과 사진에서는 0)
  return Object.assign(function aim(camera, { me, x, y, z, yaw, pitch, high, shift, dt, fresh, pan = [0, 0], free = 1 }) {
    const f = fresh ? 1 : 1 - exp(-dt * 2.4); eye.x += (me.x - eye.x) * f; eye.z += (me.z - eye.z) * f;
    range = [low - pitch, top - pitch]; const oy = orbit.yaw * free, op = orbit.pitch * free; let a = clamp(0, 1, (hypot(oy, op * .8) + 1.2 * abs(log(orbit.zoom))) / .55); a = a * a * (3 - 2 * a);
    const D = 33, w = yaw * (1 - .6 * a) + oy, p = clamp(min(low, pitch - .02), top, pitch + op), cx = mix(x, eye.x + pan[0], a), cy = mix(y, (me.y || 0) + .85, a), cz = mix(z, eye.z + pan[1] - .4, a), size = high / orbit.zoom;
    const id = [size, shift ? a : 0, camera.aspect, shift].join(); if (id !== seen) { seen = id; if (shift) camera.setViewOffset(shift[0], shift[1], shift[2] * (1 - a), shift[3] * (1 - a), shift[0], shift[1]); camera.fov = 2 * atan(size / 66) * 180 / PI; camera.updateProjectionMatrix(); }
    camera.position.set(cx + sin(w) * cos(p) * D, cy + sin(p) * D, cz + cos(w) * cos(p) * D); camera.lookAt(cx, cy, cz); camera.updateMatrixWorld(); return w;
  }, { move(dx, dz) { eye.x += dx; eye.z += dz; } });
}
// 방향키는 보고 있는 방향을 기준으로 움직인다
export const facing = ([x, z]) => [x * cos(orbit.yaw) + z * sin(orbit.yaw), z * cos(orbit.yaw) - x * sin(orbit.yaw)];
