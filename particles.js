// 떠다니는 것들: 홀씨, 볕에 뜬 먼지, 물빛, 낟알 가루, 얼음 가루, 불티. 움직임은 모두 그래픽 카드가 계산해 거의 무게가 없다
import * as THREE from 'three';
import { evening, reach } from './evening.js';
const { random, floor } = Math, among = (a, b) => a + (b - a) * random();
const MOVE = { drift: 0, hover: 1, ember: 2, toss: 3 }, SHAPE = { glow: 0, flake: 1, fluff: 2, star: 3, dot: 4, mist: 5 };
const VERT = lamp => `attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
${lamp}
void main(){vec3 p=base;float s=look.y,a=1.,m=look.z,wh=look.w,tw=.5+.5*sin(t*(1.1+seed.x*2.)+seed.y*40.);
 if(m<.5){p+=vel.xyz*t;p.x+=.9*sin(t*.23+seed.x*6.3+base.z*.3)+.25*sin(t*1.1+seed.y*20.);p.z+=.35*sin(t*.31+seed.z*6.3);p.x=cx+mod(p.x-cx+13.,26.)-13.;
  float h=vel.w;p.y=mod(p.y+.22*sin(t*.7+seed.w*6.3),h);a=smoothstep(0.,.25,p.y)*smoothstep(h,h-.7,p.y);p.y+=.12;}
 else if(m<1.5){p+=vec3(sin(t*vel.x+seed.x*6.3),sin(t*vel.y+seed.y*6.3)*.6,cos(t*vel.z+seed.z*6.3))*vel.w;a=smoothstep(.35,.95,tw);}
 else if(m<2.5){vec4 L=lp[int(vel.x)];float T=2.6+2.2*seed.x,u=fract(t/T+seed.y),n=floor(t/T+seed.y),r=fract(n*.618+seed.z),w=step(.02,L.w)*step(L.w,1.1);
  p=L.xyz+vec3(sin(u*5.+r*6.3)*(.06+.2*u)+.32*u*u,.04+1.15*u*(.6+.6*seed.w),cos(u*4.+r*9.)*(.06+.16*u));
  a=w*smoothstep(0.,.08,u)*(1.-u)*(1.-u)*step(r,mix(.4,1.,dark))*mix(.6,1.,dark);s*=.6+.6*r;}
 else{float g=t-vel.w,u=g/seed.x;p+=vel.xyz*(1.-exp(-2.2*g))/2.2;p.y=max(p.y-.5*seed.w*g*g,base.y-.06);p.x+=.1*sin(g*5.+seed.y*9.)*min(1.,g);a=step(0.,g)*step(u,1.)*(1.-u*u);if(look.x>4.5){s*=.5+1.3*u;a*=1.-u;}}
 a*=wh>.5?1.-dark*.85:wh<-.5?smoothstep(.35,.85,dark):1.;if(look.x>2.5&&look.x<3.5)a*=pow(tw,5.);
 float an=t*(seed.x-.5)*3.+seed.y*6.3,x=cos(an),y=sin(an);q=position.xy;vec2 o=q;
 if(look.x>.5&&look.x<1.5)o*=vec2(1.,.16+.5*abs(sin(t*(1.6+seed.z*2.)+seed.w*6.3)));if(look.x>1.5&&look.x<2.5){an=.5*sin(t*.6+seed.y*20.)+.35;x=cos(an);y=sin(an);}if(look.x<2.5&&look.x>.5)o=vec2(o.x*x-o.y*y,o.x*y+o.y*x);
 c=tint;if(look.x>.5&&look.x!=3.)c*=day+lamp(p)*.8;k=vec2(look.x,a);
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`;
// 색에 이미 진하기가 곱해져 있다. 빛나는 것은 바탕을 가리지 않고 더해진다
const FRAG = `varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`;

export function makeParticles(scene, { LAMP, LAMPS, lamps, ambient, embers = 6 }) {
  const uniforms = { t: { value: 0 }, cx: { value: 0 }, dark: { value: 0 }, day: { value: new THREE.Vector3(1, 1, 1) }, lp: lamps, rch: reach };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT(LAMP), fragmentShader: FRAG, transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }); // 알파는 사람 표시라 건드리지 않는다
  const c = new THREE.Color(), one = (list, dynamic) => {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2); g.index = q.index; g.setAttribute('position', q.attributes.position); g.instanceCount = list.length;
    const at = {}; for (const [n, size] of [['base', 3], ['tint', 3], ['vel', 4], ['look', 4], ['seed', 4]]) { const a = at[n] = new THREE.InstancedBufferAttribute(new Float32Array(list.length * size), size); if (dynamic) a.usage = THREE.DynamicDrawUsage; g.setAttribute(n, a); }
    const put = (i, { at: p, color, light = 1, move, shape, size, vel, when = 0, seed = [random(), random(), random(), random()] }) => { c.set(color); at.base.set(p, i * 3); at.tint.set([c.r * light, c.g * light, c.b * light], i * 3); at.vel.set(vel, i * 4); at.look.set([SHAPE[shape], size, MOVE[move], when], i * 4); at.seed.set(seed, i * 4); };
    list.forEach((o, i) => put(i, o)); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 4; scene.add(m); return { put, at };
  };
  const list = [];
  for (const { n, at, color, size, vel, ...o } of ambient) for (let i = 0; i < n; i++) list.push({ ...o, at: at ? at() : [among(-13, 13), among(0, 9), among(-7.5, 5)], color: [].concat(color)[i % [].concat(color).length], size: among(...size), vel: vel() });
  for (let i = 0; i < LAMPS; i++) for (let j = 0; j < embers; j++) list.push({ at: [0, 0, 0], color: j % 3 ? '#ff9a3c' : '#ffd27a', light: 2.2, move: 'ember', shape: 'glow', size: among(.09, .15), vel: [i, 0, 0, 0] });
  one(list);
  // 발끝이나 물에서 튀는 것은 자리를 돌려 쓴다. 튈 때만 값을 새로 넣는다
  const N = 96, pool = one(Array.from({ length: N }, () => ({ at: [0, -9, 0], color: '#fff', move: 'toss', shape: 'dot', size: 0, vel: [0, 0, 0, -99] })), true); let next = 0, fresh = false;
  return {
    toss(n, [x, y, z], [dx, dy, dz], { color, shape = 'flake', size = [.03, .05], wide = .6, life = [.8, 1.5], fall = 1.2, light = 1, spot = .16 }) {
      for (let i = 0; i < n; i++) { pool.put(next, { at: [x + among(-spot, spot), y, z + among(-spot, spot)], color: [].concat(color)[floor(random() * [].concat(color).length)], light, move: 'toss', shape, size: among(...size), vel: [dx + among(-wide, wide), dy * among(.6, 1.3), dz + among(-wide, wide), uniforms.t.value], seed: [among(...life), random(), random(), fall] }); next = (next + 1) % N; }
      fresh = true;
    },
    draw(time, x) {
      uniforms.t.value = time; uniforms.cx.value = x; const n = uniforms.dark.value = evening.n, r = evening.red * .35; uniforms.day.value.set(1 - .8 * n, 1 - .74 * n - .12 * r, 1 - .56 * n - .3 * r);
      if (fresh) { fresh = false; for (const a of Object.values(pool.at)) a.needsUpdate = true; }
    },
  };
}
export { among };
