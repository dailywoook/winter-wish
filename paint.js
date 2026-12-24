// 붓칠한 듯한 재질. 아이스링크 시안에서 가져왔다
import * as THREE from 'three';
import { reach } from './evening.js';
const { sin, cos, min, max, atan2 } = Math;
export const MAX_LIGHTS = 9;
// 붓질감 look 40%, 움직임 power 15%(1.1이 100%), 주기 4초. 아이스링크에서 정한 값(2026-12-23)
export const BRUSH = { look: .4, power: .165, period: 4, stroke: .1 };

/* ---------- 도구 ---------- */
let seed = 7;
export const reseed = s => { seed = s; };
export const rnd = () => (seed = seed * 16807 % 2147483647, seed / 2147483647);
export const between = (a, b) => a + (b - a) * rnd();
export const smooth = (a, b, x) => (x = min(1, max(0, (x - a) / (b - a))), x * x * (3 - 2 * x));
export const wrap = a => atan2(sin(a), cos(a));

/* ---------- 재질: 붓칠한 듯한 명암 ---------- */
export const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`;
// 주황빛 볕: 먼 나무 사이로 들어와 해가 드는 방향으로 길게 놓인 빛의 띠
// md는 계절의 빛: 0·1 그늘 섞인 볕, 2·3 환한 볕, 4·5 그림자(아래, 위), 6 테두리 빛, 7·8 풀 끝
export const mood = { value: Array.from({ length: 9 }, () => new THREE.Vector3()) };
export const SUNBEAM = `
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`;
export const wind = { time: { value: 0 }, press: { value: null }, ring: { value: new THREE.Vector3(0, 0, -9) } };
export const LAMPS = MAX_LIGHTS + 2; // 등불 하나, 두고 간 불빛, 사라지는 중인 하나
export const LAMP = `uniform vec4 lp[${LAMPS}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${LAMPS};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`;
export const lamps = { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -9, 0, 0)) };

export const FULL_QUAD = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
// 붓 자국 무늬. 사물 표면에 붙어 있다
export const BK = { value: 1.3 * BRUSH.look }, DABS = { value: null }, OWN = { value: new THREE.Matrix4() };
const DAB = `uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;
// 얼룩 무늬(네 겹 노이즈)는 처음에 한 번만 그려 두고 꺼내 쓴다. 매 순간 계산하던 것 가운데 가장 무거웠다
export const FBT = { value: null };
export function bakeNoise(renderer) {
  const rt = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, vertexShader: FULL_QUAD, fragmentShader: `varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}` }));
  q.frustumCulled = false; const sc = new THREE.Scene(); sc.add(q); renderer.setRenderTarget(rt); renderer.render(sc, new THREE.Camera()); renderer.setRenderTarget(null);
  q.geometry.dispose(); q.material.dispose(); FBT.value = rt.texture;
}
export function bakeDabs(renderer) {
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
export function paint(color, { glow = 0, freq = 1.3, vary = .6, own = false, local = false, soft = false } = {}) {
  const key = [color, glow, freq, vary, own, local, soft].join();
  if (cache[key]) return cache[key];
  const m = new THREE.MeshLambertMaterial({ color, emissive: glow });
  m.onBeforeCompile = s => {
    s.uniforms.lp = lamps; s.uniforms.rch = reach; s.uniforms.bk = BK; s.uniforms.dabs = DABS; s.uniforms.own = OWN; s.uniforms.wt = wind.time; s.uniforms.fbt = FBT; s.uniforms.md = mood; s.uniforms.fq = { value: freq }; s.uniforms.vy = { value: vary };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;')
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);' + NOISE + SUNBEAM + LAMP + DAB)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float fl=smoothstep(.8,.95,vWN.y);${own ? 'vec3 BP=(own*vec4(vWP,1.)).xyz;DB=dab(face(BP,mat3(own)*vWN)*4.2,1.1);fl=0.;' : local ? 'vec3 BP=vLP*1.6;DB=dab(face(vLP,vLN)*4.6,1.1);fl=0.;' : 'vec3 BP=vWP;DB=mix(dab(face(vWP,vWN)*2.1,1.1),dab(vWP.xz*1.25,-.55),fl);'}
        normal=normalize(normal+(viewMatrix*vec4((DB.xyz-.5)*vec3(.5,.25,.5)*min(bk,1.2)*mix(.7,.2,fl),0.)).xyz);`)
      .replace('#include <opaque_fragment>', `
        vec2 pp=BP.xz*fq+BP.y*vec2(.9,1.4);
        float n1=fb(pp*1.6),n2=fb(pp*vec2(5.,1.6)+9.);
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4);
        float J=Lm+(n1-.47)*.34+(n2-.47)*.16+(DB.x-.5)*bk*mix(.16,.1,fl);
        float b=${soft ? '.7*smoothstep(-.02,.34,J)+.3*smoothstep(.3,.7,J)' : '.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J)'};
        vec3 dc=diffuseColor.rgb*(1.+.34*(smoothstep(.42,.5,n1)-.5)*vy+.22*(n2-.47)+(DB.y-.5)*bk*mix(.24,.13,fl));dc*=mix(vec3(1.),DB.z>.5?vec3(1.10,.95,1.02):vec3(.93,1.,1.08),abs(DB.z-.5)*2.*bk*.6);
        float up=clamp(vWN.y*.5+.5,0.,1.);
        vec3 sh=dc*mix(md[4],md[5],up);
        float sb=beam(vWP.xz);vec3 li=dc*sunny(smoothstep(.3,.85,b),sb);
        vec3 oc=mix(sh,li,b);
        float fr=pow(1.-clamp(dot(normalize(vViewPosition),normalize(normal)),0.,1.),3.);
        oc+=dc*mix(md[5]*1.1*up,md[6]*(.4+.6*sb),b)*fr;
        oc+=dc*lamp(vWP+vWN*.05);outgoingLight=max(oc,vec3(0.))+totalEmissiveRadiance*(.8+.4*n1);
        #include <opaque_fragment>${own ? '\ngl_FragColor.a=0.;' : ''}`); // 알파 0은 사람이라는 표시. 붓질이 사람을 따로 다룬다
  };
  m.customProgramCacheKey = () => 'paint' + own + local + soft;
  return cache[key] = m;
}

export const ball = new THREE.SphereGeometry(1, 32, 22);
export const capsule = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20);
export function add(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos); m.rotation.set(...rot);
  typeof scale === 'number' ? m.scale.setScalar(scale) : m.scale.set(...scale);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}

/* ---------- 풀 ---------- */
// 풀잎은 한 포기씩 심고, 바람과 눌림은 그래픽 카드가 계산한다. 조명 계산은 paint와 같은 색 규칙을 쓰되 가볍게 줄였다
export const FIELD = { x: 0, z: -.5, size: 27, n: 128 }; // 눌림을 기록하는 넓이와 칸 수
export function grassPaint(color, { tip = .4, stiff = 1 } = {}) {
  const m = new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { lp: lamps, rch: reach, md: mood, wt: wind.time, press: wind.press, ring: wind.ring, tip: { value: tip }, stiff: { value: stiff } });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${NOISE}${SUNBEAM}${LAMP}`)
      .replace('#include <beginnormal_vertex>', `
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${FIELD.x.toFixed(2)},${FIELD.z.toFixed(2)}))/${FIELD.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`)
      .replace('#include <begin_vertex>', 'vec3 transformed=GP;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;' + NOISE + SUNBEAM)
      .replace('#include <normal_fragment_maps>', 'normal=normalize(vNormal);')
      .replace('#include <opaque_fragment>', `
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'grass';
  return m;
}
