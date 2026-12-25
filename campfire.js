// 모닥불: 돌을 두른 장작더미와 앉을 통나무, 붓으로 그린 듯 일렁이는 불꽃
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { PI, sin, cos } = Math;
export const FIRE = [-1.3, -.75]; // 큰 트리 앞의 빈 눈밭
const SEATS = [[-1.5, .15, 1.45], [-.5, -1.42, .3], [1.12, -1.05, -.75]]; // 불을 둘러싼 통나무: 불에서 잰 자리와 방향. 앞쪽은 비워 둔다
export const HEARTH = [[...FIRE, .62], ...SEATS.flatMap(([x, z, a]) => [-.32, .32].map(k => [FIRE[0] + x + k * cos(a), FIRE[1] + z - k * sin(a), .24]))]; // 걸을 때 비켜 가는 곳

export function makeCampfire({ scene, add, paint, height, snowSlab, glow, glowTex, block, SNOW, far }) {
  const [x, z] = FIRE, y = height(x, z), snow = paint(SNOW, { vary: .25 }), at = (g, dx, dz, up = 0) => g.translate(x + dx, height(x + dx, z + dz) + up, z + dz);
  block.push(...HEARTH);
  // 녹은 자리의 재와 둘러놓은 돌
  add(scene, at(new THREE.CylinderGeometry(.5, .56, .05, 24), 0, 0, .01), paint('#4a3550'));
  const stones = [], caps = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + .1 * sin(i * 5), r = .125 + .025 * sin(i * 7), px = .6 * cos(a), pz = .6 * sin(a);
    stones.push(at(new THREE.IcosahedronGeometry(r, 1).scale(1.15, .85, .95).rotateY(i * 1.7), px, pz, .06)); if (i % 3 !== 1) caps.push(at(new THREE.SphereGeometry(r * .82, 10, 7).scale(1.1, .4, .95), px * 1.05, pz * 1.05, .06 + r * .68)); }
  add(scene, mergeGeometries(stones), paint('#7d6f9c')); add(scene, mergeGeometries(caps), snow);
  // 서로 기대 세운 장작과 그 밑의 잉걸불
  const logs = [], ends = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + .3, lean = .62 + .06 * sin(i * 3), put = g => g.rotateX(-lean).translate(0, .3, .25).rotateY(a).translate(x, y + .02, z);
    logs.push(put(new THREE.CylinderGeometry(.052, .072, .86, 9))); ends.push(put(new THREE.CylinderGeometry(.044, .044, .02, 9).translate(0, .435, 0))); }
  add(scene, mergeGeometries(logs), paint('#6d3f3c', { glow: '#2a0a04' })); add(scene, mergeGeometries(ends), paint('#d8a583'));
  add(scene, new THREE.SphereGeometry(1, 16, 8).scale(.3, .1, .3).translate(x, y + .05, z), paint('#ff7a2a', { glow: '#e0561a' }));
  // 앉을 통나무
  const bark = [], cut = [], top = []; for (const [dx, dz, a] of SEATS) { const put = g => at(g.rotateY(a), dx, dz, .15);
    bark.push(put(new THREE.CylinderGeometry(.18, .19, 1.15, 12).rotateZ(PI / 2))); for (const s of [-1, 1]) cut.push(put(new THREE.CylinderGeometry(.145, .145, .02, 12).rotateZ(PI / 2).translate(s * .578, 0, 0)));
    top.push(put(snowSlab(1.02, .3, .1, 3 + dx).translate(0, .18, 0))); }
  add(scene, mergeGeometries(bark), paint('#7a4a4a')); add(scene, mergeGeometries(cut), paint('#d8a583')); add(scene, mergeGeometries(top), snow);

  // 불꽃. 언제나 보는 쪽을 향하고, 가운데로 갈수록 밝은 색을 켜켜이 칠한다
  const keep = { depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }, uniforms = { t: { value: 0 }, at: { value: new THREE.Vector3(x, y + .06, z) }, size: { value: 1 } };
  const flame = new THREE.Mesh(new THREE.PlaneGeometry(2, 1).translate(0, .5, 0), new THREE.ShaderMaterial({ ...keep, uniforms, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}',
    fragmentShader: `uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}` }));
  flame.frustumCulled = false; flame.renderOrder = 3; scene.add(flame);
  // 눈에 번지는 불빛
  const haze = glow(3), pool = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2).scale(2.7, 1, 2.7).translate(x, y + .05, z), new THREE.ShaderMaterial({ ...keep, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    uniforms: { map: { value: glowTex }, k: { value: 0 } }, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}' }));
  pool.renderOrder = 2; pool.layers.set(far); scene.add(pool);
  haze.position.set(x, y + .55, z); let puff = 0;
  return {
    x, z, lamp: new THREE.Vector3(x, y + .8, z + .15), power: 1,
    draw(time, dark) { const k = this.power = 1 + .09 * sin(time * 7.1) + .06 * sin(time * 11.7 + 1) + .05 * sin(time * 17.3); uniforms.t.value = time; uniforms.size.value = .97 + .06 * sin(time * 2.3); haze.scale.setScalar(2.5 * k * (1 + .4 * dark)); haze.material.opacity = .55 + .4 * dark; pool.material.uniforms.k.value = k * (.16 + .34 * dark); },
    sparks(dt, toss) { // 불티는 쉬지 않고, 연기는 가끔 오른다
      if (Math.random() < dt * 9) toss(1, [x, y + .55, z], [.12, 1.5, 0], { color: ['#ff9a3c', '#ffd27a'], shape: 'glow', size: [.07, .13], light: 2.4, life: [.9, 2.1], fall: -.1, wide: .38, spot: .14 });
      if ((puff -= dt) < 0) { puff = .7; toss(1, [x, y + 1.35, z], [.2, .6, .05], { color: ['#cfc3ea'], shape: 'mist', size: [.2, .32], life: [2.2, 3.4], fall: -.04, wide: .1, spot: .06 }); }
    },
  };
}
