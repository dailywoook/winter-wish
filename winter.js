// 두고 가는 저녁, 겨울 소원: 눈 덮인 들판과 언 강. 네 계절의 겨울(아이스링크)에서 재질·빛·붓질을 이어받고,
// 링크 대신 열 배쯤 넓은 들판을 깔고 오두막 마을을 두었다. 사람은 눈 위를 걷고, 언 강에서는 스케이트 없이 미끄러진다.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { FBT } from './paint.js';
import { GIVE, giving, makePerson } from './person.js';
import { myLook } from './look.js';
import { makeDeer } from './deer.js';
import { makeCritter } from './animals.js';
import { leafage, unseen } from './props.js';
import { CABINS, PROPS, WIDE, makeVillage, spread as wider } from './village.js';
import { EDGE, GLIM, MOON, dimmer, evening, reach } from './evening.js';
import { makeGaze } from './gaze.js';
import { FIRE, HEARTH, makeCampfire } from './campfire.js';
import { among, makeParticles } from './particles.js';
import { facing, makeRig } from './orbit.js';
import { WIDTH, SLOTS as PEOPLE, makeGuests } from './guests.js';
import { makeScribe, onPage } from './scribe.js';

const { sin, cos, abs, min, max, PI, hypot, exp, floor, sqrt, atan2 } = Math;
const V3 = THREE.Vector3;

/* ---------- 조절값 ---------- */
const FIELD = { x: 15.6, z: 10.2 };   // 걸어 다닐 수 있는 들판의 반너비, 반길이
const MOVE = { walk: 2.2, run: 5.4, far: 5, top: 3.1, push: 2, slip: .22, fall: 3.4, careful: 1.05, glide: 1.8, skid: 1.35, rush: 2.7 }; // 걷기와 달리기 빠르기, 이만큼 멀면 달린다, 얼음 위 최고 속도, 발로 미는 힘, 얼음의 마찰, 넘어졌다 일어나는 시간, 얼음 위 조심조심 걷는 빠르기, 이보다 빠르면 미끄러진다, 미끄덩했다가 균형을 잡는 시간, 재촉받아 얼음 위를 종종거리는 빠르기
const HIPS = .7577, mix = (a, b, k) => a + (b - a) * k; // 엉덩이 높이(사람과 같은 값)
const START = [5.7, 9.2], FIR = [-6, -4.7], TREE = 1.7, SNOWMAN = [-8.7, 3.3]; // 사람은 앞쪽 눈밭에서, 큰 트리는 강 건너 들판의 왼쪽 가운데에
const MAX_LIGHTS = 9; // 눈을 비추는 불빛의 수
const SNOW = '#ece6f4';
const FAR = 1; // 이 층에 둔 것은 얼음에 비치지 않는다: 깊은 숲, 눈 무더기, 발자국, 눈송이
// 붓질감 look: 1이 100%(처음 시안), 0이면 붓 자국이 없다. 표면 무늬, 붓결, 물감 두께, 색을 뭉치는 붓의 크기가 함께 바뀐다(2026-12-23 40%로 결정)
// 붓질의 움직임 power: 강도 15%(자국 사이의 차이, 1.1이 100%), 주기 4초(2026-12-23 결정). 긋는 데는 한 주기의 1할을 쓴다
const BRUSH = { look: .4, power: .165, period: 4, stroke: .1 };
// 화면 해상도는 어느 기기에서나 같다. 느린 기기에서는 붓 자국 그림, 얼음에 비친 그림, 그림자를 새로 그리는 횟수(shade: 몇 장에 한 번), 흐림을 재는 점(blur), 가장자리를 다듬는 정도(edge)만 한 단계씩 줄인다
const SHARP = { dpr: 2, pic: .72 }; // 화면과 밑그림의 해상도
const QUALITY = [
  { marks: 0.7, mirror: 0.36, shade: 1, blur: 18, edge: 4 },
  { marks: 0.6, mirror: 0.28, shade: 2, blur: 14, edge: 4 },
  { marks: 0.45, mirror: 0.2, shade: 2, blur: 10, edge: 2 },
];

/* ---------- 도구 ---------- */
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647, seed / 2147483647);
const between = (a, b) => a + (b - a) * rnd();
const smooth = (a, b, x) => (x = min(1, max(0, (x - a) / (b - a))), x * x * (3 - 2 * x));
const wrap = a => atan2(sin(a), cos(a));
// 언 강: 오른쪽 뒤에서 나와 왼쪽 앞으로 비스듬히 흐른다. 강을 따라 잰 자리(s)와 가로지른 거리(n)로 바꾼 뒤,
// 가운데 줄(bend)과 반폭(halfW)으로 강가까지의 거리(안쪽이 음수)를 구한다
const COURSE = { x: 3.82, z: 2.74, c: cos(.94), s: sin(.94) }, along = (x, z) => [(x - COURSE.x) * COURSE.c - (z - COURSE.z) * COURSE.s, (x - COURSE.x) * COURSE.s + (z - COURSE.z) * COURSE.c];
const bend = s => -.2 + .75 * sin(s * .32 + .6) + .3 * sin(s * .8 + 1.3);
const bendD = s => .75 * .32 * cos(s * .32 + .6) + .3 * .8 * cos(s * .8 + 1.3);
const halfW = s => 2.6 + .3 * sin(s * .5 + 2);
const riverDist = (x, z) => { const [s, n] = along(x, z); return (abs(n - bend(s)) - halfW(s)) / sqrt(1 + bendD(s) ** 2); };
const RIVER = `float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${COURSE.x},${COURSE.z});vec2 p=vec2(w.x*${COURSE.c.toFixed(5)}-w.y*${COURSE.s.toFixed(5)},w.x*${COURSE.s.toFixed(5)}+w.y*${COURSE.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`;
const lump = (x, z) => sin(x * 1.1 + z * .7) * .5 + sin(x * .43 - z * 1.3 + 2) * .6 + sin(x * 2.3 + z * 2.1) * .18;
const ground = (x, z) => {
  const d = riverDist(x, z), out = smooth(.3, 1.6, d), edge = max(abs(x) / FIELD.x, abs(z) / FIELD.z), back = smooth(-13, -23, z); // 뒤쪽은 숲이 선 언덕으로 높아진다
  return -.5 + smooth(0, .22, d) * .6 + out * (.14 + .1 * lump(x * 1.6, z * 1.6)) + smooth(1.5, 5, d) * (.12 + .1 * sin(x * .5 + z * .4)) + smooth(1, 1.8, edge) * (1.6 + 1.4 * back) * smooth(.2, 4.5, d); // 강이 지나는 골짜기는 낮게 둔다
};
const surface = (x, z) => max(0, ground(x, z)); // 사람이 딛는 높이. 강 위는 얼음
const clampField = (x, z) => [max(-FIELD.x, min(FIELD.x, x)), max(-FIELD.z, min(FIELD.z, z))];

/* ---------- 재질: 붓칠한 듯한 명암 ---------- */
const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`;
const LAMPS = MAX_LIGHTS + 3; // 등불 하나, 두고 간 불빛, 사라지는 중인 하나
const LAMP = `uniform vec4 lp[${LAMPS}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${LAMPS};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`;
// 지도의 끝으로 갈수록 짙은 남보라에 잠긴다. 등불을 들고 가면 그 둘레는 다시 밝다
const WAVE = { value: new THREE.Vector4(0, -9, 0, 0) }, WAVEK = { value: 0 };
const RIM = `uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`;
const lamps = { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -9, 0, 0)) };

const FULL_QUAD = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
// 붓 자국 무늬. 사물 표면에 붙어 있다
const BK = { value: 1.3 * BRUSH.look }, DABS = { value: null }, OWN = { value: new THREE.Matrix4() }, DEER = Array.from({ length: 10 + PEOPLE }, () => ({ value: new THREE.Matrix4() })); // 사슴마다 붓 자국을 몸에 묶어 둔다
const DAB = `uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;
function bakeDabs(renderer) {
  const rt = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 });
  const m = new THREE.ShaderMaterial({ depthTest: false, vertexShader: FULL_QUAD, fragmentShader: 'varying vec2 v;' + NOISE + `
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false;
  const sc = new THREE.Scene(); sc.add(q); renderer.setRenderTarget(rt); renderer.render(sc, new THREE.Camera()); renderer.setRenderTarget(null);
  DABS.value = rt.texture;
}
const cache = {};
// own: 붓 자국을 묶을 곳. true는 사람, 2부터는 사슴
function paint(color, { glow = 0, freq = 1.3, vary = .6, own = false } = {}) {
  const key = [color, glow, freq, vary, own].join();
  if (cache[key]) return cache[key];
  const m = new THREE.MeshLambertMaterial({ color, emissive: glow });
  m.onBeforeCompile = s => {
    s.uniforms.lp = lamps; s.uniforms.wv = WAVE; s.uniforms.wk = WAVEK; s.uniforms.edge = EDGE; s.uniforms.rch = reach; s.uniforms.wm = GLIM; s.uniforms.bk = BK; s.uniforms.dabs = DABS; s.uniforms.own = own === true || !own ? OWN : DEER[own - 2]; s.uniforms.fbt = FBT; s.uniforms.fq = { value: freq }; s.uniforms.vy = { value: vary };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;')
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);' + NOISE + LAMP + DAB + RIM)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float fl=smoothstep(.8,.95,vWN.y);${own ? 'vec3 BP=(own*vec4(vWP,1.)).xyz;DB=dab(face(BP,mat3(own)*vWN)*4.2,1.1);fl=0.;' : 'vec3 BP=vWP;DB=mix(dab(face(vWP,vWN)*2.1,1.1),dab(vWP.xz*1.25,-.55),fl);'}
        normal=normalize(normal+(viewMatrix*vec4((DB.xyz-.5)*vec3(.5,.25,.5)*min(bk,1.2)*mix(.7,.2,fl),0.)).xyz);`)
      .replace('#include <opaque_fragment>', `
        vec2 pp=BP.xz*fq+BP.y*vec2(.9,1.4);
        float n1=fb(pp*1.6),n2=fb(pp*vec2(5.,1.6)+9.);
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4);
        float J=Lm+(n1-.47)*.34+(n2-.47)*.16+(DB.x-.5)*bk*mix(.16,.1,fl);
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(1.+.34*(smoothstep(.42,.5,n1)-.5)*vy+.22*(n2-.47)+(DB.y-.5)*bk*mix(.24,.13,fl));dc*=mix(vec3(1.),DB.z>.5?vec3(1.10,.95,1.02):vec3(.93,1.,1.08),abs(DB.z-.5)*2.*bk*.6);
        float up=clamp(vWN.y*.5+.5,0.,1.);
        vec3 sh=dc*mix(wm[0],wm[1],up);
        vec3 li=dc*mix(wm[2],wm[3],smoothstep(.3,.85,b));
        vec3 oc=mix(sh,li,b);
        float fr=pow(1.-clamp(dot(normalize(vViewPosition),normalize(normal)),0.,1.),3.);
        oc+=dc*wm[4]*fr*.55*up;
        ${own ? '' : 'oc*=rim(vWP.xz);'}oc+=dc*lamp(vWP+vWN*.05);outgoingLight=oc+totalEmissiveRadiance*(.8+.4*n1);
        #include <opaque_fragment>${own === true ? '\ngl_FragColor.a=0.;' : ''}`); // 알파 0은 사람이라는 표시. 붓질이 사람을 따로 다룬다
  };
  m.customProgramCacheKey = () => 'ice' + (own > 1 ? 'deer' : own);
  return cache[key] = m;
}

const ball = new THREE.SphereGeometry(1, 32, 22);
const capsule = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20);
function add(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos); m.rotation.set(...rot);
  typeof scale === 'number' ? m.scale.setScalar(scale) : m.scale.set(...scale);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
function snowSlab(w, d, h, off = 0, fine = 6) {
  const g = new RoundedBoxGeometry(w, h, d, fine, h * .48), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), e = max(abs(x) / w, abs(z) / d) * 2;
    p.setY(i, y + (y > 0 ? .12 * h * lump(x * 2 + off, z * 2) : -.55 * h * max(0, e - .72) * (1.1 + sin(x * 5 + z * 4 + off) * 1.3)));
  }
  g.computeVertexNormals();
  return g;
}

/* ---------- 배경: 나무 ---------- */
// 샷아웃의 뭉게 나무: 둥근 덩이 여덟 개를 뭉치고 위에 눈을 얹었다
function puff(id, fine) { // [잎, 눈]
  seed = id;
  const leaf = [], snow = [];
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4, r = i ? between(.25, .62) : 0, y = between(-.2, .45) + (i ? 0 : .3), k = between(.42, .62);
    const b = new THREE.IcosahedronGeometry(k, fine), p = b.attributes.position;
    for (let j = 0; j < p.count; j++) { const x = p.getX(j), yy = p.getY(j), z = p.getZ(j), n = 1 + .09 * lump(x * 6 + i, z * 6 + yy * 5); p.setXYZ(j, x * n, yy * n, z * n); }
    leaf.push(b.translate(cos(a) * r, 1.25 + y, sin(a) * r));
    snow.push(b.clone().scale(.93, .62, .93).translate(0, (1.25 + y) * .38 + k * .47, 0));
  }
  const whole = l => { const m = mergeVertices(mergeGeometries(l.map(q => { q.deleteAttribute('normal'); q.deleteAttribute('uv'); return q; })), 1e-4); m.computeVertexNormals(); return m; };
  return [whole(leaf), whole(snow)];
}
function puffTree(s, id) {
  const g = new THREE.Group(), [leaf, snow] = puff(id, 4);
  add(g, new THREE.CylinderGeometry(.08, .12, .9, 8), paint('#6a3a3c'), [0, .4, 0]);
  add(g, leaf, paint('#5f68b8')); add(g, snow, paint(SNOW, { vary: .3 }));
  g.scale.setScalar(s); return g;
}
// 샷아웃 광장의 트리: 매끈한 고깔을 층층이 쌓고 층마다 눈을 얹는다. 큰 트리, 작은 트리, 숲이 같은 모양을 쓴다
const TIER = { green: '#4a4f98', snow: '#a9a3dc' };
function tiers(h, n, seg, green, snowy, place = g => g) {
  const rim = [];
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), r = h * .345 * (1 - k * .7), t = h * (n > 5 ? .25 : .28), y = h * (.075 + .665 * k), turn = between(0, 6.28);
    const spin = list => new THREE.LatheGeometry(list.map(p => new THREE.Vector2(...p)), seg);
    green.push(place(spin([[r * .5, .035 * t], [r * .93, -.035 * t], [r, .015 * t], [r * .965, .075 * t], [r * .5, .52 * t], [.001, t]]).translate(0, y, 0)));
    const cap = spin([[r * .72, .27 * t], [r * .83, .215 * t], [r * .82, .265 * t], [r * .47, .62 * t], [.001, 1.05 * t]]), p = cap.attributes.position;
    for (let j = 0; j < p.count; j++) { const x = p.getX(j), z = p.getZ(j), a = atan2(z, x), e = smooth(.45, .8, hypot(x, z) / r), w = 1 + .055 * e * (sin(a * 5 + turn) + .7 * sin(a * 8 + turn * 2)); p.setX(j, x * w); p.setZ(j, z * w); p.setY(j, p.getY(j) - e * .05 * t * sin(a * 5 + turn)); }
    cap.computeVertexNormals(); snowy.push(place(cap.translate(0, y, 0))); rim.push([r, y, t]);
  }
  return rim;
}

/* ---------- 크리스마스 ---------- */
const GLOW = [['#ffd9a0', '#ffab4a'], ['#ff9a86', '#d8402c'], ['#ffe9b8', '#e8b45a'], ['#a9d8c0', '#2f8f6a']]; // 전구 색: 따뜻한 빛을 중심으로 붉은색과 초록색을 조금
function fir(h, s) { // 전구가 달릴 자리도 함께 돌려준다
  seed = s; const g = new THREE.Group(), green = [], snowy = [], bulbs = [], big = h > 3, n = big ? 6 : 5;
  tiers(h, n, big ? 64 : 36, green, snowy).forEach(([r, y, t], i) => {
    const m = (big ? 17 : 10) - i * (big ? 2 : 1); for (let k = 0; k < m; k++) { const a = k * 6.283 / m + i + between(-.07, .07), q = r * between(.74, .97); bulbs.push([cos(a) * q, y + (r - q) / r * t + .075 * t + .02, sin(a) * q]); }
  });
  add(g, new THREE.CylinderGeometry(.03 * h, .036 * h, h * .16, 10).translate(0, h * .05, 0), paint('#6a3a3c'));
  add(g, mergeGeometries(green), paint(TIER.green)); add(g, mergeGeometries(snowy), paint(TIER.snow, { vary: 1 })).castShadow = false;
  const star = new THREE.Shape(Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5 + PI / 2, q = (i % 2 ? .42 : 1) * .085 * h ** .6; return new THREE.Vector2(cos(a) * q, sin(a) * q); }));
  add(g, new THREE.ExtrudeGeometry(star, { depth: .05, bevelEnabled: false }).translate(0, 0, -.025), paint('#ffe2a0', { glow: '#ffb03c' }), [0, h * 1.03, 0]).castShadow = false;
  return { g, bulbs };
}
// 큰 트리: 눈 얹힌 바늘잎 전나무. 가지마다 바늘잎을 하나씩 돋운다
function needleFir(h, s) {
  seed = s;
  const needles = leafage(), snowAt = [], snowIdx = [], P = new V3(), D = new V3(), L = new V3(), out = new V3(), along = new V3(), across = new V3();
  const g = new THREE.Group(), green = [], shade = [], bulbs = [], rows = max(5, Math.round(h * 1.9)), R = h * .33;
  for (let i = 0; i < rows; i++) {
    const k = i / rows, r0 = R * (1 - k) ** .85 + .05, y0 = h * (.12 + .8 * k), tall = h * .9 / rows * 1.75, turn = between(0, 6.28), seg = 22;
    { // 안쪽을 채우는 어두운 속
      const c = new THREE.ConeGeometry(r0 * .72, tall, 18, 2, true).translate(0, y0 + tall * .5, 0); green.push(c);
      shade.push(new THREE.ConeGeometry(r0 * .95, tall * .7, 14, 1, true).translate(0, y0 + tall * .2, 0));
    }
    // 가지: 줄기에서 나와 휘어 내렸다가 끝이 들린다. 가지 양옆과 위로 바늘잎이 촘촘히 돋고, 등에는 눈이 얹힌다
    const count = Math.round(4 + r0 * 9);
    for (const [row, more] of [[0, 0], [1, .5]]) for (let j = 0; j < count; j++) {
      const a = turn + (j + .35 * i + more) / count * 6.283, long = r0 * (row ? .8 : 1 + .1 * sin(a * 7 + turn)), base = y0 + tall * (row ? .52 : .36), sag = .16 * h / 3 * (.6 + r0 * .5), fine = h > 3 ? 1 : .6;
      const at = u => P.set(cos(a) * long * u, base - (sag + tall * .3) * u + sag * .75 * u * u * u, sin(a) * long * u), n = Math.round((5 + long * 9) * fine), needle = (.09 + .055 * r0) * (h > 3 ? 1 : .8);
      if (sin(a) < -.45) continue; // 카메라가 볼 수 없는 뒤쪽 가지는 만들지 않는다
      out.set(cos(a), .75, sin(a)).normalize(); along.set(cos(a), -.25, sin(a)).normalize(); across.set(-sin(a), 0, cos(a));
      for (let k = 0; k <= n; k++) for (const s of k === n ? [0] : [-1, 1, .25]) {
        const u = .22 + .78 * k / n, w = (.55 + .6 * u) * between(.82, 1.2); at(u);
        D.copy(along).multiplyScalar(s === .25 ? .8 : .75).addScaledVector(across, s === .25 ? between(-.4, .4) : s).add(L.set(0, s === .25 ? .55 : between(-.28, .08), 0)).normalize();
        const len = needle * between(.85, 1.3) * (1.25 - .45 * u); needles.leaf('plain', P, D, L.set(0, 1, 0), out, len * 1.25, len * .36, [w * .95, w, w * between(.85, 1.02)], .45);
      }
      if (rnd() < .85) { // 눈: 가지 등을 따라 도톰하게
        const from = between(.3, .5), to = between(.82, 1), m = 4, wide = needle * between(.75, 1.1), k0 = snowAt.length / 3;
        for (let k = 0; k <= m; k++) { const u = from + (to - from) * k / m, q = sin(PI * (.12 + .82 * k / m)) * wide * between(.85, 1.15); at(u); for (const [s, y] of [[-1, 0], [-.45, .72], [.45, .72], [1, 0]]) snowAt.push(P.x + across.x * s * q, P.y + .02 + y * q * .55, P.z + across.z * s * q); }
        for (let k = 0; k < m; k++) for (let c = 0; c < 3; c++) { const o = k0 + k * 4 + c; snowIdx.push(o, o + 1, o + 4, o + 1, o + 5, o + 4); }
      }
    }
    const n = Math.round(4 + r0 * 9); for (let j = 0; j < n; j++) { const a = turn + (j + .35 * i) / n * 6.283, jag = 1 + .1 * sin(a * 7 + turn); bulbs.push([cos(a) * r0 * jag * .97, y0 + tall * .36 - (.16 * h / 3 * (.6 + r0 * .5) * .25 + tall * .3) + .05 * sin(j * 2.4) - .02, sin(a) * r0 * jag * .97]); }
  }
  add(g, new THREE.CylinderGeometry(.05 * h / 3, .07 * h / 3, h * .3, 8).translate(0, h * .1, 0), paint('#5a3440'));
  const snow = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(snowAt, 3)); snow.setIndex(snowIdx); snow.computeVertexNormals();
  add(g, mergeGeometries(green), paint('#23483f', { vary: .8 })); const N = paint('#478270', { vary: .8 }); N.side = THREE.DoubleSide; N.vertexColors = true; add(g, needles.done(), N).castShadow = false; // 그림자는 안쪽 속과 넓은 치마가 대신 드리운다
  add(g, mergeGeometries(shade), unseen);
  const S = add(g, snow, paint(SNOW, { vary: .31 })); S.material.side = THREE.DoubleSide; S.castShadow = false;
  const star = new THREE.Shape(Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5 + PI / 2, q = (i % 2 ? .42 : 1) * .085 * h ** .6; return new THREE.Vector2(cos(a) * q, sin(a) * q); }));
  add(g, new THREE.ExtrudeGeometry(star, { depth: .05, bevelEnabled: false }).translate(0, 0, -.025), paint('#ffe2a0', { glow: '#ffb03c' }), [0, h * 1.03, 0]).castShadow = false;
  return { g, bulbs };
}
function present(w, h, color, band) {
  const g = new THREE.Group();
  add(g, new RoundedBoxGeometry(w, h, w, 2, .02), paint(color, { vary: .3 }), [0, h / 2, 0]);
  for (const [a, b] of [[w * 1.02, w * .18], [w * .18, w * 1.02]]) add(g, new THREE.BoxGeometry(a, h * 1.03, b), paint(band), [0, h / 2, 0]);
  for (const s of [-1, 1]) add(g, new THREE.TorusGeometry(w * .15, w * .045, 6, 14), paint(band), [s * w * .13, h + w * .1, 0], [0, 0, s * .7]);
  return g;
}
// 소원 등불: 눈 위에 내려놓은 종이등. 사람이 든 등불과 같은 색을 쓴다
function paperLamp() {
  const g = new THREE.Group(), belly = [[.075, .035], [.118, .075], [.142, .14], [.146, .2], [.134, .265], [.1, .325], [.07, .345]].map(p => new THREE.Vector2(...p));
  add(g, new THREE.LatheGeometry(new THREE.SplineCurve(belly).getPoints(18), 20), paint('#ffd9ae', { glow: '#ff8f3e', vary: .5 }));
  const wood = [new THREE.CylinderGeometry(.092, .104, .042, 18).translate(0, .021, 0), new THREE.CylinderGeometry(.062, .086, .036, 18).translate(0, .358, 0), new THREE.TorusGeometry(.05, .009, 6, 18).translate(0, .418, 0)];
  for (let i = 0; i < 6; i++) wood.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(belly.map(p => new V3(p.x * 1.02, p.y, 0))), 14, .0055, 5).rotateY(i * PI / 3 + .3)); // 대나무 살
  add(g, mergeGeometries(wood.map(w => w.toNonIndexed())), paint('#5a3440')); return g;
}
// 소원 선물 상자: 트리 아래 선물과 같은 모양이고, 띠에서 불빛이 샌다
function wishBox() {
  const g = present(.3, .23, '#c97fae', '#ffd9a0');
  add(g, new THREE.SphereGeometry(.045, 12, 8), paint('#ffe6cc', { glow: '#ff9c50' }), [0, .27, 0]); return g;
}
// 같은 물건을 여러 개 놓을 때 부위마다 한 번에 그린다
function crowd(scene, model, n) {
  model.updateMatrixWorld(true); const parts = [];
  model.traverse(o => { if (!o.isMesh) return; const m = new THREE.InstancedMesh(o.geometry.clone().applyMatrix4(o.matrixWorld), o.material, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; scene.add(m); parts.push(m); });
  return { set(i, k) { for (const m of parts) m.setMatrixAt(i, k); }, done(c) { for (const m of parts) { m.count = c; m.visible = c > 0; m.instanceMatrix.needsUpdate = true; } } };
}
function wreath() {
  const g = new THREE.Group(), leaf = [], berry = [];
  for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, r = .17 + between(-.03, .03); leaf.push(new THREE.SphereGeometry(1, 6, 5).scale(.055, .026, .03).rotateZ(a + between(.4, 1.6)).translate(cos(a) * r, sin(a) * r, between(-.02, .035))); if (i % 7 === 0) berry.push(new THREE.SphereGeometry(.022, 8, 6).translate(cos(a) * .17, sin(a) * .17, .05)); }
  add(g, mergeGeometries(leaf), paint('#3f7564')); add(g, mergeGeometries(berry), paint('#ff8f78', { glow: '#a82a20' }));
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(1, 10, 8).scale(.07, .04, .025), paint('#c4433c'), [s * .055, -.17, .05], [0, 0, s * .5]);
  return g;
}

/* ---------- 얼음 ---------- */
const ICE_FRAG = `uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;` + NOISE + LAMP + DAB + RIVER + RIM + `
void main(){vec2 p0=w.xz;vec4 DB=dab(p0*1.3,.35);vec2 p=p0+(DB.xy-.5)*.14*bk;
 float a=fb(p*.42+4.),b=fb(p*1.2+20.),n=fb(p*vec2(2.,5.)),s=fb(p*vec2(1.3,9.)+7.);
 vec4 q=u;q.xy+=(vec2(n,fb(p*vec2(2.,5.)+31.))-.47)*.022*q.w;
 vec3 r=texture2DProj(tDiffuse,q).rgb;
 vec3 col=mix(vec3(.030,.050,.23),vec3(.075,.110,.38),smoothstep(.38,.5,a));
 col=mix(col,vec3(.21,.105,.29),smoothstep(.5,.6,b)*.45);
 col*=1.+(s-.47)*.35;
 // 얼음 속에 갇힌 금
 float cr=smoothstep(.014,.0,abs(fb(p*.7+11.)-.5))*smoothstep(.42,.6,b);
 col=mix(col,vec3(.44,.40,.72),cr*.45);
 col*=moon;col=mix(col,r*vec3(.80,.85,1.),.34);
 float ta=t-rp.z,R=length(p-rp.xy)+(fb(p*6.)-.47)*.05;
 for(int i=0;i<2;i++){float k=ta-float(i)*.3;if(k>0.)col+=vec3(1.,.82,.66)*smoothstep(.028,.0,abs(R-k*.6))*exp(-k*2.2)*.6;}
 vec3 hem=rim(p0);col*=1.+(DB.y-.5)*.2*bk;col*=hem;p=p0;vec3 L=lamp(vec3(p.x,.06,p.y));col*=1.+L*1.5;col+=L*vec3(.15,.10,.09);
 // 강가에 밀려 쌓인 눈가루
 float d=rdist(p0);
 col=mix(col,vec3(.50,.45,.76)*moon*hem,smoothstep(-1.,.0,d+(b-.47)*.9)*.6);
 gl_FragColor=vec4(col,1.);}`;
// 강 모양의 띠. 로컬 xy 평면에 깔고 눕힌다(로컬 y = 월드 -z)
function riverStrip(pad) {
  const pos = [], idx = []; let i = 0;
  for (let x = -44; x <= 44.01; x += .25, i++) {
    const c = bend(x), h = halfW(x) + pad; for (const n of [c - h, c + h]) pos.push(COURSE.x + x * COURSE.c + n * COURSE.s, -(COURSE.z - x * COURSE.s + n * COURSE.c), 0);
    if (i) { const a = (i - 1) * 2; idx.push(a + 1, a + 3, a + 2, a + 1, a + 2, a); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// 움직이지 않는 물건을 재질마다 한 덩어리로 묶어 그리기 명령을 줄인다. 큰 덩어리는 바둑판으로 나누어 화면(그림자, 얼음에 비친 모습도) 밖의 칸은 그리지 않는다
// 움직이는 것(사람, 동물, 불꽃)을 만들기 전에 부른다. 붓 무늬는 들판의 자리로 정해지므로 묶어도 그림이 같다
async function settleScene(scene, rest, cell = 12, least = 6000) {
  const heaps = new Map(), c = new V3(), turn = new THREE.Matrix3(); scene.updateMatrixWorld(true);
  scene.traverseVisible(m => {
    const mt = m.material; if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || m.children.length || !(mt.isMeshLambertMaterial || mt === unseen) || mt.transparent || m.matrixWorld.determinant() <= 0) return;
    const key = [mt.uuid, m.castShadow, m.receiveShadow, m.layers.mask, m.renderOrder].join(); let l = heaps.get(key); if (!l) heaps.set(key, l = []); l.push(m);
  });
  for (const list of heaps.values()) {
    await rest(); const [one] = list, tint = one.material.vertexColors, total = list.reduce((n, m) => n + m.geometry.attributes.position.count, 0);
    const P = new Float32Array(total * 3), N = new Float32Array(total * 3), C = tint && new Float32Array(total * 3).fill(1), bins = new Map(); let at = 0;
    const count = list.reduce((n, m) => n + (m.geometry.index || m.geometry.attributes.position).count, 0), split = count > least * 3;
    for (const m of list) {
      const { position: p, normal: q, color: k } = m.geometry.attributes, ix = m.geometry.index; turn.getNormalMatrix(m.matrixWorld);
      for (let i = 0; i < p.count; i++) { c.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, (at + i) * 3); c.fromBufferAttribute(q, i).applyMatrix3(turn).normalize().toArray(N, (at + i) * 3); if (C && k) { C[(at + i) * 3] = k.getX(i); C[(at + i) * 3 + 1] = k.getY(i); C[(at + i) * 3 + 2] = k.getZ(i); } }
      for (let i = 0, n = (ix || p).count; i < n; i += 3) {
        const a = at + (ix ? ix.getX(i) : i), b = at + (ix ? ix.getX(i + 1) : i + 1), d = at + (ix ? ix.getX(i + 2) : i + 2);
        const bin = split ? floor((P[a * 3] + P[b * 3] + P[d * 3]) / 3 / cell) * 1000 + floor((P[a * 3 + 2] + P[b * 3 + 2] + P[d * 3 + 2]) / 3 / cell) : 0; let l = bins.get(bin); if (!l) bins.set(bin, l = []); l.push(a, b, d);
      }
      at += p.count; m.removeFromParent();
    }
    const shared = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(N, 3), ...(C && { color: new THREE.BufferAttribute(C, 3) }) };
    for (const l of bins.values()) {
      const g = new THREE.BufferGeometry(), box = new THREE.Box3(); for (const k in shared) g.setAttribute(k, shared[k]);
      g.setIndex(total > 65535 ? new THREE.Uint32BufferAttribute(l, 1) : new THREE.Uint16BufferAttribute(l, 1));
      for (const i of l) box.expandByPoint(c.fromArray(P, i * 3)); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
      const o = new THREE.Mesh(g, one.material); o.castShadow = one.castShadow; o.receiveShadow = one.receiveShadow; o.renderOrder = one.renderOrder; o.layers.mask = one.layers.mask; o.matrixAutoUpdate = false; scene.add(o);
    }
  }
}

/* ---------- 장면 ---------- */
export async function make(renderer, canvas, still, opt = {}) {
  const rest = opt.rest || (() => {});
  bakeDabs(renderer);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#b48bb4');
  scene.fog = new THREE.Fog('#a585bd', 35, 56);

  // 뒤에서 낮게 드는 해
  const sun = new THREE.DirectionalLight('#fff', PI * 1.12);
  sun.position.set(-11, 9.5, -9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 50 });
  sun.shadow.bias = -6e-4; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target);

  // 눈 덮인 들판. 강가는 얼음 밑으로 낮게 내려간다
  await rest();
  const land = new THREE.PlaneGeometry(2, 2, 260, 194).rotateX(-PI / 2), lp = land.attributes.position;
  await rest();
  for (let i = 0; i < lp.count; i++) { const u = lp.getX(i), v = lp.getZ(i), x = 44 * u * (.4 + .6 * u * u), z = 34 * v * (.33 + .67 * v * v); /* 걸어 다니는 들판과 강가는 촘촘하게 */ lp.setX(i, x); lp.setZ(i, z); lp.setY(i, ground(x, z)); }
  await rest();
  land.computeVertexNormals();
  { const m = add(scene, land, paint(SNOW, { freq: .6, vary: .35 })); m.castShadow = false; m.renderOrder = 1; } // 땅은 맨 뒤에 칠해, 가려지는 곳을 헛되이 칠하지 않는다

  const screen = [[FIR[0], FIR[1] - 1, 2.9, 0, 7]]; // 뒤에 놓인 것을 가리는 나무: [x, z, 반너비, 가리기 시작하는 거리, 끝나는 거리]
  const block = []; // 사람이 지나가지 못하는 것: [x, z, 반지름]
  const place = (o, x, z, ry = 0, s = 1) => { o.position.set(x, ground(x, z) - .02, z); o.rotation.y = ry; o.scale.setScalar(s); scene.add(o); return o; };
  // 뭉게 나무: 강을 따라 양쪽에 비스듬히 줄지어 선다. [강을 따라 잰 자리, 강 가운데에서 떨어진 거리, 크기]
  const SMALL = [[2.1, 23, -9.9, 4.9], [1.8, 29, 9.8, 7.3], [2.2, 31, -9.4, -7.4], [2, 41, 5.9, -10.9], [1.9, 53, 11.2, -1.9]].map(([h, s, x, z]) => [h, s, x * WIDE, z * WIDE]); // 들판의 작은 전나무: [높이, 씨앗, x, z]
  const clear = (x, z, r) => riverDist(x, z) > .9 && !HEARTH.some(([fx, fz]) => hypot(x - fx, z - fz) < 1) && hypot(x - FIRE[0], z - FIRE[1]) > 2 && hypot(x - START[0], z - START[1]) > r && hypot(x - FIR[0], z - FIR[1]) > 4.6 && hypot(x - SNOWMAN[0], z - SNOWMAN[1]) > 1.8
    && !CABINS.some(([cx, cz]) => hypot(x - cx, z - cz) < 3.1 || z > cz && z - cz < 6 && abs(x - cx) < 2.4) && !SMALL.some(([, , fx, fz]) => hypot(x - fx, z - fz) < 1.7) && ![PROPS.sleigh, PROPS.sled, PROPS.wood, ...PROPS.nut, ...PROPS.cane, ...PROPS.gifts, ...PROPS.ball, ...PROPS.posts.flat()].some(([px, pz]) => hypot(x - px, z - pz) < 1.5);
  let ti = 0;
  for (const [s, n, k] of [[-13.4, -4.6, 1.35], [-10.4, -5.2, 1.15], [-7.6, -5.6, 1.3], [4.4, -4.6, 1.15], [7.4, -4.8, 1.4], [10.4, -4.7, 1.25], [13.6, -5.4, 1.45], [16.8, -4.9, 1.3], [20, -5.6, 1.4],
    [-12, 4.7, 1.3], [-8.6, 4.5, 1.2], [-4.8, 5.4, 1.05], [2.2, 4.6, 1.05], [7.8, 4.7, 1.15], [10.6, 5.4, 1.4], [13.8, 4.7, 1.3], [17, 5.6, 1.45], [2.6, 9.4, 1.35], [8.6, 8.6, 1.3], [12, 8.4, 1.35]]) {
    const S = s * WIDE, N = n * 1.15, x = COURSE.x + S * COURSE.c + N * COURSE.s, z = COURSE.z - S * COURSE.s + N * COURSE.c; if (!clear(x, z, 1.8)) continue;
    await rest(); place(puffTree(k, 16 + ti * 3), x, z, ti * 1.7); block.push([x, z, .42 * k]); screen.push([x, z, 1.05 * k, .5 * k, 2.6 * k]); ti++;
  }
  // 숲: 강가의 뭉게 나무를 크게 키워 들판의 뒤와 양옆에 두른다. 크기와 자리는 들쭉날쭉하고, 집 바로 뒤와 강이 흘러나오는 길은 비워 둔다. 한 덩어리로 묶어 한 번에 그린다
  { const near = [[], [], []], deep = [[], [], []], stand = []; // 깊은 숲은 그림자를 드리우지 않는다
    const shapes = []; for (let i = 0; i < 5; i++) { await rest(); shapes.push([puff(301 + i * 7, 3), puff(301 + i * 7, 2)]); }
    seed = 2718;
    for (let n = 0, tries = 0; n < 104 && tries < 9000; tries++) {
      const x = between(-31, 31), z = between(-29, 6), k = 1.5 + 2.9 * rnd() ** 1.5, wide = k * 1.1, room = between(.55, .98); if (!(z < -14.5 || abs(x) > 17.4) || riverDist(x, z) < .9 + wide) continue;
      if (!clear(x, z, 3) || CABINS.some(([cx, cz]) => hypot(x - cx, z - cz) < 3.6 + wide) || block.some(([bx, bz, r]) => hypot(x - bx, z - bz) < r + wide * .6) || stand.some(([bx, bz, r]) => hypot(x - bx, z - bz) < (r + wide) * room)) continue;
      const far = z < -19 || abs(x) > 23, y = ground(x, z) - .16 * k, turn = between(0, 6.28), tall = between(.92, 1.2), kind = shapes[floor(rnd() * 5)][far ? 1 : 0], set = g => g.scale(k, k * tall, k).rotateY(turn).translate(x, y, z), [leaf, snow, wood] = far ? deep : near;
      wood.push(set(new THREE.CylinderGeometry(.08, .12, .9, 7).translate(0, .4, 0))); leaf.push(set(kind[0].clone())); snow.push(set(kind[1].clone()));
      stand.push([x, z, wide]); block.push([x, z, .3 + k * .2]); n++; if (n % 8 === 0) await rest();
    }
    for (const [leaf, snow, wood] of [near, deep]) for (const m of [add(scene, mergeGeometries(wood), paint('#6a3a3c')), add(scene, mergeGeometries(leaf), paint('#525aa8')), add(scene, mergeGeometries(snow), paint(SNOW, { vary: .3 }))]) { m.castShadow = leaf === near[0] && m.material !== paint('#6a3a3c'); if (leaf === deep[0]) m.layers.set(FAR); } }
  seed = 99;
  await rest();
  { const lumps = [], one = new THREE.SphereGeometry(1, 14, 9); // 눈 무더기는 한 덩어리로 묶어 한 번에 그린다
    for (let i = 0; i < 300; i++) {
      const x = between(-21, 21), z = between(-13, 14), r = between(.08, .3), ry = rnd() * 3;
      if (riverDist(x, z) > .75 && !onPage(x, z) && !CABINS.some(([cx, cz]) => hypot(x - cx, z - cz) < 2.2)) lumps.push(one.clone().scale(r * 1.4, r * .7, r).rotateY(ry).translate(x, ground(x, z) + r * .1, z));
    }
    add(scene, mergeGeometries(lumps), paint(SNOW)).layers.set(FAR); }
  // 눈사람
  { const [x, z] = SNOWMAN, y = ground(x, z), g = new THREE.Group(); g.position.set(x, y - .05, z); g.rotation.y = .35; scene.add(g);
    for (const [r, h] of [[.46, .4], [.33, 1.03], [.23, 1.5]]) add(g, ball, paint(SNOW, { vary: .25 }), [0, h, 0], [0, 0, 0], r);
    for (const s of [-1, 1]) add(g, ball, paint('#2a2346'), [s * .075, 1.56, .2], [0, 0, 0], .028);
    for (const h of [.95, 1.1]) add(g, ball, paint('#2a2346'), [0, h, .325], [0, 0, 0], .03);
    add(g, new THREE.ConeGeometry(.04, .2, 10).rotateX(PI / 2), paint('#ff8a4a', { glow: '#a83a10' }), [0, 1.5, .31]);
    add(g, new THREE.TorusGeometry(.25, .055, 8, 20).rotateX(PI / 2), paint('#c4433c'), [0, 1.3, 0]);
    block.push([x, z, .5]); }

  // 크리스마스: 큰 전나무 하나와 들판의 작은 전나무들, 선물
  const lamps4 = GLOW.map(() => []), star = [], hang = (x, y, z, s = 1) => lamps4[floor(rnd() * 10) % 7 % 4].push([x, y, z, s]);
  const yule = new THREE.Group(), own4 = GLOW.map(() => []), ownStar = []; scene.add(yule); yule.position.set(FIR[0], ground(...FIR) - .04, FIR[1]); yule.scale.setScalar(TREE);
  await rest();
  for (const [h, s, x, z] of [[5.9, 7, ...FIR], ...SMALL]) {
    await rest();
    const { g, bulbs } = h > 3 ? needleFir(h, s) : fir(h, s), y = ground(x, z) - .04; block.push([x, z, h > 3 ? 3.1 : h * .2]); if (h > 3) { yule.add(g); for (const b of bulbs) own4[floor(rnd() * 10) % 7 % 4].push([...b, 1.55]); ownStar.push([0, h * 1.03, 0, h]); continue; } g.position.set(x, y, z); scene.add(g); screen.push([x, z, h * .36, 0, h * 1.1]); for (const b of bulbs) hang(b[0] + x, b[1] + y, b[2] + z, 1); star.push([x, y + h * 1.03, z, h]);
  }
  await rest();
  const homes = makeVillage({ scene, add, paint, height: ground, present, wreath, snowSlab, hang, block, screen, SNOW });
  // 전구마다 제 박자로 켜졌다 잦아들고, 가장 밝은 순간에 십자 빛이 난다
  const sparkle = { value: 0 };
  await rest();
  for (const [root, lists, star4] of [[scene, lamps4, star], [yule, own4, ownStar]]) {
    const all = lists.flatMap((l, i) => l.map(p => [...p, ...GLOW[i]])), N = all.length, phase = new Float32Array(N + star4.length).map(() => rnd());
    const beat = 'uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}';
    const bulb = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.ShaderMaterial({ uniforms: { t: sparkle },
      vertexShader: beat + 'varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}' }), N);
    const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: sparkle }, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      vertexShader: beat + 'varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}',
      fragmentShader: 'varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}' }), N + star4.length);
    const k = new THREE.Matrix4(), col = new THREE.Color();
    all.forEach(([x, y, z, s, bright, deep], i) => { bulb.setMatrixAt(i, k.makeScale(.042 * s, .048 * s, .042 * s).setPosition(x, y, z)); bulb.setColorAt(i, col.set(deep).lerp(new THREE.Color(bright), .35)); halo.setMatrixAt(i, k.makeScale(.2 * s, .2 * s, .2 * s).setPosition(x, y, z)); halo.setColorAt(i, col.set(deep)); });
    star4.forEach(([x, y, z, h], i) => { const s = .19 * h; halo.setMatrixAt(N + i, k.makeScale(s, s, s).setPosition(x, y, z)); halo.setColorAt(N + i, col.set('#ffb848')); });
    for (const m of [bulb, halo]) { m.geometry.setAttribute('ph', new THREE.InstancedBufferAttribute(phase, 1)); m.frustumCulled = false; root.add(m); }
    halo.renderOrder = 3;
  }
  await rest();
  for (const [w, h, c, b, dx, dz, a] of [[.56, .42, '#b8434a', '#f6e2c4', -1.9, 1.5, .3], [.42, .56, '#4f8572', '#f0c98a', -1.25, 1.75, -.4], [.48, .32, '#f1e4dc', '#c4433c', 1.85, 1.5, .7]]) { const g = present(w, h, c, b); g.position.set(dx, ground(FIR[0] + dx, FIR[1] + dz) - ground(...FIR) + .02, dz); g.rotation.y = a; yule.add(g); block.push([FIR[0] + dx * TREE, FIR[1] + dz * TREE, w * TREE * .75]); }

  // 눈 위에 남는 발자국. 오래된 것부터 지운다
  const PRINTS = 420, foot = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 5).scale(.058, .01, .115), paint('#b3a6dc'), PRINTS);
  const M = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), ONE = new V3(1, 1, 1), size1 = new V3(), ZERO = new V3(0, 0, 0), tmp = new V3();
  for (let i = 0; i < PRINTS; i++) foot.setMatrixAt(i, M.compose(tmp.set(0, -9, 0), Q.identity(), ZERO));
  foot.frustumCulled = false; foot.layers.set(FAR); scene.add(foot); let pi = 0;
  const lay = new THREE.Quaternion(), UP = new V3(0, 1, 0), slope = new V3();
  const print = (x, z, a, k = 1) => { // 눈의 기울기를 따라 눕힌다. 강가의 가파른 곳에는 남기지 않는다
    if (riverDist(x, z) < .26) return; const y = ground(x, z); slope.set(y - ground(x + .1, z), .1, y - ground(x, z + .1)).normalize(); lay.setFromUnitVectors(UP, slope);
    foot.setMatrixAt(pi++ % PRINTS, M.compose(tmp.set(x, y + .001, z), Q.setFromEuler(E.set(0, a, 0)).premultiply(lay), size1.setScalar(k))); foot.instanceMatrix.needsUpdate = true; };

  // 언 강: 비침과 그림자
  await rest();
  const ice = new Reflector(riverStrip(.25), {
    textureWidth: 256, textureHeight: 256, clipBias: .002,
    shader: {
      name: 'ice',
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, t: { value: 0 }, lp: { value: null }, rp: { value: new V3(0, 0, -9) }, bk: { value: 0 }, dabs: { value: null }, fbt: { value: null }, rch: { value: 3.4 }, moon: { value: null }, edge: { value: null }, wv: { value: null }, wk: { value: 0 } },
      vertexShader: 'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: ICE_FRAG,
    },
  });
  ice.rotation.x = -PI / 2; ice.material.side = THREE.DoubleSide; ice.frustumCulled = false; scene.add(ice);
  const iu = ice.material.uniforms; iu.lp.value = lamps.value; iu.bk.value = BK.value; iu.dabs.value = DABS.value; iu.fbt.value = FBT.value; iu.moon.value = MOON.value; iu.edge.value = EDGE.value; iu.wv.value = WAVE.value;
  const shade = new THREE.Mesh(riverStrip(.25), new THREE.ShadowMaterial({ color: '#15124a', opacity: .42, depthWrite: false, fog: false }));
  shade.rotation.x = -PI / 2; shade.position.y = .005; shade.receiveShadow = true; shade.frustumCulled = false; scene.add(shade);

  // 불빛의 번짐
  await rest();
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.12, 'rgba(255,170,80,.55)'); r.addColorStop(.4, 'rgba(255,120,60,.14)'); r.addColorStop(1, 'rgba(255,100,60,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glow = s => { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthWrite: false, transparent: true, fog: false })); o.scale.setScalar(s); scene.add(o); return o; };

  await rest();
  const fire = makeCampfire({ scene, add, paint, height: ground, snowSlab, glow, glowTex, block, SNOW, far: FAR }), hearths = [...homes, fire];

  await rest(); await settleScene(scene, rest);

  /* 두고 간 소원: 붓칠한 종이등과 선물 상자. 불빛은 화면 가까이 있는 것부터 눈과 얼음을 비춘다 */
  await rest();
  const WISHES = 60, SLOTS = 8, things = { lamp: crowd(scene, paperLamp(), WISHES), gift: crowd(scene, wishBox(), WISHES) };
  const aura = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { map: { value: glowTex } }, transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}',
    fragmentShader: 'uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}' }), WISHES);
  aura.frustumCulled = false; aura.renderOrder = 3; aura.count = 0; scene.add(aura);
  // 공중에 뜬 등불 바로 아래 눈밭에 고이는 빛
  const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { map: { value: glowTex } },
    vertexShader: 'varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}',
    fragmentShader: 'uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}' }), WISHES);
  pool.frustumCulled = false; pool.renderOrder = 2; pool.count = 0; pool.layers.set(FAR); scene.add(pool); // 얼음에는 비치지 않는다
  // 발밑의 옅은 그늘. 사람이 얼음에서 떠 보이지 않게 한다
  const under = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
    uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}',
    blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }));
  under.renderOrder = 2; scene.add(under);

  await rest();
  const person = makePerson({ add, ball, capsule, paint }, false, myLook()); person.root.scale.setScalar(1.06); scene.add(person.root);
  const lanternGlow = glow(1.25);
  // 루돌프와 사슴들. 강가를 피해 눈밭으로만 다닌다. 새끼는 어미를 따라다닌다
  const herd = [], roam = d => (x, z, gap) => riverDist(x, z) > .35 && abs(x) < FIELD.x && abs(z) < FIELD.z && !block.some(([bx, bz, r]) => hypot(x - bx, z - bz) < r + gap)
    && ![...wishes, ...herd].some(w => { if (w === d()) return false; const l = hypot(x - w.x, z - w.z); return l < (w.size ? .95 : .55) && l < hypot(d().x - w.x, d().z - w.z); }); // 놓인 불빛도 밟지 않는다
  for (const [i, o] of [{ at: wider([-.4, -2.3, .9]), red: true, horn: 1 }, { at: wider([-3.1, .9, 1.7]), size: .9 }, { at: wider([-4.2, 1.3, 2.4]), size: .62, lead: 1 }, { at: wider([6.6, 5.2, -1.2]), size: 1.06, horn: 1, coat: '#b97c5c' }, { at: wider([8.8, 5.7, -2]), size: .92, coat: '#d6a077' }, { at: wider([8.2, 6.6, -2.4]), size: .6, lead: 4, coat: '#dba982' }].entries()) {
    await rest(); const d = makeDeer({ add, paint, scene, glow, tag: i + 2, own: DEER[i], height: surface, free: roam(() => d), ...o, lead: o.lead && herd[o.lead] }); herd.push(d);
  }
  for (const o of [{ kind: 'rabbit', fur: '#a9785f', at: wider([6, 5.6, -2]) }, { kind: 'rabbit', fur: '#e0bd9a', at: wider([6.9, 4.4, -1.2]), scale: .9 }, { kind: 'rabbit', fur: '#8d82ad', at: wider([-7.6, 3.6, 1]), scale: 1.05 }, { kind: 'fox', fur: '#dc7a3e', at: wider([-.6, -6.3, .4]), scale: 1.1 }]) {
    await rest(); const i = herd.length, d = makeCritter({ add, paint, scene, tag: i + 2, own: DEER[i], height: surface, free: roam(() => d), ...o }); herd.push(d);
  }
  const deer = herd[0];
  // 목도리
  const SCARF = 9, BEADS = 40, scarf = Array.from({ length: SCARF }, (_, i) => new V3(START[0], ground(...START) + 1.4 - i * .07, START[1]));
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), paint('#f6ead8', { own: true }), BEADS); beads.castShadow = true; beads.frustumCulled = false; scene.add(beads);
  // 눈과 날에서 튀는 얼음 가루
  seed = 5;
  const white = new THREE.MeshBasicMaterial({ color: '#fff4e6', fog: false, depthWrite: false });
  await rest();
  const flakes = Array.from({ length: 600 }, () => [between(-11, 11), between(0, 11), between(-11, 11), .014 + .034 * rnd() ** 2.2, between(.45, .95), between(0, 6)]);
  const flakeMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), white, flakes.length); flakeMesh.frustumCulled = false; flakeMesh.layers.set(FAR); scene.add(flakeMesh);
  const dust = Array.from({ length: 60 }, () => ({ p: new V3(0, -9, 0), v: new V3(), life: 0 })); let di = 0;
  const dustMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), new THREE.MeshBasicMaterial({ color: '#e9e2ff', fog: false }), dust.length); dustMesh.frustumCulled = false; scene.add(dustMesh);

  /* 밑그림: 앞뒤 흐림. 알파에는 사람 표시를 남긴다 */
  const camera = new THREE.PerspectiveCamera(27, 1, 1, 90); camera.layers.enable(FAR); ice.getReflectionCamera(camera).layers.set(0);
  const post = new THREE.ShaderMaterial({
    depthTest: false,
    uniforms: { a: { value: null }, d: { value: null }, bl: { value: null }, bs: { value: 1 }, px: { value: new THREE.Vector2() }, f: { value: 33 }, size: { value: new THREE.Vector2() }, fbt: FBT },
    vertexShader: FULL_QUAD,
    fragmentShader: 'uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;' + NOISE + `
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`,
  });
  const postScene = new THREE.Scene(), postCam = new THREE.Camera();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false; postScene.add(quad);

  /* 붓질: 회고 시안에서 가져와, 매 순간 바뀌는 장면에 맞게 고쳤다.
     배경의 붓 자국은 빙판의 한 점에, 사람의 붓 자국은 사람에게 묶어 두어 서로 끌려다니지 않는다 */
  const half = opt => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, ...opt });
  const T0 = half(), T1 = half(), T2 = half(), T3 = half(), F0 = half(), F1 = half(), color0 = half({ type: THREE.UnsignedByteType }), flow0 = half({ minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const marks = half({ minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), hair = half({ type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); post.uniforms.bl.value = T3.texture;
  let flowNow = F0, flowOld = F1;
  const full = (frag, uniforms, defines = {}) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines, uniforms, vertexShader: FULL_QUAD, fragmentShader: frag });
  const pass = (mat, to) => { quad.material = mat; renderer.setRenderTarget(to); renderer.render(postScene, postCam); };
  const LOOK = { value: BRUSH.look };
  // 앞뒤 흐림은 절반 크기로 계산하고(a는 흐린 정도), 초점이 맞은 곳은 원래 그림을 그대로 쓴다
  const soften = full('uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;' + `
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`, { a: post.uniforms.a, d: post.uniforms.d, px: post.uniforms.px, f: post.uniforms.f, bs: post.uniforms.bs }, { BLUR: 18 });
  const U = { a: { value: T0.texture }, d: post.uniforms.d, px: post.uniforms.px, size: post.uniforms.size, f: post.uniforms.f, bs: post.uniforms.bs, m: { value: null }, look: LOOK, fbt: FBT };
  const HEAD = 'uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;' + NOISE + `
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `;
  const tensor = full(HEAD + `float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`, U);
  const spread = full(HEAD + 'uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}', { ...U, dir: { value: new THREE.Vector2() } });
  // 붓이 눕는 방향은 앞 순간의 방향을 이어받아 천천히 돌아간다. 화면이 옆으로 움직인 만큼 옮겨서 읽는다
  const settleFlow = full('uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}', { m: U.m, old: { value: null }, shift: { value: new THREE.Vector2() }, k: { value: 1 } });
  const FLOW = `vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`;
  // 붓 자국 단위로 고른 색(rgb)과 사람 표시(a)
  const oil = full(HEAD + 'void main(){' + FLOW + ` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`, U, { TAPS: 2 });
  const flowMat = full(HEAD + 'void main(){' + FLOW + ' gl_FragColor=vec4(e,R,1.);}', U); // 붓이 누운 방향(xy)과 굵기(z)
  const gritData = new Uint8Array(65536); seed = 19; for (let i = 0; i < 65536; i++) gritData[i] = rnd() * 256;
  const grit = new THREE.DataTexture(gritData, 256, 256, THREE.RedFormat); grit.wrapS = grit.wrapT = THREE.RepeatWrapping; grit.magFilter = grit.minFilter = THREE.LinearFilter; grit.needsUpdate = true;
  // 화면 전체를 덮은 붓 자국. 자국마다 제 수명이 있어, 다하면 자리와 각도와 색을 바꿔 새로 긋는다.
  // b는 칠이 진행된 시간, k는 자국 사이의 차이, ice와 body는 붓 자국을 묶어 둔 점의 화면 위치
  const LV = { c0: { value: color0.texture }, f0: { value: flow0.texture }, b: { value: 3 }, k: { value: BRUSH.power }, gr: { value: BRUSH.stroke }, ice: { value: new THREE.Vector2() }, body: { value: new THREE.Vector2() }, size: U.size, px: U.px, tx: { value: new THREE.Vector2() }, grit: { value: grit }, look: LOOK, fbt: FBT, st: { value: marks.texture }, fr: { value: hair.texture }, ice0: { value: new THREE.Vector2() }, body0: { value: new THREE.Vector2() }, ice1: { value: new THREE.Vector2() }, body1: { value: new THREE.Vector2() } };
  const LIVE = 'uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;' + NOISE + `
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`;
  // 자국마다 다른 자리(xy), 색(z), 밝기(w)를 작은 그림에 담아 둔다
  const stroke = full(LIVE + `
 vec4 S=vec4(0.);float Sw=0.,Se=0.;
 // 한 층의 붓 자국: 가장 최근에 그은 자국이 위에 온다
 void layer(vec2 P,vec2 at,vec4 here,float cell,float id,float pow_){vec2 g=floor(P/cell);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 q=g+vec2(x,y);float h=h21(q*.731+id*17.3+3.1),T=b*(.8+.4*h21(q+id*5.+61.))+h*9.,n=floor(T),f=T-n;
   vec2 r=vec2(h21(q+n*7.13+id),h21(q.yx+n*3.71+id+29.));float a1=h21(q+n*5.37+id+71.),a2=h21(q.yx+n*2.93+id+113.);
   vec2 c=(q+.5+(r-.5)*.62)*cell,d=P-c;if(dot(d,d)>cell*cell*1.7)continue; // 닿지 않는 자국은 일찍 건너뛴다
   vec2 cu=clamp((c+at)*px,0.,1.),e=normalize(texture2D(f0,cu).xy+1e-5);float an=(a1-.5)*.8,cs=cos(an),sn=sin(an);e=vec2(e.x*cs-e.y*sn,e.x*sn+e.y*cs);
   vec2 l=vec2(dot(d,e),dot(d,vec2(-e.y,e.x)))/cell;float len=1.02,wid=.36+.12*a2,rag=(gn(vec2(l.y*46.+a1*200.,l.x*7.+a2*90.))-.5)*.5;
   float grow=mix(-len,len*1.25,min(1.,f/gr)),cov=smoothstep(1.02,.86,abs(l.y)/wid+rag*.35+pow(abs(l.x)/len,4.)*.6)*smoothstep(0.,.14,grow-l.x+rag*.3);
   if(cov<=0.)continue;
   cov*=smoothstep(.24,.09,distance(here,texture2D(c0,cu)));    // 다른 사물이나 사람 위로는 넘어가지 않는다
   float w=cov*exp(-f*12.)*pow_;S+=vec4(r-.5,a1-.5,a2-.5)*w;Sw+=w;Se=max(Se,cov);}}
 void main(){vec4 here=texture2D(c0,v);float me=step(here.a,.5),cell=mix(1.,.5,me);vec2 at=mix(ice,body,me),P=v*size-at;
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`, LV);
  const fur = full(LIVE + `
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`, LV);
  // 붓 자국과 털 자국은 그려 둔 뒤에 화면이 움직인 만큼 옮겨서 읽는다
  const live = full(LIVE + `
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x),w=v+(mix(ice0,body0,me)-at)*px,w1=v+(mix(ice1,body1,me)-at)*px;
 vec4 D=texture2D(st,w);float on=k*look*mix(1.,.6,me);
 vec2 u=v+D.xy*4.2*on*px;vec3 o=texture2D(c0,u).rgb;           // 자국마다 밑그림을 조금 다르게 옮겨 그린다
 // 초점이 맞은 인물과 가까운 사물의 윤곽을 또렷하게 한다. 둘레의 밝기를 넘지 않게 해 흰 테가 생기지 않는다
 {vec3 A=texture2D(c0,u+vec2(tx.x,0.)).rgb,B=texture2D(c0,u-vec2(tx.x,0.)).rgb,C=texture2D(c0,u+vec2(0.,tx.y)).rgb,E=texture2D(c0,u-vec2(0.,tx.y)).rgb;
 vec3 lo=min(o,min(min(A,B),min(C,E))),hi=max(o,max(max(A,B),max(C,E)));
 o=clamp(o+(o*4.-A-B-C-E)*.24*(1.-smoothstep(2.3,3.5,F.z/max(look,.01))),lo-.025,hi+.025);}
 vec2 h=texture2D(fr,w1).xy*vec2(1.5,1.)-vec2(.25,.5);
 float l=dot(o,vec3(.3,.55,.15)),rel=mix(.45,1.35,smoothstep(.3,.65,fb(P*.022)))*h.y*sign(dot(n,vec2(-.6,.8)))*mix(1.,.6,me);
 o*=1.+(h.x-.5)*.151*look;o+=rel*.366*look*(.35+.65*l);
 o*=1.+D.w*.34*on+D.z*on*vec3(.12,-.045,-.05);                  // 자국마다 밝기와 색이 조금씩 다르다
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`, LV);
  function sizeBrush(w, h, q) {
    const a = max(1, floor(w * SHARP.pic)), b = max(1, floor(h * SHARP.pic));
    for (const t of [T0, color0, flow0]) t.setSize(a, b);
    T3.setSize(max(1, a >> 1), max(1, b >> 1)); for (const t of [T1, T2, F0, F1]) t.setSize(max(1, a >> 2), max(1, b >> 2)); // 붓이 눕는 방향은 넓게 뭉갠 값이라 작게 구해도 같다
    if (soften.defines.BLUR !== q.blur) { soften.defines.BLUR = q.blur; soften.needsUpdate = true; }
    LV.tx.value.set(1 / a, 1 / b); hair.setSize(w, h); marks.setSize(max(1, floor(W * q.marks)), max(1, floor(HH * q.marks)));
  }
  const onScreen = (p, out) => { p.project(camera); return out.set((p.x * .5 + .5) * W, (p.y * .5 + .5) * HH); }, spot = new V3(), was = new THREE.Vector2();
  const pin = new V3(START[0], 0, START[1] - 3), pinned = new THREE.Vector2(), carry = new THREE.Vector2(), before = new THREE.Vector2();
  let held = 0, lean = 0, tick = 0, slept = false, out = null; // out: 계절을 바꾸는 동안 화면 대신 그릴 곳
  // 색은 매번 칠하고, 손으로 그린 애니메이션처럼 천천히 바뀌는 붓의 방향, 붓 자국, 털 자국은 세 장에 하나씩 번갈아 새로 그린다
  function brush(dt, first) {
    const all = first || !dt, turn = tick++ % 3; held += dt; lean += dt;
    onScreen(spot.copy(pin), pinned);
    if (hypot(pin.x - cen.x, pin.z - cen.z) > 7) { before.copy(pinned); pin.set(cen.x, 0, cen.z - 1.5); onScreen(spot.copy(pin), pinned); carry.add(before).sub(pinned); }
    LV.ice.value.copy(pinned).add(carry); onScreen(spot.set(me.x, me.y + .8, me.z), LV.body.value);
    pass(soften, T3); pass(post, T0);
    if (all || turn === 0) {
      pass(tensor, T1);
      U.m.value = T1.texture; spread.uniforms.dir.value.set(1, 0); pass(spread, T2);
      U.m.value = T2.texture; spread.uniforms.dir.value.set(0, 1); pass(spread, T1);
      U.m.value = T1.texture; const s = settleFlow.uniforms; s.old.value = flowOld.texture; s.k.value = first ? 1 : 1 - exp(-lean * 5); s.shift.value.set((LV.ice.value.x - was.x) / W, (LV.ice.value.y - was.y) / HH);
      pass(settleFlow, flowNow); [flowNow, flowOld] = [flowOld, flowNow]; was.copy(LV.ice.value); lean = 0;
      U.m.value = flowOld.texture; pass(flowMat, flow0);
    }
    U.m.value = flowOld.texture; pass(oil, color0); U.m.value = null;
    if (all || turn === 1) { LV.b.value += held / BRUSH.period; held = 0; LV.ice0.value.copy(LV.ice.value); LV.body0.value.copy(LV.body.value); pass(stroke, marks); }
    if (all || turn === 2) { LV.ice1.value.copy(LV.ice.value); LV.body1.value.copy(LV.body.value); pass(fur, hair); }
    pass(live, out);
  }

  // 화면의 한 부분(0~1)이 어떤 색인지 읽는다. 그래픽 카드를 기다리지 않게 작은 그림에 옮겨 두고 준비되면 받는다
  const swatch = new THREE.WebGLRenderTarget(8, 2, { depthBuffer: false }), peek = full('uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}', { c: { value: color0.texture }, r: { value: new THREE.Vector4() } }), seen = new Uint8Array(64);
  const colorAt = async (x, y, w, h) => { peek.uniforms.r.value.set(x, y, w, h); pass(peek, swatch); renderer.setRenderTarget(null); await renderer.readRenderTargetPixelsAsync(swatch, 0, 0, 8, 2, seen); return seen; };

  // 큰 트리의 별과 사람이 함께 들어오는 구도: 별은 화면의 up 높이에, 사람은 down 높이에 온다(가운데가 0, 위 끝이 1)
  const overview = (up, down) => {
    const c = cos(pitch), n = sin(pitch), at = (y, z) => { const v = y * c - z * n, d = 33 - (y * n + z * c); return [v, d]; };
    const top = [ground(...FIR) + 6.35 * TREE, FIR[1]], low = [me.y, max(me.z, 1.5)]; let z = 0, size = 22;
    for (let i = 0; i < 12; i++) { // 멀고 가까움에 따라 크기가 달라지므로 몇 번 맞춘다
      const p = ([y, zz]) => { const [v, d] = at(y - .4, zz - z); return v / d * 66 / size; }, a = p(top), b = p(low); size *= (a - b) / (up - down); size = max(16, min(40, size)); z -= ((p(top) + p(low)) / 2 - (up + down) / 2) * size / 2 / n;
    }
    const x = mix(FIR[0], me.x, .5); return { x, z: z + 1.4, size: max(size, (max(abs(me.x - x), abs(FIR[0] - x) + 1.6) + 1.9 + .45 * max(0, abs(FIR[0] - x) - 6)) * 2 / camera.aspect) };
  };
  let intro = still() ? 0 : 1, seek = null, photo = null, hurry = false, shut = false; // 처음에는 트리 전체를 보여 주고 천천히 사람에게 다가간다
  let target, tall = 18, shift = null, wide = false, pitch = .66, follow = .1, level = 0, W = 0, HH = 0;
  // 노치, 상단 표시줄, 홈 표시줄이 가리는 크기: 위, 오른쪽, 아래, 왼쪽(px)
  const covered = () => { const c = getComputedStyle(document.documentElement); return [c.scrollPaddingTop, c.scrollPaddingRight, c.scrollPaddingBottom, c.scrollPaddingLeft].map(v => parseFloat(v) || 0); };
  let hidden = [0, 0, 0, 0];
  function resize(to = level) {
    level = to;
    hidden = covered();
    W = photo ? 540 : max(1, canvas.clientWidth); HH = photo ? 960 : max(1, canvas.clientHeight);
    const q = QUALITY[level], dpr = photo ? 2 : opt.dpr || min(SHARP.dpr, max(1, devicePixelRatio || 1));
    // 아주 큰 창에서는 총 픽셀 수를 묶어 둔다
    const pr = min(dpr, sqrt(2.6e6 / (W * HH)));
    const w = max(1, floor(W * pr)), h = max(1, floor(HH * pr));
    if (canvas.width !== w || canvas.height !== h) renderer.setDrawingBufferSize(W, HH, pr); // 크기가 그대로면 건드리지 않는다. 다시 정하면 화면이 한 번 지워진다
    const tw = max(1, floor(w * SHARP.pic)), th = max(1, floor(h * SHARP.pic));
    const same = !slept && target && target.width === tw && target.height === th && target.samples === q.edge; slept = false;
    if (!same) { if (target) { target.depthTexture.dispose(); target.dispose(); }
      target = new THREE.WebGLRenderTarget(tw, th, { type: THREE.HalfFloatType, samples: q.edge, depthTexture: new THREE.DepthTexture(tw, th) }); }
    ice.getRenderTarget().setSize(max(1, floor(w * q.mirror)), max(1, floor(h * q.mirror)));
    post.uniforms.a.value = target.texture; post.uniforms.d.value = target.depthTexture;
    post.uniforms.px.value.set(1 / W, 1 / HH); post.uniforms.size.value.set(W, HH);
    sizeBrush(w, h, q);
    camera.aspect = W / HH;
    // 카메라는 사람을 따라간다. 가로 화면은 조금 더 가까이, 세로 화면은 들판이 넓게 보이게
    wide = camera.aspect > 1.15;
    const high = wide ? 10 : 12 * max(1, .6 / camera.aspect);
    pitch = wide ? .6 : .66; shift = null; camera.clearViewOffset();
    tall = high;
    post.uniforms.bs.value = max(.55, min(1, HH / high / 85)); // 작은 화면에서는 흐림과 붓의 크기도 같은 비율로 줄이고, 초점이 맞는 깊이를 넓힌다
    if (!same) fresh = true; stir = true;
  }

  // 가만히 서 있을 때 바라보는 것: 큰 전나무, 두고 온 불빛, 난간 너머의 작은 나무들
  // 떠다니는 것: 공중에서 반짝이는 얼음 가루, 눈밭 위로 낮게 흐르는 눈
  const specksOn = makeParticles(scene, { LAMP, LAMPS, lamps, ambient: [
    { n: 170, shape: 'star', move: 'hover', color: ['#ffffff', '#ffe6f0', '#cfe0ff'], light: 1.5, size: [.12, .22], at: () => [among(-14, 14), among(.3, 3.4), among(-10, 8)], vel: () => [among(.2, .5), among(.2, .5), among(.2, .5), .3] },
    { n: 90, shape: 'dot', move: 'drift', color: ['#ffffff', '#e6ddff'], size: [.02, .036], vel: () => [among(1, 2), among(-.06, .04), 0, among(.7, 1.3)] },
  ] }); let beatOf = 0, out_ = false;
  const dim = dimmer(scene);
  // 가까이 있는 나무와 전나무, 두고 온 불빛을 둘러본다
  const gaze = makeGaze(() => [{ x: fire.x, z: fire.z, y: fire.lamp.y, big: 7 }, { x: FIR[0], z: FIR[1], y: 5.5, big: 12 }, ...wishes.map(w => ({ x: w.x, z: w.z, y: w.y + .2 + w.up })), ...herd.map(d => ({ x: d.x, z: d.z, y: d.y + 1.1 * d.size, big: 7 })),
    ...block.filter(([x, z]) => hypot(x - me.x, z - me.z) < 9).map(([x, z]) => ({ x, z, y: ground(x, z) + 1, big: 9 }))]);

  /* ---------- 걷기와 미끄러지기 ---------- */
  const me = { x: START[0], z: START[1], y: ground(...START), vx: 0, vz: 0, a: PI, yaw: 0, ph: 0, spin: 0, spinV: 0, spinT: 0, give: 0, path: [], ice: 0, drop: false, run: false, runK: 0, fall: 0, wasIce: false, glide: false, careK: 0, skid: 0, skidK: 0, foot: 0, next: 1, hurry: 0, hurryK: 0, dash: 0, doom: false, nerve: 1, best: 99, stuck: 0, tries: 0, cap: 0, ax: 0, az: 0, turn: 0 };
  let time = 2, fresh = true, moving = 1, stir = true, dropNext = false, dropped = null;
  const SKY = new V3(0, 1, 0), wishes = [], slots = Array.from({ length: SLOTS }, () => ({ w: null, k: 0 }));
  const put = (id, kind, x, z, born) => { // 트리 가지와 선물 뒤에 숨지 않게 앞으로 옮겨 놓는다
    const tx = x - FIR[0], tz = z - FIR[1], far = hypot(tx, tz); if (far < 3.8 && far > .01) { x = FIR[0] + tx / far * 3.8; z = FIR[1] + tz / far * 3.8; }
    for (const [sx, sz, w, from, to] of screen) { const back = sz - z, off = x - sx; if (back > from && back < to && abs(off) < w) x = sx + (off < 0 ? -w : w); }
    [x, z] = keepIn(x, z, .15); const w = { id, kind, x, z, y: surface(x, z), turn: (x * 7.3 + z * 3.1) % .9, born, mark: -9, lit: born < 0, up: 0 };
    if (kind !== 'gift') { const n = abs(sin(x * 12.9 + z * 78.2) * 437.5) % 1, e = .3; w.tall = 1.5 + .45 * n; w.beat = n * 6.283; w.lean = new THREE.Quaternion().setFromUnitVectors(SKY, new V3(surface(x - e, z) - surface(x + e, z), 2 * e, surface(x, z - e) - surface(x, z + e)).normalize()); } // 등불은 저마다 다른 높이에 뜬다
    wishes.push(w); stir = true; return w; };
  // 저장된 소원과 장면의 물건을 맞춘다. 방금 내려놓은 것은 아직 이름이 없다가 여기서 제 소원을 만난다
  const show = list => {
    for (let i = wishes.length - 1; i >= 0; i--) if (wishes[i].id != null && !list.some(w => w.id === wishes[i].id)) wishes.splice(i, 1);
    for (const w of list.slice(-WISHES + 1)) {
      if (wishes.some(o => o.id === w.id)) continue;
      const just = wishes.find(o => o.id == null && hypot(o.x - w.x, o.z - w.z) < .02); if (just) just.id = w.id; else put(w.id, w.kind, w.x, w.z, w.fresh ? time : -9);
    }
    for (const s of slots) if (s.w && !wishes.includes(s.w)) { s.w = null; s.k = 0; }
    stir = true; if (still()) { time += 2; draw(.03); }
  };
  // 들판 안에 두고, 나무와 눈사람은 비켜 간다
  const keepIn = (x, z, gap = .25) => {
    [x, z] = clampField(x, z);
    for (const [bx, bz, r] of block) { const dx = x - bx, dz = z - bz, d = hypot(dx, dz), R = r + gap; if (d < R) { const k = d > 1e-4 ? R / d : 1; x = bx + (d > 1e-4 ? dx : R) * k; z = bz + (d > 1e-4 ? dz : 0) * k; } }
    return [x, z];
  };
  // 길 찾기: 들판을 촘촘한 칸으로 나누어 집과 나무와 소품을 돌아가는 가장 짧은 길을 찾고, 곧게 갈 수 있는 곳은 곧게 편다
  const CELL = .24, NX = floor(FIELD.x * 2 / CELL) + 1, NZ = floor(FIELD.z * 2 / CELL) + 1, spotOf = i => [i % NX * CELL - FIELD.x, floor(i / NX) * CELL - FIELD.z];
  const open = (x, z, gap = .27) => abs(x) <= FIELD.x && abs(z) <= FIELD.z && !block.some(([bx, bz, r]) => hypot(x - bx, z - bz) < r + gap), cells = Array.from({ length: NX * NZ }, (_, i) => open(...spotOf(i)));
  { const main = new Uint8Array(cells.length), at = [floor((START[1] + FIELD.z) / CELL) * NX + floor((START[0] + FIELD.x) / CELL)]; main[at[0]] = 1; // 나무 사이에 갇힌 칸은 길에서 뺀다
    while (at.length) { const i = at.pop(), x = i % NX; for (const j of [x && i - 1, x < NX - 1 && i + 1, i - NX, i + NX]) if (j !== false && cells[j] && !main[j]) { main[j] = 1; at.push(j); } }
    main.forEach((v, i) => { cells[i] = !!v; }); }
  const straight = (a, b) => !block.some(([bx, bz, r]) => { const dx = b[0] - a[0], dz = b[1] - a[1], k = max(0, min(1, ((bx - a[0]) * dx + (bz - a[1]) * dz) / (dx * dx + dz * dz || 1))); return hypot(a[0] + dx * k - bx, a[1] + dz * k - bz) < r + .27; });
  const closest = (x, z, ok) => { let best = -1, l = 1e9; for (let i = 0; i < cells.length; i++) if (ok(i)) { const [a, b] = spotOf(i), d = hypot(a - x, b - z); if (d < l) { l = d; best = i; } } return best; };
  const route = (x, z, from = [me.x, me.z]) => {
    if (open(x, z, .27) && straight(from, [x, z])) return [[x, z]];
    const first = closest(...from, i => cells[i]), cost = new Float32Array(cells.length).fill(1e9), prev = new Int32Array(cells.length).fill(-1), rings = [[first]]; cost[first] = 0; // 가까운 칸부터 차례로 넓혀 간다
    for (let q = 0; q < rings.length; q++) for (const i of rings[q] || []) {
      if (floor(cost[i] * 2) !== q) continue; const cx = i % NX, cz = floor(i / NX);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const X = cx + a, Z = cz + b, j = Z * NX + X; if (X < 0 || Z < 0 || X >= NX || Z >= NZ || !cells[j]) continue; const c = cost[i] + (a && b ? 1.414 : 1); if (c < cost[j] - 1e-3) { cost[j] = c; prev[j] = i; (rings[floor(c * 2)] ||= []).push(j); } }
    }
    const end = closest(x, z, i => cost[i] < 1e9), way = []; for (let i = end; i >= 0; i = prev[i]) way.unshift(spotOf(i)); if (open(x, z, .27) && straight(way.at(-1), [x, z])) way.push([x, z]);
    const out = []; let at = from; for (let i = 0; i < way.length;) { let j = way.length - 1; while (j > i && !straight(at, way[j])) j--; out.push(at = way[j]); i = j + 1; } return out;
  };
  const goTo = (x, z, ring = true) => {
    [x, z] = keepIn(x, z, .45);
    me.a = wrap(me.a + me.spin); me.spin = me.spinV = 0;
    me.run = hypot(x - me.x, z - me.z) > MOVE.far; // 멀리 누르면 달려간다
    me.path = route(x, z); me.best = 99; me.stuck = me.tries = 0; me.drop = dropNext; dropNext = false;
    if (ring && riverDist(x, z) < 0) iu.rp.value.set(x, z, time);
  };
  let holding = 'lamp';
  const spray = (n, x, z, dx, dz) => {
    for (let i = 0; i < n; i++) {
      const o = dust[di++ % dust.length];
      o.p.set(x, me.y + .03, z); o.v.set(dx + (Math.random() - .5) * .7, .35 + Math.random() * .7, dz + (Math.random() - .5) * .7); o.life = .5 + Math.random() * .3;
    }
  };
  const drop = () => { // 사람에게 가리지 않게, 비스듬히 앞쪽 가운데 보는 이에게 가까운 쪽에 둔다
    const s = sin(me.a), c = cos(me.a), k = s >= -.2 ? 1 : -1, w = put(null, holding, me.x + s * .28 - c * k * .46, me.z + c * .28 + s * k * .46, time); dropped = { x: w.x, z: w.z }; deer.visit(w.x, w.z, me); for (const d of herd) if (d !== deer) d.notice(w.x, w.z); };
  const arrive = () => { // 소원을 둘 때만 멈춰서 불빛을 내려놓는다. 얼음 위라면 한 바퀴 미끄러지듯 돈 뒤에
    if (!me.drop) return; holding = me.drop; me.drop = false;
    if (riverDist(me.x, me.z) < -.1) { me.spinV = me.yaw >= 0 ? 1 : -1; me.spinT = 0; me.spin = 0; spray(8, me.x, me.z, me.vx * .6, me.vz * .6); }
    else { me.give = GIVE; drop(); }
  };

  function step(dt) {
    const onIce = riverDist(me.x, me.z) < -.1; me.ice += ((onIce ? 1 : 0) - me.ice) * min(1, dt * 5);
    let wx = 0, wz = 0;
    if (me.path.length && !me.spinV && !me.give && !me.fall) {
      const [tx, tz] = me.path[0], dx = tx - me.x, dz = tz - me.z, dist = hypot(dx, dz), last = me.path.length === 1, speed = hypot(me.vx, me.vz);
      if (dist < (last ? (onIce ? .4 : .12) : straight([me.x, me.z], me.path[1]) ? max(onIce ? .8 : .3, speed * .34) : .3) && (!last || !onIce || speed < .4)) { me.path.shift(); me.best = 99; me.stuck = 0; if (last) arrive(); }
      else { const cap = onIce ? (me.glide ? max(MOVE.top, speed) : me.hurry ? MOVE.rush : MOVE.careful) : me.cap += ((me.run ? MOVE.run : MOVE.walk) - me.cap) * min(1, dt * 3.2), v = last ? min(cap, onIce ? .15 + dist * .5 : .16 + dist * 1.55) : cap; wx = dx / dist * v; wz = dz / dist * v; }
      // 미끄러지다 무언가에 걸리면 길을 다시 찾고, 그래도 안 되면 그 자리를 도착한 곳으로 삼는다
      if (me.path.length) { const left = hypot(me.path[0][0] - me.x, me.path[0][1] - me.z); if (left < me.best - .05) { me.best = left; me.stuck = 0; } else if ((me.stuck += dt) > 1.2) { me.stuck = 0; me.best = 99; if (++me.tries > 6) { me.path = []; arrive(); } else me.path = route(...me.path.at(-1)); } }
      if (guests.all.length) [wx, wz] = around(wx, wz);
    } else me.stuck = 0;
    if (!me.path.length || onIce) me.cap = min(MOVE.run, hypot(me.vx, me.vz)); // 걷기와 달리기는 지금 빠르기에서부터 이어진다
    me.hurry = me.fall ? 0 : max(0, me.hurry - dt); me.hurryK += ((onIce && me.hurry ? 1 : 0) - me.hurryK) * min(1, dt * 6);
    me.glide = onIce && (!me.hurry || me.fall > 0) && (me.run || hypot(me.vx, me.vz) > MOVE.glide || me.fall > 0);
    if (onIce && !me.fall && !me.spinV && !me.give) { // 빠를수록 넘어지기 쉽다. 달려서 얼음에 들어서면 자주 넘어진다. 방향을 꺾는 것만으로는 넘어지지 않는다
      const sp = hypot(me.vx, me.vz);
      const risk = (!me.wasIce && sp > 4 ? 40 : 0) + max(0, sp - 2.4) * .1;
      if (Math.random() < risk * dt) { me.fall = 1e-4; me.glide = true; spray(14, me.x, me.z, me.vx * .5, me.vz * .5); }
    }
    // 미끄덩: 얼음을 조금 걷다 보면 내디딘 발이 앞으로 쭉 밀린다. 팔을 허우적대며 균형을 잡고, 여덟 번에 한 번은 끝내 엉덩방아를 찧는다
    if (onIce && !me.wasIce) me.next = .8 + Math.random() * .9;
    if (me.skid) {
      const was = me.skid; me.skid += dt; if (me.skid > MOVE.skid) me.skid = 0;
      else if (was < .42 && me.skid >= .42 && onIce && !me.spinV && !me.fall && (me.doom || Math.random() < 1 / 8)) { me.fall = 1e-4; me.glide = true; me.doom = false; spray(12, me.x, me.z, me.vx * .5, me.vz * .5); }
      const push = 1 + .5 * smooth(.3, 0, me.skid) - .75 * smooth(.3, .6, me.skid) * smooth(1.25, .85, me.skid); if (me.skid && !me.glide) { wx *= push; wz *= push; } // 확 나갔다가 멈칫하고 다시 걷는다
    } else if (onIce && !me.fall && !me.spinV && !me.give && me.path.length && !me.hurry) {
      const sp = hypot(me.vx, me.vz), end = me.path.at(-1), n = floor(me.ph / PI); me.next -= sp * dt;
      if (me.next < 0 && sp > .55 && hypot(end[0] - me.x, end[1] - me.z) > 1.4 && (me.glide || n !== beatOf)) { // 걸을 때는 발이 닿는 순간에
        me.skid = 1e-4; me.next = 2.8 + Math.random() * 2.4; me.foot = n % 2 ? 1 : 0; if (!me.glide) { me.vx *= 1.4; me.vz *= 1.4; }
        const f = me.foot ? 1 : -1; spray(9, me.x + sin(me.a) * .3 + cos(me.a) * .09 * f, me.z + cos(me.a) * .3 - sin(me.a) * .09 * f, me.vx * .9, me.vz * .9);
      }
    }
    // 화면을 연달아 누르면 얼음 위에서도 서두른다. 1초쯤 종종거리다가 발이 밀려 반드시 넘어진다
    me.dash = onIce && me.hurry && !me.fall && hypot(me.vx, me.vz) > 1.3 ? me.dash + dt : 0;
    if (me.dash > me.nerve && !me.skid && !me.spinV && !me.give) { me.skid = 1e-4; me.doom = true; me.dash = 0; me.nerve = .8 + Math.random() * .8; me.foot = floor(me.ph / PI) % 2 ? 1 : 0; spray(10, me.x, me.z, me.vx * .8, me.vz * .8); }
    if (!me.skid) me.doom = false;
    me.skidK = smooth(0, .15, me.skid) * smooth(.84, .42, me.skid);
    if (onIce && !me.glide) { const k = 1 - exp(-dt * 2.6); me.vx += (wx - me.vx) * k; me.vz += (wz - me.vz) * k; } // 조심조심: 짧은 걸음으로 천천히
    else if (onIce) { // 얼음 위: 발로 살짝살짝 밀어 방향만 잡고, 나머지는 미끄러진다
      const ax = wx - me.vx, az = wz - me.vz, l = hypot(ax, az), k = me.path.length && !me.spinV && !me.fall ? min(l, MOVE.push * dt) : 0;
      if (l > 1e-4) { me.vx += ax / l * k; me.vz += az / l * k; }
      const f = exp(-dt * (me.fall ? .9 : MOVE.slip)); me.vx *= f; me.vz *= f;
    } else { // 눈 위: 힘이 서서히 실리고 서서히 빠져, 떠나고 멈추고 꺾을 때 툭 끊기지 않는다
      const k = me.fall ? 3 : 5, e = min(1, dt * 15); me.ax += ((wx - me.vx) * k - me.ax) * e; me.az += ((wz - me.vz) * k - me.az) * e; me.vx += me.ax * dt; me.vz += me.az * dt;
    }
    if (onIce) me.ax = me.az = 0;
    me.wasIce = onIce;
    if (me.dir != null && !me.thud && me.fall > .4) { me.thud = true; const x = me.x + sin(me.dir) * .3, z = me.z + cos(me.dir) * .3; if (onIce) spray(18, x, z, me.vx * .5, me.vz * .5); else specksOn.toss(18, [x, me.y + .1, z], [0, 1, 0], { color: ['#ffffff', '#ece6f4'], shape: 'dot', size: [.03, .075], life: [.5, 1.1], fall: 2.6, wide: 1.5 }); }
    if (me.fall) { me.fall += dt; if (me.fall > MOVE.fall) { me.fall = 0; me.dir = null; } }
    if (me.spinV) {
      me.spinT += dt / 1.4;
      const k = min(1, me.spinT), e = 1 - (1 - k) ** 2.4;
      me.spin = me.spinV * e * PI * 2;
      if (k >= 1) { me.a = wrap(me.a + me.spin); me.spin = me.spinV = 0; me.give = GIVE; drop(); }
    }
    const speed = hypot(me.vx, me.vz);
    // 몸은 가는 쪽을 본다. 얼음 위에서는 천천히 돌아선다
    const was = me.a;
    { const want = speed > .08 && !me.spinV && !me.fall ? wrap(atan2(me.vx, me.vz) - me.a) * (onIce ? 1.7 : 6.5) : 0; me.turn += (want - me.turn) * min(1, dt * 14); me.a += me.turn * dt; }
    me.yaw += ((wrap(me.a - was) / max(dt, 1e-4)) - me.yaw) * min(1, dt * 4);
    me.x += me.vx * dt; me.z += me.vz * dt;
    { let [x, z] = keepIn(me.x, me.z); if (me.tries < 2) for (const d of herd) { const bx = x - d.x, bz = z - d.z, l = hypot(bx, bz), R = .2 + .42 * d.size; if (l < R && l > .01) { x = d.x + bx / l * R; z = d.z + bz / l * R; } } if (guests.all.length && !(me.fall && me.fall < .3)) { const p = against(x, z, dt); if (p) [x, z] = p; else { x = me.x; z = me.z; } } /* 사슴은 비켜 간다. 사슴과 소품 사이에 끼어 두 번 길을 다시 찾았다면 지나간다 */ { const nx = x - me.x, nz = z - me.z, l = hypot(nx, nz); if (l > 1e-6) { const into = min(0, (me.vx * nx + me.vz * nz) / l); me.vx -= into * nx / l; me.vz -= into * nz / l; } } /* 부딪힌 쪽으로 가던 힘만 없앤다 */ me.x = x; me.z = z; }
    me.y += (surface(me.x, me.z) - me.y) * min(1, dt * 14); // 강가의 턱도 부드럽게 오르내린다
    // 걸음: 눈 위에서만 발을 옮긴다
    me.runK += ((me.ice < .5 && !me.fall ? smooth(2.7, 4.2, speed) : 0) - me.runK) * min(1, dt * 4);
    const walking = (1 - me.ice) * min(1, speed / .5) * (me.fall ? 0 : 1);
    me.careK += ((me.ice > .5 && !me.glide && speed > .06 ? 1 : 0) - me.careK) * min(1, dt * 5);
    me.ph += dt * PI * 2 * speed * (me.fall ? 0 : me.ice < .5 ? 1 / (1.4 + 1.2 * me.runK) : me.careK / (.62 + .5 * me.hurryK)) * (1 - me.skidK);
    me.give = max(0, me.give - dt);
    { gaze.step(dt, time, me, speed < .08 && !me.spinV && !me.give && !me.fall && !me.skid, min(1, speed / MOVE.walk));
      const n = floor(me.ph / PI), a = me.a + me.spin;
      if (n !== beatOf && me.careK > .5) { beatOf = n; spray(2, me.x, me.z, 0, 0); } // 얼음을 딛는 작은 소리와 가루
      if (n !== beatOf) { beatOf = n; if (walking > .3) { const s = n % 2 ? 1 : -1, fx = me.x + cos(a) * .1 * s, fz = me.z - sin(a) * .1 * s; print(fx, fz, a); specksOn.toss(3, [fx, me.y + .04, fz], [-me.vx * .2, .5, -me.vz * .2], { color: ['#ffffff', '#ece6f4'], shape: 'dot', size: [.02, .035], life: [.4, .7], fall: 2.6, wide: .3 }); } }
      // 내쉬는 숨이 하얗게 번진다
      const blow = gaze.breath < -.2; if (blow !== out_) { out_ = blow; if (blow && gaze.calm > .5) { const b = a + gaze.yaw; specksOn.toss(3, [me.x + sin(b) * .24, me.y + 1.5, me.z + cos(b) * .24], [sin(b) * .32, .1, cos(b) * .32], { color: '#e9e6ff', shape: 'mist', size: [.13, .2], life: [1.2, 1.8], fall: -.05, wide: .06, spot: .03 }); } } }
    if (me.ice > .5 && speed > .7 && Math.random() < dt * 6 * speed) spray(1, me.x, me.z, me.vx * .5, me.vz * .5); // 얼음 가루

    // 목도리: 첫 마디를 목에 두른 부분 안쪽에 묶어 두고, 나머지는 끌려오며 코트 겉면을 따라 흐른다
    for (const d of herd) d.step(dt, time, me, print);
    if (hypot(fire.x - cen.x, fire.z - cen.z) < 14) fire.sparks(dt, specksOn.toss);
    for (const h of homes) if (hypot(h.x - cen.x, h.z - cen.z) < 13 && Math.random() < dt * 2.2) specksOn.toss(1, h.smoke.toArray(), [.22, .5, .05], { color: ['#d9cdf0', '#efe6fa'], shape: 'mist', size: [.26, .42], life: [3, 4.6], fall: -.04, wide: .12, spot: .06 }); // 굴뚝 연기
    if (!shut) intro = max(0, intro - dt / (hurry ? 1.6 : 8)); // 가림막이 걷힐 때부터 다가간다
    setPose(); person.top.updateWorldMatrix(true, false); toBody.copy(person.top.matrixWorld).invert();
    person.top.localToWorld(scarf[0].copy(KNOT));
    for (let i = 1; i < SCARF; i++) {
      const p = scarf[i], k = i / 8;
      p.x += dt * (.4 + .3 * sin(time * 1.7 + i * .5)) * k; p.y += dt * (-2.3 + .5 * sin(time * 2.6 - i * .9) + min(.6, speed * .45)) * k; p.z += dt * .25 * sin(time * 2.1 - i * .7) * k;
      for (let n = 0; n < 2; n++) {
        p.applyMatrix4(toBody);
        const l = hypot(p.x, p.z) || 1, R = p.y > 1.2 ? .15 : .21 + .1 * smooth(1.1, .5, p.y);
        if (l < R) { p.x *= R / l; p.z *= R / l; }
        p.applyMatrix4(person.top.matrixWorld);
        tmp.copy(p).sub(scarf[i - 1]); p.copy(scarf[i - 1]).addScaledVector(tmp, .085 / (tmp.length() || 1)); if (me.dir != null) p.y = max(p.y, me.y + .05);
      }
    }
    for (const o of dust) if (o.life > 0) { o.life -= dt; o.v.y -= 3.2 * dt; o.p.addScaledVector(o.v, dt); if (o.p.y < me.y + .01) o.life = 0; }
  }

  const KNOT = new V3(0, 1.29, -.115), toBody = new THREE.Matrix4();
  const look = { x: START[0], z: START[1] }, cen = { x: START[0], z: START[1] }, view = { px: 0, pz: 0, zoom: 1 }, aim = makeRig(.34, 1.2);
  // 주인공과 함께 걷는 사람들이 같은 몸짓을 쓴다
  function poseOf(person, me, gaze) {
    // 사람과 부딪혀 넘어질 때(dir)는 밀린 쪽으로 온몸이 쓰러진다. 쾅 하고 한 번 튀었다가, 누운 채 버둥거리고, 몸을 웅크려 일어난다
    const shove = me.fall && me.dir != null ? me.fall : 0, rel = shove ? wrap(me.dir - me.a) : 0, lie = shove ? min(1, shove / .42) ** 2 * (1 - .058 * sin(min(1, max(0, shove - .42) / .3) * PI)) * (1 - smooth(1.5, 2.35, shove)) : 0, on = -cos(rel), side = sin(rel), rear = max(0, on), front = max(0, -on), curl = shove ? smooth(1.35, 2.1, shove) * (1 - smooth(2.45, 3.3, shove)) : 0, kick = lie * sin(shove * 13) * smooth(1.5, .5, shove);
    const speed = hypot(me.vx, me.vz), down = shove ? 0 : me.fall, k = me.ice * (1 - lie), run = me.runK, go = min(1, speed / .5) * (1 - k) * (me.fall ? 0 : 1), sw = sin(me.ph) * go, spinK = me.spinV ? sin(min(1, me.spinT) * PI) ** .5 : 0;
    const R = person.root, c = giving(me.give), b = gaze.breath * gaze.calm;
    // 넘어짐: 뒤로 휘청이며 팔을 들고, 엉덩방아를 찧은 채 미끄러지다가, 두 손을 짚고 일어선다
    const sit = down ? smooth(.08, .5, down) * (1 - smooth(MOVE.fall - 1.1, MOVE.fall - .15, down)) : 0, flail = down ? sin(min(1, down / .55) * PI) : 0, rise = down ? sin(smooth(MOVE.fall - 1.4, MOVE.fall - .1, down) * PI) : 0;
    // 얼음 위에서는 무릎을 굽히고 두 팔을 벌려 균형을 잡는다. 빠를수록 더 흔들린다
    const wob = k * (1 - sit) * (sin(time * 3.1) * .55 + sin(time * 5.3) * .3) * min(1, .25 + speed / 1.6 + .5 * me.careK);
    const bob = run * go * (.035 * abs(cos(me.ph)) - .045) + me.careK * (.012 * abs(cos(me.ph)) - .05); // 달릴 때는 몸이 위아래로 튀고, 얼음 위에서는 무릎을 더 굽힌다
    // 미끄덩: 뒤로 젖혀졌다가 앞으로 쏠리고, 두 팔을 번갈아 돌리며 버틴다
    const u = me.skid, slide = me.skidK * (1 - sit), S = me.foot ? 1 : -1, calm = 1 - sit, back = smooth(0, .18, u) * smooth(.7, .36, u) * calm, fore = smooth(.56, .84, u) * smooth(1.28, .92, u) * calm, arms = smooth(0, .12, u) * smooth(MOVE.skid, .9, u) * calm, tilt = arms * sin(u * 8.5) * S, hy = me.hurryK * me.careK * (1 - me.skidK) * calm;
    person.slide.k = slide; person.slide.at[me.foot] = [.44, .035 + .09 * smooth(0, .2, u) * smooth(.62, .3, u), -.42, .1 * S]; person.slide.at[1 - me.foot] = [-.15, 0, .3, -.08 * S];
    R.position.set(me.x, me.y, me.z);
    R.rotation.set((.06 + .14 * run) * go * min(1, speed / 1.5) - .04 * k * min(1, speed) * (1 - sit) - .35 * flail - .1 * back + .05 * fore, me.a + me.spin, .05 * wob + .12 * flail * sin(down * 9) + .13 * tilt);
    person.pelvis(-.06 * k * (1 - sit) - .015 * go + bob + b * .004 - (HIPS - .14) * sit - .085 * slide - .03 * fore, .1 * sit - .05 * slide, .02 * go + .03 * run * go + .04 * k * (1 - sit) + .01 * c - b * .008 - .58 * sit + .75 * rise - .26 * back + .16 * fore + .04 * hy, gaze.yaw * .2 * gaze.calm - .3 * S * slide, .018 * gaze.sway + .03 * wob + .1 * tilt);
    // 허리: 윗몸이 골반을 한 박자 따라가며 조금씩 굽고 비틀린다. 걸을 때는 디딜 때마다 숙였다 펴고, 팔과 함께 어깨가 돌고, 서 있을 때는 무게를 옮긴 쪽의 반대로 휜다
    const care = me.careK * (1 - sit), step = sin(me.ph), wx = go * (.13 + .13 * run + (.05 + .03 * run) * cos(me.ph * 2 - .5)) + k * (1 - sit) * (.17 + .045 * sin(time * 1.9)) + .045 * care * cos(me.ph * 2) + .26 * c + .025 * b + .045 * gaze.calm * sin(time * .37) + .22 * sit - .12 * rise - .24 * back + .22 * fore + .1 * hy;
    const wy = -(.14 + .08 * run) * sw - .1 * care * step + gaze.yaw * .16 * gaze.calm + .16 * S * slide, wz = .055 * sw - .08 * gaze.sway - .06 * wob - .14 * tilt; // 방향을 꺾을 때는 옆으로 기울지 않고 선 채로 돈다
    person.bend(wx, wy, wz);
    person.body.scale.set(1 + .012 * b, 1 + .009 * b, 1 + .026 * b);
    if (sit > .02 || rise > .02) { // 다리는 앞으로 뻗었다가, 일어설 때 몸 밑으로 당긴다
      const fwd = .52 * sit * (1 - .6 * rise); person.foot(0, mix(.12, fwd - .03, max(sit, rise)), 0, -.35 * sit, -.12 * sit); person.foot(1, mix(-.12, fwd + .06, max(sit, rise)), 0, -.35 * sit, .12 * sit);
    } else if (k < .5) person.gait(me.ph, 1.4 + 1.2 * run, .15 + .85 * run, go / max(.5, 1 - k));
    else if (me.careK > .05 && !me.spinV) person.gait(me.ph, .62 + .5 * me.hurryK, .3 * me.hurryK, me.careK); // 얼음 위 조심 걸음: 보폭은 짧고 발은 낮게
    else { const t = me.spinV ? 0 : .25 + .75 * min(1, speed / .9); person.foot(0, .13 * t, 0, 0, -.09); person.foot(1, -.13 * t, 0, 0, .09); }
    if (lie > .01 || curl > .01) { // 뒤로 넘어지면 두 다리가 번쩍 들리고, 앞이나 옆으로 넘어지면 뒤로 버둥거린다
      const l = lie, sat = l * rear, up = .14 * l * (1 - rear); person.pelvis(-.34 * curl * (1 - l) - (HIPS - .15) * sat - .2 * l * (1 - rear), -.06 * curl, .5 * curl - .42 * sat); person.foot(0, .1 * curl + l * (.5 * rear - .16 * front + .06 * kick), up * .55 + .05 * l * abs(kick), -.35 * sat, -.1 - .14 * l); person.foot(1, -.12 * curl + l * (.56 * rear - .05 * front - .06 * kick), up * .3, -.35 * sat, .1 + .14 * l);
    }
    const swing = .38 + .55 * run, up = flail * (1 - sit);
    person.arm[0].rotation.set(-.7 * wx + swing * sw - 2 * up + .85 * sit - 1.1 * rise - arms * (1.25 + 1.05 * sin(u * 12.5)) + .7 * hy * sin(me.ph), 0, -.09 - .7 * k * (1 - sit) - .75 * spinK - .022 * b + .12 * wob - .5 * up - .25 * sit - .75 * arms);
    person.elbow[0].rotation.x = -.25 - .2 * abs(sw) - .25 * k * (1 - sit) - .9 * run * go + .2 * sit + .3 * arms;
    person.arm[1].rotation.set(-.04 - .85 * wx - .12 * sw - .38 * c - 1.4 * up + .7 * sit - .6 * rise - arms * (.95 - .8 * sin(u * 12.5)) - .35 * hy * sin(me.ph), 0, .13 + .35 * k * (1 - sit) + .6 * spinK + .022 * b - .08 * wob + .45 * up + .3 * sit + .8 * arms);
    person.elbow[1].rotation.x = -.96 + .4 * c + .45 * spinK + .5 * up + .3 * sit + .6 * arms;
    person.hang(.12 * sw + .1 * min(1, speed / 2) + sin(time * 2) * .05 + .4 * flail * sin(down * 11) + .45 * arms * sin(u * 11), -.22 * spinK + .1 * wob + .25 * tilt);
    person.head.rotation.x = .04 - .6 * wx + .14 * c + gaze.pitch - .02 * b + .25 * sit - .2 * flail + .16 * back - .2 * fore; person.head.rotation.y = gaze.yaw * (1 - .36 * gaze.calm) * (1 - sit) + (.12 + .07 * run) * sw + .08 * care * step; person.head.rotation.z = -.6 * wz;
    if (me.write > .01 || me.warm > .01 || me.gaze > .01) { // 들판의 dailywook만 하는 몸짓: 나뭇가지로 눈에 글씨 쓰기, 불 쬐기, 올려다보기
      const w = me.write, h = me.warm, u = me.gaze, A = person.arm, e = person.elbow, q = sin(time * 5.2) * w;
      person.bend(wx + .34 * w + .1 * h - .13 * u, wy + .05 * q, wz);
      A[0].rotation.x = mix(A[0].rotation.x, -.95 + .07 * q, w); A[0].rotation.x = mix(A[0].rotation.x, -1.3 + .03 * sin(time * 2.3), h); A[0].rotation.z += .06 * q; e[0].rotation.x = mix(e[0].rotation.x, -.35 - .1 * q, max(w, h));
      A[1].rotation.x = mix(A[1].rotation.x, -.75, h); e[1].rotation.x = mix(e[1].rotation.x, -.7, h);
      person.head.rotation.x += .12 * w - .5 * u;
    }
    if (shove) {
      const l = lie, reach = max(l, .8 * sin(min(1, shove / .4) * PI)); // 두 팔은 넘어지는 쪽으로 뻗거나 활짝 벌어진다
      person.bend(.55 * curl + (.16 * rear - .12 * front) * l, 0, -.22 * side * l);
      person.arm[0].rotation.set(-reach * (2.3 * front + .5 * rear + .9 * abs(side)) - .8 * curl, 0, -.1 - reach * (.35 + 1.05 * rear + .5 * abs(side)) + .15 * kick); person.elbow[0].rotation.x = -.25 - .3 * front * l - .3 * curl;
      person.arm[1].rotation.set(-reach * (2.2 * front + .7 * rear + .9 * abs(side)) - .6 * curl, 0, .13 + reach * (.35 + .95 * rear + .5 * abs(side)) - .15 * kick); person.elbow[1].rotation.x = -.6 + .3 * l;
      person.head.rotation.set(.1 + (.3 * rear - .45 * front) * l + .1 * curl, 0, -.2 * side * l);
      R.quaternion.premultiply(Q.setFromAxisAngle(tmp.set(cos(me.dir), 0, -sin(me.dir)), l * (1.52 - 1.36 * rear))); const back = .38 * l * (1 - rear); R.position.x -= sin(me.dir) * back; R.position.z -= cos(me.dir) * back; R.position.y += (.06 * abs(side) + .05 * front) * l * (1 - rear); person.hang(.3 * kick, 0); // 밀린 쪽으로 눕힌다
    }
  }
  const setPose = () => poseOf(person, me, gaze);
  const guests = makeGuests({ scene, paint, glow, owns: DEER.slice(10), tag: 12, pose: poseOf, surface, field: FIELD, icy: (x, z) => riverDist(x, z) < -.1, MOVE });
  // 들판의 dailywook이 눈에 쓰는 글씨와, 쓰는 동안 손에 쥐는 나뭇가지
  const scribe = makeScribe({ scene, paint, ground, layer: FAR }), twig = new THREE.Mesh(new THREE.CylinderGeometry(.013, .02, 1, 7).translate(0, .5, 0), paint('#6b4a3c')); twig.castShadow = true; twig.visible = false; scene.add(twig);
  const hold = () => {
    const g = scribe.pen && guests.all.find(g => g.npc && g.write > .5 && g.mesh.visible); twig.visible = !!g; if (!g) return;
    const [x, z] = scribe.pen, tip = tmp.set(x, ground(x, z), z), hand = g.P.elbow[0].localToWorld(slope.set(0, -.25, 0)).sub(tip), l = hand.length(); twig.position.copy(tip); twig.quaternion.setFromUnitVectors(UP, hand.divideScalar(l)); twig.scale.set(1, l + .22, 1);
  };
  let lit = -1;
  function draw(dt) {
    specksOn.draw(time, cen.x); dim(); scene.background.copy(evening.sky); scene.fog.color.copy(evening.fog); iu.rch.value = reach.value;
    setPose();
    if (abs(evening.hour - lit) > .03) { lit = evening.hour; stir = true; } // 해가 움직이면 그림자도 다시 그린다
    const dark = evening.n, R = person.root, speed = hypot(me.vx, me.vz);
    const curve = new THREE.CatmullRomCurve3(scarf);
    for (let i = 0; i < BEADS; i++) { const k = i / (BEADS - 1); curve.getPoint(k, tmp); beads.setMatrixAt(i, M.makeScale(.04 + .012 * k, .045, .04 + .012 * k).setPosition(tmp)); }
    beads.instanceMatrix.needsUpdate = true;
    R.updateMatrixWorld(true); person.lantern.localToWorld(tmp.set(0, -.212, 0));
    const fl = 1 + .07 * sin(time * 7.3) + .05 * sin(time * 11.9);
    lanternGlow.position.copy(tmp); lanternGlow.scale.setScalar(1.3 * fl * (1 + .55 * dark)); lamps.value[0].set(tmp.x, tmp.y, tmp.z, .5 * fl * (1 + .5 * dark));

    const R0 = min(1, speed / .6); under.visible = !me.fall; under.position.set(me.x, me.y + .012, me.z); under.rotation.y = me.a + me.spin; under.scale.set(.62, 1, .5 + .3 * R0); under.material.uniforms.k.value = (.3 + .3 * me.ice) * (1 - .4 * dark);
    // 두고 간 소원: 막 내려놓은 것은 불티와 함께 자라나고, 고른 것은 잠깐 밝아진다
    const count = { lamp: 0, gift: 0 }; let wave = 0; const calm = still();
    wishes.forEach((w, i) => {
      if (!w.lit) { w.lit = true; stir = true; specksOn.toss(w.kind === 'gift' ? 14 : 26, [w.x, w.y + .3, w.z], [0, 1.05, 0], { color: ['#ff9a3c', '#ffd27a'], shape: 'glow', size: [.1, .17], light: 2, life: [.9, 2], fall: -.12, wide: .95, spot: .05 }); }
      const age = time - w.born, g = age > 1.6 ? 1 : smooth(0, .55, age) * (1 + .16 * sin(min(1, age / 1.6) * PI)), h = time - w.mark, m = h < 3.2 ? sin(h / 3.2 * PI) * (.75 + .25 * cos(h * 7)) : 0; if (age < 4.4) stir = true;
      // 등불은 켜진 뒤 천천히 떠올라, 머문 자리에서 조금씩 오르내리며 흔들린다
      let sway = 0, tip = 0; if (w.tall) { const rise = calm ? 1 : smooth(.5, 4.2, age); w.up = rise * (w.tall + (calm ? 0 : .07 * sin(time * .9 + w.beat))); if (!calm) { sway = rise * .05 * sin(time * .55 + w.beat * 2); tip = rise * .06 * sin(time * .8 + w.beat * 3); } }
      // 불이 켜지는 순간 확 밝아지고, 빛의 고리가 둘레의 눈과 얼음으로 번졌다가 잦아든다. 선물 상자는 조금 여리게
      const soft = w.kind === 'gift' ? .55 : 1, burst = age >= 0 && age < 3 ? soft * smooth(.12, .5, age) * smooth(2.8, .6, age) : 0;
      if (burst > wave) { wave = burst; const q = min(1, max(0, age - .12) / 2.4); WAVE.value.set(w.x, w.y + .3, w.z, 5.2 * (1 - (1 - q) ** 2.2)); WAVEK.value = 1.15 * burst; }
      w.glow = g * (1 + 1.1 * burst) * (1 + .9 * m) * (1 + .06 * sin(time * 2.7 + w.z * 3));
      things[w.kind].set(count[w.kind]++, M.compose(tmp.set(w.x + sway, w.y - .012 + w.up, w.z), Q.setFromEuler(E.set(tip, w.turn, -tip * .7)), size1.setScalar(1.18 * g + .001)));
      const s = (w.kind === 'gift' ? .52 : .62) * (1 + .75 * dark) * min(w.glow, 2); M.makeScale(s, 1, 1).setPosition(w.x + sway, w.y + .25 + w.up, w.z); M.elements[5] = (w.kind === 'gift' ? .6 : .8) + .5 * m; aura.setMatrixAt(i, M);
      if (w.tall) pool.setMatrixAt(count.lamp - 1, M.compose(tmp.set(w.x, w.y + .02, w.z), w.lean, size1.set(1.15, max(1e-3, .34 * (.45 + .75 * dark) * min(w.glow, 1.8) * min(1, w.up)), 1.15)));
    });
    pool.count = count.lamp; pool.visible = count.lamp > 0; pool.instanceMatrix.needsUpdate = true;
    if (!wave) WAVEK.value = 0; iu.wk.value = WAVEK.value;
    for (const k in things) things[k].done(count[k]); aura.count = wishes.length; aura.visible = wishes.length > 0; aura.instanceMatrix.needsUpdate = true;
    for (const d of herd) { d.root.visible = hypot(d.x - cen.x, d.z - cen.z) < 9 + tall / view.zoom * (.6 + .5 * camera.aspect) || photo || intro > 0; d.draw(time, dark); }
    if (guests.all.length) guests.draw(time, dark, g => hypot(g.x - cen.x, g.z - cen.z) < 9 + tall / view.zoom * (.6 + .5 * camera.aspect) || photo || intro > 0);
    hold();
    for (let i = 1; i < LAMPS; i++) lamps.value[i].w = 0;
    const far = w => hypot(w.x - cen.x, w.z - cen.z) - (slots.some(s => s.w === w) ? 1 : 0), near = [...wishes].sort((a, b) => far(a) - far(b)).slice(0, SLOTS), wait = near.filter(w => !slots.some(s => s.w === w)), f = dt ? min(1, dt * 1.6) : 1;
    slots.forEach((s, i) => {
      if (s.w && !near.includes(s.w)) { s.k = max(0, s.k - f); if (!s.k) s.w = null; } else if (s.w) s.k = min(1, s.k + f);
      if (!s.w && wait.length) { s.w = wait.shift(); s.k = s.w.born < 0 && !fresh && dt ? 0 : 1; }
      const v = lamps.value[i + 1]; if (s.w) v.set(s.w.x, s.w.y + .3 + s.w.up * .5, s.w.z, max(1e-4, (s.w.kind === 'gift' ? .3 : .4) * (1 + .9 * dark) * s.k * s.w.glow)); else v.set(0, -9, 0, 1e-4);
    });
    flakes.forEach((f, i) => { const y = ((f[1] - time * f[4] * .7) % 11 + 11) % 11; flakeMesh.setMatrixAt(i, M.makeScale(f[3], f[3], f[3]).setPosition(cen.x + f[0] + sin(time * .5 + f[5]) * .4, me.y + y, cen.z + f[2] + sin(time * .37 + f[5] * 2) * .3)); });
    flakeMesh.instanceMatrix.needsUpdate = true;
    dust.forEach((o, i) => { const s = o.life > 0 ? .02 * min(1, o.life * 3) : 0; dustMesh.setMatrixAt(i, M.makeScale(s, s, s).setPosition(o.p)); });
    dustMesh.instanceMatrix.needsUpdate = true;

    // 카메라: 사람을 천천히 따라가고, 가는 쪽을 조금 앞서 본다
    const k = fresh ? 1 : 1 - exp(-dt * 1.5), end = me.path.at(-1);
    let ax = 0, az = 0; if (end) { ax = end[0] - me.x; az = end[1] - me.z; const l = hypot(ax, az), s = min(1, 3 / max(l, 1e-4)) * .35; ax *= s; az *= s; }
    look.x += (me.x + ax - look.x) * k; look.z += (me.z + az - look.z) * k;
    const yaw = -.06 + sin(time * .17) * .06, pit = pitch + sin(time * .13) * .02;
    if (seek) { const e = fresh || !dt ? 1 : 1 - exp(-dt * 2.6); view.px += (seek.x - look.x - view.px) * e; view.pz += (seek.z - look.z - view.pz) * e; }
    cen.x = look.x + view.px; cen.z = look.z + view.pz;
    let size = tall / view.zoom;
    const o = photo ? 1 : smooth(0, 1, intro); if (o > 0) { const v = photo ? overview(.5, -.5) : overview(wide ? .62 : .66, wide ? -.55 : -.42); cen.x = mix(cen.x, v.x, o); cen.z = mix(cen.z, v.z, o); size = size * (v.size / size) ** o; }
    post.uniforms.bs.value = max(.55, min(1, HH / size / 85)); // 당겨 볼수록 붓 자국도 화면에 맞춘다
    aim(camera, { me, x: cen.x, y: surface(cen.x, cen.z) + .4, z: cen.z - 1.4, yaw, pitch: pit, high: size, shift, dt, fresh, pan: [view.px, view.pz], free: 1 - o });
    sun.target.position.set(cen.x, 0, cen.z); sun.position.set(cen.x, 0, cen.z).add(evening.sun); sun.target.updateMatrixWorld();
    post.uniforms.f.value = mix(camera.position.distanceTo(R.position), 33, smooth(1, 4, hypot(view.px, view.pz))); /* 멀리 옮겨 보면 보고 있는 곳에 초점을 맞춘다 */ iu.t.value = time;

    sparkle.value = time; lamps.value[SLOTS + 1].set(FIR[0], ground(...FIR) + 2.4, FIR[1] + 3.2, 2.2 + .2 * sin(time * 2.1) + .14 * sin(time * 3.7)); // 전나무 전구의 빛이 눈에 번진다
    fire.draw(time, dark);
    { const far = hearths.map(h => [hypot(h.x - cen.x, h.z - cen.z), h]).sort((a, b) => a[0] - b[0]); // 모닥불과 집 가운데 가까운 두 곳의 불빛이 눈을 비춘다
      for (let i = 0; i < 2; i++) { const [l, h] = far[i]; lamps.value[SLOTS + 2 + i].set(h.lamp.x, h.lamp.y, h.lamp.z, (h === fire ? 1.5 * fire.power : 1.5) * (1 + .5 * dark) * smooth(15, 9, l) * (i ? smooth(0, 2.5, far[2][0] - l) : 1) * (1 + .04 * sin(time * 3.3 + i * 2)) + 1e-4); } }
    ripple = !ripple; // 얼음에 비친 모습은 두 장에 한 번 새로 그린다
    ice.onBeforeRender = fresh || ripple || !dt ? mirror : () => {};
    moving = speed > .015 || me.spinV || me.give || me.fall || me.skid || guests.busy || herd.some(d => d.busy && hypot(d.x - cen.x, d.z - cen.z) < 14);
    // 휴대폰에서는 그림자를 두 장에 한 번, 얼음에 비친 모습과 번갈아 그려 한 장에 일이 몰리지 않게 한다
    stir ||= moving; const cast = fresh || !dt || stir && (QUALITY[level].shade < 2 || !ripple); renderer.shadowMap.needsUpdate = cast; if (cast) stir = false; const first = fresh; fresh = false; OWN.value.copy(R.matrixWorld).invert();
    renderer.setRenderTarget(target); renderer.render(scene, camera);
    brush(dt, first);
  }
  // 사람끼리 부딪히면 서로 반대쪽으로 밀리며 철푸덕 쓰러진다. 앞에서 부딪히면 뒤로, 옆이면 반대 옆으로, 뒤에서 받히면 앞으로
  let onBump = null, safe = performance.now() + 2500;
  function tumble(g, dir, late) {
    const ux = sin(dir), uz = cos(dir); me.fall = 1e-4; me.dir = dir; me.skid = 0; me.doom = false; me.vx = ux * 1.035; me.vz = uz * 1.035; /* 처음 만든 2.3의 45%. 눈밭에서 약 0.3, 얼음에서 약 1.1만큼 밀린다 */ me.ax = me.az = 0; me.cap = 0; me.thud = false; safe = performance.now() + guests.CALM * 1000; stir = true; guests.knock(g, wrap(dir + PI), late);
    specksOn.toss(12, [(me.x + g.x) / 2, me.y + .9, (me.z + g.z) / 2], [0, .6, 0], { color: ['#ffffff', '#ece6f4'], shape: 'dot', size: [.03, .06], life: [.4, .8], fall: 2.4, wide: 1.1 });
  }
  const steady = () => !self.writing?.() /* 글을 쓰는 동안에는 넘어지지 않는다 */ && !me.fall && !me.spinV && !me.give && performance.now() > safe;
  // 다른 사람의 몸은 어떤 때에도 지나갈 수 없다. 세게 부딪히면 넘어지고, 쉬는 때라면 막히거나 비켜 간다
  function against(x, z, dt) {
    for (const g of guests.all) for (const [gx, gz] of guests.body(g)) {
      let dx = x - gx, dz = z - gz, l = hypot(dx, dz); if (l > WIDTH + .06) continue; if (l < .01) { dx = .01; dz = 0; l = .01; } dx /= l; dz /= l;
      if ((g.vx - me.vx) * dx + (g.vz - me.vz) * dz > .4 && guests.ready(g) && steady()) { me.x = x; me.z = z; tumble(g, atan2(dx, dz)); onBump?.(g.id); return null; }
      if (l < WIDTH) { const k = min(WIDTH - l, (hypot(me.vx, me.vz) + .9) * dt); x += dx * k; z += dz * k; }
    }
    return keepIn(x, z);
  }
  // 넘어뜨리지 않을 사람이 길 앞에 있으면 옆으로 돌아간다. 둘이 마주 오면 저마다 같은 쪽으로 비켜 엇갈린다
  function around(wx, wz) {
    const v = hypot(wx, wz); if (v < .01) return [wx, wz]; const ux = wx / v, uz = wz / v;
    for (const g of guests.all) for (const [gx, gz] of guests.body(g)) {
      const dx = gx - me.x, dz = gz - me.z, l = hypot(dx, dz), ahead = dx * ux + dz * uz, off = dx * uz - dz * ux; if (l > 1.5 || ahead < 0 || abs(off) > WIDTH + .1 || guests.ready(g) && steady()) continue;
      const end = me.path.at(-1); if (l < WIDTH + .12 && me.path.length === 1 && hypot(end[0] - gx, end[1] - gz) < WIDTH) { me.path = [[me.x, me.z]]; return [0, 0]; } // 가려던 자리에 사람이 서 있으면 그 앞에서 멈춘다
      const s = off > .2 ? -1 : 1, k = smooth(1.5, .75, l); return [(ux * (1 - k) + uz * s * k) * v, (uz * (1 - k) - ux * s * k) * v];
    }
    return [wx, wz];
  }
  function advance(dt) { const n = max(1, Math.round(dt / .0167)); for (let i = 0; i < n; i++) { time += dt / n; step(dt / n); } if (guests.all.length) guests.step(dt, me); if (scribe.step(dt)) stir = true;
    for (const g of guests.all) if (g.npc) { const n = floor(g.ph / PI); if (n !== g.beat) { g.beat = n; if (hypot(g.vx, g.vz) > .3 && g.ice < .5 && !g.fall) { const s = n % 2 ? 1 : -1; print(g.x + cos(g.a) * .1 * s, g.z - sin(g.a) * .1 * s, g.a, 1.1); } } }
    draw(dt); }

  let ripple = false; const mirror = ice.onBeforeRender;
  resize();
  goTo(5.1, 6.5, false); me.path.push([2.7, 2.3]); // 첫 장면: 눈밭을 걸어 내려와 언 강 위를 조심조심 걷는다

  /* ---------- 입력과 반복 ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const settle = () => { for (let i = 0; i < 1200 && (me.path.length || me.spinV || me.give || me.fall || me.skid); i++) { time += .0167; step(.0167); } time += 2; fresh = true; draw(.03); };
  const taps = [], tap = e => {
    const b = canvas.getBoundingClientRect(); ndc.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2);
    const p = groundAt(e.clientX - b.left, e.clientY - b.top, b); if (!p) return;
    // 2초 남짓 사이에 세 번 넘게 누르면 재촉으로 여긴다. 넘어져 있는 동안 누른 것은 세지 않는다
    if (me.fall) taps.length = 0; else { taps.push(time); while (taps[0] < time - 2.2) taps.shift(); if (taps.length > 2) me.hurry = 2; }
    home(); goTo(...p); if (still()) settle();
  };
  const groundAt = (sx, sy, b = canvas.getBoundingClientRect()) => {
    ndc.set(sx / b.width * 2 - 1, 1 - sy / b.height * 2); ray.setFromCamera(ndc, camera);
    const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -1e-3) return null;
    let k = -o.y / d.y; for (let i = 0; i < 4; i++) k = (surface(o.x + d.x * k, o.z + d.z * k) - o.y) / d.y;
    return k > 0 ? [o.x + d.x * k, o.z + d.z * k] : null;
  };
  // 손으로 옮긴 화면은 사람에게 다음 걸음을 시킬 때 그 자리에서부터 다시 사람을 따라간다
  const home = () => { seek = null; hurry = true; look.x += view.px; look.z += view.pz; aim.move(view.px, view.pz); view.px = view.pz = 0; };
  const keep = () => {
    const cx = look.x + view.px, cz = look.z + view.pz, X = FIELD.x + 2, Z = FIELD.z + 3;
    view.px += max(-X, min(X, cx)) - cx; view.pz += max(-Z, min(Z, cz)) - cz; stir = true; if (still()) draw(.03);
  };
  const side = new V3(), fore = new V3();
  const cam = {
    show(x, z) { hurry = true; seek = { x, z: z + .6 }; if (still()) { stir = true; draw(.03); } }, // 고른 소원 쪽으로 천천히 옮겨 본다
    pan(dx, dy) { seek = null; hurry = true; // 손가락을 따라 들판이 움직인다
      side.setFromMatrixColumn(camera.matrixWorld, 0).setY(0).normalize(); fore.setFromMatrixColumn(camera.matrixWorld, 1).setY(0).normalize();
      const w = tall / view.zoom / max(1, HH), s = 1 / max(.34, camera.matrixWorld.elements[9]);
      view.px += -side.x * dx * w + fore.x * dy * w * s; view.pz += -side.z * dx * w + fore.z * dy * w * s; keep();
    },
    zoom(f, sx, sy) { seek = null; hurry = true; // 손가락 사이, 또는 휠 아래의 자리를 붙든 채로 당기고 민다
      const b = canvas.getBoundingClientRect(), p = sx == null ? null : groundAt(sx - b.left, sy - b.top, b), z0 = view.zoom;
      view.zoom = max(.55, min(2.6, z0 * f)); const r = view.zoom / z0; if (r === 1) return;
      if (p) { const cx = look.x + view.px, cz = look.z + view.pz; view.px += p[0] + (cx - p[0]) / r - cx; view.pz += p[1] + (cz - p[1]) / r - cz; }
      keep();
    },
    get zoomed() { return view.zoom; },
  };
  const key = e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
    e.preventDefault(); [d[0], d[1]] = facing(d); home(); goTo(me.x + d[0] * 3, me.z + d[1] * 3); if (still()) settle();
  };

  // 보이지 않는 동안에는 멈추고, 화면 크기의 그림판을 비워 메모리를 돌려준다
  const sleep = () => { slept = true; for (const t of [T0, T1, T2, T3, hair, F0, F1, color0, flow0, marks]) t.setSize(1, 1); target.dispose(); target.depthTexture.dispose(); ice.getRenderTarget().setSize(1, 1); sun.shadow.map?.dispose(); sun.shadow.map = null; };
  // 셰이더를 화면을 멈추지 않고 미리 준비한다
  const prepare = async () => {
    const all = new THREE.Scene(); for (const mt of [soften, post, fur, tensor, spread, settleFlow, oil, flowMat, stroke]) all.add(new THREE.Mesh(quad.geometry, mt));
    renderer.setRenderTarget(target); const one = renderer.compileAsync(scene, camera), two = renderer.compileAsync(all, postCam);
    renderer.setRenderTarget(null); const three = renderer.compileAsync(new THREE.Scene().add(new THREE.Mesh(quad.geometry, live)), postCam);
    await Promise.all([one, two, three]).catch(() => {});
  };
  const ear = { get kind() { return me.ice > .5 ? 'ice' : 'dry'; }, get x() { return (me.x - look.x) / 4; }, get speed() { return hypot(me.vx, me.vz); }, get push() { return me.careK; }, get spin() { return !!me.spinV || me.skidK > .5; }, step: () => floor(me.ph / PI), river: 0, wind: .75, get fire() { const l = hypot(me.x - fire.x, me.z - fire.z); return smooth(9, 1.2, l) ** 1.6; }, get fireX() { return (fire.x - me.x) / 5; } };
  return { ear, gaze, prepare, colorAt, deer, herd, get picture() { return target; }, advance, draw, settle, resize, sleep, tap, key, cam, scene, camera, me, wishes, show, // 소원 시안: 저장된 소원을 장면에 놓는다
    mark(id) { const w = wishes.find(w => w.id === id); if (w) { w.mark = time; cam.show(w.x, w.z); } },
    take() { const d = dropped; dropped = null; return d; }, // 방금 불빛을 내려놓은 자리
    cancel() { me.drop = dropNext = false; dropped = null; },
    undo() { for (let i = wishes.length - 1; i >= 0; i--) if (wishes[i].id == null) wishes.splice(i, 1); stir = true; }, // 저장되지 않은 불빛을 거둔다
    // 세로 1080×1920으로 한 장 그려 옮겨 담게 하고, 바로 원래 화면으로 돌아온다
    photo(copy) { photo = true; try { resize(); draw(0); copy(canvas); } finally { photo = null; resize(); draw(0); } },
    free: (a, b) => open(...b) && straight(a, b), // a에서 b까지 막힌 것이 없는가
    way: (a, b) => { // 눈밭으로만 a에서 b까지 가는 길. 얼음을 지나야 하면 없다
      if (!open(...b) || riverDist(...b) < .5) return null; const w = route(...b, a); let at = a;
      for (const q of w) { const n = Math.ceil(hypot(q[0] - at[0], q[1] - at[1]) / .3); for (let i = 1; i <= n; i++) if (riverDist(at[0] + (q[0] - at[0]) * i / n, at[1] + (q[1] - at[1]) * i / n) < .3) return null; at = q; }
      return w.length && hypot(at[0] - b[0], at[1] - b[1]) < .3 ? w : null; },
    scribe, // 눈에 쓰는 글씨
    haze(p) { // p(사람)가 선 깊이에서 풍경이 흐려지는 정도(화면의 px). 초점이 벗어난 정도 c는 셰이더의 coc와 같은 식이다. 흐린 그림으로 넘어가는 몫(m)에, 멀수록 커지는 번짐을 더한다
      const bs = post.uniforms.bs.value, q = -tmp.set(p.x, p.y + .8, p.z).applyMatrix4(camera.matrixWorldInverse).z - post.uniforms.f.value, g = 6 * (1 - bs), c = q > 0 ? min(1, max(0, (q - 3.2 - g) / 7)) * 4.6 : min(1, max(0, (-q - 3 - g) / 5)) * 6.5;
      return smooth(.2, 1.5, c) * (.8 + .5 * c * bs); },
    crown: out => { person.head.getWorldPosition(out); out.y += .39; return out; }, // 내 머리 위의 자리
    guests, // 함께 걷는 사람들. 내 자리와 움직임은 here로 알린다
    here: () => ({ x: me.x, z: me.z, a: wrap(me.a + me.spin), vx: me.vx, vz: me.vz, f: me.fall ? 3 : me.spinV ? 4 : me.skid ? 1 + me.foot : me.give ? 5 : 0, d: me.fall ? me.dir : null }),
    set onBump(f) { onBump = f; },
    bumped(id, d, first) { const g = guests.all.find(g => g.id === id); if (!g) return; // 상대의 화면에서 먼저 부딪혔다. d는 상대가 쓰러지는 쪽
      if (me.dir != null && me.fall && me.fall < .5) { if (first && d != null && g.fall) { me.dir = wrap(d + PI); g.dir = d; } return; } // 두 화면에서 함께 부딪혔으면 한쪽의 방향에 맞춘다
      if (steady() && hypot(g.x - me.x, g.z - me.z) < 3.5) tumble(g, d != null ? wrap(d + PI) : atan2(me.x - g.x, me.z - g.z), true); },
    scatter() { for (let i = 0; i < 40; i++) { const x = START[0] + (Math.random() * 2 - 1) * 2.4, z = START[1] + (Math.random() * 2 - 1) * 1; if (!open(x, z)) continue; look.x = cen.x = me.x = x; look.z = cen.z = me.z = z; me.y = surface(x, z); aim.move(x - START[0], z - START[1]); fresh = true; break; } const end = me.path.at(-1); if (end) for (let i = 0; i < 20; i++) { const x = end[0] + (Math.random() * 2 - 1) * 1.6, z = end[1] + (Math.random() * 2 - 1) * .9; if (open(x, z)) { me.path[me.path.length - 1] = [x, z]; break; } } }, // 여럿이 같은 자리에서 겹쳐 시작하지 않게
    height: surface, field: FIELD, set drop(v) { dropNext = v; }, // 다음 탭에서 내려놓을 것('lamp', 'gift', 없으면 false)
    set shut(v) { shut = v; },
    stale: () => covered().join() !== hidden.join(), set out(t) { out = t; } };
}
