// 가만히 서 있을 때의 작은 몸짓: 숨을 쉬고, 몸무게를 옮기고, 곁을 지나는 것을 바라본다
const { sin, cos, abs, min, max, hypot, atan2, exp, random, floor } = Math, wrap = a => atan2(sin(a), cos(a));
export function makeGaze(find) { // find(): 바라볼 만한 것들 [{ x, y, z }]
  const g = { yaw: 0, pitch: 0, breath: 0, calm: 0, sway: 0, what: null };
  let wait = 1.2, beat = 0, tired = 0, vy = 0, vp = 0, lost = 0;
  const side = (me, o) => wrap(atan2(o.x - me.x, o.z - me.z) - me.a), far = (me, o) => hypot(o.x - me.x, o.z - me.z), rank = (me, o) => far(me, o) + abs(side(me, o));
  g.step = (dt, time, me, still, work) => {
    tired += ((still ? 0 : work) - tired) * min(1, dt * (still ? .22 : .5));
    beat += dt * (1.55 + 2.6 * tired); g.breath = sin(beat) * (.75 + .5 * tired); // 뛰고 난 뒤에는 숨이 찼다가 가라앉는다
    g.calm += ((still ? 1 : 0) - g.calm) * (1 - exp(-dt * (still ? 1.6 : 6))); g.sway = sin(time * .43) * g.calm;
    let yaw = 0, pitch = 0;
    if (!still) { g.what = null; wait = 1; }
    else {
      wait -= dt;
      if (g.what) { lost = abs(side(me, g.what)) > 1.75 || far(me, g.what) > (g.what.big || 6.5) ? lost + dt : 0; if (lost > .5) { g.what = null; wait = min(wait, .4); } }
      if (wait < 0) {
        const near = find().filter(o => o !== g.what && far(me, o) < (o.big || 5.5) && far(me, o) > .5 && abs(side(me, o)) < 1.5).sort((p, q) => rank(me, p) - rank(me, q));
        g.what = random() < .16 ? null : near[floor(random() ** 1.8 * min(4, near.length))] || null; wait = g.what ? 3 + random() * 3.5 : 1.4 + random() * 1.6; lost = 0;
      }
      if (g.what) { yaw = max(-1.05, min(1.05, side(me, g.what))); pitch = max(-.32, min(.3, .7 * atan2(1.4 + (me.y || 0) - g.what.y, far(me, g.what)))); }
      else { yaw = .3 * sin(time * .31); pitch = -.08 * max(0, sin(time * .23)); }
    }
    // 고개는 천천히 돌기 시작해 천천히 멈춘다
    const k = still ? 13 : 40, d = still ? 7 : 12;
    vy += ((yaw - g.yaw) * k - vy * d) * dt; g.yaw += vy * dt; vp += ((pitch - g.pitch) * k - vp * d) * dt; g.pitch += vp * dt;
  };
  return g;
}
