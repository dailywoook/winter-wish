var P1=Object.defineProperty;var mn=(i,e)=>()=>(i&&(e=i(i=0)),e);var Jo=(i,e)=>{for(var t in e)P1(i,t,{get:e[t],enumerable:!0})};function L1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function U1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Il(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s0(){let i=Il("canvas");return i.style.display="block",i}function Pl(...i){let e="THREE."+i.shift();xa?xa("log",e,...i):console.log(e,...i)}function r0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=r0(i);let e="THREE."+i.shift();if(xa)xa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function At(...i){i=r0(i);let e="THREE."+i.shift();if(xa)xa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fs(...i){let e=i.join(" ");e in OA||(OA[e]=!0,gt(...i))}function o0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]+"-"+pi[e&255]+pi[e>>8&255]+"-"+pi[e>>16&15|64]+pi[e>>24&255]+"-"+pi[t&63|128]+pi[t>>8&255]+"-"+pi[t>>16&255]+pi[t>>24&255]+pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function N1(i,e){return(i%e+e)%e}function md(i,e,t){return(1-t)*i+t*e}function uf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function l0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function c0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function O1(){let i={enabled:!0,workingColorSpace:Cl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?Bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cl]:{primaries:e,whitePoint:n,transfer:Bl,toXYZ:kA,fromXYZ:HA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:n,transfer:sn,toXYZ:kA,fromXYZ:HA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function xd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}function Ed(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Bd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ao.fromArray(i,r);let a=s.x*Math.abs(Ao.x)+s.y*Math.abs(Ao.y)+s.z*Math.abs(Ao.z),l=e.dot(Ao),c=t.dot(Ao),u=n.dot(Ao);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function JA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Au(i,e,t,n,s,r){ua.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yl.x=r*ua.x-s*ua.y,yl.y=s*ua.x+r*ua.y):yl.copy(ua),i.copy(e),i.x+=yl.x,i.y+=yl.y,i.applyMatrix4(h0)}function ty(i,e,t,n,s,r,o,a){let l;if(e.side===bi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wr,a),l===null)return null;Tu.copy(a),Tu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tu);return c<t.near||c>t.far?null:{distance:c,point:Tu.clone(),object:i}}function Du(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,yu),i.getVertexAttribute("position",l,_u),i.getVertexAttribute("position",c,wu);let u=ty(i,e,t,n,yu,_u,wu,sg);if(u){let f=new G;wa.getBarycoord(sg,yu,_u,wu,f),s&&(i.getVertexAttribute("uv",a,Eu),i.getVertexAttribute("uv",l,Su),i.getVertexAttribute("uv",c,Mu),u.uv=new ve().addScaledVector(Eu,f.x).addScaledVector(Su,f.y).addScaledVector(Mu,f.z)),r&&(i.getVertexAttribute("uv1",a,Eu),i.getVertexAttribute("uv1",l,Su),i.getVertexAttribute("uv1",c,Mu),u.uv1=new ve().addScaledVector(Eu,f.x).addScaledVector(Su,f.y).addScaledVector(Mu,f.z)),o&&(i.getVertexAttribute("normal",a,tg),i.getVertexAttribute("normal",l,ng),i.getVertexAttribute("normal",c,ig),u.normal=new G().addScaledVector(tg,f.x).addScaledVector(ng,f.y).addScaledVector(ig,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new G,materialIndex:0};wa.getNormal(yu,_u,wu,h.normal),u.face=h,u.barycoord=f}return u}function bp(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function mg(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ry(i,e){let t=1-i;return t*t*e}function oy(i,e){return 2*(1-i)*i*e}function ay(i,e){return i*i*e}function Tl(i,e,t,n){return ry(i,e)+oy(i,t)+ay(i,n)}function ly(i,e){let t=1-i;return t*t*t*e}function cy(i,e){let t=1-i;return 3*t*t*i*e}function uy(i,e){return 3*(1-i)*i*i*e}function hy(i,e){return i*i*i*e}function Dl(i,e,t,n,s){return ly(i,e)+cy(i,t)+uy(i,n)+hy(i,s)}function fy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=f0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=gy(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let p=i[h],m=i[h+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return ql(r,o,t,a,l,c,0),o}function f0(i,e,t,n,s){let r;if(s===Dy(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ag(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ag(o/n|0,i[o],i[o+1],r);return r&&Ta(r,r.next)&&(Jl(r),r=r.next),r}function _o(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ta(t,t.next)||bn(t.prev,t,t.next)===0)){if(Jl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ql(i,e,t,n,s,r,o){if(!i)return;!o&&r&&wy(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?py(i,n,s,r):dy(i)){e.push(l.i,i.i,c.i),Jl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=my(_o(i),e),ql(i,e,t,n,s,r,2)):o===2&&Ay(i,e,t,n,s,r):ql(_o(i),e,t,n,s,r,1);break}}}function dy(i){let e=i.prev,t=i,n=i.next;if(bn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=p&&bl(s,a,r,l,o,c,m.x,m.y)&&bn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function py(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,p=Math.min(a,l,c),m=Math.min(u,f,h),v=Math.max(a,l,c),d=Math.max(u,f,h),g=Kd(p,m,e,t,n),x=Kd(v,d,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=g&&S&&S.z<=x;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=d&&E!==s&&E!==o&&bl(a,u,l,f,c,h,E.x,E.y)&&bn(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=p&&S.x<=v&&S.y>=m&&S.y<=d&&S!==s&&S!==o&&bl(a,u,l,f,c,h,S.x,S.y)&&bn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=d&&E!==s&&E!==o&&bl(a,u,l,f,c,h,E.x,E.y)&&bn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=d&&S!==s&&S!==o&&bl(a,u,l,f,c,h,S.x,S.y)&&bn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function my(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ta(n,s)&&p0(n,t,t.next,s)&&Kl(n,s)&&Kl(s,n)&&(e.push(n.i,t.i,s.i),Jl(t),Jl(t.next),t=i=s),t=t.next}while(t!==i);return _o(t)}function Ay(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&My(o,a)){let l=m0(o,a);o=_o(o,o.next),l=_o(l,l.next),ql(o,e,t,n,s,r,0),ql(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gy(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=f0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sy(c))}s.sort(xy);for(let r=0;r<s.length;r++)t=vy(s[r],t);return t}function xy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vy(i,e){let t=yy(i,e);if(!t)return e;let n=m0(t,i);return _o(n,n.next),_o(t,t.next)}function yy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ta(i,t))return t;do{if(Ta(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&d0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Kl(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&_y(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function _y(i,e){return bn(i.prev,i,e.prev)<0&&bn(e.next,i,i.next)<0}function wy(i,e,t,n){let s=i;do s.z===0&&(s.z=Kd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ey(s)}function Ey(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Kd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function d0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function bl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&d0(i,e,t,n,s,r,o,a)}function My(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!by(i,e)&&(Kl(i,e)&&Kl(e,i)&&Ty(i,e)&&(bn(i.prev,i,e.prev)||bn(i,e.prev,e))||Ta(i,e)&&bn(i.prev,i,i.next)>0&&bn(e.prev,e,e.next)>0)}function bn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ta(i,e){return i.x===e.x&&i.y===e.y}function p0(i,e,t,n){let s=Pu(bn(i,e,t)),r=Pu(bn(i,e,n)),o=Pu(bn(t,n,i)),a=Pu(bn(t,n,e));return!!(s!==r&&o!==a||s===0&&Iu(i,t,e)||r===0&&Iu(i,n,e)||o===0&&Iu(t,i,n)||a===0&&Iu(t,e,n))}function Iu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pu(i){return i>0?1:i<0?-1:0}function by(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&p0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kl(i,e){return bn(i.prev,i,i.next)<0?bn(i,e,i.next)>=0&&bn(i,i.prev,e)>=0:bn(i,e,i.prev)<0||bn(i,i.next,e)<0}function Ty(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function m0(i,e){let t=Jd(i.i,i.x,i.y),n=Jd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ag(i,e,t,n){let s=Jd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function gg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Cy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function To(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vg(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gi(i){let e={};for(let t=0;t<i.length;t++){let n=To(i[t]);for(let s in n)e[s]=n[s]}return e}function vg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function By(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}function fa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function A0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ly(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fy(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=A0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ly(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function yg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _g(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Tg(i,e){return i.distance-e.distance}function ep(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ep(r[o],e,t,!0)}}function Cp(i,e,t,n){let s=Qy(n);switch(t){case vp:return i*e;case Pa:return i*e/s.components*s.byteLength;case Dh:return i*e/s.components*s.byteLength;case qr:return i*e*2/s.components*s.byteLength;case Rh:return i*e*2/s.components*s.byteLength;case yp:return i*e*3/s.components*s.byteLength;case us:return i*e*4/s.components*s.byteLength;case Ch:return i*e*4/s.components*s.byteLength;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Lh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case Ph:return Math.max(i,8)*Math.max(e,8)/2;case Fh:case Uh:case Oh:case zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nh:case ac:case kh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $h:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ef:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tf:case nf:case sf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rf:case of:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lc:case af:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qy(i){switch(i){case ci:case mp:return{byteLength:1,components:1};case Ia:case Ap:case Wn:return{byteLength:2,components:1};case bh:case Th:return{byteLength:2,components:4};case bs:case Mh:case Ai:return{byteLength:4,components:1};case gp:case xp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Dg,np,Rg,Eo,Cg,Ca,Wr,bi,Qn,So,Ba,ip,sp,rp,as,Mo,Bg,Ig,Pg,Lg,ls,Cn,Fg,Ug,Xr,mr,Ng,Og,zg,kg,Hg,Gg,Vg,Qg,Wg,ku,Hu,Gu,Aa,Vu,Qu,Wu,Xu,Eh,Xg,Yg,Hs,op,ap,lp,cp,up,hp,fp,Qd,qg,dp,Ar,Yr,tc,nc,Xi,Ls,Yu,rn,Sh,pp,ai,Kg,cs,ci,mp,Ap,Ia,Mh,bs,Ai,Wn,bh,Th,bo,gp,xp,vp,yp,us,Us,Gs,Pa,Dh,qr,Rh,Ch,ic,sc,rc,oc,Bh,Ih,Ph,Lh,Fh,Uh,Nh,Oh,zh,ac,kh,Hh,Gh,Vh,Qh,Wh,Xh,Yh,qh,Kh,Jh,Zh,jh,$h,ef,tf,nf,sf,rf,of,lc,af,Rl,qu,Ou,Wd,Xd,Yd,qd,Jg,lf,Zg,gr,_i,Cl,Bl,sn,zu,jg,$g,e0,t0,_p,n0,i0,wp,Ep,Sp,cf,Mp,ss,ga,F1,OA,xa,a0,Ns,pi,pd,Ku,ve,Vn,G,Ad,zA,vt,gd,kA,HA,Wt,Zo,Ju,z1,va,k1,vd,Ei,Rt,Zu,gn,Ll,ju,ct,jo,xs,H1,G1,Ir,ou,Vi,GA,VA,Yi,ya,V1,QA,$o,or,au,ml,Q1,W1,WA,XA,YA,qA,X1,ea,yd,_d,wd,Si,yt,Y1,_a,u0,vs,po,ut,mi,Fl,Fi,ys,ar,Sd,lr,ta,na,KA,Md,bd,Td,Dd,Rd,Cd,wa,qi,cr,_s,lu,ia,sa,ra,Pr,Lr,mo,Al,cu,uu,Ao,q1,Gn,hu,K1,An,Ul,fr,dr,_t,J1,gl,Id,rs,Z1,is,Pd,oa,Qi,xl,Is,fu,du,qt,Nl,yi,Ea,Ld,j1,$1,Wi,ey,Os,Sa,aa,vl,la,ca,ua,yl,h0,pu,_l,mu,ZA,Fd,jA,Ol,ur,Ud,gu,xu,Ma,ws,$A,go,vu,eg,yu,_u,wu,tg,ng,ig,Eu,Su,Mu,Nd,bu,sg,Tu,Ht,wl,rg,og,ag,El,Ru,Od,lg,zd,Ur,$u,Nr,cg,ny,Or,Es,ha,ug,Cu,hg,iy,Sl,Ml,Mi,xo,sy,Bu,zr,fg,eh,zl,kl,Ss,Hl,Gl,$n,Ki,Gt,Ms,th,Ji,ba,nh,dg,pg,kd,Hd,Gd,li,Vl,ih,Ql,sh,Wl,Xl,yo,rh,oh,Yl,zs,Zd,vo,pr,Ry,kr,ks,Tn,wt,Rn,os,Zl,ff,Iy,Py,tn,ah,Hr,lh,ch,Gr,uh,hh,fh,dh,Zi,Vr,ph,mh,Ah,jl,Qr,gh,xh,g0,vh,yh,Vd,wg,Eg,_h,Fu,Uu,Ps,ji,Fr,Sg,Mg,wi,$l,jd,ec,Da,da,pa,Ra,wh,Dp,Uy,Rp,Ny,Oy,zy,ky,Hy,Gy,Vy,Nu,$d,yn,b2,bg,wo,tp,Bp=mn(()=>{Dg=0,np=1,Rg=2,Eo=1,Cg=2,Ca=3,Wr=0,bi=1,Qn=2,So=0,Ba=1,ip=2,sp=3,rp=4,as=5,Mo=100,Bg=101,Ig=102,Pg=103,Lg=104,ls=200,Cn=201,Fg=202,Ug=203,Xr=204,mr=205,Ng=206,Og=207,zg=208,kg=209,Hg=210,Gg=211,Vg=212,Qg=213,Wg=214,ku=0,Hu=1,Gu=2,Aa=3,Vu=4,Qu=5,Wu=6,Xu=7,Eh=0,Xg=1,Yg=2,Hs=0,op=1,ap=2,lp=3,cp=4,up=5,hp=6,fp=7,Qd="attached",qg="detached",dp=300,Ar=301,Yr=302,tc=303,nc=304,Xi=1e3,Ls=1001,Yu=1002,rn=1003,Sh=1004,pp=1005,ai=1006,Kg=1007,cs=1008,ci=1009,mp=1010,Ap=1011,Ia=1012,Mh=1013,bs=1014,Ai=1015,Wn=1016,bh=1017,Th=1018,bo=1020,gp=35902,xp=35899,vp=1021,yp=1022,us=1023,Us=1026,Gs=1027,Pa=1028,Dh=1029,qr=1030,Rh=1031,Ch=1033,ic=33776,sc=33777,rc=33778,oc=33779,Bh=35840,Ih=35841,Ph=35842,Lh=35843,Fh=36196,Uh=37492,Nh=37496,Oh=37488,zh=37489,ac=37490,kh=37491,Hh=37808,Gh=37809,Vh=37810,Qh=37811,Wh=37812,Xh=37813,Yh=37814,qh=37815,Kh=37816,Jh=37817,Zh=37818,jh=37819,$h=37820,ef=37821,tf=36492,nf=36494,sf=36495,rf=36283,of=36284,lc=36285,af=36286,Rl=2300,qu=2301,Ou=2302,Wd=2303,Xd=2400,Yd=2401,qd=2402,Jg=3200,lf=0,Zg=1,gr="",_i="srgb",Cl="srgb-linear",Bl="linear",sn="srgb",zu=7680,jg=519,$g=512,e0=513,t0=514,_p=515,n0=516,i0=517,wp=518,Ep=519,Sp=35044,cf=35048,Mp="300 es",ss=2e3,ga=2001;F1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(F1.Float16Array=Float16Array);OA={},xa=null;a0={[ku]:ku,[Gu]:Wu,[Vu]:Vu,[Aa]:Qu,[Hu]:Hu,[Wu]:Gu,[Xu]:Xu,[Qu]:Aa},Ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=Math.PI/180,Ku=180/Math.PI;ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],p=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==p||u!==m){let d=l*h+c*p+u*m+f*v;d<0&&(h=-h,p=-p,m=-m,v=-v,d=-d);let g=1-a;if(d<.9995){let x=Math.acos(d),E=Math.sin(x);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E,l=l*g+h*a,c=c*g+p*a,u=u*g+m*a,f=f*g+v*a}else{l=l*g+h*a,c=c*g+p*a,u=u*g+m*a,f=f*g+v*a;let x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*f+l*p-c*h,e[t+1]=l*m+u*h+c*f-a*p,e[t+2]=c*m+u*p+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"YZX":this._x=h*u*f+c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f-h*p*m;break;case"XZY":this._x=h*u*f-c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f+h*p*m;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ad=new G,zA=new Vn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],m=n[8],v=s[0],d=s[3],g=s[6],x=s[1],E=s[4],S=s[7],R=s[2],_=s[5],A=s[8];return r[0]=o*v+a*x+l*R,r[3]=o*d+a*E+l*_,r[6]=o*g+a*S+l*A,r[1]=c*v+u*x+f*R,r[4]=c*d+u*E+f*_,r[7]=c*g+u*S+f*A,r[2]=h*v+p*x+m*R,r[5]=h*d+p*E+m*_,r[8]=h*g+p*S+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,m=t*f+n*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gd.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gd=new vt,kA=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),HA=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=O1();Ju=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zo===void 0&&(Zo=Il("canvas")),Zo.width=e.width,Zo.height=e.height;let s=Zo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Il("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z1=0,va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xd(s[o].image)):r.push(xd(s[o]))}else r=xd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};k1=0,vd=new G,Ei=class i extends Ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=ai,o=cs,a=us,l=ci,c=i.DEFAULT_ANISOTROPY,u=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=xr(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vd).x}get height(){return this.source.getSize(vd).y}get depth(){return this.source.getSize(vd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case Ls:e.x=e.x<0?0:1;break;case Yu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case Ls:e.y=e.y<0?0:1;break;case Yu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=dp;Ei.DEFAULT_ANISOTROPY=1;Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=kt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],m=l[9],v=l[2],d=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+d)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(p+1)/2,R=(g+1)/2,_=(u+h)/4,A=(f+v)/4,y=(m+d)/4;return E>S&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=_/n,r=A/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-m)*(d-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(d-m)/x,this.y=(f-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zu=class extends Ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ei({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new va(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Zu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ll=class extends Ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ju=class extends Ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,p,m,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,p,m,v,d)}set(e,t,n,s,r,o,a,l,c,u,f,h,p,m,v,d){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=p,g[7]=m,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/jo.setFromMatrixColumn(e,0).length(),r=1/jo.setFromMatrixColumn(e,1).length(),o=1/jo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,m=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,m=c*u,v=c*f;t[0]=h+v*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,m=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,m=a*u,v=a*f;t[0]=l*u,t[4]=m*c-p,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=m*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+m,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,p=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H1,e,G1)}lookAt(e,t,n){let s=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Ir.crossVectors(n,Vi),Ir.lengthSq()===0&&(Math.abs(n.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Ir.crossVectors(n,Vi)),Ir.normalize(),ou.crossVectors(Vi,Ir),s[0]=Ir.x,s[4]=ou.x,s[8]=Vi.x,s[1]=Ir.y,s[5]=ou.y,s[9]=Vi.y,s[2]=Ir.z,s[6]=ou.z,s[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],m=n[2],v=n[6],d=n[10],g=n[14],x=n[3],E=n[7],S=n[11],R=n[15],_=s[0],A=s[4],y=s[8],T=s[12],w=s[1],D=s[5],M=s[9],C=s[13],N=s[2],z=s[6],F=s[10],U=s[14],Y=s[3],V=s[7],j=s[11],k=s[15];return r[0]=o*_+a*w+l*N+c*Y,r[4]=o*A+a*D+l*z+c*V,r[8]=o*y+a*M+l*F+c*j,r[12]=o*T+a*C+l*U+c*k,r[1]=u*_+f*w+h*N+p*Y,r[5]=u*A+f*D+h*z+p*V,r[9]=u*y+f*M+h*F+p*j,r[13]=u*T+f*C+h*U+p*k,r[2]=m*_+v*w+d*N+g*Y,r[6]=m*A+v*D+d*z+g*V,r[10]=m*y+v*M+d*F+g*j,r[14]=m*T+v*C+d*U+g*k,r[3]=x*_+E*w+S*N+R*Y,r[7]=x*A+E*D+S*z+R*V,r[11]=x*y+E*M+S*F+R*j,r[15]=x*T+E*C+S*U+R*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],m=e[3],v=e[7],d=e[11],g=e[15],x=l*p-c*h,E=a*p-c*f,S=a*h-l*f,R=o*p-c*u,_=o*h-l*u,A=o*f-a*u;return t*(v*x-d*E+g*S)-n*(m*x-d*R+g*_)+s*(m*E-v*R+g*A)-r*(m*S-v*_+d*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],m=e[12],v=e[13],d=e[14],g=e[15],x=t*a-n*o,E=t*l-s*o,S=t*c-r*o,R=n*l-s*a,_=n*c-r*a,A=s*c-r*l,y=u*v-f*m,T=u*d-h*m,w=u*g-p*m,D=f*d-h*v,M=f*g-p*v,C=h*g-p*d,N=x*C-E*M+S*D+R*w-_*T+A*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return e[0]=(a*C-l*M+c*D)*z,e[1]=(s*M-n*C-r*D)*z,e[2]=(v*A-d*_+g*R)*z,e[3]=(h*_-f*A-p*R)*z,e[4]=(l*w-o*C-c*T)*z,e[5]=(t*C-s*w+r*T)*z,e[6]=(d*S-m*A-g*E)*z,e[7]=(u*A-h*S+p*E)*z,e[8]=(o*M-a*w+c*y)*z,e[9]=(n*w-t*M-r*y)*z,e[10]=(m*_-v*S+g*x)*z,e[11]=(f*S-u*_-p*x)*z,e[12]=(a*T-o*D-l*y)*z,e[13]=(t*D-n*T+s*y)*z,e[14]=(v*E-m*R-d*x)*z,e[15]=(u*R-f*E+h*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,m=r*f,v=o*u,d=o*f,g=a*f,x=l*c,E=l*u,S=l*f,R=n.x,_=n.y,A=n.z;return s[0]=(1-(v+g))*R,s[1]=(p+S)*R,s[2]=(m-E)*R,s[3]=0,s[4]=(p-S)*_,s[5]=(1-(h+g))*_,s[6]=(d+x)*_,s[7]=0,s[8]=(m+E)*A,s[9]=(d-x)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=jo.set(s[0],s[1],s[2]).length(),a=jo.set(s[4],s[5],s[6]).length(),l=jo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xs.copy(this);let c=1/o,u=1/a,f=1/l;return xs.elements[0]*=c,xs.elements[1]*=c,xs.elements[2]*=c,xs.elements[4]*=u,xs.elements[5]*=u,xs.elements[6]*=u,xs.elements[8]*=f,xs.elements[9]*=f,xs.elements[10]*=f,t.setFromRotationMatrix(xs),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ss,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===ss)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ga)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ss,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===ss)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ga)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},jo=new G,xs=new ct,H1=new G(0,0,0),G1=new G(1,1,1),Ir=new G,ou=new G,Vi=new G,GA=new ct,VA=new Vn,Yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return GA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(GA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return VA.setFromEuler(this),this.setFromQuaternion(VA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V1=0,QA=new G,$o=new Vn,or=new ct,au=new G,ml=new G,Q1=new G,W1=new Vn,WA=new G(1,0,0),XA=new G(0,1,0),YA=new G(0,0,1),qA={type:"added"},X1={type:"removed"},ea={type:"childadded",child:null},yd={type:"childremoved",child:null},_d=!0,wd=!0,Si=class i extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Yi,n=new Vn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new vt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=_d,this.matrixWorldAutoUpdate=wd,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.multiply($o),this}rotateOnWorldAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.premultiply($o),this}rotateX(e){return this.rotateOnAxis(WA,e)}rotateY(e){return this.rotateOnAxis(XA,e)}rotateZ(e){return this.rotateOnAxis(YA,e)}translateOnAxis(e,t){return QA.copy(e).applyQuaternion(this.quaternion),this.position.add(QA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(WA,e)}translateY(e){return this.translateOnAxis(XA,e)}translateZ(e){return this.translateOnAxis(YA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?au.copy(e):au.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ml,au,this.up):or.lookAt(au,ml,this.up),this.quaternion.setFromRotationMatrix(or),s&&(or.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(or),this.quaternion.premultiply($o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qA),ea.child=e,this.dispatchEvent(ea),ea.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X1),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qA),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,Q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,W1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_d=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wd=e}};Si.DEFAULT_UP=new G(0,1,0);yt=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y1={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),g=this._getHandJoint(c,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},po={h:0,s:0,l:0};ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=N1(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ed(o,r,e+1/3),this.g=Ed(o,r,e),this.b=Ed(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=_i){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){let n=u0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Wt.workingToColorSpace(mi.copy(this),e),Math.round(kt(mi.r*255,0,255))*65536+Math.round(kt(mi.g*255,0,255))*256+Math.round(kt(mi.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(mi.copy(this),t);let n=mi.r,s=mi.g,r=mi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=_i){Wt.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,s=mi.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(po),vs.s===0&&(vs.h=po.h),po.s===0&&(po.h=vs.h);let n=md(vs.h,po.h,t),s=md(vs.s,po.s,t),r=md(vs.l,po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new ut;ut.NAMES=u0;Fl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ys=new G,ar=new G,Sd=new G,lr=new G,ta=new G,na=new G,KA=new G,Md=new G,bd=new G,Td=new G,Dd=new Rt,Rd=new Rt,Cd=new Rt,wa=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ys.subVectors(e,t),s.cross(ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ys.subVectors(s,t),ar.subVectors(n,t),Sd.subVectors(e,t);let o=ys.dot(ys),a=ys.dot(ar),l=ys.dot(Sd),c=ar.dot(ar),u=ar.dot(Sd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dd.setScalar(0),Rd.setScalar(0),Cd.setScalar(0),Dd.fromBufferAttribute(e,t),Rd.fromBufferAttribute(e,n),Cd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dd,r.x),o.addScaledVector(Rd,r.y),o.addScaledVector(Cd,r.z),o}static isFrontFacing(e,t,n,s){return ys.subVectors(n,t),ar.subVectors(e,t),ys.cross(ar).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ys.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),ys.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ta.subVectors(s,n),na.subVectors(r,n),Md.subVectors(e,n);let l=ta.dot(Md),c=na.dot(Md);if(l<=0&&c<=0)return t.copy(n);bd.subVectors(e,s);let u=ta.dot(bd),f=na.dot(bd);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ta,o);Td.subVectors(e,r);let p=ta.dot(Td),m=na.dot(Td);if(m>=0&&p<=m)return t.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(na,a);let d=u*m-p*f;if(d<=0&&f-u>=0&&p-m>=0)return KA.subVectors(r,s),a=(f-u)/(f-u+(p-m)),t.copy(s).addScaledVector(KA,a);let g=1/(d+v+h);return o=v*g,a=h*g,t.copy(n).addScaledVector(ta,o).addScaledVector(na,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_s.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_s.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_s.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_s):_s.fromBufferAttribute(r,o),_s.applyMatrix4(e.matrixWorld),this.expandByPoint(_s);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lu.copy(n.boundingBox)),lu.applyMatrix4(e.matrixWorld),this.union(lu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_s),_s.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Al),cu.subVectors(this.max,Al),ia.subVectors(e.a,Al),sa.subVectors(e.b,Al),ra.subVectors(e.c,Al),!Bd(q1,ia,sa,ra,cu)))return!1;Pr.subVectors(sa,ia),Lr.subVectors(ra,sa),mo.subVectors(ia,ra);let t=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-mo.z,mo.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,mo.z,0,-mo.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-mo.y,mo.x,0];return Bd(t,ia,sa,ra,cu)?(uu.crossVectors(Pr,Lr),t=[uu.x,uu.y,uu.z],Bd(t,ia,sa,ra,cu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_s).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_s).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new G,new G,new G,new G,new G,new G,new G,new G],_s=new G,lu=new qi,ia=new G,sa=new G,ra=new G,Pr=new G,Lr=new G,mo=new G,Al=new G,cu=new G,uu=new G,Ao=new G,q1=[1,0,0,0,1,0,0,0,1];Gn=new G,hu=new ve,K1=0,An=class extends Ns{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sp,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?hf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.applyMatrix3(e),this.setXY(t,hu.x,hu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):l0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):c0(e,this.array)}},Ul=class extends An{constructor(e,t,n){super(new Uint8Array(e),t,n)}},fr=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}},dr=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_t=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},J1=new qi,gl=new G,Id=new G,rs=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let t=gl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Id)),this.expandByPoint(gl.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Z1=0,is=new ct,Pd=new Si,oa=new G,Qi=new qi,xl=new qi,Is=new G,fu=new G,du=new G,qt=class i extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L1(e)?dr:fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return is.makeRotationFromQuaternion(e),this.applyMatrix4(is),this}rotateX(e){return is.makeRotationX(e),this.applyMatrix4(is),this}rotateY(e){return is.makeRotationY(e),this.applyMatrix4(is),this}rotateZ(e){return is.makeRotationZ(e),this.applyMatrix4(is),this}translate(e,t,n){return is.makeTranslation(e,t,n),this.applyMatrix4(is),this}scale(e,t,n){return is.makeScale(e,t,n),this.applyMatrix4(is),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qi.setFromBufferAttribute(r),this.morphTargetsRelative?(fu.addVectors(this.boundingBox.min,Qi.min),du.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(fu),this.boundingBox.expandByPoint(du)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Qi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xl.setFromBufferAttribute(a),this.morphTargetsRelative?(fu.addVectors(Qi.min,xl.min),du.addVectors(Qi.max,xl.max),Qi.expandByPoint(fu),Qi.expandByPoint(du)):(Qi.expandByPoint(xl.min),Qi.expandByPoint(xl.max))}Qi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Is.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Is));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Is.fromBufferAttribute(a,c),l&&(oa.fromBufferAttribute(e,c),Is.add(oa)),s=Math.max(s,n.distanceToSquared(Is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new G,l[T]=new G;let u=new G,f=new G,h=new G,p=new ve,m=new ve,v=new ve,d=new G,g=new G;function x(T,w,D){c[T]=c[w]=c[D]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,D),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,D),f.sub(u),h.sub(u),m.sub(p),v.sub(p);let M=1/(m.x*v.y-v.x*m.y);isFinite(M)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(M),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(M),a[T].add(d),a[w].add(d),a[D].add(d),l[T].add(g),l[w].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let T=0,w=E.length;T<w;++T){let D=E[T],M=D.start,C=D.count;for(let N=M,z=Math.min(e.count,M+C);N<z;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new G,R=new G,_=new G,A=new G;function y(T){_.fromBufferAttribute(s,T),A.copy(_);let w=a[T];S.copy(w),S.sub(_.multiplyScalar(_.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(A.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(A,S).normalize()),R.crossVectors(A,w);let M=R.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,M)}for(let T=0,w=n.count;T<w;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,f=new G;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),v=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Is.fromBufferAttribute(e,t),Is.normalize(),e.setXYZ(t,Is.x,Is.y,Is.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let g=0;g<u;g++)h[m++]=c[p++]}return new An(h,u,f)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sp,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=JA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=JA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};yi=new G,Ea=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?hf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):l0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):c0(e,this.data.array)}},Ld=new G,j1=new G,$1=new vt,Wi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ld.subVectors(n,t).cross(j1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ld),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$1.getNormalMatrix(e),s=this.coplanarPoint(Ld).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ey=0,Os=class extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Ba,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=mr,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zu,this.stencilZFail=zu,this.stencilZPass=zu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sa=class extends Os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vl=new G,la=new G,ca=new G,ua=new ve,yl=new ve,h0=new ct,pu=new G,_l=new G,mu=new G,ZA=new ve,Fd=new ve,jA=new ve,Ol=class extends Si{constructor(e=new Sa){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nl(t,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new Ea(n,3,0,!1)),aa.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=aa,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),la.setFromMatrixScale(this.matrixWorld),h0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ca.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Au(pu.set(-.5,-.5,0),ca,o,la,s,r),Au(_l.set(.5,-.5,0),ca,o,la,s,r),Au(mu.set(.5,.5,0),ca,o,la,s,r),ZA.set(0,0),Fd.set(1,0),jA.set(1,1);let a=e.ray.intersectTriangle(pu,_l,mu,!1,vl);if(a===null&&(Au(_l.set(-.5,.5,0),ca,o,la,s,r),Fd.set(0,1),a=e.ray.intersectTriangle(pu,mu,_l,!1,vl),a===null))return;let l=e.ray.origin.distanceTo(vl);l<e.near||l>e.far||t.push({distance:l,point:vl.clone(),uv:wa.getInterpolation(vl,pu,_l,mu,ZA,Fd,jA,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};ur=new G,Ud=new G,gu=new G,xu=new G,Ma=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ud.copy(e).add(t).multiplyScalar(.5),gu.copy(t).sub(e).normalize(),xu.copy(this.origin).sub(Ud);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gu),a=xu.dot(this.direction),l=-xu.dot(gu),c=xu.lengthSq(),u=Math.abs(1-o*o),f,h,p,m;if(u>0)if(f=o*l-a,h=o*a-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ud).addScaledVector(gu,h),p}intersectSphere(e,t){if(e.radius<0)return null;ur.subVectors(e.center,this.origin);let n=ur.dot(this.direction),s=ur.dot(ur)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=t.x-o.x,v=t.y-o.y,d=t.z-o.z,g=n.x-o.x,x=n.y-o.y,E=n.z-o.z,S=Math.abs(l),R=Math.abs(c),_=Math.abs(u),A,y,T,w,D,M,C,N,z,F,U,Y;if(S>=R&&S>=_?(T=l,M=f,z=m,Y=g,l>=0?(A=c,y=u,w=h,D=p,C=v,N=d,F=x,U=E):(A=u,y=c,w=p,D=h,C=d,N=v,F=E,U=x)):R>=_?(T=c,M=h,z=v,Y=x,c>=0?(A=u,y=l,w=p,D=f,C=d,N=m,F=E,U=g):(A=l,y=u,w=f,D=p,C=m,N=d,F=g,U=E)):(T=u,M=p,z=d,Y=E,u>=0?(A=l,y=c,w=f,D=h,C=m,N=v,F=g,U=x):(A=c,y=l,w=h,D=f,C=v,N=m,F=x,U=g)),T===0)return null;let V=A/T,j=y/T,k=1/T,O=w-V*M,$=D-j*M,X=C-V*z,ee=N-j*z,W=F-V*Y,ae=U-j*Y,se=W*ee-ae*X,te=O*ae-$*W,xe=X*$-ee*O;if(s){if(se<0||te<0||xe<0)return null}else if((se<0||te<0||xe<0)&&(se>0||te>0||xe>0))return null;let ue=se+te+xe;if(ue===0)return null;let le=k*(se*M+te*z+xe*Y);return(ue>0?le<0:le>0)?null:this.at(le/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$A=new ct,go=new Ma,vu=new rs,eg=new G,yu=new G,_u=new G,wu=new G,tg=new G,ng=new G,ig=new G,Eu=new ve,Su=new ve,Mu=new ve,Nd=new Rt,bu=new Rt,sg=new G,Tu=new G,Ht=class extends Si{constructor(e=new qt,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){bu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Nd.fromBufferAttribute(o[c],t),a?bu.addScaledVector(Nd,f):bu.addScaledVector(Nd.sub(n),f))}n.add(bu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(r),go.copy(e.ray).recast(e.near),!(vu.containsPoint(go.origin)===!1&&(go.intersectSphere(vu,eg)===null||go.origin.distanceToSquared(eg)>(e.far-e.near)**2))&&($A.copy(r).invert(),go.copy(e.ray).applyMatrix4($A),!(n.boundingBox!==null&&go.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,go)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let d=h[m],g=o[d.materialIndex],x=Math.max(d.start,p.start),E=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let S=x,R=E;S<R;S+=3){let _=a.getX(S),A=a.getX(S+1),y=a.getX(S+2);s=Du(this,g,e,n,c,u,f,_,A,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=m,g=v;d<g;d+=3){let x=a.getX(d),E=a.getX(d+1),S=a.getX(d+2);s=Du(this,o,e,n,c,u,f,x,E,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let d=h[m],g=o[d.materialIndex],x=Math.max(d.start,p.start),E=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let S=x,R=E;S<R;S+=3){let _=S,A=S+1,y=S+2;s=Du(this,g,e,n,c,u,f,_,A,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=m,g=v;d<g;d+=3){let x=d,E=d+1,S=d+2;s=Du(this,o,e,n,c,u,f,x,E,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};wl=new Rt,rg=new Rt,og=new Rt,ag=new Rt,El=new Rt,Ru=new G,Od=new rs,lg=new ct,zd=new Ma,Ur=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qd,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ru),this.boundingBox.expandByPoint(Ru)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rs),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ru),this.boundingSphere.expandByPoint(Ru)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Od.copy(this.boundingSphere),Od.applyMatrix4(s),e.ray.intersectsSphere(Od)!==!1&&(lg.copy(s).invert(),zd.copy(e.ray).applyMatrix4(lg),!(this.boundingBox!==null&&zd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(El.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,El),n.x=El.x,n.y=El.y,n.z=El.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rg.fromBufferAttribute(s.attributes.skinIndex,e),og.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(wl.copy(t),t.set(0,0,0,0)):(wl.set(t.x,t.y,t.z,1),t.set(0,0,0)),wl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=og.getComponent(r);if(o!==0){let a=rg.getComponent(r);ag.copy(wl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ag,o)}}return t.isVector4&&(t.w=wl.w),t.applyMatrix4(this.bindMatrixInverse)}},$u=class extends Si{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nr=class extends Ei{constructor(e=null,t=1,n=1,s,r,o,a,l,c=rn,u=rn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cg=new ct,ny=new ct,Or=class i{constructor(e=[],t=[]){this.uuid=xr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ny;cg.multiplyMatrices(a,t[r]),cg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nr(t,e,e,us,Ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(gt("Skeleton: No bone found with UUID:",r),o=new $u),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Es=class extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new ct,ug=new ct,Cu=[],hg=new qi,iy=new ct,Sl=new Ht,Ml=new rs,Mi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),hg.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(hg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),Ml.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(Ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sl.geometry=this.geometry,Sl.material=this.material,Sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(n),e.ray.intersectsSphere(Ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),ug.multiplyMatrices(n,ha),Sl.matrixWorld=ug,Sl.raycast(e,Cu);for(let o=0,a=Cu.length;o<a;o++){let l=Cu[o];l.instanceId=r,l.object=this,t.push(l)}Cu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,Pa,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xo=new rs,sy=new ve(.5,.5),Bu=new G,zr=class{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ss,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],m=r[8],v=r[9],d=r[10],g=r[11],x=r[12],E=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,g-m,R-x).normalize(),s[1].setComponents(c+o,p+u,g+m,R+x).normalize(),s[2].setComponents(c+a,p+f,g+v,R+E).normalize(),s[3].setComponents(c-a,p-f,g-v,R-E).normalize(),n)s[4].setComponents(l,h,d,S).normalize(),s[5].setComponents(c-l,p-h,g-d,R-S).normalize();else if(s[4].setComponents(c-l,p-h,g-d,R-S).normalize(),t===ss)s[5].setComponents(c+l,p+h,g+d,R+S).normalize();else if(t===ga)s[5].setComponents(l,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xo)}intersectsSprite(e){xo.center.set(0,0,0);let t=sy.distanceTo(e.center);return xo.radius=.7071067811865476+t,xo.applyMatrix4(e.matrixWorld),this.intersectsSphere(xo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Bu.x=s.normal.x>0?e.max.x:e.min.x,Bu.y=s.normal.y>0?e.max.y:e.min.y,Bu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fg=new ct,eh=class i{constructor(){this.coordinateSystem=ss,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zr),n[s].setFromProjectionMatrix(fg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},zl=class extends Ei{constructor(e=[],t=Ar,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kl=class extends Ei{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends Ei{constructor(e,t,n=bs,s,r,o,a=rn,l=rn,c,u=Us,f=1){if(u!==Us&&u!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hl=class extends Ss{constructor(e,t=bs,n=Ar,s,r,o=rn,a=rn,l,c=Us){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gl=class extends Ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$n=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function m(v,d,g,x,E,S,R,_,A,y,T){let w=S/A,D=R/y,M=S/2,C=R/2,N=_/2,z=A+1,F=y+1,U=0,Y=0,V=new G;for(let j=0;j<F;j++){let k=j*D-C;for(let O=0;O<z;O++){let $=O*w-M;V[v]=$*x,V[d]=k*E,V[g]=N,c.push(V.x,V.y,V.z),V[v]=0,V[d]=0,V[g]=_>0?1:-1,u.push(V.x,V.y,V.z),f.push(O/A),f.push(1-j/y),U+=1}}for(let j=0;j<y;j++)for(let k=0;k<A;k++){let O=h+k+z*j,$=h+k+z*(j+1),X=h+(k+1)+z*(j+1),ee=h+(k+1)+z*j;l.push(O,$,ee),l.push($,X,ee),Y+=6}a.addGroup(p,Y,T),p+=Y,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ki=class i extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,m=n*2+r,v=s+1,d=new G,g=new G;for(let x=0;x<=m;x++){let E=0,S=0,R=0,_=0;if(x<=n){let T=x/n,w=T*Math.PI/2;S=-u-e*Math.cos(w),R=e*Math.sin(w),_=-e*Math.cos(w),E=T*f}else if(x<=n+r){let T=(x-n)/r;S=-u+T*t,R=e,_=0,E=f+T*h}else{let T=(x-n-r)/n,w=T*Math.PI/2;S=u+e*Math.sin(w),R=e*Math.cos(w),_=e*Math.sin(w),E=f+h+T*f}let A=Math.max(0,Math.min(1,E/p)),y=0;x===0?y=-.5/s:x===m&&(y=.5/s);for(let T=0;T<=s;T++){let w=T/s,D=w*Math.PI*2,M=Math.sin(D),C=Math.cos(D);g.x=-R*C,g.y=S,g.z=R*M,a.push(g.x,g.y,g.z),d.set(-R*C,_,R*M),d.normalize(),l.push(d.x,d.y,d.z),c.push(w+y,A)}if(x>0){let T=(x-1)*v;for(let w=0;w<s;w++){let D=T+w,M=T+w+1,C=x*v+w,N=x*v+w+1;o.push(D,M,C),o.push(M,N,C)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gt=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],m=0,v=[],d=n/2,g=0;x(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function x(){let S=new G,R=new G,_=0,A=(t-e)/n;for(let y=0;y<=r;y++){let T=[],w=y/r,D=w*(t-e)+e;for(let M=0;M<=s;M++){let C=M/s,N=C*l+a,z=Math.sin(N),F=Math.cos(N);R.x=D*z,R.y=-w*n+d,R.z=D*F,f.push(R.x,R.y,R.z),S.set(z,A,F).normalize(),h.push(S.x,S.y,S.z),p.push(C,1-w),T.push(m++)}v.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let w=v[T][y],D=v[T+1][y],M=v[T+1][y+1],C=v[T][y+1];(e>0||T!==0)&&(u.push(w,D,C),_+=3),(t>0||T!==r-1)&&(u.push(D,M,C),_+=3)}c.addGroup(g,_,0),g+=_}function E(S){let R=m,_=new ve,A=new G,y=0,T=S===!0?e:t,w=S===!0?1:-1;for(let M=1;M<=s;M++)f.push(0,d*w,0),h.push(0,w,0),p.push(.5,.5),m++;let D=m;for(let M=0;M<=s;M++){let N=M/s*l+a,z=Math.cos(N),F=Math.sin(N);A.x=T*F,A.y=d*w,A.z=T*z,f.push(A.x,A.y,A.z),h.push(0,w,0),_.x=z*.5+.5,_.y=F*.5*w+.5,p.push(_.x,_.y),m++}for(let M=0;M<s;M++){let C=R+M,N=D+M;S===!0?u.push(N,N+1,C):u.push(N+1,N,C),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},th=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new G,S=new G,R=new G;for(let _=0;_<t.length;_+=3)p(t[_+0],E),p(t[_+1],S),p(t[_+2],R),l(E,S,R,x)}function l(x,E,S,R){let _=R+1,A=[];for(let y=0;y<=_;y++){A[y]=[];let T=x.clone().lerp(S,y/_),w=E.clone().lerp(S,y/_),D=_-y;for(let M=0;M<=D;M++)M===0&&y===_?A[y][M]=T:A[y][M]=T.clone().lerp(w,M/D)}for(let y=0;y<_;y++)for(let T=0;T<2*(_-y)-1;T++){let w=Math.floor(T/2);T%2===0?(h(A[y][w+1]),h(A[y+1][w]),h(A[y][w])):(h(A[y][w+1]),h(A[y+1][w+1]),h(A[y+1][w]))}}function c(x){let E=new G;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(x),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function u(){let x=new G;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let S=d(x)/2/Math.PI+.5,R=g(x)/Math.PI+.5;o.push(S,1-R)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let E=o[x+0],S=o[x+2],R=o[x+4],_=Math.max(E,S,R),A=Math.min(E,S,R);_>.9&&A<.1&&(E<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function p(x,E){let S=x*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function m(){let x=new G,E=new G,S=new G,R=new G,_=new ve,A=new ve,y=new ve;for(let T=0,w=0;T<r.length;T+=9,w+=6){x.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),_.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),R.copy(x).add(E).add(S).divideScalar(3);let D=d(R);v(_,w+0,x,D),v(A,w+2,E,D),v(y,w+4,S,D)}}function v(x,E,S,R){R<0&&x.x===1&&(o[E]=x.x-1),S.x===0&&S.z===0&&(o[E]=R/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new ct;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends Ji{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nh=class extends ba{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};dg=new G,pg=new G,kd=new bp,Hd=new bp,Gd=new bp,li=class extends Ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(pg.subVectors(s[0],s[1]).add(s[0]),c=pg);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(dg.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=dg),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(u),p);v<1e-4&&(v=1),m<1e-4&&(m=v),d<1e-4&&(d=v),kd.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,d),Hd.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,d),Gd.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,d)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Hd.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Gd.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(kd.calc(l),Hd.calc(l),Gd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Vl=class extends Ji{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dl(e,s.x,r.x,o.x,a.x),Dl(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ih=class extends Ji{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dl(e,s.x,r.x,o.x,a.x),Dl(e,s.y,r.y,o.y,a.y),Dl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Ji{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends Ji{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Ji{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tl(e,s.x,r.x,o.x),Tl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Ji{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tl(e,s.x,r.x,o.x),Tl(e,s.y,r.y,o.y),Tl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mg(a,l.x,c.x,u.x,f.x),mg(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:li,CubicBezierCurve:Vl,CubicBezierCurve3:ih,EllipseCurve:ba,LineCurve:Ql,LineCurve3:sh,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:Xl,SplineCurve:yo}),oh=class extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yl=class extends oh{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ql(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wl(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Vl(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ba(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zs=class extends Yl{constructor(e){super(e),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yl().fromJSON(s))}return this}};Zd=class{static triangulate(e,t,n=2){return fy(e,t,n)}},vo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gg(e),xg(n,e);let o=e.length;t.forEach(gg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xg(n,t[l]);let a=Zd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};pr=class i extends qt{constructor(e=new zs([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ry,E,S=!1,R,_,A,y;if(g){E=g.getSpacedPoints(u),S=!0,h=!1;let ce=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,ce),_=new G,A=new G,y=new G}h||(d=0,p=0,m=0,v=0);let T=a.extractPoints(c),w=T.shape,D=T.holes;!vo.isClockWise(w)&&(w=w.reverse());for(let ce=0,we=D.length;ce<we;ce++){let ye=D[ce];vo.isClockWise(ye)&&(D[ce]=ye.reverse())}function C(ce){let ye=10000000000000001e-36,Re=ce[0];for(let Ee=1;Ee<=ce.length;Ee++){let Ve=Ee%ce.length,Pe=ce[Ve],it=Pe.x-Re.x,rt=Pe.y-Re.y,Et=it*it+rt*rt,K=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Re.x),Math.abs(Re.y)),nn=ye*K*K;if(Et<=nn){ce.splice(Ve,1),Ee--;continue}Re=Pe}}C(w),D.forEach(C);let N=D.length,z=w;for(let ce=0;ce<N;ce++){let we=D[ce];w=w.concat(we)}function F(ce,we,ye){return we||At("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(we,ye)}let U=w.length;function Y(ce,we,ye){let Re,Ee,Ve,Pe=ce.x-we.x,it=ce.y-we.y,rt=ye.x-ce.x,Et=ye.y-ce.y,K=Pe*Pe+it*it,nn=Pe*Et-it*rt;if(Math.abs(nn)>Number.EPSILON){let St=Math.sqrt(K),ln=Math.sqrt(rt*rt+Et*Et),Le=we.x-it/St,bt=we.y+Pe/St,qe=ye.x-Et/ln,xt=ye.y+rt/ln,H=((qe-Le)*Et-(xt-bt)*rt)/(Pe*Et-it*rt);Re=Le+Pe*H-ce.x,Ee=bt+it*H-ce.y;let B=Re*Re+Ee*Ee;if(B<=2)return new ve(Re,Ee);Ve=Math.sqrt(B/2)}else{let St=!1;Pe>Number.EPSILON?rt>Number.EPSILON&&(St=!0):Pe<-Number.EPSILON?rt<-Number.EPSILON&&(St=!0):Math.sign(it)===Math.sign(Et)&&(St=!0),St?(Re=-it,Ee=Pe,Ve=Math.sqrt(K)):(Re=Pe,Ee=it,Ve=Math.sqrt(K/2))}return new ve(Re/Ve,Ee/Ve)}let V=[];for(let ce=0,we=z.length,ye=we-1,Re=ce+1;ce<we;ce++,ye++,Re++)ye===we&&(ye=0),Re===we&&(Re=0),V[ce]=Y(z[ce],z[ye],z[Re]);let j=[],k,O=V.concat();for(let ce=0,we=N;ce<we;ce++){let ye=D[ce];k=[];for(let Re=0,Ee=ye.length,Ve=Ee-1,Pe=Re+1;Re<Ee;Re++,Ve++,Pe++)Ve===Ee&&(Ve=0),Pe===Ee&&(Pe=0),k[Re]=Y(ye[Re],ye[Ve],ye[Pe]);j.push(k),O=O.concat(k)}let $;if(d===0)$=vo.triangulateShape(z,D);else{let ce=[],we=[];for(let ye=0;ye<d;ye++){let Re=ye/d,Ee=p*Math.cos(Re*Math.PI/2),Ve=m*Math.sin(Re*Math.PI/2)+v;for(let Pe=0,it=z.length;Pe<it;Pe++){let rt=F(z[Pe],V[Pe],Ve);te(rt.x,rt.y,-Ee),Re===0&&ce.push(rt)}for(let Pe=0,it=N;Pe<it;Pe++){let rt=D[Pe];k=j[Pe];let Et=[];for(let K=0,nn=rt.length;K<nn;K++){let St=F(rt[K],k[K],Ve);te(St.x,St.y,-Ee),Re===0&&Et.push(St)}Re===0&&we.push(Et)}}$=vo.triangulateShape(ce,we)}let X=$.length,ee=m+v;for(let ce=0;ce<U;ce++){let we=h?F(w[ce],O[ce],ee):w[ce];S?(A.copy(R.normals[0]).multiplyScalar(we.x),_.copy(R.binormals[0]).multiplyScalar(we.y),y.copy(E[0]).add(A).add(_),te(y.x,y.y,y.z)):te(we.x,we.y,0)}for(let ce=1;ce<=u;ce++)for(let we=0;we<U;we++){let ye=h?F(w[we],O[we],ee):w[we];S?(A.copy(R.normals[ce]).multiplyScalar(ye.x),_.copy(R.binormals[ce]).multiplyScalar(ye.y),y.copy(E[ce]).add(A).add(_),te(y.x,y.y,y.z)):te(ye.x,ye.y,f/u*ce)}for(let ce=d-1;ce>=0;ce--){let we=ce/d,ye=p*Math.cos(we*Math.PI/2),Re=m*Math.sin(we*Math.PI/2)+v;for(let Ee=0,Ve=z.length;Ee<Ve;Ee++){let Pe=F(z[Ee],V[Ee],Re);te(Pe.x,Pe.y,f+ye)}for(let Ee=0,Ve=D.length;Ee<Ve;Ee++){let Pe=D[Ee];k=j[Ee];for(let it=0,rt=Pe.length;it<rt;it++){let Et=F(Pe[it],k[it],Re);S?te(Et.x,Et.y+E[u-1].y,E[u-1].x+ye):te(Et.x,Et.y,f+ye)}}}W(),ae();function W(){let ce=s.length/3;if(h){let we=0,ye=U*we;for(let Re=0;Re<X;Re++){let Ee=$[Re];xe(Ee[2]+ye,Ee[1]+ye,Ee[0]+ye)}we=u+d*2,ye=U*we;for(let Re=0;Re<X;Re++){let Ee=$[Re];xe(Ee[0]+ye,Ee[1]+ye,Ee[2]+ye)}}else{for(let we=0;we<X;we++){let ye=$[we];xe(ye[2],ye[1],ye[0])}for(let we=0;we<X;we++){let ye=$[we];xe(ye[0]+U*u,ye[1]+U*u,ye[2]+U*u)}}n.addGroup(ce,s.length/3-ce,0)}function ae(){let ce=s.length/3,we=0;se(z,we),we+=z.length;for(let ye=0,Re=D.length;ye<Re;ye++){let Ee=D[ye];se(Ee,we),we+=Ee.length}n.addGroup(ce,s.length/3-ce,1)}function se(ce,we){let ye=ce.length;for(;--ye>=0;){let Re=ye,Ee=ye-1;Ee<0&&(Ee=ce.length-1);for(let Ve=0,Pe=u+d*2;Ve<Pe;Ve++){let it=U*Ve,rt=U*(Ve+1),Et=we+Re+it,K=we+Ee+it,nn=we+Ee+rt,St=we+Re+rt;ue(Et,K,nn,St)}}}function te(ce,we,ye){l.push(ce),l.push(we),l.push(ye)}function xe(ce,we,ye){le(ce),le(we),le(ye);let Re=s.length/3,Ee=x.generateTopUV(n,s,Re-3,Re-2,Re-1);Ie(Ee[0]),Ie(Ee[1]),Ie(Ee[2])}function ue(ce,we,ye,Re){le(ce),le(we),le(Re),le(we),le(ye),le(Re);let Ee=s.length/3,Ve=x.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);Ie(Ve[0]),Ie(Ve[1]),Ie(Ve[3]),Ie(Ve[1]),Ie(Ve[2]),Ie(Ve[3])}function le(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Ie(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rh[s.type]().fromJSON(s)),new i(n,e.options)}},Ry={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],p=e[s*3+1],m=e[s*3+2],v=e[r*3],d=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(h,1-m),new ve(v,1-g)]:[new ve(a,1-l),new ve(u,1-f),new ve(p,1-m),new ve(d,1-g)]}};kr=class i extends th{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ks=class i extends qt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new G,h=new ve,p=new G,m=new G,v=new G,d=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:d=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=g*1,p.y=-d,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=g*1,p.y=-d,p.z=g*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let x=0;x<=t;x++){let E=n+x*u*s,S=Math.sin(E),R=Math.cos(E);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*S,f.y=e[_].y,f.z=e[_].x*R,o.push(f.x,f.y,f.z),h.x=x/t,h.y=_/(e.length-1),a.push(h.x,h.y);let A=l[3*_+0]*S,y=l[3*_+1],T=l[3*_+0]*R;c.push(A,y,T)}}for(let x=0;x<t;x++)for(let E=0;E<e.length-1;E++){let S=E+x*e.length,R=S,_=S+e.length,A=S+e.length+1,y=S+1;r.push(R,_,y),r.push(A,y,_)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Tn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,p=[],m=[],v=[],d=[];for(let g=0;g<u;g++){let x=g*h-o;for(let E=0;E<c;E++){let S=E*f-r;m.push(S,-x,0),v.push(0,0,1),d.push(E/a),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let E=x+c*g,S=x+c*(g+1),R=x+1+c*(g+1),_=x+1+c*g;p.push(E,S,_),p.push(S,R,_)}this.setIndex(p),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wt=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new G,h=new G,p=[],m=[],v=[],d=[];for(let g=0;g<=n;g++){let x=[],E=g/n,S=o+E*a,R=e*Math.cos(S),_=Math.sqrt(e*e-R*R),A=0;g===0&&o===0?A=.5/t:g===n&&l===Math.PI&&(A=-.5/t);for(let y=0;y<=t;y++){let T=y/t,w=s+T*r;f.x=-_*Math.cos(w),f.y=R,f.z=_*Math.sin(w),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),d.push(T+A,1-E),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let E=u[g][x+1],S=u[g][x],R=u[g+1][x],_=u[g+1][x+1];(g!==0||o>0)&&p.push(E,S,_),(g!==n-1||l<Math.PI)&&p.push(S,R,_)}this.setIndex(p),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Rn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new G,p=new G,m=new G;for(let v=0;v<=n;v++){let d=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;p.x=(e+t*Math.cos(d))*Math.cos(x),p.y=(e+t*Math.cos(d))*Math.sin(x),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let g=(s+1)*v+d-1,x=(s+1)*(v-1)+d-1,E=(s+1)*(v-1)+d,S=(s+1)*v+d;l.push(g,x,S),l.push(x,E,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},os=class i extends qt{constructor(e=new Xl(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new ve,u=new G,f=[],h=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function v(){for(let E=0;E<t;E++)d(E);d(r===!1?t:0),x(),g()}function d(E){u=e.getPointAt(E/t,u);let S=o.normals[E],R=o.binormals[E];for(let _=0;_<=s;_++){let A=_/s*Math.PI*2,y=Math.sin(A),T=-Math.cos(A);l.x=T*S.x+y*R.x,l.y=T*S.y+y*R.y,l.z=T*S.z+y*R.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let R=(s+1)*(E-1)+(S-1),_=(s+1)*E+(S-1),A=(s+1)*E+S,y=(s+1)*(E-1)+S;m.push(R,_,y),m.push(_,A,y)}}function x(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zl=class extends Os{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ut(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};ff={clone:To,merge:gi},Iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iy,this.fragmentShader=Py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=By(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ah=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hr=class extends Os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Eh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lh=class extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Gr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uh=class extends Gr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yd:r=e,a=2*t-n;break;case qd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yd:o=e,l=2*n-t;break;case qd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),v=m*m,d=v*m,g=-h*d+2*h*v-h*m,x=(1+h)*d+(-1.5-2*h)*v+(-.5+h)*m+1,E=(-1-p)*d+(1.5+p)*v+.5*m,S=p*d-p*v;for(let R=0;R!==a;++R)r[R]=g*o[u+R]+x*o[c+R]+E*o[l+R]+S*o[f+R];return r}},hh=class extends Gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},fh=class extends Gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dh=class extends Gr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),v=1-m;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*m;return r}let h=a*2,p=e-1;for(let m=0;m!==a;++m){let v=o[c+m],d=o[l+m],g=p*h+m*2,x=f[g],E=f[g+1],S=e*h+m*2,R=u[S],_=u[S+1],A=Fy(n,t,x,R,s);r[m]=A0(A,v,E,_,d)}return r}};Zi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lu(e.settings)&&(n.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rl:t=this.InterpolantFactoryMethodDiscrete;break;case qu:t=this.InterpolantFactoryMethodLinear;break;case Ou:t=this.InterpolantFactoryMethodSmooth;break;case Wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rl;case this.InterpolantFactoryMethodLinear:return qu;case this.InterpolantFactoryMethodSmooth:return Ou;case this.InterpolantFactoryMethodBezier:return Wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lu(this.settings)&&(yg(this.settings.inTangents,e),yg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lu(this.settings)&&(_g(this.settings.inTangents,e),_g(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(At("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){At("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){At("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&U1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){At("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ou,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,p=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[h+m]||v!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=qu;Vr=class extends Zi{constructor(e,t,n){super(e,t,n)}};Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Rl;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;ph=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}};ph.prototype.ValueTypeName="color";mh=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}};mh.prototype.ValueTypeName="number";Ah=class extends Gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},jl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};jl.prototype.ValueTypeName="quaternion";jl.prototype.InterpolantFactoryMethodSmooth=void 0;Qr=class extends Zi{constructor(e,t,n){super(e,t,n)}};Qr.prototype.ValueTypeName="string";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=Rl;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;gh=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}};gh.prototype.ValueTypeName="vector";xh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new xh,vh=class{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";yh=class extends Si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vd=new ct,wg=new G,Eg=new G,_h=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wg.setFromMatrixPosition(e.matrixWorld),t.position.copy(wg),Eg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fu=new G,Uu=new Vn,Ps=new G,ji=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fu,Uu,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Uu,Ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fu,Uu,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Uu,Ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fr=new G,Sg=new ve,Mg=new ve,wi=class extends ji{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ku*2*Math.atan(Math.tan(pd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Sg,Mg),t.subVectors(Mg,Sg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$l=class extends ji{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jd=class extends _h{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ec=class extends yh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Da=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},da=-90,pa=1,Ra=class extends Si{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wi(da,pa,e,t);s.layers=this.layers,this.add(s);let r=new wi(da,pa,e,t);r.layers=this.layers,this.add(r);let o=new wi(da,pa,e,t);o.layers=this.layers,this.add(o);let a=new wi(da,pa,e,t);a.layers=this.layers,this.add(a);let l=new wi(da,pa,e,t);l.layers=this.layers,this.add(l);let c=new wi(da,pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wh=class extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dp="\\[\\]\\.:\\/",Uy=new RegExp("["+Dp+"]","g"),Rp="[^"+Dp+"]",Ny="[^"+Dp.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Rp),zy=/(WCOD+)?/.source.replace("WCOD",Ny),ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rp),Hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rp),Gy=new RegExp("^"+Oy+zy+ky+Hy+"$"),Vy=["material","materials","bones","map"],Nu=["__proto__","constructor","prototype"],$d=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let t=Gy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nu.includes(n)||Nu.includes(t.objectIndex)||Nu.includes(s)||Nu.includes(r)){At("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;At("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){At("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=$d;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];b2=new Float32Array(1),bg=new ct,wo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ma(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bg),this}intersectObject(e,t=!0,n=[]){return ep(e,this,n,t),n.sort(Tg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ep(e[s],this,n,t);return n.sort(Tg),n}};tp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function z0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jy(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let m=1;m<h.length;m++){let v=h[p],d=h[m];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,h[p]=d)}h.length=p+1;for(let m=0,v=h.length;m<v;m++){let d=h[m];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function Af(i,e,t){return new hc(i,{minFilter:cs,generateMipmaps:e,type:Wn,colorSpace:Cl,depthBuffer:t})}function Fa(i,e,t){return new tn({name:i,uniforms:e,vertexShader:Ft.cube_vert,fragmentShader:t,side:bi,blending:So,depthTest:!1,depthWrite:!1})}function x0(i){return Fa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function v0(i){return Fa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function IE(){return Fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function LE(i,e,t,n,s,r){let o=new ut(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,m=null;function v(R){let _=R.isScene===!0?R.background:null;if(_&&_.isTexture){let A=_.mapping;(A===Ar||A===Yr||A===tc||A===nc)&&R.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=d(R):_=e.get(_)}return _}function d(R){let _=R.background,A=p.get(R);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},p.set(R,A));let y=R.backgroundBlurriness;if(A.texture!==_||A.version!==_.pmremVersion||A.blurriness!==y){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new Lp(i)),A.renderTarget=m.fromTexture(_,y,A.renderTarget),A.texture!==_&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),_.addEventListener("dispose",A.onTextureDispose),A.texture=_),A.version=_.pmremVersion,A.blurriness=y}return A.renderTarget.texture}function g(R){let _=!1,A=v(R);A===null?E(o,a):A&&A.isColor&&(E(A,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,_){let A=v(_);A&&A.isCubeTexture?(c===void 0&&(c=new Ht(new $n(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:To(Qs.backgroundCube.uniforms),vertexShader:Qs.backgroundCube.vertexShader,fragmentShader:Qs.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PE.makeRotationFromEuler(_.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k0),c.material.toneMapped=Wt.getTransfer(A.colorSpace)!==sn,(u!==A||f!==A.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ht(new Tn(2,2),new tn({name:"BackgroundMaterial",uniforms:To(Qs.background.uniforms),vertexShader:Qs.background.vertexShader,fragmentShader:Qs.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(A.colorSpace)!==sn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,_){R.getRGB(df,Tp(i)),t.buffers.color.setClear(df.r,df.g,df.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(R,_=1){o.set(R),a=_,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,E(o,a)},render:g,addToRenderList:x,dispose:S}}function FE(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(D,M,C,N,z){let F=!1,U=f(D,N,C,M);r!==U&&(r=U,c(r.object)),F=p(D,N,C,z),F&&m(D,N,C,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(D,M,C,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,M,C,N){let z=N.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let U=D.isInstancedMesh===!0?D.id:0,Y=F[U];Y===void 0&&(Y={},F[U]=Y);let V=Y[C.id];V===void 0&&(V={},Y[C.id]=V);let j=V[z];return j===void 0&&(j=h(l()),V[z]=j),j}function h(D){let M=[],C=[],N=[];for(let z=0;z<t;z++)M[z]=0,C[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:N,object:D,attributes:{},index:null}}function p(D,M,C,N){let z=r.attributes,F=M.attributes,U=0,Y=C.getAttributes();for(let V in Y)if(Y[V].location>=0){let k=z[V],O=F[V];if(O===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),k===void 0||k.attribute!==O||O&&k.data!==O.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function m(D,M,C,N){let z={},F=M.attributes,U=0,Y=C.getAttributes();for(let V in Y)if(Y[V].location>=0){let k=F[V];k===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(k=D.instanceColor));let O={};O.attribute=k,k&&k.data&&(O.data=k.data),z[V]=O,U++}r.attributes=z,r.attributesNum=U,r.index=N}function v(){let D=r.newAttributes;for(let M=0,C=D.length;M<C;M++)D[M]=0}function d(D){g(D,0)}function g(D,M){let C=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;C[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),z[D]!==M&&(i.vertexAttribDivisor(D,M),z[D]=M)}function x(){let D=r.newAttributes,M=r.enabledAttributes;for(let C=0,N=M.length;C<N;C++)M[C]!==D[C]&&(i.disableVertexAttribArray(C),M[C]=0)}function E(D,M,C,N,z,F,U){U===!0?i.vertexAttribIPointer(D,M,C,z,F):i.vertexAttribPointer(D,M,C,N,z,F)}function S(D,M,C,N){v();let z=N.attributes,F=C.getAttributes(),U=M.defaultAttributeValues;for(let Y in F){let V=F[Y];if(V.location>=0){let j=z[Y];if(j===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let k=j.normalized,O=j.itemSize,$=e.get(j);if($===void 0)continue;let X=$.buffer,ee=$.type,W=$.bytesPerElement,ae=ee===i.INT||ee===i.UNSIGNED_INT||j.gpuType===Mh;if(j.isInterleavedBufferAttribute){let se=j.data,te=se.isInterleavedBuffer===!0?se.stride:se.itemSize,xe=j.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)g(V.location+ue,se.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<V.locationSize;ue++)d(V.location+ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ue=0;ue<V.locationSize;ue++)E(V.location+ue,O/V.locationSize,ee,k,te*W,(xe+O/V.locationSize*ue)*W,ae)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)g(V.location+se,j.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<V.locationSize;se++)d(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,X);for(let se=0;se<V.locationSize;se++)E(V.location+se,O/V.locationSize,ee,k,O*W,O/V.locationSize*se*W,ae)}}else if(U!==void 0){let k=U[Y];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(V.location,k);break;case 3:i.vertexAttrib3fv(V.location,k);break;case 4:i.vertexAttrib4fv(V.location,k);break;default:i.vertexAttrib1fv(V.location,k)}}}}x()}function R(){T();for(let D in n){let M=n[D];for(let C in M){let N=M[C];for(let z in N){let F=N[z];for(let U in F)u(F[U].object),delete F[U];delete N[z]}}delete n[D]}}function _(D){if(n[D.id]===void 0)return;let M=n[D.id];for(let C in M){let N=M[C];for(let z in N){let F=N[z];for(let U in F)u(F[U].object),delete F[U];delete N[z]}}delete n[D.id]}function A(D){for(let M in n){let C=n[M];for(let N in C){let z=C[N];if(z[D.id]===void 0)continue;let F=z[D.id];for(let U in F)u(F[U].object),delete F[U];delete z[D.id]}}}function y(D){for(let M in n){let C=n[M],N=D.isInstancedMesh===!0?D.id:0,z=C[N];if(z!==void 0){for(let F in z){let U=z[F];for(let Y in U)u(U[Y].object),delete U[Y];delete z[F]}delete C[N],Object.keys(C).length===0&&delete n[M]}}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function UE(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function NE(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==us&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let y=A===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ci&&A!==Ai&&!y&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:R,samples:_}}function OE(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let m=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!d)r?u(null):c();else{let x=r?0:n,E=x*4,S=g.clippingState||null;l.value=S,S=u(m,h,E,p);for(let R=0;R!==E;++R)S[R]=t[R];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,m){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,m!==!0||d===null){let g=p+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<g)&&(d=new Float32Array(g));for(let E=0,S=p;E!==v;++E,S+=4)o.copy(f[E]).applyMatrix4(x,a),o.normal.toArray(d,S),d[S+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function QE(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WE(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XE(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kE}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function YE(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===tc||p===nc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new hc(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,m=p===tc||p===nc,v=p===Ar||p===Yr;if(m||v){let d=t.get(h),g=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new gf(i)),d=m?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let x=h.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new gf(i)),d=m?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function a(h,p){return p===tc?h.mapping=Ar:p===nc&&(h.mapping=Yr),h}function l(h){let p=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&p++;return p===m}function c(h){let p=h.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function qE(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fs("WebGLRenderer: "+n+" extension not supported."),s}}}function KE(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let d in v)e.update(v[d],i.ARRAY_BUFFER)}function f(m){let v=m.index,d=m.attributes.position,g=0;if(d===void 0)return;let x=v!==null?v.count:d.count-1,E=d.count>=65535?dr:fr,S=new E(Math.ceil(x/3)*6,1),R=S.array;if(v!==null){let A=v.array;g=v.version;for(let y=0,T=0;y<x;y+=3){let w=A[y+0],D=A[y+1],M=A[y+2];R[T++]=w,R[T++]=D,R[T++]=D,R[T++]=M,R[T++]=M,R[T++]=w}}else{g=d.version;for(let A=0,y=0;A<x;A+=3){let T=A+0,w=A+1,D=A+2;R[y++]=T,R[y++]=w,R[y++]=w,R[y++]=D,R[y++]=D,R[y++]=T}}S.version=g;let _=r.get(m);_&&e.remove(_),r.set(m,S)}function h(m){let v=r.get(m);if(v){let d=m.index;d!==null&&v.version<d.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function JE(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let v=0;for(let d=0;d<p;d++)v+=h[d];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ZE(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jE(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let T=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let S=a.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*R*4*f),A=new Ll(_,S,R,f);A.type=Ai,A.needsUpdate=!0;let y=E*4;for(let w=0;w<f;w++){let D=d[w],M=g[w],C=x[w],N=S*R*4*w;for(let z=0;z<D.count;z++){let F=z*y;p===!0&&(s.fromBufferAttribute(D,z),_[N+F+0]=s.x,_[N+F+1]=s.y,_[N+F+2]=s.z,_[N+F+3]=0),m===!0&&(s.fromBufferAttribute(M,z),_[N+F+4]=s.x,_[N+F+5]=s.y,_[N+F+6]=s.z,_[N+F+7]=0),v===!0&&(s.fromBufferAttribute(C,z),_[N+F+8]=s.x,_[N+F+9]=s.y,_[N+F+10]=s.z,_[N+F+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new ve(S,R)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $E(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function tS(i,e,t,n,s,r){let o=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ht(u,f),p=new $l(-1,1,1,-1,0,1),m=null,v=null,d=!1,g,x=null,E=[],S=!1,R=performance.now();this.setSize=function(_,A){o.setSize(_,A),a!==null&&a.setSize(_,A),l!==null&&l.setSize(_,A);for(let y=0;y<E.length;y++){let T=E[y];T.setSize&&T.setSize(_,A)}},this.setEffects=function(_){E=_,S=E.length>0&&E[0].isRenderPass===!0;let A=o.width,y=o.height;E.length>0&&a===null&&(a=new gn(A,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(A,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(w=>w.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ss(A,y),r===!0&&(c.format=Gs,c.type=bo)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(A,y),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,A){if(d||_.toneMapping===Hs&&E.length===0)return!1;if(x=A,A!==null){let y=A.width,T=A.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return S===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Hs,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,d=!0;let A=performance.now(),y=(A-R)/1e3;R=A;let T=o,w=a;for(let D=0;D<E.length;D++){let M=E[D];M.enabled!==!1&&(M.render(_,w,T,y),M.needsSwap!==!1&&(T=w,w=w===a?l:a))}if(m!==_.outputColorSpace||v!==_.toneMapping){m=_.outputColorSpace,v=_.toneMapping,f.defines={},Wt.getTransfer(m)===sn&&(f.defines.SRGB_TRANSFER="");let D=eS[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(x),_.render(h,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function Ua(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=w0[s];if(r===void 0&&(r=new Float32Array(s),w0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ei(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ti(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vf(i,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;i.uniform2fv(this.addr,e),ti(t,e)}}function sS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ei(t,e))return;i.uniform3fv(this.addr,e),ti(t,e)}}function rS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;i.uniform4fv(this.addr,e),ti(t,e)}}function oS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ei(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,n))return;b0.set(n),i.uniformMatrix2fv(this.addr,!1,b0),ti(t,n)}}function aS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ei(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),ti(t,n)}}function lS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ei(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,n))return;S0.set(n),i.uniformMatrix4fv(this.addr,!1,S0),ti(t,n)}}function cS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;i.uniform2iv(this.addr,e),ti(t,e)}}function hS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;i.uniform3iv(this.addr,e),ti(t,e)}}function fS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;i.uniform4iv(this.addr,e),ti(t,e)}}function dS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;i.uniform2uiv(this.addr,e),ti(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;i.uniform3uiv(this.addr,e),ti(t,e)}}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;i.uniform4uiv(this.addr,e),ti(t,e)}}function yf(i){return i.version===0&&(i.compareFunction=Ep,i.needsUpdate=!0),i}function gS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yf(Q0):r=V0,t.setTexture2D(e||r,s)}function xS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Y0,s)}function vS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yf(W0):r=q0,t.setTextureCube(e||r,s)}function yS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||X0,s)}function _S(i){switch(i){case 5126:return nS;case 35664:return iS;case 35665:return sS;case 35666:return rS;case 35674:return oS;case 35675:return aS;case 35676:return lS;case 5124:case 35670:return cS;case 35667:case 35671:return uS;case 35668:case 35672:return hS;case 35669:case 35673:return fS;case 5125:return dS;case 36294:return pS;case 36295:return mS;case 36296:return AS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return vS;case 36289:case 36303:case 36311:case 36292:return yS}}function wS(i,e){i.uniform1fv(this.addr,e)}function ES(i,e){let t=Ua(e,this.size,2);i.uniform2fv(this.addr,t)}function SS(i,e){let t=Ua(e,this.size,3);i.uniform3fv(this.addr,t)}function MS(i,e){let t=Ua(e,this.size,4);i.uniform4fv(this.addr,t)}function bS(i,e){let t=Ua(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function TS(i,e){let t=Ua(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function DS(i,e){let t=Ua(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function RS(i,e){i.uniform1iv(this.addr,e)}function CS(i,e){i.uniform2iv(this.addr,e)}function BS(i,e){i.uniform3iv(this.addr,e)}function IS(i,e){i.uniform4iv(this.addr,e)}function PS(i,e){i.uniform1uiv(this.addr,e)}function LS(i,e){i.uniform2uiv(this.addr,e)}function FS(i,e){i.uniform3uiv(this.addr,e)}function US(i,e){i.uniform4uiv(this.addr,e)}function NS(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yf(Q0):o=V0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function OS(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Y0,r[o])}function zS(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yf(W0):o=q0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function kS(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||X0,r[o])}function HS(i){switch(i){case 5126:return wS;case 35664:return ES;case 35665:return SS;case 35666:return MS;case 35674:return bS;case 35675:return TS;case 35676:return DS;case 5124:case 35670:return RS;case 35667:case 35671:return CS;case 35668:case 35672:return BS;case 35669:case 35673:return IS;case 5125:return PS;case 36294:return LS;case 36295:return FS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return NS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return zS;case 36289:case 36303:case 36311:case 36292:return kS}}function T0(i,e){i.seq.push(e),i.map[e.id]=e}function GS(i,e,t){let n=i.name,s=n.length;for(Ip.lastIndex=0;;){let r=Ip.exec(n),o=Ip.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){T0(t,c===void 0?new Fp(a,i,e):new Up(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Np(a),T0(t,f)),t=f}}}function D0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function WS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function XS(i){Wt._getMatrix(R0,Wt.workingColorSpace,i);let e=`mat3( ${R0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Bl:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function C0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+WS(i.getShaderSource(e),a)}else return r}function YS(i,e){let t=XS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function KS(i,e){let t=qS[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function JS(){Wt.getLuminanceCoefficients(pf);let i=pf.x.toFixed(4),e=pf.y.toFixed(4),t=pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function jS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $S(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uc(i){return i!==""}function B0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function I0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Op(i){return i.replace(eM,tM)}function tM(i,e){let t=Ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Op(t)}function P0(i){return i.replace(nM,iM)}function iM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function L0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rM(i){return sM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function aM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":oM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function cM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lM[i.combine]||"ENVMAP_BLENDING_NONE"}function uM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=rM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=aM(t),f=cM(t),h=ZS(t),p=jS(r),m=s.createProgram(),v,d,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uc).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uc).join(`
`),d.length>0&&(d+=`
`)):(v=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),d=[L0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hs?"#define TONE_MAPPING":"",t.toneMapping!==Hs?Ft.tonemapping_pars_fragment:"",t.toneMapping!==Hs?KS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,YS("linearToOutputTexel",t.outputColorSpace),JS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uc).join(`
`)),o=Op(o),o=B0(o,t),o=I0(o,t),a=Op(a),a=B0(a,t),a=I0(a,t),o=P0(o),a=P0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",t.glslVersion===Mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=g+v+o,E=g+d+a,S=D0(s,s.VERTEX_SHADER,x),R=D0(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",M=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(R)||"",N=D.trim(),z=M.trim(),F=C.trim(),U=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,R);else{let V=C0(s,S,"vertex"),j=C0(s,R,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+V+`
`+j)}else N!==""?gt("WebGLProgram: Program Info Log:",N):(z===""||F==="")&&(Y=!1);Y&&(w.diagnostics={runnable:U,programLog:N,vertexShader:{log:z,prefix:v},fragmentShader:{log:F,prefix:d}})}s.deleteShader(S),s.deleteShader(R),A=new La(s,m),y=$S(s,m)}let A;this.getUniforms=function(){return A===void 0&&_(this),A};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,VS)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=QS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=R,this}function fM(i){return i===qr||i===ac||i===lc}function dM(i,e,t,n,s,r){let o=new ya,a=new zp,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,y,T,w,D,M){let C=w.fog,N=D.geometry,z=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?w.environment:null,F=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,U=e.get(A.envMap||z,F),Y=h[A.type],V=n.precision;A.precision!==null&&(V=n.getMaxPrecision(A.precision),V!==A.precision&&gt("WebGLProgram.getParameters:",A.precision,"not supported, using",V,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,k=j!==void 0?j.length:0,O=0;N.morphAttributes.position!==void 0&&(O=1),N.morphAttributes.normal!==void 0&&(O=2),N.morphAttributes.color!==void 0&&(O=3);let $,X,ee,W;if(Y){let We=Qs[Y];$=We.vertexShader,X=We.fragmentShader}else{$=A.vertexShader,X=A.fragmentShader;let We=a.getVertexShaderStage(A),Mt=a.getFragmentShaderStage(A);a.update(A,We,Mt),ee=We.id,W=Mt.id}let ae=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),te=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,ue=!!A.map,le=!!A.matcap,Ie=!!U,ce=Ie&&U.isPMREMTexture===!0,we=!!A.aoMap,ye=!!A.lightMap,Re=!!A.bumpMap&&A.wireframe===!1,Ee=!!A.normalMap,Ve=!!A.displacementMap,Pe=!!A.emissiveMap,it=!!A.metalnessMap,rt=!!A.roughnessMap,Et=A.anisotropy>0,K=A.clearcoat>0,nn=A.diffuseRoughness>0,St=A.dispersion>0,ln=A.retroreflectivity>0,Le=A.iridescence>0,bt=A.sheen>0,qe=A.transmission>0,xt=Et&&!!A.anisotropyMap,H=K&&!!A.clearcoatMap,B=K&&!!A.clearcoatNormalMap,ne=K&&!!A.clearcoatRoughnessMap,Me=nn&&!!A.diffuseRoughnessMap,_e=Le&&!!A.iridescenceMap,Fe=Le&&!!A.iridescenceThicknessMap,Oe=bt&&!!A.sheenColorMap,me=bt&&!!A.sheenRoughnessMap,Ae=!!A.specularMap,Ue=!!A.specularColorMap,Ze=!!A.specularIntensityMap,Q=qe&&!!A.transmissionMap,de=qe&&!!A.thicknessMap,be=!!A.gradientMap,De=!!A.alphaMap,Be=A.alphaTest>0,Ne=!!A.alphaHash,mt=!!A.extensions,Se=Hs;A.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Se=i.toneMapping);let ht=ce?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,$e={shaderID:Y,shaderType:A.type,shaderName:A.name,vertexShader:$,fragmentShader:X,defines:A.defines,customVertexShaderID:ee,customFragmentShaderID:W,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:V,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:te,instancingColor:te&&D.instanceColor!==null,instancingMorph:te&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:ue,matcap:le,envMap:Ie,envMapMode:Ie&&U.mapping,envMapPMREM:ce,envMapMaxLod:ce?ht.length-1:null,envMapSize:ce?ht[0].width:null,aoMap:we,lightMap:ye,bumpMap:Re,normalMap:Ee,displacementMap:Ve,emissiveMap:Pe,normalMapObjectSpace:Ee&&A.normalMapType===Zg,normalMapTangentSpace:Ee&&A.normalMapType===lf,packedNormalMap:Ee&&A.normalMapType===lf&&fM(A.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:Et,anisotropyMap:xt,clearcoat:K,clearcoatMap:H,clearcoatNormalMap:B,clearcoatRoughnessMap:ne,diffuseRoughness:nn,diffuseRoughnessMap:Me,dispersion:St,retroreflection:ln,iridescence:Le,iridescenceMap:_e,iridescenceThicknessMap:Fe,sheen:bt,sheenColorMap:Oe,sheenRoughnessMap:me,specularMap:Ae,specularColorMap:Ue,specularIntensityMap:Ze,transmission:qe,transmissionMap:Q,thicknessMap:de,gradientMap:be,opaque:A.transparent===!1&&A.blending===Ba&&A.alphaToCoverage===!1,alphaMap:De,alphaTest:Be,alphaHash:Ne,combine:A.combine,mapUv:ue&&p(A.map.channel),aoMapUv:we&&p(A.aoMap.channel),lightMapUv:ye&&p(A.lightMap.channel),bumpMapUv:Re&&p(A.bumpMap.channel),normalMapUv:Ee&&p(A.normalMap.channel),displacementMapUv:Ve&&p(A.displacementMap.channel),emissiveMapUv:Pe&&p(A.emissiveMap.channel),metalnessMapUv:it&&p(A.metalnessMap.channel),roughnessMapUv:rt&&p(A.roughnessMap.channel),anisotropyMapUv:xt&&p(A.anisotropyMap.channel),clearcoatMapUv:H&&p(A.clearcoatMap.channel),clearcoatNormalMapUv:B&&p(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(A.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(A.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&p(A.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(A.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(A.sheenRoughnessMap.channel),specularMapUv:Ae&&p(A.specularMap.channel),specularColorMapUv:Ue&&p(A.specularColorMap.channel),specularIntensityMapUv:Ze&&p(A.specularIntensityMap.channel),transmissionMapUv:Q&&p(A.transmissionMap.channel),thicknessMapUv:de&&p(A.thicknessMap.channel),alphaMapUv:De&&p(A.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ee||Et),vertexNormals:!!N.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(ue||De),fog:!!C,useFog:A.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||N.attributes.normal===void 0&&Ee===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:O,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(We=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:ue&&A.map.isVideoTexture===!0&&Wt.getTransfer(A.map.colorSpace)===sn,decodeVideoTextureEmissive:Pe&&A.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(A.emissiveMap.colorSpace)===sn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Qn,flipSided:A.side===bi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:mt&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&A.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let T in A.defines)y.push(T),y.push(A.defines[T]);return A.isRawShaderMaterial===!1&&(d(y,A),g(y,A)),y.push(A.customProgramCacheKey),y.join()}function d(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapPMREM),A.push(y.envMapMaxLod),A.push(y.envMapSize),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.diffuseRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.numSunLights),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numSunLightShadows),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbeGrids),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function g(A,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function x(A){let y=h[A.type],T;if(y){let w=Qs[y];T=ff.clone(w.uniforms)}else T=A.uniforms;return T}function E(A,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new uM(i,y,A,s),c.push(T),u.set(y,T)),T}function S(A){if(--A.usedTimes===0){let y=c.indexOf(A);c[y]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function R(A){a.remove(A)}function _(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:_}}function pM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function U0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,v,d,g){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:d,group:g},i[e]=x):(x.id=h.id,x.object=h,x.geometry=p,x.material=m,x.materialVariant=o(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=d,x.group=g),e++,x}function l(h,p,m,v,d,g,x){x.reversedDepth===!0&&(d=-d);let E=a(h,p,m,v,d,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(h,p,m,v,d,g){let x=a(h,p,m,v,d,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,p){t.length>1&&t.sort(h||mM),n.length>1&&n.sort(p||F0),s.length>1&&s.sort(p||F0)}function f(){for(let h=e,p=i.length;h<p;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function AM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new U0,i.set(n,[o])):s>=r.length?(o=new U0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ut};break;case"SpotLight":t={position:new G,direction:new G,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function xM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function yM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _M(i){let e=new gM,t=xM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ct,o=new ct;function a(c){let u=0,f=0,h=0,p=0,m=0,v=0,d=0,g=0,x=0,E=0,S=0,R=0,_=0,A=0,y=0,T=0;c.sort(yM);for(let D=0,M=c.length;D<M;D++){let C=c[D],N=C.color,z=C.intensity,F=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===qr?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*z,f+=N.g*z,h+=N.b*z;else if(C.isSunLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,j=t.get(C);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=U;let k=V.getViewportCount();for(let O=0;O<k;O++)n.sunShadowMatrix[v+O]=V.getMatrix(O),n.sunShadowCascade[v+O]=V._cascadeData[O];v+=k,m++}n.sun[p]=Y,p++}else if(C.isDirectionalLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,j=t.get(C);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,R++}n.directional[d]=Y,d++}else if(C.isSpotLight){let Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(N).multiplyScalar(z),Y.distance=F,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[x]=Y;let V=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,V.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=V.matrix,C.castShadow){let j=t.get(C);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=U,A++}x++}else if(C.isRectAreaLight){let Y=e.get(C);Y.color.copy(N).multiplyScalar(z),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=Y,E++}else if(C.isPointLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let V=C.shadow,j=t.get(C);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=Y,g++}else if(C.isHemisphereLight){let Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(z),Y.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[S]=Y,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let w=n.hash;(w.sunLength!==p||w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==E||w.hemiLength!==S||w.numSunShadows!==m||w.numDirectionalShadows!==R||w.numPointShadows!==_||w.numSpotShadows!==A||w.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=d,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,w.sunLength=p,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=E,w.hemiLength=S,w.numSunShadows=m,w.numDirectionalShadows=R,w.numPointShadows=_,w.numSpotShadows=A,w.numSpotMaps=y,n.version=vM++)}function l(c,u){let f=0,h=0,p=0,m=0,v=0,d=0,g=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),h++}else if(S.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let R=n.hemi[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),d++}}}return{setup:a,setupView:l,state:n}}function N0(i){let e=new _M(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new N0(i),e.set(s,[a])):r>=o.length?(a=new N0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function TM(i,e,t){let n=new zr,s=new ve,r=new ve,o=new Rt,a=new lh,l=new ch,c={},u=t.maxTextureSize,f={[Wr]:bi,[bi]:Wr,[Qn]:Qn},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:EM,fragmentShader:SM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new qt;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(m,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let g=this.type;this.render=function(_,A,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||_.length===0)return;this.type===Cg&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let T=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),M=i.state;M.setBlending(So),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let C=g!==this.type;C&&A.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=_.length;N<z;N++){let F=_[N],U=F.shadow;if(U===void 0){gt("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();s.multiply(Y),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ca){if(F.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new gn(s.x,s.y,{format:qr,type:Wn,minFilter:ai,magFilter:ai,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new Ss(s.x,s.y,Ai),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Us,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn}else F.isPointLight?(U.map=new hc(s.x),U.map.depthTexture=new Hl(s.x,bs)):(U.map=new gn(s.x,s.y),U.map.depthTexture=new Ss(s.x,s.y,bs)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Us,this.type===Eo?(U.map.depthTexture.compareFunction=V?wp:_p,U.map.depthTexture.minFilter=ai,U.map.depthTexture.magFilter=ai):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,y);let k=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let O=0;O<j;O++){let $=U.getCamera(O);if(F.isPointLight){let X=U.camera,ee=U.matrix,W=F.distance||X.far;W!==X.far&&(X.far=W,X.updateProjectionMatrix()),cc.setFromMatrixPosition(F.matrixWorld),X.position.copy(cc),Pp.copy(X.position),Pp.add(MM[O]),X.up.copy(bM[O]),X.lookAt(Pp),X.updateMatrixWorld(),ee.makeTranslation(-cc.x,-cc.y,-cc.z),O0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(O0,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,O),i.clear();else{O===0&&(i.setRenderTarget(U.map),i.clear());let X=U.getViewport(O);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),M.viewport(o)}n=U.getFrustum(O),S(A,y,$,F,k,this.type)}U.isPointLightShadow!==!0&&this.type===Ca&&x(U,y),U.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(T,w,D)};function x(_,A){let y=e.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new gn(s.x,s.y,{format:qr,type:Wn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,y,h,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,y,p,v,null)}function E(_,A,y,T){let w=null,D=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)w=D;else if(w=y.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let M=w.uuid,C=A.uuid,N=c[M];N===void 0&&(N={},c[M]=N);let z=N[C];z===void 0&&(z=w.clone(),N[C]=z,A.addEventListener("dispose",R)),w=z}if(w.visible=A.visible,w.wireframe=A.wireframe,T===Ca?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let M=i.properties.get(w);M.light=y}return w}function S(_,A,y,T,w,D){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Ca)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let N=e.update(_),z=_.material;if(Array.isArray(z)){let F=N.groups;for(let U=0,Y=F.length;U<Y;U++){let V=F[U],j=z[V.materialIndex];if(j&&j.visible){let k=E(_,j,T,D);_.onBeforeShadow(i,_,A,y,N,k,V),i.renderBufferDirect(y,null,N,k,_,V),_.onAfterShadow(i,_,A,y,N,k,V)}}}else if(z.visible){let F=E(_,z,T,D);_.onBeforeShadow(i,_,A,y,N,F,null),i.renderBufferDirect(y,null,N,F,_,null),_.onAfterShadow(i,_,A,y,N,F,null)}}let C=_.children;for(let N=0,z=C.length;N<z;N++)S(C[N],A,y,T,w,D)}function R(_){_.target.removeEventListener("dispose",R);for(let y in c){let T=c[y],w=_.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function DM(i,e){function t(){let Q=!1,de=new Rt,be=null,De=new Rt(0,0,0,0);return{setMask:function(Be){be!==Be&&!Q&&(i.colorMask(Be,Be,Be,Be),be=Be)},setLocked:function(Be){Q=Be},setClear:function(Be,Ne,mt,Se,ht){ht===!0&&(Be*=Se,Ne*=Se,mt*=Se),de.set(Be,Ne,mt,Se),De.equals(de)===!1&&(i.clearColor(Be,Ne,mt,Se),De.copy(de))},reset:function(){Q=!1,be=null,De.set(-1,0,0,0)}}}function n(){let Q=!1,de=!1,be=null,De=null,Be=null;return{setReversed:function(Ne){if(de!==Ne){let mt=e.get("EXT_clip_control");Ne?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),de=Ne;let Se=Be;Be=null,this.setClear(Se)}},getReversed:function(){return de},setTest:function(Ne){Ne?se(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Ne){be!==Ne&&!Q&&(i.depthMask(Ne),be=Ne)},setFunc:function(Ne){if(de&&(Ne=a0[Ne]),De!==Ne){switch(Ne){case ku:i.depthFunc(i.NEVER);break;case Hu:i.depthFunc(i.ALWAYS);break;case Gu:i.depthFunc(i.LESS);break;case Aa:i.depthFunc(i.LEQUAL);break;case Vu:i.depthFunc(i.EQUAL);break;case Qu:i.depthFunc(i.GEQUAL);break;case Wu:i.depthFunc(i.GREATER);break;case Xu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Ne}},setLocked:function(Ne){Q=Ne},setClear:function(Ne){Be!==Ne&&(Be=Ne,de&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){Q=!1,be=null,De=null,Be=null,de=!1}}}function s(){let Q=!1,de=null,be=null,De=null,Be=null,Ne=null,mt=null,Se=null,ht=null;return{setTest:function($e){Q||($e?se(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!Q&&(i.stencilMask($e),de=$e)},setFunc:function($e,We,Mt){(be!==$e||De!==We||Be!==Mt)&&(i.stencilFunc($e,We,Mt),be=$e,De=We,Be=Mt)},setOp:function($e,We,Mt){(Ne!==$e||mt!==We||Se!==Mt)&&(i.stencilOp($e,We,Mt),Ne=$e,mt=We,Se=Mt)},setLocked:function($e){Q=$e},setClear:function($e){ht!==$e&&(i.clearStencil($e),ht=$e)},reset:function(){Q=!1,de=null,be=null,De=null,Be=null,Ne=null,mt=null,Se=null,ht=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,m=[],v=null,d=!1,g=null,x=null,E=null,S=null,R=null,_=null,A=null,y=new ut(0,0,0),T=0,w=!1,D=null,M=null,C=null,N=null,z=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=Y>=2);let j=null,k={},O=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),X=new Rt().fromArray(O),ee=new Rt().fromArray($);function W(Q,de,be,De){let Be=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(Q,Ne),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<be;mt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(de+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Ne}let ae={};ae[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Aa),Ee(!1),Ve(np),se(i.CULL_FACE),ye(So);function se(Q){u[Q]!==!0&&(i.enable(Q),u[Q]=!0)}function te(Q){u[Q]!==!1&&(i.disable(Q),u[Q]=!1)}function xe(Q,de){return Q===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===de&&h[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),h[i.DRAW_FRAMEBUFFER]=de,h[i.READ_FRAMEBUFFER]=de,!0):h[Q]===de?!1:(i.bindFramebuffer(Q,de),h[Q]=de,!0)}function ue(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),h[Q]||null}function le(Q,de){let be=m,De=!1;if(Q){be=p.get(de),be===void 0&&(be=[],p.set(de,be));let Be=Q.textures;if(be.length!==Be.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,mt=Be.length;Ne<mt;Ne++)be[Ne]=i.COLOR_ATTACHMENT0+Ne;be.length=Be.length,De=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,De=!0);De&&i.drawBuffers(be)}function Ie(Q){return v!==Q?(i.useProgram(Q),v=Q,!0):!1}let ce={[Mo]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[Ig]:i.FUNC_REVERSE_SUBTRACT};ce[Pg]=i.MIN,ce[Lg]=i.MAX;let we={[ls]:i.ZERO,[Cn]:i.ONE,[Fg]:i.SRC_COLOR,[Xr]:i.SRC_ALPHA,[Hg]:i.SRC_ALPHA_SATURATE,[zg]:i.DST_COLOR,[Ng]:i.DST_ALPHA,[Ug]:i.ONE_MINUS_SRC_COLOR,[mr]:i.ONE_MINUS_SRC_ALPHA,[kg]:i.ONE_MINUS_DST_COLOR,[Og]:i.ONE_MINUS_DST_ALPHA,[Gg]:i.CONSTANT_COLOR,[Vg]:i.ONE_MINUS_CONSTANT_COLOR,[Qg]:i.CONSTANT_ALPHA,[Wg]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(Q,de,be,De,Be,Ne,mt,Se,ht,$e){if(Q===So){d===!0&&(te(i.BLEND),d=!1);return}if(d===!1&&(se(i.BLEND),d=!0),Q!==as){if(Q!==g||$e!==w){if((x!==Mo||R!==Mo)&&(i.blendEquation(i.FUNC_ADD),x=Mo,R=Mo),$e)switch(Q){case Ba:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ip:i.blendFunc(i.ONE,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ip:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sp:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",Q);break}E=null,S=null,_=null,A=null,y.set(0,0,0),T=0,g=Q,w=$e}return}Be=Be||de,Ne=Ne||be,mt=mt||De,(de!==x||Be!==R)&&(i.blendEquationSeparate(ce[de],ce[Be]),x=de,R=Be),(be!==E||De!==S||Ne!==_||mt!==A)&&(i.blendFuncSeparate(we[be],we[De],we[Ne],we[mt]),E=be,S=De,_=Ne,A=mt),(Se.equals(y)===!1||ht!==T)&&(i.blendColor(Se.r,Se.g,Se.b,ht),y.copy(Se),T=ht),g=Q,w=!1}function Re(Q,de){Q.side===Qn?te(i.CULL_FACE):se(i.CULL_FACE);let be=Q.side===bi;de&&(be=!be),Ee(be),Q.blending===Ba&&Q.transparent===!1?ye(So):ye(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let De=Q.stencilWrite;a.setTest(De),De&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),it(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(Q){D!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),D=Q)}function Ve(Q){Q!==Dg?(se(i.CULL_FACE),Q!==M&&(Q===np?i.cullFace(i.BACK):Q===Rg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),M=Q}function Pe(Q){Q!==C&&(U&&i.lineWidth(Q),C=Q)}function it(Q,de,be){Q?(se(i.POLYGON_OFFSET_FILL),(N!==de||z!==be)&&(N=de,z=be,o.getReversed()&&(de=-de,be=-be),i.polygonOffset(de,be))):te(i.POLYGON_OFFSET_FILL)}function rt(Q){Q?se(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Et(Q){Q===void 0&&(Q=i.TEXTURE0+F-1),j!==Q&&(i.activeTexture(Q),j=Q)}function K(Q,de,be){be===void 0&&(j===null?be=i.TEXTURE0+F-1:be=j);let De=k[be];De===void 0&&(De={type:void 0,texture:void 0},k[be]=De),(De.type!==Q||De.texture!==de)&&(j!==be&&(i.activeTexture(be),j=be),i.bindTexture(Q,de||ae[Q]),De.type=Q,De.texture=de)}function nn(){let Q=k[j];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(Q){At("WebGLState:",Q)}}function ln(){try{i.compressedTexImage3D(...arguments)}catch(Q){At("WebGLState:",Q)}}function Le(){try{i.texSubImage2D(...arguments)}catch(Q){At("WebGLState:",Q)}}function bt(){try{i.texSubImage3D(...arguments)}catch(Q){At("WebGLState:",Q)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){At("WebGLState:",Q)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){At("WebGLState:",Q)}}function H(){try{i.texStorage2D(...arguments)}catch(Q){At("WebGLState:",Q)}}function B(){try{i.texStorage3D(...arguments)}catch(Q){At("WebGLState:",Q)}}function ne(){try{i.texImage2D(...arguments)}catch(Q){At("WebGLState:",Q)}}function Me(){try{i.texImage3D(...arguments)}catch(Q){At("WebGLState:",Q)}}function _e(Q){return f[Q]!==void 0?f[Q]:i.getParameter(Q)}function Fe(Q,de){f[Q]!==de&&(i.pixelStorei(Q,de),f[Q]=de)}function Oe(Q){X.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),X.copy(Q))}function me(Q){ee.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),ee.copy(Q))}function Ae(Q,de){let be=c.get(de);be===void 0&&(be=new WeakMap,c.set(de,be));let De=be.get(Q);De===void 0&&(De=i.getUniformBlockIndex(de,Q.name),i.uniformBlockBinding(de,De,De),be.set(Q,De))}function Ue(Q,de,be){let Be=c.get(de).get(Q);l[Be]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Be,be),l[Be]=be)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,k={},h={},l={},p=new WeakMap,m=[],v=null,d=!1,g=null,x=null,E=null,S=null,R=null,_=null,A=null,y=new ut(0,0,0),T=0,w=!1,D=null,M=null,C=null,N=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:te,bindFramebuffer:xe,getBoundFramebuffer:ue,drawBuffers:le,useProgram:Ie,setBlending:ye,setMaterial:Re,setFlipSided:Ee,setCullFace:Ve,setLineWidth:Pe,setPolygonOffset:it,setScissorTest:rt,activeTexture:Et,bindTexture:K,unbindTexture:nn,compressedTexImage2D:St,compressedTexImage3D:ln,texImage2D:ne,texImage3D:Me,pixelStorei:Fe,getParameter:_e,updateUBOMapping:Ae,uniformBlockBinding:Ue,texStorage2D:H,texStorage3D:B,texSubImage2D:Le,texSubImage3D:bt,compressedTexSubImage2D:qe,compressedTexSubImage3D:xt,scissor:Oe,viewport:me,reset:Ze}}function RM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f=new Set,h,p=new WeakMap,m=new Set,v=new FinalizationRegistry(H=>m.delete(H)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,B){return d?new OffscreenCanvas(H,B):Il("canvas")}function x(H,B,ne){let Me=1,_e=xt(H);if((_e.width>ne||_e.height>ne)&&(Me=ne/Math.max(_e.width,_e.height)),Me<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Fe=Math.floor(Me*_e.width),Oe=Math.floor(Me*_e.height);h===void 0&&(h=g(Fe,Oe));let me=B?g(Fe,Oe):h;return me.width=Fe,me.height=Oe,me.getContext("2d").drawImage(H,0,0,Fe,Oe),gt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Fe+"x"+Oe+")."),me}else return"data"in H&&gt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),H;return H}function E(H){return H.type===Ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function S(H){i.generateMipmap(H)}function R(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(H,B,ne,Me,_e,Fe=!1){if(H!==null){if(i[H]!==void 0)return i[H];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Oe;Me&&(Oe=e.get("EXT_texture_norm16"),Oe||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=B;if(B===i.RED&&(ne===i.FLOAT&&(me=i.R32F),ne===i.HALF_FLOAT&&(me=i.R16F),ne===i.UNSIGNED_BYTE&&(me=i.R8),ne===i.UNSIGNED_SHORT&&Oe&&(me=Oe.R16_EXT),ne===i.SHORT&&Oe&&(me=Oe.R16_SNORM_EXT)),B===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(me=i.R8UI),ne===i.UNSIGNED_SHORT&&(me=i.R16UI),ne===i.UNSIGNED_INT&&(me=i.R32UI),ne===i.BYTE&&(me=i.R8I),ne===i.SHORT&&(me=i.R16I),ne===i.INT&&(me=i.R32I)),B===i.RG&&(ne===i.FLOAT&&(me=i.RG32F),ne===i.HALF_FLOAT&&(me=i.RG16F),ne===i.UNSIGNED_BYTE&&(me=i.RG8),ne===i.UNSIGNED_SHORT&&Oe&&(me=Oe.RG16_EXT),ne===i.SHORT&&Oe&&(me=Oe.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(me=i.RG8UI),ne===i.UNSIGNED_SHORT&&(me=i.RG16UI),ne===i.UNSIGNED_INT&&(me=i.RG32UI),ne===i.BYTE&&(me=i.RG8I),ne===i.SHORT&&(me=i.RG16I),ne===i.INT&&(me=i.RG32I)),B===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ne===i.UNSIGNED_INT&&(me=i.RGB32UI),ne===i.BYTE&&(me=i.RGB8I),ne===i.SHORT&&(me=i.RGB16I),ne===i.INT&&(me=i.RGB32I)),B===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ne===i.UNSIGNED_INT&&(me=i.RGBA32UI),ne===i.BYTE&&(me=i.RGBA8I),ne===i.SHORT&&(me=i.RGBA16I),ne===i.INT&&(me=i.RGBA32I)),B===i.RGB&&(ne===i.UNSIGNED_SHORT&&Oe&&(me=Oe.RGB16_EXT),ne===i.SHORT&&Oe&&(me=Oe.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),B===i.RGBA){let Ae=Fe?Bl:Wt.getTransfer(_e);ne===i.FLOAT&&(me=i.RGBA32F),ne===i.HALF_FLOAT&&(me=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(me=Ae===sn?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Oe&&(me=Oe.RGBA16_EXT),ne===i.SHORT&&Oe&&(me=Oe.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function A(H,B){let ne;return H?B===null||B===bs||B===bo?ne=i.DEPTH24_STENCIL8:B===Ai?ne=i.DEPTH32F_STENCIL8:B===Ia&&(ne=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===bs||B===bo?ne=i.DEPTH_COMPONENT24:B===Ai?ne=i.DEPTH_COMPONENT32F:B===Ia&&(ne=i.DEPTH_COMPONENT16),ne}function y(H,B){return E(H)===!0||H.isFramebufferTexture&&H.minFilter!==rn&&H.minFilter!==ai?Math.log2(Math.max(B.width,B.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?B.mipmaps.length:1}function T(H){let B=new WeakRef(H);n.get(H).__ref=B,m.add(B),v.register(H,B,B)}function w(H){let B=n.get(H).__ref;B!==void 0&&(m.delete(B),v.unregister(B))}function D(H){C(H.target)}function M(H){N(H.target)}function C(H){H.removeEventListener("dispose",D),w(H),F(H),H.isVideoTexture&&u.delete(H),H.isHTMLTexture&&f.delete(H)}function N(H){H.removeEventListener("dispose",M),w(H),Y(H)}function z(){for(let H of m){let B=H.deref();B!==void 0&&(B.isRenderTarget===!0?N(B):C(B))}m.clear(),f.clear()}function F(H){let B=n.get(H);if(B.__webglInit===void 0)return;let ne=H.source,Me=p.get(ne);if(Me){let _e=Me[B.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&U(H),Object.keys(Me).length===0&&p.delete(ne)}n.remove(H)}function U(H){let B=n.get(H);i.deleteTexture(B.__webglTexture);let ne=H.source,Me=p.get(ne);delete Me[B.__cacheKey],o.memory.textures--}function Y(H){let B=n.get(H);B.__depthDisposeCallback&&B.__depthDisposeCallback();let ne=H.depthTexture;if(ne&&ne.renderTarget===H&&C(ne),H.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(B.__webglFramebuffer[_e]))for(let Fe=0;Fe<B.__webglFramebuffer[_e].length;Fe++)i.deleteFramebuffer(B.__webglFramebuffer[_e][Fe]);else i.deleteFramebuffer(B.__webglFramebuffer[_e]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[_e])}else{if(Array.isArray(B.__webglFramebuffer))for(let _e=0;_e<B.__webglFramebuffer.length;_e++)i.deleteFramebuffer(B.__webglFramebuffer[_e]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let _e=0;_e<B.__webglColorRenderbuffer.length;_e++)B.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[_e]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let Me=H.textures;for(let _e=0,Fe=Me.length;_e<Fe;_e++){let Oe=n.get(Me[_e]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(Me[_e])}n.remove(H)}let V=0;function j(){V=0}function k(){return V}function O(H){V=H}function $(){let H=V;return H>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,H}function X(H){let B=[];return B.push(H.wrapS),B.push(H.wrapT),B.push(H.wrapR||0),B.push(H.magFilter),B.push(H.minFilter),B.push(H.anisotropy),B.push(H.internalFormat),B.push(H.format),B.push(H.type),B.push(H.generateMipmaps),B.push(H.mipmapsAutoUpdate),B.push(H.premultiplyAlpha),B.push(H.flipY),B.push(H.unpackAlignment),B.push(H.colorSpace),B.join()}function ee(H,B){let ne=n.get(H);if(H.isVideoTexture&&bt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ne.__version!==H.version){let Me=H.image;if(Me===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(ne,H,B);return}}else H.isExternalTexture&&(ne.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+B)}function W(H,B){let ne=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ne.__version!==H.version){ye(ne,H,B);return}else H.isExternalTexture&&(ne.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+B)}function ae(H,B){let ne=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ne.__version!==H.version){ye(ne,H,B);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+B)}function se(H,B){let ne=n.get(H);if(H.version>0&&ne.__version!==H.version){Re(ne,H,B);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+B)}let te={[Xi]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[Yu]:i.MIRRORED_REPEAT},xe={[rn]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[pp]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Kg]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},ue={[$g]:i.NEVER,[Ep]:i.ALWAYS,[e0]:i.LESS,[_p]:i.LEQUAL,[t0]:i.EQUAL,[wp]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function le(H,B){let ne=B.magFilter,Me=B.minFilter;if(B.type===Ai&&B.format!==Us&&B.format!==Gs&&e.has("OES_texture_float_linear")===!1&&((ne!==rn||Me!==rn&&Me!==Sh)&&Fs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=rn,Me=Me!==rn&&Me!==ai&&B.mipmaps.length>0?Sh:rn),i.texParameteri(H,i.TEXTURE_WRAP_S,te[B.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,te[B.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,te[B.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,xe[ne]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,xe[Me]),B.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,ue[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===rn||B.minFilter!==pp&&B.minFilter!==cs||B.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function Ie(H,B){let ne=!1;H.__webglInit===void 0&&(H.__webglInit=!0,B.addEventListener("dispose",D),T(B));let Me=B.source,_e=p.get(Me);_e===void 0&&(_e={},p.set(Me,_e));let Fe=X(B);if(Fe!==H.__cacheKey){_e[Fe]===void 0&&(_e[Fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),_e[Fe].usedTimes++;let Oe=_e[H.__cacheKey];Oe!==void 0&&(_e[H.__cacheKey].usedTimes--,Oe.usedTimes===0&&U(B)),H.__cacheKey=Fe,H.__webglTexture=_e[Fe].texture}return ne}function ce(H,B,ne){return Math.floor(Math.floor(H/ne)/B)}function we(H,B,ne,Me){let Fe=H.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,ne,Me,B.data);else{Fe.sort((Ze,Q)=>Ze.start-Q.start);let Oe=0;for(let Ze=1;Ze<Fe.length;Ze++){let Q=Fe[Oe],de=Fe[Ze],be=Q.start+Q.count,De=ce(de.start,B.width,4),Be=ce(Q.start,B.width,4);de.start<=be+1&&De===Be&&ce(de.start+de.count-1,B.width,4)===De?Q.count=Math.max(Q.count,de.start+de.count-Q.start):(++Oe,Fe[Oe]=de)}Fe.length=Oe+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let Ze=0,Q=Fe.length;Ze<Q;Ze++){let de=Fe[Ze],be=Math.floor(de.start/4),De=Math.ceil(de.count/4),Be=be%B.width,Ne=Math.floor(be/B.width),mt=De,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,Be,Ne,mt,Se,ne,Me,B.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function ye(H,B,ne){let Me=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(Me=i.TEXTURE_3D);let _e=Ie(H,B),Fe=B.source;t.bindTexture(Me,H.__webglTexture,i.TEXTURE0+ne);let Oe=n.get(Fe);if(Fe.version!==Oe.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let Se=Wt.getPrimaries(Wt.workingColorSpace),ht=B.colorSpace===gr?null:Wt.getPrimaries(B.colorSpace),$e=B.colorSpace===gr||Se===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let Ae=x(B.image,!1,s.maxTextureSize);Ae=qe(B,Ae);let Ue=r.convert(B.format,B.colorSpace),Ze=r.convert(B.type),Q=_(B.internalFormat,Ue,Ze,B.normalized,B.colorSpace,B.isVideoTexture);le(Me,B);let de,be=B.mipmaps,De=B.isVideoTexture!==!0,Be=Oe.__version===void 0||_e===!0,Ne=Fe.dataReady,mt=y(B,Ae);if(B.isDepthTexture)Q=A(B.format===Gs,B.type),Be&&(De?t.texStorage2D(i.TEXTURE_2D,1,Q,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,Q,Ae.width,Ae.height,0,Ue,Ze,null));else if(B.isDataTexture)if(be.length>0){De&&Be&&t.texStorage2D(i.TEXTURE_2D,mt,Q,be[0].width,be[0].height);for(let Se=0,ht=be.length;Se<ht;Se++)de=be[Se],De?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,de.width,de.height,Ue,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Se,Q,de.width,de.height,0,Ue,Ze,de.data);B.generateMipmaps=!1}else De?(Be&&t.texStorage2D(i.TEXTURE_2D,mt,Q,Ae.width,Ae.height),Ne&&we(B,Ae,Ue,Ze)):t.texImage2D(i.TEXTURE_2D,0,Q,Ae.width,Ae.height,0,Ue,Ze,Ae.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){De&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Q,be[0].width,be[0].height,Ae.depth);for(let Se=0,ht=be.length;Se<ht;Se++)if(de=be[Se],B.format!==us)if(Ue!==null)if(De){if(Ne)if(B.layerUpdates.size>0){let $e=Cp(de.width,de.height,B.format,B.type);for(let We of B.layerUpdates){let Mt=de.data.subarray(We*$e/de.data.BYTES_PER_ELEMENT,(We+1)*$e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,We,de.width,de.height,1,Ue,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,de.width,de.height,Ae.depth,Ue,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Q,de.width,de.height,Ae.depth,0,de.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,de.width,de.height,Ae.depth,Ue,Ze,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Q,de.width,de.height,Ae.depth,0,Ue,Ze,de.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{De&&Be&&t.texStorage2D(i.TEXTURE_2D,mt,Q,be[0].width,be[0].height);for(let Se=0,ht=be.length;Se<ht;Se++)de=be[Se],B.format!==us?Ue!==null?De?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,de.width,de.height,Ue,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Q,de.width,de.height,0,de.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,de.width,de.height,Ue,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Se,Q,de.width,de.height,0,Ue,Ze,de.data)}else if(B.isDataArrayTexture)if(De){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Q,Ae.width,Ae.height,Ae.depth),Ne)if(B.layerUpdates.size>0){let Se=Cp(Ae.width,Ae.height,B.format,B.type);for(let ht of B.layerUpdates){let $e=Ae.data.subarray(ht*Se/Ae.data.BYTES_PER_ELEMENT,(ht+1)*Se/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,Ae.width,Ae.height,1,Ue,Ze,$e)}B.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ue,Ze,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,Ae.width,Ae.height,Ae.depth,0,Ue,Ze,Ae.data);else if(B.isData3DTexture)De?(Be&&t.texStorage3D(i.TEXTURE_3D,mt,Q,Ae.width,Ae.height,Ae.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ue,Ze,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,Q,Ae.width,Ae.height,Ae.depth,0,Ue,Ze,Ae.data);else if(B.isFramebufferTexture){if(Be)if(De)t.texStorage2D(i.TEXTURE_2D,mt,Q,Ae.width,Ae.height);else{let Se=Ae.width,ht=Ae.height;for(let $e=0;$e<mt;$e++)t.texImage2D(i.TEXTURE_2D,$e,Q,Se,ht,0,Ue,Ze,null),Se>>=1,ht>>=1}}else if(B.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),Ae.hasAttribute("drawable")||Ae.setAttribute("drawable",""),Ae.parentNode!==Se){Se.appendChild(Ae),f.add(B),Se.onpaint=Mt=>{let wn=Mt.changedElements;for(let Ii of f)wn.includes(Ii.image)&&(Ii.needsUpdate=!0)},Se.requestPaint();return}let ht;try{ht=Se.getElementImageDefaultSize(Ae)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;Se.requestPaint();return}let $e=Math.ceil(ht.width),We=Math.ceil(ht.height);if($e===0||We===0)return;(Be||H.__width!==$e||H.__height!==We)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,We,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=$e,H.__height=We),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ae,{width:$e,height:We}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(De&&Be){let Se=xt(be[0]);t.texStorage2D(i.TEXTURE_2D,mt,Q,Se.width,Se.height)}for(let Se=0,ht=be.length;Se<ht;Se++)de=be[Se],De?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ue,Ze,de):t.texImage2D(i.TEXTURE_2D,Se,Q,Ue,Ze,de);B.generateMipmaps=!1}else if(De){if(Be){let Se=xt(Ae);t.texStorage2D(i.TEXTURE_2D,mt,Q,Se.width,Se.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Ze,Ae)}else t.texImage2D(i.TEXTURE_2D,0,Q,Ue,Ze,Ae);E(B)&&B.mipmapsAutoUpdate===!0&&S(Me),Oe.__version=Fe.version,B.onUpdate&&B.onUpdate(B)}H.__version=B.version}function Re(H,B,ne){if(B.image.length!==6)return;let Me=Ie(H,B),_e=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+ne);let Fe=n.get(_e);if(_e.version!==Fe.__version||Me===!0){t.activeTexture(i.TEXTURE0+ne);let Oe=Wt.getPrimaries(Wt.workingColorSpace),me=B.colorSpace===gr?null:Wt.getPrimaries(B.colorSpace),Ae=B.colorSpace===gr||Oe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ue=B.isCompressedTexture||B.image[0].isCompressedTexture,Ze=B.image[0]&&B.image[0].isDataTexture,Q=[];for(let We=0;We<6;We++)!Ue&&!Ze?Q[We]=x(B.image[We],!0,s.maxCubemapSize):Q[We]=Ze?B.image[We].image:B.image[We],Q[We]=qe(B,Q[We]);let de=Q[0],be=r.convert(B.format,B.colorSpace),De=r.convert(B.type),Be=_(B.internalFormat,be,De,B.normalized,B.colorSpace),Ne=B.isVideoTexture!==!0,mt=Fe.__version===void 0||Me===!0,Se=_e.dataReady,ht=y(B,de);le(i.TEXTURE_CUBE_MAP,B);let $e;if(B.isDepthTexture){if(Be=A(B.format===Gs,B.type),mt)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,de.width,de.height);else for(let We=0;We<6;We++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Be,de.width,de.height,0,be,De,null)}else if(Ue){Ne&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Be,de.width,de.height);for(let We=0;We<6;We++){$e=Q[We].mipmaps;for(let Mt=0;Mt<$e.length;Mt++){let wn=$e[Mt];B.format!==us?be!==null?Ne?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt,0,0,wn.width,wn.height,be,wn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt,Be,wn.width,wn.height,0,wn.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt,0,0,wn.width,wn.height,be,De,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt,Be,wn.width,wn.height,0,be,De,wn.data)}}}else{if($e=B.mipmaps,Ne&&mt){$e.length>0&&ht++;let We=xt(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Be,We.width,We.height)}for(let We=0;We<6;We++)if(Ze){Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Q[We].width,Q[We].height,be,De,Q[We].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Be,Q[We].width,Q[We].height,0,be,De,Q[We].data);for(let Mt=0;Mt<$e.length;Mt++){let Ii=$e[Mt].image[We].image;Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt+1,0,0,Ii.width,Ii.height,be,De,Ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt+1,Be,Ii.width,Ii.height,0,be,De,Ii.data)}}else{Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,be,De,Q[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Be,be,De,Q[We]);for(let Mt=0;Mt<$e.length;Mt++){let wn=$e[Mt];Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt+1,0,0,be,De,wn.image[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Mt+1,Be,be,De,wn.image[We])}}}E(B)&&B.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Fe.__version=_e.version,B.onUpdate&&B.onUpdate(B)}H.__version=B.version}function Ee(H,B,ne,Me,_e,Fe){let Oe=r.convert(ne.format,ne.colorSpace),me=r.convert(ne.type),Ae=_(ne.internalFormat,Oe,me,ne.normalized,ne.colorSpace),Ue=n.get(B),Ze=n.get(ne);if(Ze.__renderTarget=B,!Ue.__hasExternalTextures){let Q=Math.max(1,B.width>>Fe),de=Math.max(1,B.height>>Fe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Fe,Ae,Q,de,B.depth,0,Oe,me,null):t.texImage2D(_e,Fe,Ae,Q,de,0,Oe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),Le(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,_e,Ze.__webglTexture,0,ln(B)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,_e,Ze.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(H,B,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,H),B.depthBuffer){let Me=B.depthTexture,_e=Me&&Me.isDepthTexture?Me.type:null,Fe=A(B.stencilBuffer,_e),Oe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ln(B),Fe,B.width,B.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ln(B),Fe,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,H)}else{let Me=B.textures;for(let _e=0;_e<Me.length;_e++){let Fe=Me[_e],Oe=r.convert(Fe.format,Fe.colorSpace),me=r.convert(Fe.type),Ae=_(Fe.internalFormat,Oe,me,Fe.normalized,Fe.colorSpace);Le(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ln(B),Ae,B.width,B.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ln(B),Ae,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(H,B,ne){let Me=B.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(B.depthTexture);_e.__renderTarget=B;let Fe=Me?B.depthTexture.image[0]:B.depthTexture.image;(!_e.__webglTexture||Fe.width!==B.width||Fe.height!==B.height)&&(Fe.width=B.width,Fe.height=B.height,B.depthTexture.needsUpdate=!0),Me?se(B.depthTexture,0):ee(B.depthTexture,0);let Oe=_e.__webglTexture,me=ln(B),Ae=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ue=B.depthTexture.format===Gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===Us)Le(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,Ae,Oe,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,Ae,Oe,0);else if(B.depthTexture.format===Gs)Le(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,Ae,Oe,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,Ae,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(H){let B=n.get(H),ne=H.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==H.depthTexture){let Me=H.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),Me){let _e=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,Me.removeEventListener("dispose",_e)};Me.addEventListener("dispose",_e),B.__depthDisposeCallback=_e}B.__boundDepthTexture=Me}if(H.depthTexture&&!B.__autoAllocateDepthBuffer)if(ne)for(let Me=0;Me<6;Me++)Pe(B.__webglFramebuffer[Me],H,Me);else H.texture.mipmaps.length>0?Pe(B.__webglFramebuffer[0],H,0):Pe(B.__webglFramebuffer,H,0);else if(ne){B.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[Me]),B.__webglDepthbuffer[Me]===void 0)B.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ve(B.__webglDepthbuffer[Me],H,!1);else{let _e=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=B.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Fe)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Ve(B.__webglDepthbuffer,H,!1);else{let _e=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(H,B,ne){let Me=n.get(H);B!==void 0&&Ee(Me.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&it(H)}function Et(H){let B=H.texture,ne=n.get(H),Me=n.get(B);H.addEventListener("dispose",M),T(H);let _e=H.textures,Fe=H.isWebGLCubeRenderTarget===!0,Oe=_e.length>1;if(Oe||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=B.version,o.memory.textures++),Fe){ne.__webglFramebuffer=[];for(let me=0;me<6;me++)if(B.mipmaps.length>0){ne.__webglFramebuffer[me]=[];for(let Ae=0;Ae<B.mipmaps.length;Ae++)ne.__webglFramebuffer[me][Ae]=i.createFramebuffer()}else ne.__webglFramebuffer[me]=i.createFramebuffer()}else{if(B.mipmaps.length>0){ne.__webglFramebuffer=[];for(let me=0;me<B.mipmaps.length;me++)ne.__webglFramebuffer[me]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let me=0,Ae=_e.length;me<Ae;me++){let Ue=n.get(_e[me]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&Le(H)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let me=0;me<_e.length;me++){let Ae=_e[me];ne.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);let Ue=r.convert(Ae.format,Ae.colorSpace),Ze=r.convert(Ae.type),Q=_(Ae.internalFormat,Ue,Ze,Ae.normalized,Ae.colorSpace,H.isXRRenderTarget===!0),de=ln(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ne.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(ne.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),le(i.TEXTURE_CUBE_MAP,B);for(let me=0;me<6;me++)if(B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)Ee(ne.__webglFramebuffer[me][Ae],H,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ae);else Ee(ne.__webglFramebuffer[me],H,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);E(B)?S(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let me=0,Ae=_e.length;me<Ae;me++){let Ue=_e[me],Ze=n.get(Ue),Q=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Q=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,Ze.__webglTexture),le(Q,Ue),Ee(ne.__webglFramebuffer,H,Ue,i.COLOR_ATTACHMENT0+me,Q,0),E(Ue)&&S(Q)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(me=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Me.__webglTexture),le(me,B),B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)Ee(ne.__webglFramebuffer[Ae],H,B,i.COLOR_ATTACHMENT0,me,Ae);else Ee(ne.__webglFramebuffer,H,B,i.COLOR_ATTACHMENT0,me,0);E(B)?S(me):B.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&it(H)}function K(H){let B=H.textures;for(let ne=0,Me=B.length;ne<Me;ne++){let _e=B[ne];if(E(_e)&&_e.mipmapsAutoUpdate===!0){let Fe=R(H),Oe=n.get(_e).__webglTexture;t.bindTexture(Fe,Oe),S(Fe),t.unbindTexture()}}}let nn=[];function St(H){if(H.samples>0){if(Le(H)===!1){let B=H.textures,ne=H.width,Me=H.height,_e=i.COLOR_BUFFER_BIT,Fe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(H),me=B.length>1;if(me)for(let Ue=0;Ue<B.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<B.length;Ue++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let Ze=n.get(B[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,ne,Me,0,0,ne,Me,_e,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Ue),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&nn.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ue=0;Ue<B.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let Ze=n.get(B[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let B=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function ln(H){return Math.min(s.maxSamples,H.samples)}function Le(H){let B=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function bt(H){let B=o.render.frame;u.get(H)!==B&&(u.set(H,B),H.update())}function qe(H,B){let ne=H.colorSpace,Me=H.format,_e=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ne!==Cl&&ne!==gr&&(Wt.getTransfer(ne)===sn?(Me!==us||_e!==ci)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",ne)),B}function xt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=j,this.getTextureUnits=k,this.setTextureUnits=O,this.setTexture2D=ee,this.setTexture2DArray=W,this.setTexture3D=ae,this.setTextureCube=se,this.rebindTextures=rt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Le,this.dispose=z}function CM(i,e){function t(n,s=gr){let r,o=Wt.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mp)return i.BYTE;if(n===Ap)return i.SHORT;if(n===Ia)return i.UNSIGNED_SHORT;if(n===Mh)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===vp)return i.ALPHA;if(n===yp)return i.RGB;if(n===us)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===Dh)return i.RED_INTEGER;if(n===qr)return i.RG;if(n===Rh)return i.RG_INTEGER;if(n===Ch)return i.RGBA_INTEGER;if(n===ic||n===sc||n===rc||n===oc)if(o===sn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ic)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bh||n===Ih||n===Ph||n===Lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fh||n===Uh||n===Nh||n===Oh||n===zh||n===ac||n===kh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fh||n===Uh)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oh)return r.COMPRESSED_R11_EAC;if(n===zh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ac)return r.COMPRESSED_RG11_EAC;if(n===kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hh||n===Gh||n===Vh||n===Qh||n===Wh||n===Xh||n===Yh||n===qh||n===Kh||n===Jh||n===Zh||n===jh||n===$h||n===ef)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$h)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ef)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tf||n===nf||n===sf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tf)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rf||n===of||n===lc||n===af)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===of)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===af)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function LM(i,e){function t(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Tp(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,x,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),u(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),h(d,g),g.isMeshPhysicalMaterial&&p(d,g,S)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?l(d,g,x,E):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,t(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,t(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===bi&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,t(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===bi&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,t(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,t(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let x=e.get(g),E=x.envMap,S=x.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(PM.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(K0),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,t(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,x,E){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*x,d.scale.value=E*.5,g.map&&(d.map.value=g.map,t(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,t(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function u(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function h(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,x){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let x=e.get(g).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function FM(i,e,t,n){let s={},r={};function o(x,E){let S=E.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,E){let S=s[x.id];S===void 0&&(m(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",d));let R=E.program;n.updateUBOMapping(x,R);let _=e.render.frame;r[x.id]!==_&&(c(x),r[x.id]=_)}function l(x){let E=i.createBuffer(),S=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],S=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let _=0,A=S.length;_<A;_++){let y=S[_];if(Array.isArray(y))for(let T=0,w=y.length;T<w;T++)u(y[T],_,T,R);else u(y,_,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,S,R){if(h(x,E,S,R)===!0){let _=x.__offset,A=x.value;if(Array.isArray(A)){let y=0;for(let T=0;T<A.length;T++){let w=A[T],D=v(w,!0);f(w,x.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function f(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function h(x,E,S,R){let _=x.value,A=E+"_"+S;if(Array.isArray(_)){R[A]===void 0&&(R[A]=[]);let y=R[A],T=!1;for(let w=0;w<_.length;w++)p(_[w],y,w)===!0&&(T=!0);return T}return p(_,R,A)}function p(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let R=E[S];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(x){let E=x.uniforms,S=0,R=16;for(let A=0,y=E.length;A<y;A++){let T=Array.isArray(E[A])?E[A]:[E[A]];for(let w=0,D=T.length;w<D;w++){let M=T[w],C=Array.isArray(M.value)?M.value:[M.value],N=Array.isArray(E[A])||Array.isArray(M.value),z=S;for(let U=0,Y=C.length;U<Y;U++){let V=C[U],j=v(V,N),k=S%R,O=k%j.boundary,$=k+O;S+=O,$!==0&&R-$<j.storage&&(S+=R-$),U===0&&(z=S),S+=j.storage}let F=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new F((S-z)/Float32Array.BYTES_PER_ELEMENT),M.__offset=z}}let _=S%R;return _>0&&(S+=R-_),x.__size=S,x.__cache={},this}function v(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(x){let E=x.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}function NM(){return Vs===null&&(Vs=new Nr(UM,16,16,qr,Wn),Vs.name="DFG_LUT",Vs.minFilter=ai,Vs.magFilter=ai,Vs.wrapS=Ls,Vs.wrapT=Ls,Vs.generateMipmaps=!1,Vs.needsUpdate=!0),Vs}var Zy,jy,$y,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,R_,C_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,G_,V_,Q_,W_,X_,Y_,q_,K_,J_,Z_,j_,$_,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,Aw,gw,xw,vw,yw,_w,ww,Ew,Sw,Mw,bw,Tw,Dw,Rw,Cw,Bw,Iw,Pw,Lw,Fw,Uw,Nw,Ow,zw,kw,Hw,Gw,Vw,Qw,Ww,Xw,Yw,qw,Kw,Jw,Zw,jw,$w,eE,tE,nE,iE,sE,rE,oE,aE,lE,cE,uE,hE,fE,dE,pE,mE,AE,gE,xE,vE,yE,_E,wE,EE,SE,ME,bE,TE,DE,RE,Ft,hc,mf,CE,y0,BE,Lp,Ke,Qs,df,PE,k0,_0,zE,kE,H0,G0,HE,GE,VE,gf,eS,V0,Q0,W0,X0,Y0,q0,w0,E0,S0,M0,b0,Fp,Up,Np,Ip,La,VS,QS,R0,qS,pf,eM,nM,sM,oM,lM,hM,zp,kp,vM,EM,SM,MM,bM,O0,cc,Pp,BM,IM,Hp,Gp,PM,K0,UM,Vs,xf,ni=mn(()=>{Bp();Bp();Zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,h_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,__=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,G_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,V_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,K_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ew=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ow=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Aw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_w=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ww=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ew=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ow=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ww=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$w=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_E=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ME=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,DE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:Zy,alphahash_pars_fragment:jy,alphamap_fragment:$y,alphamap_pars_fragment:e_,alphatest_fragment:t_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:r_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:l_,bsdfs:c_,iridescence_fragment:u_,bumpmap_pars_fragment:h_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:A_,color_pars_fragment:g_,color_pars_vertex:x_,color_vertex:v_,common:y_,defaultnormal_vertex:__,displacementmap_pars_vertex:w_,displacementmap_vertex:E_,emissivemap_fragment:S_,emissivemap_pars_fragment:M_,colorspace_fragment:b_,colorspace_pars_fragment:T_,envmap_fragment:D_,envmap_common_pars_fragment:R_,envmap_pars_fragment:C_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:G_,envmap_vertex:I_,fog_vertex:P_,fog_pars_vertex:L_,fog_fragment:F_,fog_pars_fragment:U_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:O_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:k_,lights_pars_begin:H_,lights_toon_fragment:V_,lights_toon_pars_fragment:Q_,lights_phong_fragment:W_,lights_phong_pars_fragment:X_,lights_physical_fragment:Y_,lights_physical_pars_fragment:q_,lights_fragment_begin:K_,lights_fragment_maps:J_,lights_fragment_end:Z_,lightprobes_pars_fragment:j_,logdepthbuf_fragment:$_,logdepthbuf_pars_fragment:ew,logdepthbuf_pars_vertex:tw,logdepthbuf_vertex:nw,map_fragment:iw,map_pars_fragment:sw,map_particle_fragment:rw,map_particle_pars_fragment:ow,metalnessmap_fragment:aw,metalnessmap_pars_fragment:lw,morphinstance_vertex:cw,morphcolor_vertex:uw,morphnormal_vertex:hw,morphtarget_pars_vertex:fw,morphtarget_vertex:dw,normal_fragment_begin:pw,normal_fragment_maps:mw,normal_pars_fragment:Aw,normal_pars_vertex:gw,normal_vertex:xw,normalmap_pars_fragment:vw,clearcoat_normal_fragment_begin:yw,clearcoat_normal_fragment_maps:_w,clearcoat_pars_fragment:ww,iridescence_pars_fragment:Ew,opaque_fragment:Sw,packing:Mw,premultiplied_alpha_fragment:bw,project_vertex:Tw,dithering_fragment:Dw,dithering_pars_fragment:Rw,roughnessmap_fragment:Cw,roughnessmap_pars_fragment:Bw,shadowmap_pars_fragment:Iw,shadowmap_pars_vertex:Pw,shadowmap_vertex:Lw,shadowmask_pars_fragment:Fw,skinbase_vertex:Uw,skinning_pars_vertex:Nw,skinning_vertex:Ow,skinnormal_vertex:zw,specularmap_fragment:kw,specularmap_pars_fragment:Hw,tonemapping_fragment:Gw,tonemapping_pars_fragment:Vw,transmission_fragment:Qw,transmission_pars_fragment:Ww,uv_pars_fragment:Xw,uv_pars_vertex:Yw,uv_vertex:qw,worldpos_vertex:Kw,background_vert:Jw,background_frag:Zw,backgroundCube_vert:jw,backgroundCube_frag:$w,cube_vert:eE,cube_frag:tE,depth_vert:nE,depth_frag:iE,distance_vert:sE,distance_frag:rE,equirect_vert:oE,equirect_frag:aE,linedashed_vert:lE,linedashed_frag:cE,meshbasic_vert:uE,meshbasic_frag:hE,meshlambert_vert:fE,meshlambert_frag:dE,meshmatcap_vert:pE,meshmatcap_frag:mE,meshnormal_vert:AE,meshnormal_frag:gE,meshphong_vert:xE,meshphong_frag:vE,meshphysical_vert:yE,meshphysical_frag:_E,meshtoon_vert:wE,meshtoon_frag:EE,points_vert:SE,points_frag:ME,shadow_vert:bE,shadow_frag:TE,sprite_vert:DE,sprite_frag:RE},hc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $n(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:To(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bi,blending:So});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=ai),new Ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ra(1,10,null),this._boxMesh=new Ht(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ar||e.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};CE=256,y0=256,BE=512,Lp=class{constructor(e){this._cubeMapGenerator=new mf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(uf(6/r),16),CE),a=Math.min(2*o,y0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Af(o,!1,!1),n.texture.minFilter=ai);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=IE());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ar||e.mapping===Yr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(uf(s),y0),BE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Af(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ke={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Qs={basic:{uniforms:gi([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:gi([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:gi([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:gi([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:gi([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:gi([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:gi([Ke.points,Ke.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:gi([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:gi([Ke.common,Ke.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:gi([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:gi([Ke.sprite,Ke.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:gi([Ke.common,Ke.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:gi([Ke.lights,Ke.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Qs.physical={uniforms:gi([Qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};df={r:0,b:0,g:0},PE=new ct,k0=new vt;k0.set(-1,0,0,0,1,0,0,0,1);_0=256,zE=3,kE=20,H0=256,G0=16,HE=3,GE=new G,VE=new ut,gf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=GE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(VE));let d=new Ra(n,s,u);return d.position.copy(a),d.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_0,uf(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===Yr?this._setSize(e.image.length===0?_0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Af(e,!1,!1),n=Math.log2(e)-zE;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Af(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=QE(),this._integrationMaterial=WE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/G0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-HE)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(H0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};eS={[op]:"LINEAR_TONE_MAPPING",[ap]:"REINHARD_TONE_MAPPING",[lp]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[hp]:"AGX_TONE_MAPPING",[fp]:"NEUTRAL_TONE_MAPPING",[up]:"CUSTOM_TONE_MAPPING"};V0=new Ei,Q0=new Ss(1,1),W0=new Hl(1),X0=new Ll,Y0=new ju,q0=new zl,w0=[],E0=[],S0=new Float32Array(16),M0=new Float32Array(9),b0=new Float32Array(4);Fp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_S(t.type)}},Up=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HS(t.type)}},Np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ip=/(\w+)(\])?(\[|\.)?/g;La=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);GS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};VS=37297,QS=0;R0=new vt;qS={[op]:"Linear",[ap]:"Reinhard",[lp]:"Cineon",[cp]:"ACESFilmic",[hp]:"AgX",[fp]:"Neutral",[up]:"Custom"};pf=new G;eM=/^[ \t]*#include +<([\w\d./]+)>/gm;nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;sM={[Eo]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};oM={[Yr]:"ENVMAP_MODE_REFRACTION"};lM={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[Xg]:"ENVMAP_BLENDING_MIX",[Yg]:"ENVMAP_BLENDING_ADD"};hM=0,zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kp(e),t.set(e,n)),n}},kp=class{constructor(e){this.id=hM++,this.code=e,this.usedTimes=0}};vM=0;EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,MM=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],bM=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],O0=new ct,cc=new G,Pp=new G;BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:BM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gp=class extends Ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,m=null,v=typeof XRWebGLBinding<"u",d=new Hp,g={},x=t.getContextAttributes(),E=null,S=null,R=[],_=[],A=new ve,y=null,T=null,w=new wi;w.viewport=new Rt;let D=new wi;D.viewport=new Rt;let M=[w,D],C=new wh,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=R[X];return ee===void 0&&(ee=new _a,R[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=R[X];return ee===void 0&&(ee=new _a,R[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=R[X];return ee===void 0&&(ee=new _a,R[X]=ee),ee.getHandSpace()};function F(X){let ee=_.indexOf(X.inputSource);if(ee===-1)return;let W=R[ee];W!==void 0&&(W.update(X.inputSource,X.frame,c||o),W.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let X=0;X<R.length;X++){let ee=_[X];ee!==null&&(_[X]=null,R[X].disconnect(ee))}N=null,z=null,d.reset();for(let X in g)delete g[X];if(e.setRenderTarget(E),p=null,h=null,f=null,s=null,S=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(A.width,A.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,ae=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=x.stencil?Gs:Us,ae=x.stencil?bo:bs);let te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new gn(h.textureWidth,h.textureHeight,{format:us,type:ci,depthTexture:new Ss(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let W={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new gn(p.framebufferWidth,p.framebufferHeight,{format:us,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(X){for(let ee=0;ee<X.removed.length;ee++){let W=X.removed[ee],ae=_.indexOf(W);ae>=0&&(_[ae]=null,R[ae].disconnect(W))}for(let ee=0;ee<X.added.length;ee++){let W=X.added[ee],ae=_.indexOf(W);if(ae===-1){for(let te=0;te<R.length;te++)if(te>=_.length){_.push(W),ae=te;break}else if(_[te]===null){_[te]=W,ae=te;break}if(ae===-1)break}let se=R[ae];se&&se.connect(W)}}function V(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,W=X.far;d.texture!==null&&(d.depthNear>0&&(ee=d.depthNear),d.depthFar>0&&(W=d.depthFar)),C.near=D.near=w.near=ee,C.far=D.far=w.far=W,(N!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,z=C.far),C.layers.mask=X.layers.mask|6,w.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let ae=X.parent,se=C.cameras;V(C,ae);for(let te=0;te<se.length;te++)V(se[te],ae);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),j(X,C,ae)};function j(X,ee,W){W===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(W.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ku*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(X){return g[X]};let k=null;function O(X,ee){if(u=ee.getViewerPose(c||o),m=ee,u!==null){let W=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ae=!1;W.length!==C.cameras.length&&(C.cameras.length=0,ae=!0);for(let ue=0;ue<W.length;ue++){let le=W[ue],Ie=null;if(p!==null)Ie=p.getViewport(le);else{let we=f.getViewSubImage(h,le);Ie=we.viewport,ue===0&&(e.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(S))}let ce=M[ue];ce===void 0&&(ce=new wi,ce.layers.enable(ue),ce.viewport=new Rt,M[ue]=ce),ce.matrix.fromArray(le.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(le.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ue===0&&(C.matrix.copy(ce.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ae===!0&&C.cameras.push(ce)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let ue=f.getDepthInformation(W[0]);ue&&ue.isValid&&ue.texture&&d.init(ue,s.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let ue=0;ue<W.length;ue++){let le=W[ue].camera;if(le){let Ie=g[le];Ie||(Ie=new Gl,g[le]=Ie);let ce=f.getCameraImage(le);Ie.sourceTexture=ce}}}}for(let W=0;W<R.length;W++){let ae=_[W],se=R[W];ae!==null&&se!==void 0&&se.update(ae,ee,c||o)}k&&k(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let $=new z0;$.setAnimationLoop(O),this.setAnimationLoop=function(X){k=X},this.dispose=function(){}}},PM=new ct,K0=new vt;K0.set(-1,0,0,0,1,0,0,0,1);UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vs=null;xf=class{constructor(e={}){let{canvas:t=s0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ci}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=p,d=new Set([Ch,Rh,Dh]),g=new Set([ci,bs,Ia,bo,bh,Th]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,_=null,A=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,M=null,C=null,N=null,z=null;this._outputColorSpace=_i;let F=0,U=0,Y=null,V=-1,j=null,k=new Rt,O=new Rt,$=null,X=new ut(0),ee=0,W=t.width,ae=t.height,se=1,te=null,xe=null,ue=new Rt(0,0,W,ae),le=new Rt(0,0,W,ae),Ie=!1,ce=new zr,we=new eh,ye=!1,Re=!1,Ee=new ct,Ve=new G,Pe=new Rt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Et(){return Y===null?se:1}let K=n;function nn(P,Z){return t.getContext(P,Z)}let St,ln,Le,bt,qe,xt,H,B,ne,Me,_e,Fe,Oe,me,Ae,Ue,Ze,Q,de,be,De,Be,Ne;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",We,!1),K===null){let Z="webgl2";if(K=nn(Z,P),K===null)throw nn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(P){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",We,!1),At("WebGLRenderer: "+P.message),P}function mt(){St=new qE(K),St.init(),De=new CM(K,St),ln=new NE(K,St,e,De),Le=new DM(K,St),ln.reversedDepthBuffer&&h&&Le.buffers.depth.setReversed(!0),C=K.createFramebuffer(),N=K.createFramebuffer(),z=K.createFramebuffer(),bt=new ZE(K),qe=new pM,xt=new RM(K,St,Le,qe,ln,De,bt),H=new YE(w),B=new Jy(K),Be=new FE(K,B),ne=new KE(K,B,bt,Be),Me=new $E(K,ne,B,Be,bt),Q=new jE(K,ln,xt),Ae=new OE(qe),_e=new dM(w,H,St,ln,Be,Ae),Fe=new LM(w,qe),Oe=new AM,me=new wM(St),Ze=new LE(w,H,Le,Me,m,l),Ue=new TM(w,Me,ln),Ne=new FM(K,bt,ln,Le),de=new UE(K,St,bt),be=new JE(K,St,bt),bt.programs=_e.programs,w.capabilities=ln,w.extensions=St,w.properties=qe,w.renderLists=Oe,w.shadowMap=Ue,w.state=Le,w.info=bt}v!==ci&&(T=new tS(v,t.width,t.height,a,s,r));let Se=new Gp(w,K);this.xr=Se,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=St.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=St.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(P){P===void 0||P===se||(se=P,this.setSize(W,ae,!1))},this.getSize=function(P){return P.set(W,ae)},this.setSize=function(P,Z,he=!0){if(Se.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,ae=Z,t.width=Math.floor(P*se),t.height=Math.floor(Z*se),he===!0&&(t.style.width=P+"px",t.style.height=Z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(W*se,ae*se).floor()},this.setDrawingBufferSize=function(P,Z,he){W=P,ae=Z,se=he,t.width=Math.floor(P*he),t.height=Math.floor(Z*he),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,Z)},this.setEffects=function(P){if(v===ci){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Z=0;Z<P.length;Z++)if(P[Z].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(ue)},this.setViewport=function(P,Z,he,re){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,Z,he,re),Le.viewport(k.copy(ue).multiplyScalar(Et()).round())},this.getScissor=function(P){return P.copy(le)},this.setScissor=function(P,Z,he,re){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,Z,he,re),Le.scissor(O.copy(le).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(P){Le.setScissorTest(Ie=P)},this.setOpaqueSort=function(P){te=P},this.setTransparentSort=function(P){xe=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,he=!0){let re=0;if(P){let oe=!1;if(Y!==null){let ke=Y.texture.format;oe=d.has(ke)}if(oe){let ke=Y.texture.type,je=g.has(ke),He=Ze.getClearColor(),Xe=Ze.getClearAlpha(),st=He.r,lt=He.g,Tt=He.b;je?(x[0]=st,x[1]=lt,x[2]=Tt,x[3]=Xe,K.clearBufferuiv(K.COLOR,0,x)):(E[0]=st,E[1]=lt,E[2]=Tt,E[3]=Xe,K.clearBufferiv(K.COLOR,0,E))}else re|=K.COLOR_BUFFER_BIT}Z&&(re|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(re|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&K.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),M=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",We,!1),T!==null&&T.dispose(),Ze.dispose(),Oe.dispose(),me.dispose(),xt.dispose(),qe.dispose(),H.dispose(),Me.dispose(),ne.dispose(),Be.dispose(),Ne.dispose(),_e.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",ir),Se.removeEventListener("sessionend",Fn),gs.stop()};function ht(P){P.preventDefault(),Pl("WebGLRenderer: Context Lost."),D=!0}function $e(){Pl("WebGLRenderer: Context Restored."),D=!1;let P=bt.autoReset,Z=Ue.enabled,he=Ue.autoUpdate,re=Ue.needsUpdate,oe=Ue.type;mt(),bt.autoReset=P,Ue.enabled=Z,Ue.autoUpdate=he,Ue.needsUpdate=re,Ue.type=oe}function We(P){At("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Mt(P){let Z=P.target;Z.removeEventListener("dispose",Mt),wn(Z)}function wn(P){Ii(P),qe.remove(P)}function Ii(P){let Z=qe.get(P).programs;Z!==void 0&&(Z.forEach(function(he){_e.releaseProgram(he)}),(P.isShaderMaterial||P.isNodeMaterial)&&_e.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,he,re,oe,ke){Z===null&&(Z=it);let je=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,He=Jc(P,Z,he,re,oe);Le.setMaterial(re,je);let Xe=he.index,st=1;if(re.wireframe===!0){if(Xe=ne.getWireframeAttribute(he),Xe===void 0)return;st=2}let lt=he.drawRange,Tt=he.attributes.position,tt=lt.start*st,dt=(lt.start+lt.count)*st;ke!==null&&(tt=Math.max(tt,ke.start*st),dt=Math.min(dt,(ke.start+ke.count)*st)),Xe!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Xe.count)):Tt!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Tt.count));let un=dt-tt;if(un<0||un===1/0)return;Be.setup(oe,re,He,he,Xe);let cn,Yt=de;if(Xe!==null&&(cn=B.get(Xe),Yt=be,Yt.setIndex(cn)),oe.isMesh)re.wireframe===!0?(Le.setLineWidth(re.wireframeLinewidth*Et()),Yt.setMode(K.LINES)):Yt.setMode(K.TRIANGLES);else if(oe.isLine){let Un=re.linewidth;Un===void 0&&(Un=1),Le.setLineWidth(Un*Et()),oe.isLineSegments?Yt.setMode(K.LINES):oe.isLineLoop?Yt.setMode(K.LINE_LOOP):Yt.setMode(K.LINE_STRIP)}else oe.isPoints?Yt.setMode(K.POINTS):oe.isSprite&&Yt.setMode(K.TRIANGLES);if(oe.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Yt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Un=oe._multiDrawStarts,et=oe._multiDrawCounts,kn=oe._multiDrawCount,Dt=Xe?B.get(Xe).bytesPerElement:1,Nn=qe.get(re).currentProgram.getUniforms();for(let Jn=0;Jn<kn;Jn++)Nn.setValue(K,"_gl_DrawID",Jn),Yt.render(Un[Jn]/Dt,et[Jn])}else if(oe.isInstancedMesh)Yt.renderInstances(tt,un,oe.count);else if(he.isInstancedBufferGeometry){let Un=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,et=Math.min(he.instanceCount,Un);Yt.renderInstances(tt,un,et)}else Yt.render(tt,un)};function rl(P,Z,he,re){M!==null&&P.isNodeMaterial&&M.setObject(re,P),ye===!0&&Ae.setState(P,he,!1),P.transparent===!0&&P.side===Qn&&P.forceSinglePass===!1?(P.side=bi,P.needsUpdate=!0,sr(P,Z,re),P.side=Wr,P.needsUpdate=!0,sr(P,Z,re),P.side=Qn):sr(P,Z,re)}this.compile=function(P,Z,he=null){he===null&&(he=P),M!==null&&M.renderStart(P,Z,he),_=me.get(he),_.init(Z),y.push(_),he.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),P!==he&&P.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),_.setupLights(),M!==null&&M.updateLights(_.state.lightsArray),Re=this.localClippingEnabled,ye=Ae.init(this.clippingPlanes,Re),ye===!0&&Ae.setGlobalState(this.clippingPlanes,Z),M!==null&&Ue.render(_.state.shadowsArray,he,Z);let re=new Set;return P.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let ke=oe.material;if(ke)if(Array.isArray(ke))for(let je=0;je<ke.length;je++){let He=ke[je];rl(He,he,Z,oe),re.add(He)}else rl(ke,he,Z,oe),re.add(ke)}),_=y.pop(),M!==null&&M.renderEnd(),re},this.compileAsync=function(P,Z,he=null){let re=this.compile(P,Z,he);return new Promise(oe=>{function ke(){if(re.forEach(function(je){let Xe=qe.get(je).currentProgram;(Xe===void 0||Xe.isReady())&&re.delete(je)}),re.size===0){oe(P);return}setTimeout(ke,10)}St.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Vo=null;function Kc(P){Vo&&Vo(P)}function ir(){gs.stop()}function Fn(){gs.start()}let gs=new z0;gs.setAnimationLoop(Kc),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(P){Vo=P,Se.setAnimationLoop(P),P===null?gs.stop():gs.start()},Se.addEventListener("sessionstart",ir),Se.addEventListener("sessionend",Fn),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;M!==null&&M.renderStart(P,Z);let he=Se.enabled===!0&&Se.isPresenting===!0,re=T!==null&&(Y===null||he)&&T.begin(w,Y);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Z),Z=Se.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,Z,Y),_=me.get(P,y.length),_.init(Z),_.state.textureUnits=xt.getTextureUnits(),y.push(_),Ee.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?we.setFromArrayCamera(Z):ce.setFromProjectionMatrix(Ee,ss,Z.reversedDepth),Re=this.localClippingEnabled,ye=Ae.init(this.clippingPlanes,Re),R=Oe.get(P,A.length),R.init(),A.push(R),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let je=w.xr.getDepthSensingMesh();je!==null&&Qo(je,Z,-1/0,w.sortObjects)}Qo(P,Z,0,w.sortObjects),R.finish(),M!==null&&M.updateLights(_.state.lightsArray),w.sortObjects===!0&&R.sort(te,xe),rt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,rt&&Ze.addToRenderList(R,P),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Ae.beginShadows();let oe=_.state.shadowsArray;if(Ue.render(oe,P,Z),ye===!0&&Ae.endShadows(),(re&&T.hasRenderPass())===!1){let je=R.opaque,He=R.transmissive;if(_.setupLights(),Z.isArrayCamera){let Xe=Z.cameras;if(He.length>0)for(let st=0,lt=Xe.length;st<lt;st++){let Tt=Xe[st];al(je,He,P,Tt)}rt&&Ze.render(P);for(let st=0,lt=Xe.length;st<lt;st++){let Tt=Xe[st];ol(R,P,Tt,Tt.viewport)}}else He.length>0&&al(je,He,P,Z),rt&&Ze.render(P),ol(R,P,Z)}Y!==null&&U===0&&(xt.updateMultisampleRenderTarget(Y),xt.updateRenderTargetMipmap(Y)),re&&T.end(w),P.isScene===!0&&P.onAfterRender(w,P,Z),Be.resetDefaultState(),V=-1,j=null,y.pop(),y.length>0?(_=y[y.length-1],xt.setTextureUnits(_.state.textureUnits),ye===!0&&Ae.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,A.pop(),A.length>0?R=A[A.length-1]:R=null,M!==null&&M.renderEnd()};function Qo(P,Z,he,re){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)he=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){let je=Z.isArrayCamera?we:ce;if(!P.frustumCulled||P.intersectsFrustum(je)){re&&Pe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ee);let He=Me.update(P),Xe=P.material;Xe.visible&&R.push(P,He,Xe,he,Pe.z,null,Z)}}else if(P.isMesh||P.isLine||P.isPoints){let je=Z.isArrayCamera?we:ce;if(!P.frustumCulled||P.intersectsFrustum(je)){let He=Me.update(P),Xe=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Pe.copy(P.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Pe.copy(He.boundingSphere.center)),Pe.applyMatrix4(P.matrixWorld).applyMatrix4(Ee)),Array.isArray(Xe)){let st=He.groups;for(let lt=0,Tt=st.length;lt<Tt;lt++){let tt=st[lt],dt=Xe[tt.materialIndex];dt&&dt.visible&&R.push(P,He,dt,he,Pe.z,tt,Z)}}else Xe.visible&&R.push(P,He,Xe,he,Pe.z,null,Z)}}}let ke=P.children;for(let je=0,He=ke.length;je<He;je++)Qo(ke[je],Z,he,re)}function ol(P,Z,he,re){let{opaque:oe,transmissive:ke,transparent:je}=P;_.setupLightsView(he),ye===!0&&Ae.setGlobalState(w.clippingPlanes,he),re&&Le.viewport(k.copy(re)),oe.length>0&&Wo(oe,Z,he),ke.length>0&&Wo(ke,Z,he),je.length>0&&Wo(je,Z,he),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function al(P,Z,he,re){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[re.id]===void 0){let tt=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[re.id]=new gn(1,1,{generateMipmaps:!0,type:tt?Wn:ci,minFilter:cs,samples:Math.max(4,ln.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ke=_.state.transmissionRenderTarget[re.id],je=re.viewport||k;ke.setSize(je.z*w.transmissionResolutionScale,je.w*w.transmissionResolutionScale);let He=w.getRenderTarget(),Xe=w.getActiveCubeFace(),st=w.getActiveMipmapLevel();w.setRenderTarget(ke),w.getClearColor(X),ee=w.getClearAlpha(),ee<1&&w.setClearColor(16777215,.5),w.clear(),rt&&Ze.render(he);let lt=w.toneMapping;w.toneMapping=Hs;let Tt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),_.setupLightsView(re),ye===!0&&Ae.setGlobalState(w.clippingPlanes,re),Wo(P,he,re),xt.updateMultisampleRenderTarget(ke),xt.updateRenderTargetMipmap(ke),St.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let dt=0,un=Z.length;dt<un;dt++){let cn=Z[dt],{object:Yt,geometry:Un,material:et,group:kn}=cn;if(et.side===Qn&&Yt.layers.test(re.layers)){let Dt=et.side;et.side=bi,et.needsUpdate=!0,Xo(Yt,he,re,Un,et,kn),et.side=Dt,et.needsUpdate=!0,tt=!0}}tt===!0&&(xt.updateMultisampleRenderTarget(ke),xt.updateRenderTargetMipmap(ke))}w.setRenderTarget(He,Xe,st),w.setClearColor(X,ee),Tt!==void 0&&(re.viewport=Tt),w.toneMapping=lt}function Wo(P,Z,he){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let oe=0,ke=P.length;oe<ke;oe++){let je=P[oe],{object:He,geometry:Xe,group:st}=je,lt=je.material;lt.allowOverride===!0&&re!==null&&(lt=re),He.layers.test(he.layers)&&Xo(He,Z,he,Xe,lt,st)}}function Xo(P,Z,he,re,oe,ke){M!==null&&oe.isNodeMaterial&&M.setObject(P,oe),P.onBeforeRender(w,Z,he,re,oe,ke),P.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),oe.onBeforeRender(w,Z,he,re,P,ke),oe.transparent===!0&&oe.side===Qn&&oe.forceSinglePass===!1?(oe.side=bi,oe.needsUpdate=!0,w.renderBufferDirect(he,Z,re,oe,P,ke),oe.side=Wr,oe.needsUpdate=!0,w.renderBufferDirect(he,Z,re,oe,P,ke),oe.side=Qn):w.renderBufferDirect(he,Z,re,oe,P,ke),P.onAfterRender(w,Z,he,re,oe,ke)}function Yo(P){let Z=0;for(let he of P)he.texture!==null&&Z++;return Z}function sr(P,Z,he){Z.isScene!==!0&&(Z=it);let re=qe.get(P),oe=_.state.lights,ke=_.state.shadowsArray,je=oe.state.version,He=_e.getParameters(P,oe.state,ke,Z,he,_.state.lightProbeGridArray),Xe=_e.getProgramCacheKey(He),st=re.programs;re.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Z.environment:null,re.fog=Z.fog;let lt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;re.envMap=H.get(P.envMap||re.environment,lt),re.envMapRotation=re.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,st===void 0&&(P.addEventListener("dispose",Mt),st=new Map,re.programs=st,re.programVariants=new Map);let Tt=st.get(Xe);if(Tt!==void 0){if(re.currentProgram===Tt&&re.lightsStateVersion===je)return ll(P,He),Tt}else He.uniforms=_e.getUniforms(P),M!==null&&P.isNodeMaterial&&M.build(P,he,He),P.onBeforeCompile(He,w),Tt=_e.acquireProgram(He,Xe),st.set(Xe,Tt),re.uniforms=He.uniforms;let tt=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(tt.clippingPlanes=Ae.uniform),ll(P,He),re.needsLights=ul(P),re.lightsStateVersion=je,re.needsLights&&(tt.ambientLightColor.value=oe.state.ambient,tt.sunLights.value=oe.state.sun,tt.sunLightShadows.value=oe.state.sunShadow,tt.directionalLights.value=oe.state.directional,tt.directionalLightShadows.value=oe.state.directionalShadow,tt.spotLights.value=oe.state.spot,tt.spotLightShadows.value=oe.state.spotShadow,tt.rectAreaLights.value=oe.state.rectArea,tt.ltc_1.value=oe.state.rectAreaLTC1,tt.ltc_2.value=oe.state.rectAreaLTC2,tt.pointLights.value=oe.state.point,tt.pointLightShadows.value=oe.state.pointShadow,tt.hemisphereLights.value=oe.state.hemi,tt.sunShadowMatrix.value=oe.state.sunShadowMatrix,tt.sunShadowCascade.value=oe.state.sunShadowCascade,tt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,tt.spotLightMatrix.value=oe.state.spotLightMatrix,tt.spotLightMap.value=oe.state.spotLightMap,tt.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=Yo(_.state.lightProbeGridArray),re.currentProgram=Tt,re.uniformsList=null,Tt}function oo(P,Z,he,re,oe){let ke=qe.get(P),je=ke.currentProgram.id+","+re+","+oe,He=ke.programVariants.get(je);return He===void 0?(He=sr(P,Z,he),ke.programVariants.set(je,He)):(ke.currentProgram=He,ke.uniformsList=null,ke.outputColorSpace=re,ke.toneMapping=oe),He}function Sr(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=La.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function ll(P,Z){let he=qe.get(P);he.outputColorSpace=Z.outputColorSpace,he.batching=Z.batching,he.batchingColor=Z.batchingColor,he.instancing=Z.instancing,he.instancingColor=Z.instancingColor,he.instancingMorph=Z.instancingMorph,he.skinning=Z.skinning,he.morphTargets=Z.morphTargets,he.morphNormals=Z.morphNormals,he.morphColors=Z.morphColors,he.morphTargetsCount=Z.morphTargetsCount,he.numClippingPlanes=Z.numClippingPlanes,he.numIntersection=Z.numClipIntersection,he.vertexAlphas=Z.vertexAlphas,he.vertexTangents=Z.vertexTangents,he.toneMapping=Z.toneMapping}function Jc(P,Z,he,re,oe){Z.isScene!==!0&&(Z=it),xt.resetTextureUnits();let ke=Z.fog,je=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Z.environment:null,He=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Wt.workingColorSpace,Xe=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,st=H.get(re.envMap||je,Xe),lt=re.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Tt=!!he.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),tt=!!he.morphAttributes.position,dt=!!he.morphAttributes.normal,un=!!he.morphAttributes.color,cn=Hs;re.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(cn=w.toneMapping);let Yt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Un=Yt!==void 0?Yt.length:0,et=qe.get(re),kn=_.state.lights;if(ye===!0&&(Re===!0||P!==j)){let Jt=P===j&&re.id===V;Ae.setState(re,P,Jt)}let Dt=!1,Nn=!1;re.version===et.__version?et.needsLights&&et.lightsStateVersion!==kn.state.version||oe.isBatchedMesh&&et.batching===!1||!oe.isBatchedMesh&&et.batching===!0||oe.isBatchedMesh&&et.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&et.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&et.instancing===!1||!oe.isInstancedMesh&&et.instancing===!0||oe.isSkinnedMesh&&et.skinning===!1||!oe.isSkinnedMesh&&et.skinning===!0||oe.isInstancedMesh&&et.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&et.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&et.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&et.instancingMorph===!1&&oe.morphTexture!==null||et.envMap!==st||re.fog===!0&&et.fog!==ke||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ae.numPlanes||et.numIntersection!==Ae.numIntersection)||et.vertexAlphas!==lt||et.vertexTangents!==Tt||et.morphTargets!==tt||et.morphNormals!==dt||et.morphColors!==un||et.morphTargetsCount!==Un||et.numLightProbeGrids!==Yo(_.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==He||et.toneMapping!==cn)&&(Nn=!0):(Dt=!0,et.__version=re.version);let Jn=et.currentProgram;(Dt===!0||Nn===!0)&&(Jn=Nn===!0?oo(re,Z,oe,He,cn):sr(re,Z,oe),M&&re.isNodeMaterial&&M.onUpdateProgram(re,Jn,et));let ao=!1,ki=!1,fi=!1,Ot=Jn.getUniforms(),On=et.uniforms;if(Le.useProgram(Jn.program)&&(ao=!0,ki=!0,fi=!0),re.id!==V&&(V=re.id,ki=!0),ao||j!==P){Le.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ot.setValue(K,"projectionMatrix",P.projectionMatrix),Ot.setValue(K,"viewMatrix",P.matrixWorldInverse);let b=Ot.map.cameraPosition;b!==void 0&&b.setValue(K,Ve.setFromMatrixPosition(P.matrixWorld)),ln.logarithmicDepthBuffer&&Ot.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ot.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),j!==P&&(j=P,ki=!0,fi=!0)}if(et.needsLights&&(kn.state.sunShadowMap.length>0&&Ot.setValue(K,"sunShadowMap",kn.state.sunShadowMap,xt),kn.state.directionalShadowMap.length>0&&Ot.setValue(K,"directionalShadowMap",kn.state.directionalShadowMap,xt),kn.state.spotShadowMap.length>0&&Ot.setValue(K,"spotShadowMap",kn.state.spotShadowMap,xt),kn.state.pointShadowMap.length>0&&Ot.setValue(K,"pointShadowMap",kn.state.pointShadowMap,xt)),oe.isSkinnedMesh){Ot.setOptional(K,oe,"bindMatrix"),Ot.setOptional(K,oe,"bindMatrixInverse");let Jt=oe.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ot.setValue(K,"boneTexture",Jt.boneTexture,xt))}oe.isBatchedMesh&&(Ot.setOptional(K,oe,"batchingTexture"),Ot.setValue(K,"batchingTexture",oe._matricesTexture,xt),Ot.setOptional(K,oe,"batchingIdTexture"),Ot.setValue(K,"batchingIdTexture",oe._indirectTexture,xt),Ot.setOptional(K,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Ot.setValue(K,"batchingColorTexture",oe._colorsTexture,xt));let Hi=he.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Q.update(oe,he,Jn),(ki||et.receiveShadow!==oe.receiveShadow)&&(et.receiveShadow=oe.receiveShadow,Ot.setValue(K,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Z.environment!==null&&(On.envMapIntensity.value=Z.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=NM()),ki){if(Ot.setValue(K,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&cl(On,fi),ke&&re.fog===!0&&Fe.refreshFogUniforms(On,ke),Fe.refreshMaterialUniforms(On,re,se,ae,_.state.transmissionRenderTarget[P.id]),et.needsLights&&et.numLightProbeGrids>0){let Jt=S,b=0;for(let ft of _.state.lightProbeGridArray)ft.texture!==null&&(Jt.textures[b]=ft.texture,Jt.min[b]=ft.boundingBox.min,Jt.max[b]=ft.boundingBox.max,Jt.resolution[b]=ft.resolution,Jt.intensity[b]=ft.intensity,b++);for(let ft in Jt)Jt[ft].length=b;On.probesSH.value=Jt.textures,On.probesMin.value=Jt.min,On.probesMax.value=Jt.max,On.probesResolution.value=Jt.resolution,On.probesIntensity.value=Jt.intensity}La.upload(K,Sr(et),On,xt)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(La.upload(K,Sr(et),On,xt),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ot.setValue(K,"center",oe.center),Ot.setValue(K,"modelViewMatrix",oe.modelViewMatrix),Ot.setValue(K,"normalMatrix",oe.normalMatrix),Ot.setValue(K,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){let Jt=re.uniformsGroups;for(let b=0,ft=Jt.length;b<ft;b++){let Pi=Jt[b];Ne.update(Pi,Jn),Ne.bind(Pi,Jn)}}return Jn}function cl(P,Z){P.ambientLightColor.needsUpdate=Z,P.sunLights.needsUpdate=Z,P.sunLightShadows.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function ul(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(P,Z,he){let re=qe.get(P);re.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),qe.get(P.texture).__webglTexture=Z,qe.get(P.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:he,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){let he=qe.get(P);he.__webglFramebuffer=Z,he.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(P,Z=0,he=0){Y=P,F=Z,U=he;let re=null,oe=!1,ke=!1;if(P){let He=qe.get(P);if(He.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(K.FRAMEBUFFER,He.__webglFramebuffer),k.copy(P.viewport),O.copy(P.scissor),$=P.scissorTest,Le.viewport(k),Le.scissor(O),Le.setScissorTest($),V=-1;return}else if(He.__webglFramebuffer===void 0)xt.setupRenderTarget(P);else if(He.__hasExternalTextures)xt.rebindTextures(P,qe.get(P.texture).__webglTexture,qe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let lt=P.depthTexture;if(He.__boundDepthTexture!==lt){if(lt!==null&&qe.has(lt)&&(P.width!==lt.image.width||P.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ke=!0);let st=qe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(st[Z])?re=st[Z][he]:re=st[Z],oe=!0):P.samples>0&&xt.useMultisampledRTT(P)===!1?re=qe.get(P).__webglMultisampledFramebuffer:Array.isArray(st)?re=st[he]:re=st,k.copy(P.viewport),O.copy(P.scissor),$=P.scissorTest}else k.copy(ue).multiplyScalar(se).round(),O.copy(le).multiplyScalar(se).round(),$=Ie;if(he!==0&&(re=C),Le.bindFramebuffer(K.FRAMEBUFFER,re)&&Le.drawBuffers(P,re),Le.viewport(k),Le.scissor(O),Le.setScissorTest($),oe){let He=qe.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Z,He.__webglTexture,he)}else if(ke){let He=Z;for(let Xe=0;Xe<P.textures.length;Xe++){let st=qe.get(P.textures[Xe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Xe,st.__webglTexture,he,He)}}else if(P!==null&&he!==0){let He=qe.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,He.__webglTexture,he)}V=-1};function Zc(P){let Z=qe.get(P);return(Z.__readFormat!==P.format||Z.__readType!==P.type)&&(Z.__readFormat=P.format,Z.__readType=P.type,Z.__formatReadable=ln.textureFormatReadable(P.format),Z.__typeReadable=ln.textureTypeReadable(P.type)),Z}this.readRenderTargetPixels=function(P,Z,he,re,oe,ke,je,He=0){if(!(P&&P.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let st=Le.getBoundFramebuffer(K.READ_FRAMEBUFFER);Le.bindFramebuffer(K.READ_FRAMEBUFFER,Xe);try{let lt=P.textures[He],Tt=lt.format,tt=lt.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+He);let dt=Zc(lt);if(dt.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-re&&he>=0&&he<=P.height-oe&&K.readPixels(Z,he,re,oe,De.convert(Tt),De.convert(tt),ke)}finally{Le.bindFramebuffer(K.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(P,Z,he,re,oe,ke,je,He=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(Z>=0&&Z<=P.width-re&&he>=0&&he<=P.height-oe){let st=Le.getBoundFramebuffer(K.READ_FRAMEBUFFER);Le.bindFramebuffer(K.READ_FRAMEBUFFER,Xe);let lt=P.textures[He],Tt=lt.format,tt=lt.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+He);let dt=Zc(lt);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,un),K.bufferData(K.PIXEL_PACK_BUFFER,ke.byteLength,K.STREAM_READ),K.readPixels(Z,he,re,oe,De.convert(Tt),De.convert(tt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(K.READ_FRAMEBUFFER,st);let cn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await o0(K,cn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,un),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,ke),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(un),K.deleteSync(cn),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,he=0){let re=Math.pow(2,-he),oe=Math.floor(P.image.width*re),ke=Math.floor(P.image.height*re),je=Z!==null?Z.x:0,He=Z!==null?Z.y:0;xt.setTexture2D(P,0),Le.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,he,0,0,je,He,oe,ke),Le.unbindTexture()},this.copyTextureToTexture=function(P,Z,he=null,re=null,oe=0,ke=0){let je,He,Xe,st,lt,Tt,tt,dt,un,cn=P.isCompressedTexture?P.mipmaps[ke]:P.image;if(he!==null)je=he.max.x-he.min.x,He=he.max.y-he.min.y,Xe=he.isBox3?he.max.z-he.min.z:1,st=he.min.x,lt=he.min.y,Tt=he.isBox3?he.min.z:0;else{let Ot=Math.pow(2,-oe);je=Math.floor(P.width*Ot),He=Math.floor(P.height*Ot),P.isDataArrayTexture?Xe=cn.depth:P.isData3DTexture?Xe=Math.floor(cn.depth*Ot):Xe=1,st=0,lt=0,Tt=0}re!==null?(tt=re.x,dt=re.y,un=re.z):(tt=0,dt=0,un=0);let Yt=De.convert(Z.format),Un=De.convert(Z.type),et;Z.isData3DTexture?(xt.setTexture3D(Z,0),et=K.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(xt.setTexture2DArray(Z,0),et=K.TEXTURE_2D_ARRAY):(xt.setTexture2D(Z,0),et=K.TEXTURE_2D),Le.activeTexture(K.TEXTURE0),Le.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Z.flipY),Le.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Le.pixelStorei(K.UNPACK_ALIGNMENT,Z.unpackAlignment);let kn=Le.getParameter(K.UNPACK_ROW_LENGTH),Dt=Le.getParameter(K.UNPACK_IMAGE_HEIGHT),Nn=Le.getParameter(K.UNPACK_SKIP_PIXELS),Jn=Le.getParameter(K.UNPACK_SKIP_ROWS),ao=Le.getParameter(K.UNPACK_SKIP_IMAGES);Le.pixelStorei(K.UNPACK_ROW_LENGTH,cn.width),Le.pixelStorei(K.UNPACK_IMAGE_HEIGHT,cn.height),Le.pixelStorei(K.UNPACK_SKIP_PIXELS,st),Le.pixelStorei(K.UNPACK_SKIP_ROWS,lt),Le.pixelStorei(K.UNPACK_SKIP_IMAGES,Tt);let ki=P.isDataArrayTexture||P.isData3DTexture,fi=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){let Ot=qe.get(P),On=qe.get(Z),Hi=qe.get(Ot.__renderTarget),Jt=qe.get(On.__renderTarget);Le.bindFramebuffer(K.READ_FRAMEBUFFER,Hi.__webglFramebuffer),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let b=0;b<Xe;b++)ki&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.get(P).__webglTexture,oe,Tt+b),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.get(Z).__webglTexture,ke,un+b)),K.blitFramebuffer(st,lt,st+je,lt+He,tt,dt,tt+je,dt+He,K.DEPTH_BUFFER_BIT,K.NEAREST);Le.bindFramebuffer(K.READ_FRAMEBUFFER,null),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(oe!==0||P.isRenderTargetTexture||qe.has(P)){let Ot=qe.get(P),On=qe.get(Z);Le.bindFramebuffer(K.READ_FRAMEBUFFER,N),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,z);for(let Hi=0;Hi<Xe;Hi++)ki?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ot.__webglTexture,oe,Tt+Hi):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ot.__webglTexture,oe),fi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,On.__webglTexture,ke,un+Hi):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,On.__webglTexture,ke),oe!==0?K.blitFramebuffer(st,lt,st+je,lt+He,tt,dt,tt+je,dt+He,K.COLOR_BUFFER_BIT,K.NEAREST):fi?K.copyTexSubImage3D(et,ke,tt,dt,un+Hi,st,lt,je,He):K.copyTexSubImage2D(et,ke,tt,dt,st,lt,je,He);Le.bindFramebuffer(K.READ_FRAMEBUFFER,null),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else fi?P.isDataTexture||P.isData3DTexture?K.texSubImage3D(et,ke,tt,dt,un,je,He,Xe,Yt,Un,cn.data):Z.isCompressedArrayTexture?K.compressedTexSubImage3D(et,ke,tt,dt,un,cn.width,cn.height,Xe,Yt,cn.data):K.texSubImage3D(et,ke,tt,dt,un,je,He,Xe,Yt,Un,cn):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,ke,tt,dt,je,He,Yt,Un,cn.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,ke,tt,dt,cn.width,cn.height,Yt,cn.data):K.texSubImage2D(K.TEXTURE_2D,ke,tt,dt,je,He,Yt,Un,cn);Le.pixelStorei(K.UNPACK_ROW_LENGTH,kn),Le.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Dt),Le.pixelStorei(K.UNPACK_SKIP_PIXELS,Nn),Le.pixelStorei(K.UNPACK_SKIP_ROWS,Jn),Le.pixelStorei(K.UNPACK_SKIP_IMAGES,ao),ke===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&K.generateMipmap(et),Le.unbindTexture()},this.initRenderTarget=function(P){qe.get(P).__webglFramebuffer===void 0&&xt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?xt.setTextureCube(P,0):P.isData3DTexture?xt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?xt.setTexture2DArray(P,0):xt.setTexture2D(P,0),Le.unbindTexture()},this.resetState=function(){F=0,U=0,Y=null,Le.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}});function rx({scene:i,paint:e,ground:t,layer:n}){let s=new Mi(new wt(1,8,4).scale(.05,.011,.05),e("#a294d4"),tx);s.frustumCulled=!1,s.layers.set(n),s.count=0,i.add(s);let r=new ct,o=new Vn,a=new G(0,1,0),l=new G,c=new G,u=new G,f=[],h=0,p=0,m=!1,v=null,d=(g,x)=>{let[E,S]=f[g],R=t(E,S);l.set(R-t(E+.1,S),.1,R-t(E,S+.1)).normalize(),s.setMatrixAt(g,r.compose(c.set(E,R+.001,S),o.setFromUnitVectors(a,l),u.setScalar(Xp(1e-4,x))))};return{get empty(){return!f.length},get pen(){return m?v:null},begin(g,x,E){f=[],h=p=0,s.count=0,m=!0;let S=x-mc(g)/2,R=7,_=()=>((R=R*16807%2147483647)/2147483647-.5)*.012;for(let A of g){let[y,...T]=ix[A];for(let w of T){let D=[];for(let N=0;N<w.length;N+=2)D.push(new G(S+w[N]*Oa,0,E-w[N+1]*Oa));let M=new li(D),C=Xp(2,Math.ceil(M.getLength()/qp));M.getSpacedPoints(C).forEach((N,z)=>{f.length<tx&&f.push([N.x+_(),N.z+_(),z===0])})}S+=(y+.06)*Oa}return v=f[0],f.length*qp},write(g){let x=Yp(f.length,HM(g/qp));for(;h<x;)d(h++,1);return s.count=h,h&&(v=f[Yp(h,f.length-1)]),s.instanceMatrix.needsUpdate=!0,h>=f.length},end(){m=!1,h?f.length=h:f=[]},step(g){if(m||!f.length||(p+=g,p<nx))return!1;let x=(p-nx)/QM;if(x>=1)return f=[],h=0,s.count=0,!0;for(let E=0;E<h;E++)d(E,Yp(1,Xp(0,(1-x)*1.8-E*.618%1*.8)));return s.instanceMatrix.needsUpdate=!0,!0}}}var wR,Xp,Yp,HM,GM,ix,VM,Oa,Kp,sx,mc,tx,qp,nx,QM,_f=mn(()=>{ni();({hypot:wR,max:Xp,min:Yp,floor:HM}=Math),GM=(i,e,t,n)=>Array.from({length:13},(s,r)=>[i+t*Math.sin(-r/12*6.283),e+n*Math.cos(r/12*6.283)]).flat(),ix={" ":[.34],0:[.62,GM(.31,.5,.27,.48)],1:[.36,[.04,.76,.2,.97,.2,.5,.2,0]],2:[.62,[.05,.76,.16,.95,.38,.96,.5,.76,.4,.5,.2,.22,.04,.02],[.04,.02,.32,.03,.58,.02]],3:[.58,[.06,.85,.26,.98,.46,.84,.4,.62,.2,.54],[.2,.54,.46,.46,.5,.2,.3,0,.04,.12]],4:[.62,[.36,.98,.2,.62,.04,.32],[.04,.32,.3,.32,.58,.32],[.42,.6,.42,.3,.42,0]],5:[.58,[.5,.96,.3,.96,.12,.95],[.12,.95,.1,.75,.08,.56],[.08,.56,.3,.64,.5,.42,.44,.1,.22,0,.04,.1]],6:[.58,[.44,.96,.2,.7,.06,.34,.16,.04,.4,.04,.5,.28,.32,.48,.1,.34]],7:[.56,[.04,.95,.28,.95,.52,.95],[.52,.95,.34,.5,.2,0]],8:[.58,[.46,.82,.28,.98,.1,.8,.28,.55,.48,.26,.28,0,.08,.24,.28,.53,.46,.82]],9:[.58,[.48,.7,.28,.52,.08,.7,.26,.97,.48,.76,.44,.36,.3,0]],B:[.64,[.1,.97,.1,.5,.1,0],[.1,.97,.4,.95,.46,.74,.32,.55,.1,.52],[.1,.52,.44,.5,.56,.26,.4,.03,.1,0]],M:[.86,[.06,0,.1,.5,.16,.97],[.16,.97,.28,.6,.42,.3],[.42,.3,.56,.6,.7,.97],[.7,.97,.74,.5,.8,0]],X:[.68,[.06,.97,.34,.5,.62,0],[.6,.97,.34,.5,.04,0]],a:[.56,[.42,.46,.24,.58,.06,.32,.18,.02,.4,.2,.43,.54],[.43,.54,.43,.2,.54,.02]],e:[.52,[.06,.3,.26,.32,.42,.42,.28,.58,.08,.4,.12,.08,.32,.02,.48,.14]],h:[.56,[.08,.97,.08,.5,.08,0],[.08,.32,.24,.57,.4,.46,.4,.2,.46,.01]],m:[.84,[.08,.56,.08,.28,.08,0],[.08,.34,.22,.57,.36,.42,.36,0],[.36,.34,.5,.57,.66,.42,.66,.16,.74,.01]],p:[.56,[.08,.56,.08,.1,.08,-.36],[.08,.38,.26,.58,.46,.32,.3,.02,.08,.16]],r:[.42,[.08,.56,.08,.28,.08,0],[.08,.3,.2,.52,.38,.54]],s:[.46,[.38,.48,.22,.58,.08,.44,.24,.3,.38,.16,.22,.01,.05,.1]],y:[.54,[.06,.56,.12,.2,.28,.08,.42,.3],[.46,.56,.42,.1,.28,-.32,.06,-.28]],"♥":[1.1,[.55,.02,.16,.4,.06,.74,.28,.96,.55,.72],[.55,.72,.82,.96,1.04,.74,.94,.4,.55,.02]]},VM=i=>[...i].reduce((e,t)=>e+ix[t][0]+.06,-.06),Oa=.74,Kp=[[-3.7,2,5],[-4.8,5.2,5],[.9,1.5,2.6]],sx=(i,e)=>Kp.some(([t,n,s])=>Math.abs(i-t)<s/2+.3&&e>n-1.4&&e<n+.45),mc=i=>VM(i)*Oa,tx=620,qp=.042,nx=42,QM=16});var cx={};Jo(cx,{EDGE:()=>gc,GLIM:()=>Ef,HOURS:()=>Co,MOON:()=>Sf,dimmer:()=>jp,evening:()=>En,holdHour:()=>qM,passEvening:()=>Mf,reach:()=>Ws,setHour:()=>Bo});function Bo(i){i=(i%24+24)%24;let e=0;for(;Co[e+1][0]<=i;)e++;let t=Jp[Co[e][1]],n=Jp[Co[e+1][1]],s=YM((i-Co[e][0])/(Co[e+1][0]-Co[e][0])),r=(o,a,l)=>o.set(za(a[0],l[0],s),za(a[1],l[1],s),za(a[2],l[2],s));Ef.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(Sf.value,t.ice,n.ice),r(gc.value,t.edge,n.edge),r(En.dim,t.dim,n.dim),r(En.sun,t.sun,n.sun),En.sky.setRGB(...t.sky.map((o,a)=>za(o,n.sky[a],s))),En.fog.setRGB(...t.fog.map((o,a)=>za(o,n.fog[a],s)));for(let o of["n","red","glass"])En[o]=za(t[o],n[o],s);En.hour=i,Ws.value=3.4+4.6*En.n}function qM(i,e){lx=i,wf=!e,e&&Bo(i??Zp())}function Mf(i){let e=lx??Zp();if(wf){let t=((e-En.hour)%24+36)%24-12;wf=Math.abs(t)>.01,Bo(wf?En.hour+t*(1-Math.exp(-i*5)):e);return}(ax+=i)>2&&(ax=0,Bo(e))}function jp(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=En.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var WM,XM,YM,za,Jp,Co,ox,Ac,En,Ws,Ef,Sf,gc,Zp,ax,lx,wf,ka=mn(()=>{ni();({min:WM,max:XM}=Math),YM=i=>(i=WM(1,XM(0,i)),i*i*(3-2*i)),za=(i,e,t)=>i+(e-i)*t,Jp={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},Co=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],ox=i=>new ut(i).toArray();for(let i of Object.values(Jp))i.sky=ox(i.sky),i.fog=ox(i.fog);Ac=()=>new G,En={hour:0,n:0,red:0,glass:.69,sky:new ut,fog:new ut,dim:Ac(),sun:Ac()},Ws={value:3.4},Ef={value:Array.from({length:5},Ac)},Sf={value:Ac()},gc={value:Ac()};Zp=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},ax=0,lx=null,wf=!1;Bo(Zp())});var om={};Jo(om,{BK:()=>px,BRUSH:()=>hx,DABS:()=>sm,FBT:()=>Ts,FIELD:()=>Tf,FULL_QUAD:()=>vc,LAMP:()=>nm,LAMPS:()=>Rf,MAX_LIGHTS:()=>ux,NOISE:()=>Io,OWN:()=>mx,SUNBEAM:()=>Df,add:()=>gx,bakeDabs:()=>ib,bakeNoise:()=>rm,ball:()=>sb,between:()=>dx,capsule:()=>rb,grassPaint:()=>ob,lamps:()=>im,mood:()=>tm,paint:()=>Ax,reseed:()=>fx,rnd:()=>em,smooth:()=>eb,wind:()=>xc,wrap:()=>tb});function rm(i){let e=new gn(1024,1024,{type:Wn,depthBuffer:!1,generateMipmaps:!0,minFilter:cs,wrapS:Xi,wrapT:Xi}),t=new Ht(new Tn(2,2),new tn({depthTest:!1,vertexShader:vc,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new Fi;n.add(t),i.setRenderTarget(e),i.render(n,new ji),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),Ts.value=e.texture}function ib(i){let e=new gn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:cs,wrapS:Xi,wrapT:Xi,anisotropy:4}),t=new tn({depthTest:!1,vertexShader:vc,fragmentShader:"varying vec2 v;"+Io+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new Tn(2,2),t);n.frustumCulled=!1;let s=new Fi;s.add(n),i.setRenderTarget(e),i.render(s,new ji),i.setRenderTarget(null),sm.value=e.texture}function Ax(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if($p[a])return $p[a];let l=new Hr({color:i,emissive:e});return l.onBeforeCompile=c=>{c.uniforms.lp=im,c.uniforms.rch=Ws,c.uniforms.bk=px,c.uniforms.dabs=sm,c.uniforms.own=mx,c.uniforms.wt=xc.time,c.uniforms.fbt=Ts,c.uniforms.md=tm,c.uniforms.fq={value:t},c.uniforms.vy={value:n},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+Io+Df+nm+nb).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float fl=smoothstep(.8,.95,vWN.y);${s?"vec3 BP=(own*vec4(vWP,1.)).xyz;DB=dab(face(BP,mat3(own)*vWN)*4.2,1.1);fl=0.;":r?"vec3 BP=vLP*1.6;DB=dab(face(vLP,vLN)*4.6,1.1);fl=0.;":"vec3 BP=vWP;DB=mix(dab(face(vWP,vWN)*2.1,1.1),dab(vWP.xz*1.25,-.55),fl);"}
        normal=normalize(normal+(viewMatrix*vec4((DB.xyz-.5)*vec3(.5,.25,.5)*min(bk,1.2)*mix(.7,.2,fl),0.)).xyz);`).replace("#include <opaque_fragment>",`
        vec2 pp=BP.xz*fq+BP.y*vec2(.9,1.4);
        float n1=fb(pp*1.6),n2=fb(pp*vec2(5.,1.6)+9.);
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4);
        float J=Lm+(n1-.47)*.34+(n2-.47)*.16+(DB.x-.5)*bk*mix(.16,.1,fl);
        float b=${o?".7*smoothstep(-.02,.34,J)+.3*smoothstep(.3,.7,J)":".62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J)"};
        vec3 dc=diffuseColor.rgb*(1.+.34*(smoothstep(.42,.5,n1)-.5)*vy+.22*(n2-.47)+(DB.y-.5)*bk*mix(.24,.13,fl));dc*=mix(vec3(1.),DB.z>.5?vec3(1.10,.95,1.02):vec3(.93,1.,1.08),abs(DB.z-.5)*2.*bk*.6);
        float up=clamp(vWN.y*.5+.5,0.,1.);
        vec3 sh=dc*mix(md[4],md[5],up);
        float sb=beam(vWP.xz);vec3 li=dc*sunny(smoothstep(.3,.85,b),sb);
        vec3 oc=mix(sh,li,b);
        float fr=pow(1.-clamp(dot(normalize(vViewPosition),normalize(normal)),0.,1.),3.);
        oc+=dc*mix(md[5]*1.1*up,md[6]*(.4+.6*sb),b)*fr;
        oc+=dc*lamp(vWP+vWN*.05);outgoingLight=max(oc,vec3(0.))+totalEmissiveRadiance*(.8+.4*n1);
        #include <opaque_fragment>${s?`
gl_FragColor.a=0.;`:""}`)},l.customProgramCacheKey=()=>"paint"+s+r+o,$p[a]=l}function gx(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function ob(i,{tip:e=.4,stiff:t=1}={}){let n=new Hr({color:i,side:Qn});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:im,rch:Ws,md:tm,wt:xc.time,press:xc.press,ring:xc.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${Io}${Df}${nm}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${Tf.x.toFixed(2)},${Tf.z.toFixed(2)}))/${Tf.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+Io+Df).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var KM,JM,ZM,jM,$M,ux,hx,bf,fx,em,dx,eb,tb,Io,tm,Df,xc,Rf,nm,im,vc,px,sm,mx,nb,Ts,$p,sb,rb,Tf,yc=mn(()=>{ni();ka();({sin:KM,cos:JM,min:ZM,max:jM,atan2:$M}=Math),ux=9,hx={look:.4,power:.165,period:4,stroke:.1},bf=7,fx=i=>{bf=i},em=()=>(bf=bf*16807%2147483647,bf/2147483647),dx=(i,e)=>i+(e-i)*em(),eb=(i,e,t)=>(t=ZM(1,jM(0,(t-i)/(e-i))),t*t*(3-2*t)),tb=i=>$M(KM(i),JM(i)),Io=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,tm={value:Array.from({length:9},()=>new G)},Df=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,xc={time:{value:0},press:{value:null},ring:{value:new G(0,0,-9)}},Rf=ux+2,nm=`uniform vec4 lp[${Rf}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${Rf};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,im={value:Array.from({length:Rf},()=>new Rt(0,-9,0,0))},vc="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",px={value:1.3*hx.look},sm={value:null},mx={value:new ct},nb=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,Ts={value:null};$p={};sb=new wt(1,32,22),rb=(i,e)=>new Ki(i,e,8,20);Tf={x:0,z:-.5,size:27,n:128}});var xx,vx,yx,_x=mn(()=>{xx="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",vx="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",yx="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function hb(){let i=new Int16Array(am(xx)),e=new Uint8Array(am(yx)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,l,c]=[0,1,2].map(m=>i[o*3+m]/2e4),u=Ui(.74,.51,l)*Ui(0,.16,Math.abs(c)),f=Ui(-.12,.12,a),h=c>0?5:7,p=Ui(Lf-.17,Lf+.15,l);for(let m of[0,1])!n[o*4+m]&&p&&(s[o*4+2]+=s[o*4+m]*p,s[o*4+m]*=1-p,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,h,h+1,0],o*4),s.set([1-u,u*(1-f),u*f,0],o*4))}let r=new qt().setIndex(new An(new Uint16Array(am(vx)),1));return r.setAttribute("position",new An(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new An(n,4)),r.setAttribute("skinWeight",new An(s,4)),r.computeVertexNormals(),r}function Pf(i,e=26){let t=[],n=[],s=e+1;for(let[a,l,c,u]of i)for(let f=0;f<=e;f++){let h=f/e*2*qs,p=Ga(h),m=Po(h);t.push(Math.sign(m)*Math.abs(m)**.9*u*(1+.1*p*Ui(.08,.12,l)),a,c+p*l)}for(let a=0;a+1<i.length;a++)for(let l=0;l<e;l++){let c=a*s+l,u=c+s;n.push(c,c+1,u,c+1,u+1,u)}let r=new qt().setIndex(n);r.setAttribute("position",new _t(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let l=a*s,c=l+e,u=new G().fromBufferAttribute(o,l).add(new G().fromBufferAttribute(o,c)).normalize();o.setXYZ(l,u.x,u.y,u.z),o.setXYZ(c,u.x,u.y,u.z)}return r}function fb(){let i=[];for(let r=0;r+1<Cf.length;r++)for(let o of r<9?[0,.5]:[0])i.push(Cf[r].map((a,l)=>Ys(a,Cf[r+1][l],o)));i.push(Cf.at(-1));let e=Pf(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=Ui(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new An(n,4)),e.setAttribute("skinWeight",new An(s,4)),e}function db(){let i=Pf([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-If,.125,.036,.065],[-If,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-If+.013*Ui(-.035,-.022,n)*(1-Ui(.02,.06,n)))}return i.computeVertexNormals(),i}function Ff({add:i,ball:e,capsule:t,paint:n}=om,s=!1,r=null){let o=If+(s?.034:0),a=Ha-Xs-o,l=new yt,c=new yt,u={root:l,body:c};l.rotation.order="YXZ",l.add(c);let f=(U,Y)=>"#"+new ut(U).multiplyScalar(Y).getHexString(),h=r?r[1]:"#c58a55",p=r?.[3]??"#3a2530",m=r?.[5]??"#f6ead8",v="#f0c4a4",d=(U,Y,V,j=c,k=e,O,$)=>i(j,k,n(V,{...$,own:!0}),U,O,Y);u.knee=[],u.ankle=[];let g=[];u.leg=[-1,1].map((U,Y)=>{let V=new yt,j=u.knee[Y]=new yt,k=u.ankle[Y]=new yt;V.rotation.order="ZYX",V.position.set(U*.085,Ha,0),l.add(V),j.position.y=-Xs,V.add(j),k.position.y=-a,j.add(k),d([0,0,0],1,"#2e2747",V,Mx(Xs,.078,.056)),d([0,0,0],1,"#2e2747",j,Mx(a*.75,.056,.05));let[O,$,X]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new ut(r[2]).lerp(new ut("#ffffff"),.14).getHexString(),f(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],ee=ae=>-a+ae,W=new Ur(fb(),n(O,{own:!0}));if(W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,l.add(W),g.push([W,j,k]),d([0,0,0],1,X,k,db()),d([0,ee(.171),-.004],1,$,j,Pf([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let ae=0;ae<5;ae++){let se=.02+ae*.028,te=[.088,.074,.064,.06,.06][ae];d([0,ee(se),te],[.026,.006,.008],X,j)}for(let ae of[-.05,.1])d([0,-.112,ae],1,"#8f93c4",k,new Gt(.011,.011,.03,8));d([0,-.124,.03],1,"#8f93c4",k,new $n(.014,.03,.29))}else d([0,ee(.068),-.004],1,X,j,Pf([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),d([U*.061,ee(.068),.012],[.006,.014,.014],"#d8b06a",j);return V}),l.updateMatrixWorld(!0);for(let[U,Y,V]of g){let j=V.matrixWorld.clone(),k=j.clone().invert();U.applyMatrix4(j),U.updateMatrixWorld(!0),U.bind(new Or([Y,V],[Y,V].map(O=>O.matrixWorld.clone().invert())),U.matrixWorld.clone())}c.position.y=lm;let x=u.waist=new yt,E=u.top=new yt,S=new yt;x.rotation.order="YXZ",x.position.y=S.position.y=Lf,E.position.y=-Lf,x.add(E),c.add(x,S),u.bend=(U,Y=0,V=0)=>{x.rotation.set(U,Y,V),S.quaternion.identity().slerp(x.quaternion,.5)},d([0,0,0],[1,1,.87],r?f(h,.45):"#8a5438",S,new Rn(.17,.017,8,36).rotateX(qs/2)),u.elbow=[],u.arm=[-1,1].map((U,Y)=>{let V=new yt,j=u.elbow[Y]=new yt;return V.position.set(U*.175,1.17,0),E.add(V),j.position.set(U*.03,-.2,0),j.rotation.order="ZYX",j.rotation.z=U*Sx,V.add(j),d([U*.0053,-.2128,0],.045,v,j),V});let R=[0,1,2,3].map(U=>{let Y=new yt;return Y.position.set(U%2?.085:-.085,Ha-lm,0),c.add(Y),Y}),_=[c,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...R,E];u.arm.forEach((U,Y)=>{U.rotation.z=(Y?1:-1)*(ub-Sx)}),l.updateMatrixWorld(!0);let A=c.matrixWorld.clone().invert(),y=_.map(U=>A.clone().multiply(U.matrixWorld).invert()),T=u.coat=new Ur(hb(),n(h,{own:!0}));T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,c.add(T),T.bind(new Or(_,y),new ct),d([0,1.28,0],1,m,E,new Rn(.105,.058,14,30),[qs/2,0,0]),d([0,1.33,0],1,m,E,new Rn(.095,.045,14,30),[qs/2+.12,0,0]);let w=u.head=new yt;w.position.set(0,1.49,0),E.add(w),d([0,0,.012],[.135,.152,.138],v,w);let D=r?.[4];d([0,.035,-.028],D?[.15,.15,.148]:[.162,.16,.158],p,w),D?d([0,-.03,-.055],[.142,.085,.105],p,w):d([0,-.06,-.05],[.166,.115,.128],p,w);for(let U of[-1,1])D?(d([U*.138,-.018,.01],[.02,.036,.027],v,w),d([U*.052,.036,.142],[.027,.0085,.008],p,w,e,[0,0,-U*.1])):d([U*.125,-.045,.03],[.045,.115,.08],p,w),d([U*.05,-.005,.143],[.0115,.017,.008],"#33202a",w),D||d([U*.078,-.045,.125],[.026,.016,.012],"#e88f7d",w);D?(d([0,.005,.148],[.017,.021,.019],v,w),d([.03,.115,.075],[.1,.042,.07],p,w,e,[.35,0,-.22]),d([-.075,.1,.07],[.052,.036,.062],p,w,e,[.3,0,.5])):d([0,.095,.085],[.128,.062,.078],p,w,e,[.35,0,0]);let M=u.lantern=new yt;M.position.set(.0124,-.2341,.02),u.elbow[1].add(M),d([0,-.09,0],1,"#3a2a35",M,new Rn(.05,.006,6,20));for(let U of[-.135,-.29])d([0,U,0],1,"#3a2a35",M,new Gt(.062,.062,.018,20));d([0,-.212,0],[.05,.068,.05],"#ffe0bd",M,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let C=new Vn,N=new Vn,z=new Yi;u.hang=(U,Y=0)=>{N.setFromEuler(z.set(l.rotation.x,0,l.rotation.z,"YXZ")).multiply(c.quaternion).multiply(x.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),M.quaternion.copy(N.invert()).multiply(C.setFromEuler(z.set(U,0,Y,"XYZ")))};let F=new G;return u.pelvis=(U,Y,V,j=0,k=0)=>{for(let O of u.leg)O.position.y=Ha+U,O.position.z=Y;c.rotation.set(V,j,k),c.position.set(0,Ha+U,Y).sub(F.set(0,Ha-lm,0).applyEuler(c.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(U,Y,V=0,j=0,k=0)=>{if(u.slide.k){let xe=u.slide.k,ue=u.slide.at[U];Y=Ys(Y,ue[0],xe),V=Ys(V,ue[1],xe),j=Ys(j,ue[2],xe),k=Ys(k,ue[3],xe)}let O=u.leg[U],$=j>0?pb:mb,X=(O.position.y-V-o*Ga(j)-$*Po(j))/Ga(k),ee=Y+$*(1-Ga(j))+o*Po(j)-O.position.z,W=Bf(Xs+a-.002,cm(.12,lb(X,ee))),ae=-cb(ee,X)-Ex((Xs*Xs+W*W-a*a)/(2*Xs*W)),se=qs-Ex((Xs*Xs+a*a-W*W)/(2*Xs*a));O.rotation.set(ae,0,k),u.knee[U].rotation.x=se,u.ankle[U].rotation.x=j-ae-se;let te=ae-c.rotation.x;R[U].rotation.set(Bf(0,te+.4),0,k*.6),R[U+2].rotation.set(cm(0,te)*.8,0,k*.8)},u.gait=(U,Y,V,j)=>{let k=Ys(.6,.37,V),O=k*Y,$=Ys(.01,-.07,V);for(let X=0;X<2;X++){let ee=((U/(2*qs)+X/2)%1+1)%1,W=Ys(.55,.75,V),ae=Ys(.3,.12,V),se,te=0,xe;if(ee<k){let ue=ee/k;se=O*(.5-ue),xe=W*Ui(.48,1.05,ue)-ae*(1-Ui(0,.22,ue))}else{let ue=(ee-k)/(1-k),le=-O*(1-k)/k*.7,Ie=ue*ue*(3-2*ue);se=O*(Ie-.5)+le*(ue*(1-ue)*(1-ue)-ue*ue*(1-ue)),te=Ys(.06,.2,V)*Po(qs*ue**.8),xe=W*.985*(1-Ui(.1,.75,ue))+.5*V*Po(qs*Bf(1,ue/.75))-ae*Ui(.6,1,ue)}u.foot(X,($+se)*j+(X?.012:-.012)*(1-j),te*j,xe*j)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var qs,Bf,cm,Po,Ga,lb,Ex,cb,Ui,Ys,ub,Sx,am,Mx,Cf,Va,bx,Ha,Xs,If,pb,mb,Lf,lm,um=mn(()=>{ni();yc();_x();({PI:qs,min:Bf,max:cm,sin:Po,cos:Ga,hypot:lb,acos:Ex,atan2:cb}=Math),Ui=(i,e,t)=>(t=Bf(1,cm(0,(t-i)/(e-i))),t*t*(3-2*t)),Ys=(i,e,t)=>i+(e-i)*t,ub=.62,Sx=.14,am=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;Mx=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=qs/2*s/6;n.push(new ve(t*Po(r),-i-t*Ga(r)))}for(let s=0;s<=6;s++){let r=qs/2*s/6;n.push(new ve(e*Ga(r),e*Po(r)))}return new ks(n,20)},Cf=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];Va=1.5,bx=i=>i&&Ui(0,.45,Va-i)*Ui(0,.8,i),Ha=.7577,Xs=.372,If=.105,pb=.145,mb=-.08,Lf=.92,lm=.086});function Tx(i,e=22,t=16){let n=new li(i.map(u=>_c(u[0],u[1],u[2]))),s=new li(i.map((u,f)=>_c(f,u[3],0))),r=new os(n,e,1,t,!1),o=r.attributes.position,a=_c(),l=_c(),c=_c();for(let u=0;u<=e;u++){n.getPointAt(u/e,a),s.getPoint(n.getUtoTmapping(u/e),l);for(let f=0;f<=t;f++){let h=u*(t+1)+f;c.fromBufferAttribute(o,h).sub(a).multiplyScalar(Math.max(.001,l.y)).add(a),o.setXYZ(h,c.x,c.y,c.z)}}return r.computeVertexNormals(),r}function Ab(i,e,t,n=.7,s=1.12){let r=i.coat.geometry,o=r.attributes.position,a=r.attributes.skinIndex,l=r.attributes.skinWeight,c=9;for(let u=0;u<o.count;u++)c=Math.min(c,o.getY(u));for(let u=0;u<o.count;u++){let f=0;for(let g=0;g<4;g++)a.array[u*4+g]>0&&a.array[u*4+g]<5&&(f+=l.array[u*4+g]);let h=o.getX(u),p=o.getY(u),m=o.getZ(u),v=Math.hypot(h,m),d=1-f;if(p<.92){let g=(.92-p)/(.92-c),x=.188+.02*g,E=v>x?x/v:1;h*=1+(E-1)*d,m*=1+(E-1)*d,p+=(.92-g*(.92-n)-p)*d}else{let g=1+(s-1)*Math.min(1,(p-.92)/.16)*d;h*=g,m*=1+(g-1)*.5}o.setXYZ(u,h,p,m)}r.computeVertexNormals(),e(i.body,"ball",t,[0,.7,0],[.165,.115,.135]),i.leg.forEach((u,f)=>{e(u,Dx([[.001,-.39],[.082,-.385],[.09,-.2],[.1,-.04],[.085,.03],[.001,.05]]),t),e(i.knee[f],Dx([[.07,-.215],[.094,-.205],[.092,-.12],[.086,0],[.001,.02]]),t)})}var _c,hm,Dx,gb,Rx,Cx=mn(()=>{ni();_c=(i,e,t)=>new G(i,e,t),hm=Math.PI;Dx=i=>new ks(i.map(([e,t])=>new ve(e,t)),30);gb=(i,e,t)=>new $n(i,e,t),Rx={explorer:{look:["explorer","#3f8f8a","#4a3a3a","#2a2024",!0,"#2f5f66"],size:1.09,tall:1.94,dress(i,e){let t="#e8d3b4",n="#8a5636";Ab(i,e,"#4b4150",.68,1.16),e(i.head,Tx([[0,.04,-.014,.001],[0,.045,-.014,.17],[0,.14,-.02,.168],[0,.215,-.024,.12],[0,.235,-.024,.001]]),n),e(i.head,"ball",t,[0,.125,.105],[.135,.062,.05],[-.15,0,0]);for(let s of[-1,1])e(i.head,"ball",n,[s*.165,-.03,-.015],[.036,.13,.085],[0,0,s*.2]),e(i.head,"ball",t,[s*.152,-.045,.01],[.033,.11,.085],[0,0,s*.2]);e(i.head,"ball",n,[0,-.02,-.12],[.14,.13,.07]),e(i.top,new Rn(.125,.05,12,28).rotateX(hm/2),"#d9573a",[0,1.262,0]),e(i.body,gb(.012,.5,.012),"#f0d9a8",[0,.97,.185]),e(i.top,"ball","#c96a34",[0,1.04,-.27],[.215,.27,.15]),e(i.top,"ball","#a9532a",[0,.95,-.385],[.13,.11,.06]),e(i.top,new Ki(.095,.36,6,16).rotateZ(hm/2),"#5f7fb4",[0,1.36,-.27]);for(let s of[-1,1])e(i.top,new Rn(.098,.013,8,22).rotateY(hm/2),"#4a3228",[s*.13,1.36,-.27]),e(i.top,Tx([[s*.13,1.24,-.12,.001],[s*.135,1.255,-.08,.026],[s*.135,1.235,.1,.026],[s*.13,1.1,.185,.024],[s*.14,.95,.16,.022],[s*.15,.93,.1,.001]]),"#4a3228")}}}});function Uf(){let i=Kr.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=Kr.find(n=>n[0]===t)}catch{}if(!e){e=Kr[Math.floor(Math.random()*Kr.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var Kr,wc=mn(()=>{Kr=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function Eb(i,e,t){let n=(_,A)=>{let y=new ws({color:_});return A?.glow&&y.color.set(A.glow).multiplyScalar(2.2),y},s=(_,A,y,T=[0,0,0],w=[0,0,0],D=1)=>{let M=new Ht(A,y);return M.position.set(...T),M.rotation.set(...w),typeof D=="number"?M.scale.setScalar(D):M.scale.set(...D),_.add(M),M},r=new wt(1,16,12),o=Ff({add:s,ball:r,capsule:(_,A)=>new Ki(_,A,4,10),paint:n},!1,i);t?.(o,(_,A,y,T,w,D,M)=>s(_,A==="ball"?r:A,n(y,M),T,D,w));let a=[],l=[],c=[],u=[],f=[],h=[],p=[],m=[],v=[],d=new ct,g=new Map,x=new G,E=new vt;o.root.traverse(_=>{_.isMesh&&a.push(_)});for(let _ of a){let A=_.geometry,y=A.attributes,T=u.length/3,w=_.material.color,D,M;_.isSkinnedMesh?(D=_.bindMatrix,M=l.length,l.push(..._.skeleton.bones),c.push(..._.skeleton.boneInverses)):(_.updateMatrix(),D=_.matrix,M=g.get(_.parent),M==null&&(g.set(_.parent,M=l.length),l.push(_.parent),c.push(d))),E.getNormalMatrix(D);for(let C=0;C<y.position.count;C++){x.fromBufferAttribute(y.position,C).applyMatrix4(D),u.push(x.x,x.y,x.z),x.fromBufferAttribute(y.normal,C).applyMatrix3(E).normalize(),f.push(x.x,x.y,x.z),h.push(w.r,w.g,w.b);for(let N=0;N<4;N++){let z=_.isSkinnedMesh?y.skinWeight.array[C*4+N]:N?0:1;m.push(z),p.push(z?M+(_.isSkinnedMesh?y.skinIndex.array[C*4+N]:0):0)}}if(A.index)for(let C of A.index.array)v.push(T+C);else for(let C=0;C<y.position.count;C++)v.push(T+C)}for(let _ of a)_.removeFromParent(),_.geometry.dispose();let S=new qt().setIndex(v);for(let[_,A,y]of[["position",u,3],["normal",f,3],["color",h,3],["skinWeight",m,4]])S.setAttribute(_,new _t(A,y));S.setAttribute("skinIndex",new Ul(p,4));let R=new Ur(S,e);return R.castShadow=R.receiveShadow=!0,R.frustumCulled=!1,R.bind(new Or(l,c),d),{P:o,mesh:R}}function Lx({scene:i,paint:e,glow:t,owns:n,tag:s,pose:r,surface:o,field:a,icy:l,MOVE:c}){let u=[],f=Array.from({length:pm},(M,C)=>C),h={breath:0,calm:0,yaw:0,pitch:0,sway:0},p=()=>performance.now()/1e3,m=!1,v=M=>{i.remove(M.P.root,M.mesh),M.light.removeFromParent(),M.light.material.dispose(),M.mesh.geometry.dispose(),M.mesh.skeleton.dispose(),f.push(M.slot),u.splice(u.indexOf(M),1),m=!0};function d(M,C){let N=f.pop(),z=Rx[C];if(N==null)return null;let F=e("#ffffff",{own:s+N});F.vertexColors=!0;let{P:U,mesh:Y}=Eb(z?z.look:Kr.find(k=>k[0]===C),F,z?.dress),V=t(1.25);U.root.scale.setScalar(1.06),i.add(U.root,Y);let j={id:M,slot:N,npc:!!z,size:1.06*(z?.size??1),tall:z?.tall??1.76,tip:z?.tip??[0,-.212,0],P:U,mesh:Y,light:V,came:p(),calm:0,same:0,fell:-99,dir:null,lag:.5,buf:[],at:0,off:null,wait:.5,show:0,leaving:!1,flag:0,x:0,y:0,z:0,vx:0,vz:0,a:0,spin:0,spinV:0,spinT:0,give:0,ice:0,runK:0,fall:0,ph:0,careK:0,skid:0,skidK:0,foot:0,hurryK:0,write:0,warm:0,gaze:0,beat:0};return u.push(j),j}function g(M){let C=u.find(Y=>Y.id===M.id);if(C?.leaving&&(v(C),C=null),C||=d(M.id,M.look),!C)return;let N=p(),z=N-M.t;(C.off==null||Math.abs(z-C.off)>4)&&(C.off=z,C.buf.length=0),C.off=Bn(C.off+.004,z);let F=C.buf.at(-1),U={t:M.t,x:M.x,z:M.z,a:M.a,vx:M.vx,vz:M.vz,f:M.f,d:M.d};if(!(F&&U.t<=F.t)){if(F){let Y=U.t-F.t;Y<3&&Ds(F.vx,F.vz)>.12&&(C.wait+=(Bn(2,Rs(.36,Y*1.05+.1))-C.wait)*.35),Y>3&&C.buf.push({...F,t:U.t-.4,vx:0,vz:0,f:0})}(!F||Ds(U.x-F.x,U.z-F.z)>wb)&&(C.buf.length=0,C.show=0,Object.assign(C,{x:U.x,z:U.z,y:o(U.x,U.z),a:U.a,vx:0,vz:0,ice:l(U.x,U.z)?1:0})),C.buf.push(U),C.buf.length>24&&C.buf.shift()}}let x=M=>{let C=u.find(N=>N.id===M);C&&(C.leaving=!0)};function E(M,C,N){M.flag=C,C===1||C===2?(M.skid=1e-4,M.foot=C-1):C===3?p()-M.fell>2.7&&(M.fall=1e-4,M.dir=N??null,M.skid=0,M.fell=p(),M.calm=M.fell+Px):C===4?(M.spinV=1,M.spinT=0):C===5&&(M.give=Va)}function S(M,C,N=M/1.2){m=u.length>0&&m;let z=m;m=!1;for(let F of[...u]){if(F.show=Bn(1,Rs(0,F.show+(F.leaving?-M:M)/.7)),F.leaving&&!F.show){v(F);continue}let U=F.buf,Y=U.at(-1),V=dm(5.5,3,Y?Bn(Ds(Y.x-C.x,Y.z-C.z),Ds(F.x-C.x,F.z-C.z)):99);F.lag+=Bn(.9*N,Rs(-.9*N,F.wait*(1-V)-.06*V-F.lag));let j=p()-F.off-F.lag;for(;U.length>1&&U[1].t<=j;)U.shift(),U[0].f!==F.flag&&E(F,U[0].f,U[0].d);let k=U[0],O=U[1];if(!k)continue;let $=k.x,X=k.z,ee=k.a;if(O&&j>k.t){let ye=O.t-k.t,Re=Bn(1,(j-k.t)/ye),Ee=Re*Re,Ve=Ee*Re,Pe=[2*Ve-3*Ee+1,(Ve-2*Ee+Re)*ye,3*Ee-2*Ve,(Ve-Ee)*ye];$=Pe[0]*k.x+Pe[1]*k.vx+Pe[2]*O.x+Pe[3]*O.vx,X=Pe[0]*k.z+Pe[1]*k.vz+Pe[2]*O.z+Pe[3]*O.vz,ee=k.a+Ix(O.a-k.a)*Re}else if(!O&&j>k.t){let ye=.45+.35*V,Re=Bn(ye,j-k.t),Ee=Re-Re*Re/(2*ye)*(1-.6*V);$+=k.vx*Ee,X+=k.vz*Ee}$=Bn(a.x,Rs(-a.x,$)),X=Bn(a.z,Rs(-a.z,X));let W=Ds($-F.x,X-F.z),ae=Bn(1,M*12),se=F.x+($-F.x)*ae,te=F.z+(X-F.z)*ae,xe=Ds(se-F.x,te-F.z),ue=Bn(1,8*M/Rs(xe,1e-6)),le=(se-F.x)*ue/Rs(M,1e-4),Ie=(te-F.z)*ue/Rs(M,1e-4),ce=Bn(1,M*10);F.x+=(se-F.x)*ue,F.z+=(te-F.z)*ue,F.vx+=(le-F.vx)*ce,F.vz+=(Ie-F.vz)*ce;{let ye=F.x-C.x,Re=F.z-C.z,Ee=Ds(ye,Re);if(Ee<Di){let Ve=Ee>.01?Di/Ee:0;F.x=C.x+(Ve?ye*Ve:Di),F.z=C.z+Re*Ve}}F.y+=(o(F.x,F.z)-F.y)*Bn(1,M*14),F.spinV||(F.a+=Ix(ee-F.a)*Bn(1,M*9));let we=Ds(F.vx,F.vz);if(F.ice+=((l(F.x,F.z)?1:0)-F.ice)*Bn(1,M*5),F.runK+=((F.ice<.5&&!F.fall?dm(2.7,4.2,we):0)-F.runK)*Bn(1,M*4),F.careK+=((F.ice>.5&&we>.06&&we<1.7&&!F.fall?1:0)-F.careK)*Bn(1,M*5),F.skid&&(F.skid+=M)>c.skid&&(F.skid=0),F.skidK+=((F.skid?1:0)-F.skidK)*Bn(1,M*9),F.fall&&(F.fall+=M)>c.fall&&(F.fall=0),F.spinV){F.spinT+=M/1.4;let ye=Bn(1,F.spinT);F.spin=(1-(1-ye)**2.4)*Bx*2,ye>=1&&(F.spin=F.spinV=0)}if(F.give=Rs(0,F.give-M),F.npc)for(let[ye,Re]of[["write",6],["warm",7],["gaze",8]]){let Ee=F.flag===Re&&!F.fall?1:0;xb(Ee-F[ye])>.002&&(F[ye]+=(Ee-F[ye])*Bn(1,M*3.5),m=!0)}F.ph+=M*Bx*2*we*(F.fall?0:F.ice<.5?1/(1.4+1.2*F.runK):F.careK/.62)*(1-F.skidK),(F.show<1||F.mesh.visible)&&(W>.003||we>.015||F.fall||F.skid||F.spinV||F.give||F.show<1)&&(m=!0)}for(let F=0;F<u.length;F++)for(let U=0;U<F;U++){let Y=u[F],V=u[U],j=Y.x-V.x,k=Y.z-V.z,O=Ds(j,k);if(O<Di&&O>.01){let $=(Di/O-1)/2;Y.x+=j*$,Y.z+=k*$,V.x-=j*$,V.z-=k*$}}m||=z&&u.some(F=>F.mesh.visible&&Ds(F.vx,F.vz)>.01)}let R=M=>{let C=p();return M.show>=1&&!M.leaving&&C-M.came>_b&&C>M.calm&&C>M.same&&!M.fall&&!M.spinV&&!M.give},_=M=>M.show<.5||M.leaving?[]:M.dir!=null&&M.fall>.3&&M.fall<2?[0,.35,.7].map(C=>[M.x+fm(M.dir)*C,M.z+Math.cos(M.dir)*C]):[[M.x,M.z]],A=M=>u.reduce((C,N)=>N.npc?C:Bn(C,Ds(N.x-M.x,N.z-M.z)),99),y=(M,C,N)=>{N&&M.buf.splice(0,M.buf.length-1),M.fell=-99,E(M,3,C),M.flag=3,M.same=p()+yb,m=!0},T=new G;function w(M,C,N){for(let z of u){let F=z.buf.length>0&&N(z);if(z.mesh.visible=z.light.visible=F,!F)continue;let U=dm(0,1,z.show);r(z.P,z,{...h,breath:fm(M*1.9+z.slot)}),z.P.root.scale.setScalar(z.size*Rs(.001,U)),z.P.root.updateMatrixWorld(!0),n[z.slot].value.copy(z.P.root.matrixWorld).invert(),z.P.lantern.localToWorld(T.set(...z.tip)),z.light.position.copy(T),z.light.scale.setScalar(1.3*U*(1+.07*fm(M*7.3+z.slot*2))*(1+.55*C))}}return{above:(M,C)=>M.P.head.getWorldPosition(C).add(T.set(0,(M.tall-1.49)*M.size+.1,0)),hear:g,leave:x,clear:()=>{for(let M of u)M.npc||(M.leaving=!0)},step:S,draw:w,all:u,ready:R,body:_,nearest:A,knock:y,CALM:Px,get busy(){return m}}}var Bx,xb,Bn,Rs,Ds,BR,vb,fm,Nf,dm,Ix,pm,Di,Px,yb,_b,wb,Of=mn(()=>{ni();um();Cx();wc();({PI:Bx,abs:xb,min:Bn,max:Rs,hypot:Ds,floor:BR,atan2:vb,sin:fm}=Math),Nf=7,dm=(i,e,t)=>(t=Bn(1,Rs(0,(t-i)/(e-i))),t*t*(3-2*t)),Ix=i=>vb(Math.sin(i),Math.cos(i)),pm=Nf+1,Di=.6,Px=4.4,yb=6.5,_b=1.2,wb=7});function Gx(i){let s=[],r=45,o=0,a=0,l=0,c=null,u=!1,f=h=>(i=h,s=[],o=a=0,r=10,h);return{get level(){return i},hold(h=10){s=[],o=0,r=Math.max(r,h)},note(h,p){if(r>0)return r--,null;if(s.push(h),s.length<30&&s.reduce((d,g)=>d+g)<2400)return null;let m=s.sort((d,g)=>d-g).slice(0,Math.ceil(s.length*.8)),v=m.reduce((d,g)=>d+g)/m.length;if(s=[],c?.down){let{from:d,was:g}=c;if(c=null,v>37&&v>g*.92)return l=d,u=!0,f(d)}return v>37?(a=0,c?.up?(l=i+1,c=null,f(l)):u||i>=Lb||++o<2?null:(c={down:!0,from:i,was:v},f(i+1))):(o=0,c?.up&&a>=2&&(c=null),a=v<35?a+1:0,i>l&&a>=5&&p?(c={up:!0},f(i-1)):null)}}}var gm,Lb,Vx=mn(()=>{gm={fine:0,coarse:1},Lb=2});function vm(i,e){let t=e?1:1-Xx(-i*8);ii.busy=kf(Ni.yaw-ii.yaw)+kf(Ni.pitch-ii.pitch)+kf(Ni.zoom-ii.zoom)>.004;for(let n of["yaw","pitch","zoom"])ii[n]=ii.busy?ii[n]+(Ni[n]-ii[n])*t:Ni[n]}function Jx(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:l,z:c,yaw:u,pitch:f,high:h,shift:p,dt:m,fresh:v,pan:d=[0,0],free:g=1}){let x=v?1:1-Xx(-m*2.4);t.x+=(o.x-t.x)*x,t.z+=(o.z-t.z)*x,Yx=[i-f,e-f];let E=ii.yaw*g,S=ii.pitch*g,R=bc(0,1,(Nb(E,S*.8)+1.2*kf(Ub(ii.zoom)))/.55);R=R*R*(3-2*R);let _=33,A=u*(1-.6*R)+E,y=bc(Wx(i,f-.02),e,f+S),T=xm(a,t.x+d[0],R),w=xm(l,(o.y||0)+.85,R),D=xm(c,t.z+d[1]-.4,R),M=h/ii.zoom,C=[M,p?R:0,r.aspect,p].join();return C!==n&&(n=C,p&&r.setViewOffset(p[0],p[1],p[2]*(1-R),p[3]*(1-R),p[0],p[1]),r.fov=2*Ob(M/66)*180/zb,r.updateProjectionMatrix()),r.position.set(T+Hf(A)*Mc(y)*_,w+Hf(y)*_,D+Mc(A)*Mc(y)*_),r.lookAt(T,w,D),r.updateMatrixWorld(),A},{move(s,r){t.x+=s,t.z+=r}})}var Wx,Fb,kf,Hf,Mc,Xx,Ub,Nb,Ob,zb,bc,xm,Qx,kb,Hb,ii,Ni,Yx,qx,Kx,Zx,ym=mn(()=>{({min:Wx,max:Fb,abs:kf,sin:Hf,cos:Mc,exp:Xx,log:Ub,hypot:Nb,atan:Ob,PI:zb}=Math),bc=(i,e,t)=>Wx(e,Fb(i,t)),xm=(i,e,t)=>i+(e-i)*t,Qx=1.05,kb=2.3,Hb=.85,ii={yaw:0,pitch:0,zoom:1,busy:!1},Ni={yaw:0,pitch:0,zoom:1},Yx=[-.3,.5],qx=(i,e,t=1)=>{Ni.yaw=bc(-Qx,Qx,Ni.yaw+i),Ni.pitch=bc(...Yx,Ni.pitch+e),Ni.zoom=bc(Hb,kb,Ni.zoom*t)},Kx=()=>{Ni.yaw=Ni.pitch=0,Ni.zoom=1};Zx=([i,e])=>[i*Mc(ii.yaw)+e*Hf(ii.yaw),e*Mc(ii.yaw)-i*Hf(ii.yaw)]});var Tc,jx=mn(()=>{ni();Tc=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ut(t.color):new ut(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Wi,f=new G,h=new G,p=new G,m=new ct,v=new G(0,0,-1),d=new Rt,g=new G,x=new G,E=new Rt,S=new ct,R=new gn(r,o,{samples:c,type:Wn}),_=new tn({name:l.name!==void 0?l.name:"unspecified",uniforms:ff.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=R.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=S,this.material=_,this.onBeforeRender=function(A,y,T){let w=this.getReflectionCamera(T);if(h.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(T.matrixWorld),m.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),g.subVectors(h,p),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(h),m.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(p),x.subVectors(h,v),x.reflect(f).negate(),x.add(h),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(f),w.lookAt(x),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(w.projectionMatrix),S.multiply(w.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(w.matrixWorldInverse),d.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let M=w.projectionMatrix;w.isOrthographicCamera?(E.x=(Math.sign(d.x)+M.elements[8])/M.elements[0],E.y=(Math.sign(d.y)+M.elements[9])/M.elements[5],E.z=-T.far,E.w=1):(E.x=(Math.sign(d.x)+M.elements[8])/M.elements[0],E.y=(Math.sign(d.y)+M.elements[9])/M.elements[5],E.z=-1,E.w=(1+M.elements[10])/M.elements[14]),d.multiplyScalar(2/d.dot(E)),M.elements[2]=d.x,M.elements[6]=d.y,w.isOrthographicCamera?(M.elements[10]=d.z-a,M.elements[14]=d.w-1):(M.elements[10]=d.z+1-a,M.elements[14]=d.w),n.visible=!1;let C=A.getRenderTarget(),N=A.xr.enabled,z=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(R),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(y,w),A.xr.enabled=N,A.shadowMap.autoUpdate=z,A.setRenderTarget(C);let F=T.viewport;F!==void 0&&A.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=()=>{super.dispose(),R.dispose(),n.material.dispose()},this.getReflectionCamera=function(A){let y=this._reflectionCameras.get(A);return y===void 0&&(y=A.clone(),this._reflectionCameras.set(A,y)),y}}};Tc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function ds(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Dc.copy(e),Dc[n]=0,Dc.normalize();let c=.5*o/(o+a),u=1-Dc.angleTo(i)/l;return Math.sign(Dc[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Dc,Uo,_m=mn(()=>{ni();Dc=new G;Uo=class i extends $n{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,v=new G,d=.5/o;for(let g=0,x=0;g<f.length;g+=3,x+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),p[x+0]=ds(v,c,"z","y",r,n),p[x+1]=1-ds(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[x+0]=1-ds(v,c,"z","y",r,n),p[x+1]=1-ds(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[x+0]=1-ds(v,c,"x","z",r,e),p[x+1]=ds(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[x+0]=1-ds(v,c,"x","z",r,e),p[x+1]=1-ds(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[x+0]=1-ds(v,c,"x","y",r,e),p[x+1]=1-ds(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[x+0]=ds(v,c,"x","y",r,e),p[x+1]=1-ds(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ut(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=$x(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][h]);let m=$x(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function $x(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Ai:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new An(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<t;m++){let v=u.getComponent(h,m);a.setComponent(h+f,m,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function iv(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),f=0;for(let _ of n){let A=_.itemSize;for(let y=0;y<r;y++)for(let T=0;T<A;T++){let w=Math.trunc(_.getComponent(y,T)*l+c)+0;u[y*s+f+T]=w===w?w:.5}f+=A}let h=1;for(;h<r*2;)h<<=1;let p=h-1,m=new Uint32Array(h).fill(4294967295),v=new Uint32Array(r).fill(4294967295),d=new Uint32Array(r),g=new Uint32Array(o),x=0;for(let _=0;_<o;_++){let A=t?t.getX(_):_,y=v[A];if(y===4294967295){let T=A*s,w=-2128831035;for(let M=0;M<s;M++)nv[0]=u[T+M],w^=ev[0]^ev[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let D=w&p;for(;;){let M=m[D];if(M===4294967295){d[x]=A,y=x++,m[D]=A;break}let C=M*s,N=!0;for(let z=0;z<s;z++)if(u[C+z]!==u[T+z]){N=!1;break}if(N){y=v[M];break}D=D+1&p}v[A]=y}g[_]=y}let E=d.subarray(0,x),S=new Map,R=i.clone();for(let _ in i.attributes)R.setAttribute(_,tv(i.attributes[_],E,S));for(let _ in i.morphAttributes)R.morphAttributes[_]=i.morphAttributes[_].map(A=>tv(A,E,S));return R.setIndex(x>65535?new dr(g.buffer,1):new fr(g,1)),R}function tv(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var nv,ev,Qa=mn(()=>{ni();nv=new Float64Array(1),ev=new Int32Array(nv.buffer)});function ps(i,e,t=10){let n=new li(i.map(l=>rv(...l))),s=14,r=new os(n,s,1,t),o=r.attributes.position,a=rv();for(let l=0;l<=s;l++){let c=l/s,u=c*(e.length-1),f=Ks(e.length-2,Math.floor(u)),h=e[f]+(e[f+1]-e[f])*(u-f);n.getPointAt(c,a);for(let p=0;p<=t;p++){let m=l*(t+1)+p;o.setXYZ(m,a.x+(o.getX(m)-a.x)*h,a.y+(o.getY(m)-a.y)*h,a.z+(o.getZ(m)-a.z)*h)}}return r.computeVertexNormals(),r}function ov({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:l,size:c=1,red:u=!1,horn:f=0,coat:h="#cf9163",lead:p=null}){let m=h,v="#6e4442",d="#ecd6c4",g="#d8ae84",x=(W,ae,se,te)=>i(W,Ut(se),e(ae,{own:r,vary:.5,...te})),E=(W,ae,se,te)=>{let xe=new yt;return xe.position.set(ae,se,te),W.add(xe),xe},S=new yt;S.scale.setScalar(c),t.add(S);let R=E(S,0,0,0);x(R,m,[on(.225,.24,.42,0,.87,0),on(.21,.25,.23,0,.89,.25,.2),on(.215,.235,.22,0,.89,-.25)]),x(R,d,[on(.13,.1,.32,0,.735,.02),on(.055,.09,.05,0,.96,-.45,-.5)]);let _=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([W,ae],se)=>{let te=E(R,W*.115,.76,ae),xe=se>1,ue=E(te,0,-.36,xe?-.03:0);return x(te,m,[ps([[0,.06,0],[0,-.14,xe?.035:0],[0,-.37,xe?-.03:0]],xe?[.105,.08,.04]:[.085,.06,.04])]),x(ue,v,[ps([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Gt(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:te,knee:ue,back:xe,off:[0,.5,.75,.25][se]}}),A=E(R,0,.98,.33);x(A,m,[ps([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&x(A,"#c4433c",[new Rn(.128,.03,10,26).rotateX(Gf/2+.5).translate(0,.06,.05)]),u&&x(A,"#f0c070",[on(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let y=E(A,0,.39,.19);x(y,m,[on(.115,.118,.145,0,.015,.01),on(.077,.072,.12,0,-.035,.14,.12)]),x(y,d,[on(.055,.045,.07,0,-.066,.165)]);let T=[-1,1].map(W=>{let ae=E(y,W*.085,.055,-.035);return x(ae,m,[new wt(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ct().makeScale(W,1,1))]).material.side=Qn,ae});x(y,"#2a1c2a",[-1,1].map(W=>on(.016,.024,.018,W*.094,.03,.08))),f&&x(y,g,[-1,1].flatMap(W=>[ps([[W*.04,.08,-.03],[W*.13,.22,-.1],[W*.24,.36,-.1],[W*.23,.54,-.02]],[.021,.019,.016,.007],8),ps([[W*.1,.17,-.08],[W*.12,.26,.02],[W*.11,.33,.07]],[.016,.013,.006],8),ps([[W*.22,.33,-.1],[W*.31,.42,-.12],[W*.34,.52,-.1]],[.015,.012,.006],8)])),x(y,u?"#ff6a55":"#3a2632",[new wt(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,f||x(y,m,[on(.05,.035,.05,0,.12,-.03)]);let w=u&&n(.6);w&&w.material.color.set("#ff4a38");let D={x:l[0],z:l[1],y:0,a:l[2],v:0,busy:!0,root:S,size:c},M=null,C=Jr(1,6),N=0,z=0,F=0,U=0,Y=0,V=null,j=0,k=0,O=0,$=0,X=0,ee=(W,ae)=>{for(let se=1;se<=8;se++)if(!o(D.x+(W-D.x)*se/8,D.z+(ae-D.z)*se/8,.3))return!1;return!0};return D.visit=(W,ae,se)=>{V={x:W,z:ae},j=9,F=0;let te=D.x>W?1:-1;for(let xe of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let ue=W+Xn(xe*te)*1.2,le=ae+vr(xe*te)*1.2;if(Wa(ue-se.x,le-se.z)>.85&&o(ue,le,.3)&&ee(ue,le)){M=[ue,le],$=0,j=20;return}}},D.notice=(W,ae)=>{!M&&Wa(W-D.x,ae-D.z)<7&&(V={x:W,z:ae},j=Jr(4,8),F=0)},D.step=(W,ae,se,te)=>{let xe=Wa(se.x-D.x,se.z-D.z);if(j=Zr(0,j-W),j||(V=null),X=Zr(0,X-W),!X&&se.path.length&&xe<.45+.5*c){let Ve=jr(D.x-se.x,D.z-se.z);X=2;for(let Pe of[.9,-.9,.4,-.4,1.5,-1.5]){let it=D.x+Xn(Ve+Pe)*1.5,rt=D.z+vr(Ve+Pe)*1.5;if(o(it,rt,.3)&&ee(it,rt)){M=[it,rt],$=0;break}}}if(M){let Ve=M[0]-D.x,Pe=M[1]-D.z,it=Wa(Ve,Pe),rt=Vf(jr(Ve,Pe)-D.a);$+=W,D.a+=Zr(-1.7*W,Ks(1.7*W,rt));let Et=(it>3?1.15:.7)*sv(1.5,.3,wm(rt))*sv(0,.5,it+.12);D.v+=(Et-D.v)*Ks(1,W*3),(it<.15||$>16||xe<.8&&!X&&wm(Vf(jr(se.x-D.x,se.z-D.z)-D.a))<.8)&&(M=null,C=Jr(4,9),$=0)}else{if(D.v+=(0-D.v)*Ks(1,W*4),C-=W,V&&D.v<.1&&(D.a+=Zr(-.9*W,Ks(.9*W,Vf(jr(V.x-D.x,V.z-D.z)-D.a)*.6))),C<0&&!V)if(xe>2.4&&!(p&&Wa(p.x-D.x,p.z-D.z)>3)&&Sm()<.55&&!F)F=1,C=Jr(4,7);else{F=0,C=Jr(3,6);for(let Ve=0;Ve<12;Ve++){let Pe=p&&Wa(p.x-D.x,p.z-D.z)>2.2,it=Pe?jr(p.x-D.x,p.z-D.z)+Jr(-.7,.7):D.a+Jr(-2,2),rt=Jr(.8,3.2),Et=D.x+Xn(it)*rt,K=D.z+vr(it)*rt;if(o(Et,K,.32)&&ee(Et,K)){M=[Et,K],$=0;break}}}xe<2&&(F=0)}o(D.x+Xn(D.a)*D.v*W,D.z+vr(D.a)*D.v*W,.2)?(D.x+=Xn(D.a)*D.v*W,D.z+=vr(D.a)*D.v*W):M&&(M=null,C=1),D.y=a(D.x,D.z),N+=W*D.v/(.82*c);let ue=Math.floor(N*2);if(ue!==O){O=ue;let Ve=ue%2?.1*c:-.1*c;te(D.x+vr(D.a)*Ve,D.z-Xn(D.a)*Ve,D.a,.72*c)}z+=((M?0:F)-z)*(1-Em(-W*1.7));let le=xe<3.4&&!z.toFixed(1).startsWith("1")?se:V,Ie=le?Zr(-1.1,Ks(1.1,Vf(jr(le.x-D.x,le.z-D.z)-D.a))):.45*Xn(ae*.37)*Xn(ae*.23+1),ce=le&&le!==se?.35:0;U+=(Ie*(1-z)-U)*(1-Em(-W*2.2)),Y+=(ce-Y)*(1-Em(-W*2)),k=Sm()<W*.35?1:Zr(0,k-W*3.5),D.busy=D.v>.03||z>.02&&z<.97||wm(Ie-U)>.1;let we=Ks(1,D.v/.6),ye=Xn(N*Gf*4)*we;S.position.set(D.x,D.y,D.z),S.rotation.y=D.a;let Re=a(D.x+Xn(D.a)*.3*c,D.z+vr(D.a)*.3*c),Ee=a(D.x-Xn(D.a)*.3*c,D.z-vr(D.a)*.3*c);R.rotation.x+=(-jr(Re-Ee,.6*c)*.45-R.rotation.x)*Ks(1,W*5),R.position.y=.012*ye+.004*Xn(ae*1.6);for(let Ve of _){let Pe=((N+Ve.off)%1+1)%1,it=Pe<.62,rt=it?Pe/.62:(Pe-.62)/.38,Et=it?.42*(1-2*rt):.42*(2*rt*rt*(3-2*rt)-1),K=it?0:Xn(Gf*rt);Ve.hip.rotation.x=-Et*we-(Ve.back?-.1:.55)*K*we+(Ve.back?0:.05*z),Ve.knee.rotation.x=(Ve.back?.55:.95)*K*we;let nn=Ve.back?Ee:Re,St=-Xn(R.rotation.x)*(Ve.back?-.29:.27);Ve.hip.position.y=.76+Zr(-.12,Ks(.12,(nn-D.y)/c-St))}A.rotation.set(1.5*z+.1*we+.035*ye+.25*Y,U*.55,0,"YXZ"),A.position.z=.33+.04*z,y.rotation.set(.28-.75*z+(z>.8?.1*Xn(ae*5):0)+.5*Y,U*.5,.05*Xn(ae*.5)),T.forEach((Ve,Pe)=>{Ve.rotation.z=(Pe?1:-1)*(.12*Xn(ae*.7+Pe)+.6*(Pe===(O&1)?Xn(k*Gf):0))})},D.draw=(W,ae)=>{if(S.updateMatrixWorld(!0),s.value.copy(S.matrixWorld).invert(),!w)return;let se=1+.12*Xn(W*2.1);y.localToWorld(w.position.set(0,-.012,.28)),w.scale.setScalar((.62+.5*ae)*se)},D}var Gf,Ks,Zr,Xn,vr,wm,Wa,jr,Em,Sm,sv,Vf,Jr,rv,on,Mm=mn(()=>{ni();Qa();({PI:Gf,min:Ks,max:Zr,sin:Xn,cos:vr,abs:wm,hypot:Wa,atan2:jr,exp:Em,random:Sm}=Math),sv=(i,e,t)=>(t=Ks(1,Zr(0,(t-i)/(e-i))),t*t*(3-2*t)),Vf=i=>jr(Xn(i),vr(i)),Jr=(i,e)=>i+(e-i)*Sm(),rv=(...i)=>new G(...i),on=(i,e,t,n,s,r,o=0)=>new wt(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function Gb(i,e,t){i(e,t,[on(.135,.14,.2,0,.165,-.02,-.18),on(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[on(.06,.1,.115,s*.1,.115,-.1),on(.042,.03,.1,s*.1,.03,-.03),on(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[on(.066,.066,.06,0,.2,-.235),on(.07,.075,.05,0,.17,.215)]);let n=Cc(e,0,.3,.2);return i(n,t,[on(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new wt(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new wt(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),on(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>on(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function Vb(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[on(.13,.145,.29,0,.43,-.02),on(.125,.15,.15,0,.45,.18,.3),ps([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[on(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([l,c],u)=>{let f=Cc(e,l*.075,.4,c);return i(f,(u<2,s),[ps([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(f,t,[ps([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:f,off:[0,.5,.5,0][u]}}),o=Cc(e,0,.66,.38);i(o,t,[on(.115,.1,.115,0,.01,0),new Ms(.066,.19,14).rotateX(Rc/2).translate(0,-.022,.15),...[-1,1].map(l=>new Ms(.052,.14,10).scale(1,1,.55).rotateZ(-l*.18).translate(l*.07,.12,-.02))]),i(o,n,[...[-1,1].map(l=>on(.05,.05,.07,l*.06,-.035,.06)),on(.04,.024,.08,0,-.055,.14)]),i(o,s,[on(.022,.02,.02,0,-.018,.245),...[-1,1].map(l=>on(.012,.019,.014,l*.062,.03,.1)),...[-1,1].map(l=>new Ms(.026,.065,8).scale(1,1,.6).rotateZ(-l*.18).translate(l*.077,.162,-.02))]);let a=Cc(e,0,.46,-.27);return i(a,t,[ps([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[ps([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function uv({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:l,at:c,scale:u=1}){let f=new yt,h=Cc(f,0,0,0),p=a==="rabbit",m=(U,Y,V)=>i(U,Ut(V),e(Y,{own:s,vary:.5}));f.scale.setScalar(u),t.add(f);let{head:v,legs:d,tail:g}=(p?Gb:Vb)(m,h,l),x={x:c[0],z:c[1],y:o(c[0],c[1]),a:c[2],v:0,busy:!0,root:f,size:p?.3:.6},E=null,S=!1,R=No(.5,4),_=0,A=0,y=0,T=0,w=0,D=0,M=0,C=null,N=0,z=(U,Y)=>{for(let V=1;V<=6;V++)if(!r(x.x+(U-x.x)*V/6,x.z+(Y-x.z)*V/6,.22))return!1;return!0},F=(U,Y,V,j)=>{for(let k=0;k<12;k++){let O=U+No(-Y,Y),$=No(V,j),X=x.x+$i(O)*$,ee=x.z+Ya(O)*$;if(r(X,ee,.3)&&z(X,ee))return E=[X,ee],D=0,!0}return!1};return x.notice=(U,Y)=>{!E&&Tm(U-x.x,Y-x.z)<6&&(C={x:U,z:Y},N=No(3,6),T=0)},x.step=(U,Y,V,j)=>{let k=Tm(V.x-x.x,V.z-x.z);if(N=Xa(0,N-U),N||(C=null),M=Xa(0,M-U),!M&&k<(p?1.25:.8)&&(M=1.5,F(qa(x.x-V.x,x.z-V.z),1.3,1.6,3)&&(S=!0)),E){let le=E[0]-x.x,Ie=E[1]-x.z,ce=Tm(le,Ie),we=Dm(qa(le,Ie)-x.a);D+=U,x.a+=Xa(-4*U,Js(4*U,we)),x.v+=((S?p?2.4:2:p?1.1:.85)*lv(1.6,.4,bm(we))*lv(0,.4,ce+.1)-x.v)*Js(1,U*5),(ce<.15||D>9)&&(E=null,S=!1,R=p?No(1,5):No(2,6),T=cv()<.6?1:0)}else x.v+=(0-x.v)*Js(1,U*6),R-=U,C&&(x.a+=Xa(-1.5*U,Js(1.5*U,Dm(qa(C.x-x.x,C.z-x.z)-x.a)*.8))),R<0&&!C&&(R=No(1,3),T=0,F(x.a,2.2,p?.7:1.4,p?2:4));let O=$i(x.a)*x.v*U,$=Ya(x.a)*x.v*U;r(x.x+O,x.z+$,.16)?(x.x+=O,x.z+=$):E&&(E=null,R=.6),x.y=o(x.x,x.z),_+=U*x.v/(p?.5:.62)/u;let X=av(p?_:_*2);X!==w&&(w=X,j(x.x,x.z,x.a,.42*u));let ee=Js(1,x.v/.4),W=_-av(_),ae=p?$i(Rc*Js(1,W/.7))*ee:0;y+=((E||k<3?0:T)-y)*Js(1,U*3);let se=k<3.2?V:C,te=se?Xa(-1,Js(1,Dm(qa(se.x-x.x,se.z-x.z)-x.a))):.5*$i(Y*.6+c[0])*$i(Y*.37);A+=(te*(1-y)-A)*Js(1,U*4),x.busy=x.v>.03||y>.02&&y<.97||bm(te-A)>.1,f.position.set(x.x,x.y,x.z),f.rotation.y=x.a;let xe=.16,ue=o(x.x+$i(x.a)*xe,x.z+Ya(x.a)*xe)-o(x.x-$i(x.a)*xe,x.z-Ya(x.a)*xe);h.position.y=p?.15*ae:.012*bm($i(_*Rc*2))*ee,h.rotation.x=-qa(ue,xe*2)*.7+(p?.32*ee*(W<.7?Ya(Rc*W/.7)*-1:1-(W-.7)/.15)*(W>.85?0:1):0),v.rotation.set((p?.3:.95)*y+(y>.8?.06*$i(Y*9):0),A*.8,.1*$i(Y*.7+c[1])*(1-ee)),p||(v.position.y=.66-.2*y,v.position.z=.38+.07*y);for(let le of d)le.g.rotation.x=.55*$i((_+le.off)*Rc*2)*ee;g&&g.rotation.set(.12*ee-.25*(1-ee),.28*$i(Y*1.5+_*5),0)},x.draw=()=>{f.updateMatrixWorld(!0),n.value.copy(f.matrixWorld).invert()},x}var Rc,Js,Xa,$i,Ya,bm,Tm,qa,$R,cv,av,Dm,No,lv,Cc,hv=mn(()=>{ni();Qa();Mm();({PI:Rc,min:Js,max:Xa,sin:$i,cos:Ya,abs:bm,hypot:Tm,atan2:qa,exp:$R,random:cv,floor:av}=Math),Dm=i=>qa($i(i),Ya(i)),No=(i,e)=>i+(e-i)*cv(),lv=(i,e,t)=>(t=Js(1,Xa(0,(t-i)/(e-i))),t*t*(3-2*t)),Cc=(i,e,t,n)=>{let s=new yt;return s.position.set(e,t,n),i.add(s),s}});function fv(){let i=[],e=[],t=[],n=[],s=new Rm,r=new Rm,o=new Rm;return{leaf(a,l,c,u,f,h,p,m,v=.3){let d=Yb[a],g=a!=="plain",x=i.length/3,E=a==="petal"?-.25:.28;s.crossVectors(u,c).normalize(),r.crossVectors(c,s).normalize();let S=(R,_,A)=>{let y=(Math.abs(_)*E-R*R*.16)*h;o.copy(f).addScaledVector(r,v).addScaledVector(s,-_*v).normalize(),i.push(l.x+c.x*R*h+s.x*_*p+r.x*y,l.y+c.y*R*h+s.y*_*p+r.y*y,l.z+c.z*R*h+s.z*_*p+r.z*y),e.push(o.x,o.y,o.z),t.push(m[0]*A,m[1]*A,m[2]*A)};if(g){S(.5,0,.8),d.forEach(([_,A])=>S(_,A,1.05));let R=d.length;for(let _=0;_<R;_++)n.push(x,x+1+_,x+1+(_+1)%R)}else d.forEach(([R,_])=>S(R,_,1)),n.push(x,x+1,x+2,x,x+2,x+3)},done(){let a=new qt;a.setIndex(n);for(let[l,c]of[["position",i],["normal",e],["color",t]])a.setAttribute(l,new _t(c,3));return a}}}var Qb,Wb,Xb,Rm,Yb,Cm,dv=mn(()=>{ni();yc();({sin:Qb,cos:Wb,PI:Xb}=Math),Rm=G,Yb={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*Xb,n=e%2?.3:.56;return[.5-Wb(t)*n,Qb(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};Cm=new ws({colorWrite:!1,depthWrite:!1,side:Qn})});function mv({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:l,screen:c,SNOW:u}){let f=(T,w,D,M)=>o(T,w,D,M,T*w>4?5:3),h=new yt,p=[],m=(T,w,D,M=0,C=1,N=.02)=>(T.position.set(w,n(w,D)-N,D),T.rotation.y=M,T.scale.setScalar(C),h.add(T),T.updateMatrixWorld(!0),T),v=(T,w,D,M=.03)=>new Uo(T,w,D,2,M),d=t(u,{vary:.25});function g(T){let w=new yt,D=3.3,M=2.9,C=1.95,N=1.6,z=.125,F=[],U=[];for(let W=0;W<8;W++){let ae=z+W*.245;for(let se of[-1,1])F.push(new Gt(z,z,D+.34,9).rotateZ(Oi/2).translate(0,ae,se*(M/2-z)),new Gt(z,z,M+.3,9).rotateX(Oi/2).translate(se*(D/2-z),ae+.12,0)),U.push(new Gt(.085,.085,.02,9).rotateX(Oi/2).translate(se*(D/2-z),ae+.12,M/2+.16))}for(let W=0;W<6;W++){let ae=C+.1+W*.245,se=D*(1-(ae-C)/N)+.1;if(se>.3)for(let te of[-1,1])F.push(new Gt(z,z,se,9).rotateZ(Oi/2).translate(0,ae,te*(M/2-z)))}e(w,Ut(F),t(Zb)),e(w,Ut(U),t("#d8a583"));let Y=Kb(N,D/2),V=Jb(N,D/2)+.5;for(let W of[-1,1]){let ae=new yt;ae.position.set(0,C+N+.06,0),ae.rotation.z=-W*Y,w.add(ae),e(ae,v(V,.1,M+.7),t(Ka),[W*V/2,0,0]),e(ae,f(V+.1,M+.86,.3,3+W),d,[W*V/2,.17,0])}e(w,new Ki(.17,M+.5,6,12).rotateX(Oi/2),d,[0,C+N+.26,0]);let j=[];for(let W=0;W<7;W++)j.push(v(.5+.05*Bm(W*5),.21,.5+.05*qb(W*3),.05).rotateY(.12*Bm(W*7)).translate(.95,2.45+W*.2,-.55));e(w,Ut(j),t("#8c7aa8")),e(w,v(.62,.16,.62,.07),d,[.95,3.9,-.55]);let k=M/2+.02,O=t("#ffc56a",{glow:"#e08a26"}),$=t(Oo);e(w,v(.98,1.68,.1),$,[-.55,.86,k]),e(w,v(.8,1.54,.1),t(T),[-.55,.82,k+.05]),e(w,new wt(.04,8,6),t(Zs),[-.27,.8,k+.13]);let X=r();X.position.set(-.55,1.2,k+.11),X.scale.setScalar(1.05),w.add(X);let ee=(W,ae,se,te,xe=.74,ue=.66)=>{let le=new yt;le.position.set(W,ae,se),le.rotation.y=te,w.add(le),e(le,v(xe+.16,ue+.16,.08),$),e(le,new $n(xe,ue,.06),O,[0,0,.03]),e(le,new $n(.045,ue,.05),$,[0,0,.05]),e(le,new $n(xe,.045,.05),$,[0,0,.05]),e(le,f(xe+.3,.24,.13,W),d,[0,-ue/2-.08,.1])};ee(.78,1.1,k,0);for(let W of[-1,1])ee(W*(D/2+.02),1.1,.1,W*Oi/2);return e(w,new Gt(.3,.3,.1,18).rotateX(Oi/2),$,[0,2.62,k]),e(w,new Gt(.21,.21,.1,18).rotateX(Oi/2),O,[0,2.62,k+.03]),e(w,v(1.3,.14,.6),t(Ka),[-.55,.04,k+.3]),e(w,f(1.36,.3,.12,5),d,[-.55,.13,k+.5]),e(w,v(.13,.2,.13,.02),O,[.14,1.45,k+.14]),{g:w,eaves:[-1,1].map(W=>[zo(W*(D/2+.3),C+N-x(D/2+.3,N,D),M/2+.42),zo(0,C+N-.02,M/2+.42)]),W:D,D:M}}let x=(T,w,D)=>T*w/(D/2)+.02;function E(T){let w=new yt,D=60,M=10,C=Bc([[0,0,0],[0,T*.4,0],[0,T*.76,0],[.05*T,T*.93,0],[.17*T,T,0],[.3*T,T*.92,0],[.33*T,T*.78,0]],.075,D,M).toNonIndexed(),N=C.attributes.position,z=C.attributes.normal,F=[[[],[]],[[],[]]];for(let U=0;U<N.count;U+=6){let Y=U/6,V=pv(Y/M),j=Y%M,k=pv((V/5+j/M)*1)%2;for(let O=U;O<U+6;O++)F[k][0].push(N.getX(O),N.getY(O),N.getZ(O)),F[k][1].push(z.getX(O),z.getY(O),z.getZ(O))}F.forEach(([U,Y],V)=>{let j=new qt;j.setAttribute("position",new _t(U,3)),j.setAttribute("normal",new _t(Y,3)),e(w,j,t(V?Ri:Oo,{vary:.3}))});for(let U of[-1,1])e(w,new wt(1,10,8).scale(.13,.075,.05),t(Ic),[U*.1,T*.6,.07],[0,0,U*.45]);return e(w,new wt(.055,10,8),t(Zs),[0,T*.6,.1]),e(w,new wt(1,14,8).scale(.26,.1,.24),d),w}function S(){let T=new yt,w=new zs;w.moveTo(-.95,.4),w.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),w.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),w.bezierCurveTo(-.45,.78,.3,.72,.55,.86),w.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),w.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),w.closePath();let D=(C,N)=>new pr(w,{depth:C,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,N);e(T,Ut([D(.05,.42),D(.05,-.47)]),t(Ri)),e(T,v(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(T,v(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(T,v(.1,.6,.88),t(Ri),[.9,.85,0],[0,0,-.25]);let M=[];for(let C of[-1,1]){M.push(Bc([[-1.35,.1,C*.4],[-.6,.05,C*.4],[.7,.05,C*.4],[1.3,.16,C*.4],[1.58,.5,C*.4],[1.45,.78,C*.4],[1.28,.66,C*.4]],.038,40),Bc([[-1.17,1.5,C*.46],[-.95,1.5,C*.46],[-.7,1.08,C*.46],[-.1,.8,C*.46],[.5,.88,C*.46],[.78,1.2,C*.46],[1.02,1.33,C*.46]],.034,40));for(let N of[-.65,.55])M.push(new Gt(.03,.03,.38,8).translate(N,.24,C*.4))}e(T,Ut(M),t("#e8b45a",{glow:"#4a2c08"})),e(T,new wt(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(T,new Gt(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(T,new Rn(.12,.03,8,16).rotateX(Oi/2),t(Ri),[-.5,1.47,0]);for(let[C,N,z,F,U,Y,V,j]of[[.4,.32,Ic,Zs,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",Ri,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",Oo,.16,.82,-.12,-.2]]){let k=s(C,N,z,F);k.position.set(U,Y,V),k.rotation.y=j,T.add(k)}return e(T,f(.3,.96,.12,2),d,[-1.08,1.5,0]),T}function R(T){let w=new yt,D=(C,N,z,F,U,Y=0)=>new Gt(C,N,z,14).translate(F,U,Y),M="#2f2748";return e(w,new Gt(.36,.4,.14,20),t(Ka),[0,.1,0]),e(w,Ut([D(.09,.1,.36,-.12,.34),D(.09,.1,.36,.12,.34),D(.29,.21,.36,0,1.92),D(.3,.3,.05,0,1.74)]),t(M)),e(w,Ut([D(.09,.09,.24,-.12,.62),D(.09,.09,.24,.12,.62)]),t(Oo)),e(w,Ut([D(.25,.29,.66,0,1.03),D(.075,.085,.56,-.34,1.08),D(.075,.085,.56,.34,1.08)]),t(T)),e(w,Ut([D(.295,.295,.07,0,.86),...[-1,1].map(C=>new wt(1,12,8).scale(.14,.07,.13).translate(C*.33,1.38,0)),D(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(C=>new wt(.034,8,6).translate(0,C,.27)),new wt(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(w,D(.2,.2,.36,0,1.55),t("#f0b08c")),e(w,Ut([new wt(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(C=>new wt(1,10,8).scale(.07,.16,.1).translate(C*.2,1.56,-.02))]),t(u)),e(w,Ut([...[-1,1].map(C=>new wt(.028,8,6).translate(C*.075,1.63,.19)),...[-1,1].map(C=>new wt(1,8,6).scale(.08,.025,.03).rotateZ(-C*.3).translate(C*.065,1.52,.2))]),t(M)),e(w,new wt(1,16,8).scale(.28,.09,.28),d,[0,2.11,0]),w}let _=(T,w)=>{let D=new yt;return e(D,new wt(T,24,18),t(w,{vary:.3}),[0,T*.82,0]),e(D,new Rn(T*.985,T*.06,8,28).rotateX(Oi/2+.25),t(Oo),[0,T*.82,0]),e(D,new Gt(T*.22,T*.22,T*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,T*1.86,0]),e(D,new Rn(T*.13,T*.035,6,14),t(Zs),[0,T*2.08,0]),D},A=zo();for(let[T,w,D,M,C]of Pc){let{g:N,eaves:z}=g(C);m(N,T,w,D,M,.06),l.push([T,w,2.15*M]),c.push([T,w,2.1*M,-.5,5.2*M]);for(let[F,U]of z)for(let Y=0;Y<=9;Y++)N.localToWorld(A.copy(F).lerp(U,Y/9)),(Y<9||F.x<0)&&a(A.x,A.y-.05*Bm(Y/9*Oi*3)**2,A.z,1.5);p.push({x:T,z:w,lamp:N.localToWorld(zo(.3,1.35,2.3)),smoke:N.localToWorld(zo(.95,4.05,-.55))})}{let[T,w,D]=ui.sleigh;m(S(),T,w,D,1.12),l.push([T,w,1.15]),c.push([T,w,1.4,0,1.6])}ui.nut.forEach(([T,w],D)=>{m(R(D?"#3f6f8f":Ri),T,w,.5,.92,.05),l.push([T,w,.34])}),ui.cane.forEach(([T,w,D],M)=>{m(E(1.35+.15*(M%3)),T,w,D,1,.05),l.push([T,w,.16])});for(let[T,w,D,M]of ui.ball)m(_(D,M),T,w,T*3).rotateZ(.16),l.push([T,w,D]);ui.gifts.forEach(([T,w],D)=>{for(let[M,C,N,z,F,U,Y,V]of[[.52,.4,Ri,Oo,0,0,0,.3],[.4,.5,Ic,Zs,.5,.14,0,-.4],[.34,.28,"#8a6cb0",Zs,.04,0,.4,.8],[.3,.24,"#f1e4dc",Ri,.3,.5,0,.2]]){let j=m(s(M,C,N,z),T+F,w+U,V+D);j.position.y=n(T,w)+Y-.01}l.push([T+.22,w+.15,.6])});{let[T,w,D]=ui.sled,M=new yt;for(let N of[-1,0,1])e(M,v(.15,.035,1.15),t("#c98a5e"),[N*.17,.24,0]);for(let N of[-1,1])e(M,Bc([[N*.2,.04,-.6],[N*.2,.03,.4],[N*.2,.12,.72],[N*.2,.3,.72]],.026,20),t(Ri));for(let N of[-.35,.3])e(M,v(.5,.05,.07),t(Ka),[0,.2,N]);e(M,Bc([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(Oo));let C=s(.36,.28,Zs,Ri);C.position.set(0,.25,-.2),M.add(C),m(M,T,w,D,1.1),l.push([T,w,.5])}{let[T,w,D]=ui.wood,M=new yt,C=[],N=[];for(let z=0;z<4;z++)for(let F=0;F<6-z;F++){let U=(F-(5-z)/2)*.24,Y=.13+z*.2;C.push(new Gt(.115,.115,.8,10).rotateX(Oi/2).translate(U,Y,0)),N.push(new Gt(.09,.09,.02,10).rotateX(Oi/2).translate(U,Y,.4))}e(M,Ut(C),t("#7a4a4a")),e(M,Ut(N),t("#d8a583")),e(M,f(1.1,.86,.18,4),d,[0,.86,0],[0,0,0]),m(M,T,w,D,1.1),l.push([T,w,.75])}for(let T of ui.posts){let w=T.map(([D,M])=>{let C=new yt;return e(C,new Gt(.045,.06,1.75,9),t(Ka),[0,.85,0]),e(C,new wt(1,12,8).scale(.11,.075,.11),d,[0,1.75,0]),e(C,new Rn(.065,.024,6,14).rotateX(Oi/2),t(Ri),[0,1.4,0]),m(C,D,M,0,1,.04),l.push([D,M,.12]),zo(D,n(D,M)+1.62,M)});for(let D=1;D<w.length;D++){let M=w[D-1],C=w[D],N=Math.round(M.distanceTo(C)/.27),z=F=>M.clone().lerp(C,F).setY(M.y+(C.y-M.y)*F-.42*4*F*(1-F));e(h,new os(new li(Array.from({length:9},(F,U)=>z(U/8))),24,.011,5),t(Ka));for(let F=1;F<N;F++){let U=z(F/N);a(U.x,U.y-.05,U.z,1.35)}}}h.updateMatrixWorld(!0);let y=new Map;h.traverse(T=>{if(!T.isMesh)return;let w=T.geometry.index?T.geometry.toNonIndexed():T.geometry.clone();for(let D of Object.keys(w.attributes))D!=="position"&&D!=="normal"&&w.deleteAttribute(D);w.applyMatrix4(T.matrixWorld),y.has(T.material)?y.get(T.material).push(w):y.set(T.material,[w])});for(let[T,w]of y)e(i,Ut(w),T);return p}var Oi,Bm,qb,Kb,Jb,pv,zo,Bc,Zb,Ka,Ri,Zs,Oo,Ic,Ja,Ci,Pc,jb,ui,Av=mn(()=>{ni();_m();Qa();({PI:Oi,sin:Bm,cos:qb,atan2:Kb,hypot:Jb,floor:pv}=Math),zo=(...i)=>new G(...i),Bc=(i,e,t=20,n=8)=>new os(new li(i.map(s=>zo(...s))),t,e,n),Zb="#8f5550",Ka="#5a3440",Ri="#c4433c",Zs="#f0c070",Oo="#f6ead8",Ic="#4f8572",Ja=1.304,Ci=([i,e,...t])=>[i*Ja,e*Ja,...t],Pc=[[-10.2,-2.5,.6,1,Ri],[2.5,-9.3,-.12,1.08,Ic],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,Ri]].map(Ci),jb={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,Ri],[.75,-5.25,.22,Zs],[.3,-5.5,.3,Ic],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,Zs],[-9.9,2.9,.3,Zs],[6.8,7.3,.28,Ri]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},ui=Object.fromEntries(Object.entries(jb).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(Ci)):typeof e[0]=="number"?Ci(e):e.map(Ci)]))});function gv(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,l=(f,h)=>iT(Lm(h.x-f.x,h.z-f.z)-f.a),c=(f,h)=>eT(h.x-f.x,h.z-f.z),u=(f,h)=>c(f,h)+Im(l(f,h));return e.step=(f,h,p,m,v)=>{s+=((m?0:v)-s)*Lc(1,f*(m?.22:.5)),n+=f*(1.55+2.6*s),e.breath=Fc(n)*(.75+.5*s),e.calm+=((m?1:0)-e.calm)*(1-tT(-f*(m?1.6:6))),e.sway=Fc(h*.43)*e.calm;let d=0,g=0;if(!m)e.what=null,t=1;else{if(t-=f,e.what&&(a=Im(l(p,e.what))>1.75||c(p,e.what)>(e.what.big||6.5)?a+f:0,a>.5&&(e.what=null,t=Lc(t,.4))),t<0){let S=i().filter(R=>R!==e.what&&c(p,R)<(R.big||5.5)&&c(p,R)>.5&&Im(l(p,R))<1.5).sort((R,_)=>u(p,R)-u(p,_));e.what=Qf()<.16?null:S[nT(Qf()**1.8*Lc(4,S.length))]||null,t=e.what?3+Qf()*3.5:1.4+Qf()*1.6,a=0}e.what?(d=Pm(-1.05,Lc(1.05,l(p,e.what))),g=Pm(-.32,Lc(.3,.7*Lm(1.4+(p.y||0)-e.what.y,c(p,e.what))))):(d=.3*Fc(h*.31),g=-.08*Pm(0,Fc(h*.23)))}let x=m?13:40,E=m?7:12;r+=((d-e.yaw)*x-r*E)*f,e.yaw+=r*f,o+=((g-e.pitch)*x-o*E)*f,e.pitch+=o*f},e}var Fc,$b,Im,Lc,Pm,eT,Lm,tT,Qf,nT,iT,xv=mn(()=>{({sin:Fc,cos:$b,abs:Im,min:Lc,max:Pm,hypot:eT,atan2:Lm,exp:tT,random:Qf,floor:nT}=Math),iT=i=>Lm(Fc(i),$b(i))});function _v({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:l,far:c}){let[u,f]=ko,h=n(u,f),p=t(l,{vary:.25}),m=(M,C,N,z=0)=>M.translate(u+C,n(u+C,f+N)+z,f+N);a.push(...Fm),e(i,m(new Gt(.5,.56,.05,24),0,0,.01),t("#4a3550"));let v=[],d=[];for(let M=0;M<10;M++){let C=M/10*2*Uc+.1*yr(M*5),N=.125+.025*yr(M*7),z=.6*vv(C),F=.6*yr(C);v.push(m(new kr(N,1).scale(1.15,.85,.95).rotateY(M*1.7),z,F,.06)),M%3!==1&&d.push(m(new wt(N*.82,10,7).scale(1.1,.4,.95),z*1.05,F*1.05,.06+N*.68))}e(i,Ut(v),t("#7d6f9c")),e(i,Ut(d),p);let g=[],x=[];for(let M=0;M<6;M++){let C=M/6*2*Uc+.3,N=.62+.06*yr(M*3),z=F=>F.rotateX(-N).translate(0,.3,.25).rotateY(C).translate(u,h+.02,f);g.push(z(new Gt(.052,.072,.86,9))),x.push(z(new Gt(.044,.044,.02,9).translate(0,.435,0)))}e(i,Ut(g),t("#6d3f3c",{glow:"#2a0a04"})),e(i,Ut(x),t("#d8a583")),e(i,new wt(1,16,8).scale(.3,.1,.3).translate(u,h+.05,f),t("#ff7a2a",{glow:"#e0561a"}));let E=[],S=[],R=[];for(let[M,C,N]of yv){let z=F=>m(F.rotateY(N),M,C,.15);E.push(z(new Gt(.18,.19,1.15,12).rotateZ(Uc/2)));for(let F of[-1,1])S.push(z(new Gt(.145,.145,.02,12).rotateZ(Uc/2).translate(F*.578,0,0)));R.push(z(s(1.02,.3,.1,3+M).translate(0,.18,0)))}e(i,Ut(E),t("#7a4a4a")),e(i,Ut(S),t("#d8a583")),e(i,Ut(R),p);let _={depthWrite:!1,transparent:!0,blending:as,blendSrcAlpha:ls,blendDstAlpha:Cn},A={t:{value:0},at:{value:new G(u,h+.06,f)},size:{value:1}},y=new Ht(new Tn(2,1).translate(0,.5,0),new tn({..._,uniforms:A,blendSrc:Xr,blendDst:mr,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));y.frustumCulled=!1,y.renderOrder=3,i.add(y);let T=r(3),w=new Ht(new Tn(2,2).rotateX(-Uc/2).scale(2.7,1,2.7).translate(u,h+.05,f),new tn({..._,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:Cn,blendDst:Cn,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));w.renderOrder=2,w.layers.set(c),i.add(w),T.position.set(u,h+.55,f);let D=0;return{x:u,z:f,lamp:new G(u,h+.8,f+.15),power:1,draw(M,C){let N=this.power=1+.09*yr(M*7.1)+.06*yr(M*11.7+1)+.05*yr(M*17.3);A.t.value=M,A.size.value=.97+.06*yr(M*2.3),T.scale.setScalar(2.5*N*(1+.4*C)),T.material.opacity=.55+.4*C,w.material.uniforms.k.value=N*(.16+.34*C)},sparks(M,C){Math.random()<M*9&&C(1,[u,h+.55,f],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(D-=M)<0&&(D=.7,C(1,[u,h+1.35,f],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var Uc,yr,vv,ko,yv,Fm,wv=mn(()=>{ni();Qa();({PI:Uc,sin:yr,cos:vv}=Math),ko=[-1.3,-.75],yv=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],Fm=[[...ko,.62],...yv.flatMap(([i,e,t])=>[-.32,.32].map(n=>[ko[0]+i+n*vv(t),ko[1]+e-n*yr(t),.24]))]});function Ev(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new G(1,1,1)},lp:n,rch:Ws},a=new tn({uniforms:o,vertexShader:aT(e),fragmentShader:lT,transparent:!0,depthWrite:!1,blending:as,blendSrc:Cn,blendDst:mr,blendSrcAlpha:ls,blendDstAlpha:Cn}),l=new ut,c=(v,d)=>{let g=new Da,x=new Tn(2,2);g.index=x.index,g.setAttribute("position",x.attributes.position),g.instanceCount=v.length;let E={};for(let[_,A]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let y=E[_]=new Es(new Float32Array(v.length*A),A);d&&(y.usage=cf),g.setAttribute(_,y)}let S=(_,{at:A,color:y,light:T=1,move:w,shape:D,size:M,vel:C,when:N=0,seed:z=[$r(),$r(),$r(),$r()]})=>{l.set(y),E.base.set(A,_*3),E.tint.set([l.r*T,l.g*T,l.b*T],_*3),E.vel.set(C,_*4),E.look.set([oT[D],M,rT[w],N],_*4),E.seed.set(z,_*4)};v.forEach((_,A)=>S(A,_));let R=new Ht(g,a);return R.frustumCulled=!1,R.renderOrder=4,i.add(R),{put:S,at:E}},u=[];for(let{n:v,at:d,color:g,size:x,vel:E,...S}of s)for(let R=0;R<v;R++)u.push({...S,at:d?d():[In(-13,13),In(0,9),In(-7.5,5)],color:[].concat(g)[R%[].concat(g).length],size:In(...x),vel:E()});for(let v=0;v<t;v++)for(let d=0;d<r;d++)u.push({at:[0,0,0],color:d%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:In(.09,.15),vel:[v,0,0,0]});c(u);let f=96,h=c(Array.from({length:f},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),p=0,m=!1;return{toss(v,[d,g,x],[E,S,R],{color:_,shape:A="flake",size:y=[.03,.05],wide:T=.6,life:w=[.8,1.5],fall:D=1.2,light:M=1,spot:C=.16}){for(let N=0;N<v;N++)h.put(p,{at:[d+In(-C,C),g,x+In(-C,C)],color:[].concat(_)[sT($r()*[].concat(_).length)],light:M,move:"toss",shape:A,size:In(...y),vel:[E+In(-T,T),S*In(.6,1.3),R+In(-T,T),o.t.value],seed:[In(...w),$r(),$r(),D]}),p=(p+1)%f;m=!0},draw(v,d){o.t.value=v,o.cx.value=d;let g=o.dark.value=En.n,x=En.red*.35;if(o.day.value.set(1-.8*g,1-.74*g-.12*x,1-.56*g-.3*x),m){m=!1;for(let E of Object.values(h.at))E.needsUpdate=!0}}}}var $r,sT,In,rT,oT,aT,lT,Sv=mn(()=>{ni();ka();({random:$r,floor:sT}=Math),In=(i,e)=>i+(e-i)*$r(),rT={drift:0,hover:1,ember:2,toss:3},oT={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},aT=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
${i}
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,lT=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var Ov={};Jo(Ov,{make:()=>MT});function pT(i){let e=new gn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:cs,wrapS:Xi,wrapT:Xi,anisotropy:4}),t=new tn({depthTest:!1,vertexShader:km,fragmentShader:"varying vec2 v;"+Za+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new Tn(2,2),t);n.frustumCulled=!1;let s=new Fi;s.add(n),i.setRenderTarget(e),i.render(s,new ji),i.setRenderTarget(null),Wm.value=e.texture}function Ct(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(Nm[r])return Nm[r];let o=new Hr({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=to,a.uniforms.wv=zm,a.uniforms.wk=Xf,a.uniforms.edge=gc,a.uniforms.rch=Ws,a.uniforms.wm=Ef,a.uniforms.bk=Fv,a.uniforms.dabs=Wm,a.uniforms.own=s===!0||!s?Uv:Yf[s-2],a.uniforms.fbt=Ts,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Za+Qm+Nv+Lv).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float fl=smoothstep(.8,.95,vWN.y);${s?"vec3 BP=(own*vec4(vWP,1.)).xyz;DB=dab(face(BP,mat3(own)*vWN)*4.2,1.1);fl=0.;":"vec3 BP=vWP;DB=mix(dab(face(vWP,vWN)*2.1,1.1),dab(vWP.xz*1.25,-.55),fl);"}
        normal=normalize(normal+(viewMatrix*vec4((DB.xyz-.5)*vec3(.5,.25,.5)*min(bk,1.2)*mix(.7,.2,fl),0.)).xyz);`).replace("#include <opaque_fragment>",`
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
        ${s?"":"oc*=rim(vWP.xz);"}oc+=dc*lamp(vWP+vWN*.05);outgoingLight=oc+totalEmissiveRadiance*(.8+.4*n1);
        #include <opaque_fragment>${s===!0?`
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),Nm[r]=o}function Qt(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function Tv(i,e,t,n=0,s=6){let r=new Uo(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a),u=o.getZ(a),f=nt(fn(l)/i,fn(u)/e)*2;o.setY(a,c+(c>0?.12*t*Vm(l*2+n,u*2):-.55*t*nt(0,f-.72)*(1.1+Ge(l*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function Hm(i,e){$s=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?en(.25,.62):0,l=en(-.2,.45)+(r?0:.3),c=en(.42,.62),u=new kr(c,e),f=u.attributes.position;for(let h=0;h<f.count;h++){let p=f.getX(h),m=f.getY(h),v=f.getZ(h),d=1+.09*Vm(p*6+r,v*6+m*5);f.setXYZ(h,p*d,m*d,v*d)}t.push(u.translate(Kt(o)*a,1.25+l,Ge(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+l)*.38+c*.47,0))}let s=r=>{let o=iv(Ut(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function AT(i,e){let t=new yt,[n,s]=Hm(e,4);return Qt(t,new Gt(.08,.12,.9,8),Ct("#6a3a3c"),[0,.4,0]),Qt(t,n,Ct("#5f68b8")),Qt(t,s,Ct(no,{vary:.3})),t.scale.setScalar(i),t}function gT(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let l=a/(e-1),c=i*.345*(1-l*.7),u=i*(e>5?.25:.28),f=i*(.075+.665*l),h=en(0,6.28),p=d=>new ks(d.map(g=>new ve(...g)),t);n.push(r(p([[c*.5,.035*u],[c*.93,-.035*u],[c,.015*u],[c*.965,.075*u],[c*.5,.52*u],[.001,u]]).translate(0,f,0)));let m=p([[c*.72,.27*u],[c*.83,.215*u],[c*.82,.265*u],[c*.47,.62*u],[.001,1.05*u]]),v=m.attributes.position;for(let d=0;d<v.count;d++){let g=v.getX(d),x=v.getZ(d),E=Hc(x,g),S=Nt(.45,.8,ot(g,x)/c),R=1+.055*S*(Ge(E*5+h)+.7*Ge(E*8+h*2));v.setX(d,g*R),v.setZ(d,x*R),v.setY(d,v.getY(d)-S*.05*u*Ge(E*5+h))}m.computeVertexNormals(),s.push(r(m.translate(0,f,0))),o.push([c,f,u])}return o}function xT(i,e){$s=e;let t=new yt,n=[],s=[],r=[],o=i>3;gT(i,o?6:5,o?64:36,n,s).forEach(([c,u,f],h)=>{let p=(o?17:10)-h*(o?2:1);for(let m=0;m<p;m++){let v=m*6.283/p+h+en(-.07,.07),d=c*en(.74,.97);r.push([Kt(v)*d,u+(c-d)/c*f+.075*f+.02,Ge(v)*d])}}),Qt(t,new Gt(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Ct("#6a3a3c")),Qt(t,Ut(n),Ct(Dv.green)),Qt(t,Ut(s),Ct(Dv.snow,{vary:1})).castShadow=!1;let l=new zs(Array.from({length:10},(c,u)=>{let f=u*$t/5+$t/2,h=(u%2?.42:1)*.085*i**.6;return new ve(Kt(f)*h,Ge(f)*h)}));return Qt(t,new pr(l,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ct("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function vT(i,e){$s=e;let t=fv(),n=[],s=[],r=new _n,o=new _n,a=new _n,l=new _n,c=new _n,u=new _n,f=new yt,h=[],p=[],m=[],v=nt(5,Math.round(i*1.9)),d=i*.33;for(let R=0;R<v;R++){let _=R/v,A=d*(1-_)**.85+.05,y=i*(.12+.8*_),T=i*.9/v*1.75,w=en(0,6.28),D=22;{let N=new Ms(A*.72,T,18,2,!0).translate(0,y+T*.5,0);h.push(N),p.push(new Ms(A*.95,T*.7,14,1,!0).translate(0,y+T*.2,0))}let M=Math.round(4+A*9);for(let[N,z]of[[0,0],[1,.5]])for(let F=0;F<M;F++){let U=w+(F+.35*R+z)/M*6.283,Y=A*(N?.8:1+.1*Ge(U*7+w)),V=y+T*(N?.52:.36),j=.16*i/3*(.6+A*.5),k=i>3?1:.6,O=ee=>r.set(Kt(U)*Y*ee,V-(j+T*.3)*ee+j*.75*ee*ee*ee,Ge(U)*Y*ee),$=Math.round((5+Y*9)*k),X=(.09+.055*A)*(i>3?1:.8);if(!(Ge(U)<-.45)){l.set(Kt(U),.75,Ge(U)).normalize(),c.set(Kt(U),-.25,Ge(U)).normalize(),u.set(-Ge(U),0,Kt(U));for(let ee=0;ee<=$;ee++)for(let W of ee===$?[0]:[-1,1,.25]){let ae=.22+.78*ee/$,se=(.55+.6*ae)*en(.82,1.2);O(ae),o.copy(c).multiplyScalar(W===.25?.8:.75).addScaledVector(u,W===.25?en(-.4,.4):W).add(a.set(0,W===.25?.55:en(-.28,.08),0)).normalize();let te=X*en(.85,1.3)*(1.25-.45*ae);t.leaf("plain",r,o,a.set(0,1,0),l,te*1.25,te*.36,[se*.95,se,se*en(.85,1.02)],.45)}if(js()<.85){let ee=en(.3,.5),W=en(.82,1),ae=4,se=X*en(.75,1.1),te=n.length/3;for(let xe=0;xe<=ae;xe++){let ue=ee+(W-ee)*xe/ae,le=Ge($t*(.12+.82*xe/ae))*se*en(.85,1.15);O(ue);for(let[Ie,ce]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Ie*le,r.y+.02+ce*le*.55,r.z+u.z*Ie*le)}for(let xe=0;xe<ae;xe++)for(let ue=0;ue<3;ue++){let le=te+xe*4+ue;s.push(le,le+1,le+4,le+1,le+5,le+4)}}}}let C=Math.round(4+A*9);for(let N=0;N<C;N++){let z=w+(N+.35*R)/C*6.283,F=1+.1*Ge(z*7+w);m.push([Kt(z)*A*F*.97,y+T*.36-(.16*i/3*(.6+A*.5)*.25+T*.3)+.05*Ge(N*2.4)-.02,Ge(z)*A*F*.97])}}Qt(f,new Gt(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Ct("#5a3440"));let g=new qt().setAttribute("position",new _t(n,3));g.setIndex(s),g.computeVertexNormals(),Qt(f,Ut(h),Ct("#23483f",{vary:.8}));let x=Ct("#478270",{vary:.8});x.side=Qn,x.vertexColors=!0,Qt(f,t.done(),x).castShadow=!1,Qt(f,Ut(p),Cm);let E=Qt(f,g,Ct(no,{vary:.31}));E.material.side=Qn,E.castShadow=!1;let S=new zs(Array.from({length:10},(R,_)=>{let A=_*$t/5+$t/2,y=(_%2?.42:1)*.085*i**.6;return new ve(Kt(A)*y,Ge(A)*y)}));return Qt(f,new pr(S,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ct("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:f,bulbs:m}}function Gm(i,e,t,n){let s=new yt;Qt(s,new Uo(i,e,i,2,.02),Ct(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])Qt(s,new $n(r,e*1.03,o),Ct(n),[0,e/2,0]);for(let r of[-1,1])Qt(s,new Rn(i*.15,i*.045,6,14),Ct(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function yT(){let i=new yt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new ve(...n));Qt(i,new ks(new yo(e).getPoints(18),20),Ct("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Gt(.092,.104,.042,18).translate(0,.021,0),new Gt(.062,.086,.036,18).translate(0,.358,0),new Rn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new os(new li(e.map(s=>new _n(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*$t/3+.3));return Qt(i,Ut(t.map(n=>n.toNonIndexed())),Ct("#5a3440")),i}function _T(){let i=Gm(.3,.23,"#c97fae","#ffd9a0");return Qt(i,new wt(.045,12,8),Ct("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function Rv(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Mi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function wT(){let i=new yt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+en(-.03,.03);e.push(new wt(1,6,5).scale(.055,.026,.03).rotateZ(s+en(.4,1.6)).translate(Kt(s)*r,Ge(s)*r,en(-.02,.035))),n%7===0&&t.push(new wt(.022,8,6).translate(Kt(s)*.17,Ge(s)*.17,.05))}Qt(i,Ut(e),Ct("#3f7564")),Qt(i,Ut(t),Ct("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])Qt(i,new wt(1,10,8).scale(.07,.04,.025),Ct("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function Cv(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=Iv(r),a=Pv(r)+i;for(let l of[o-a,o+a])e.push(xn.x+r*xn.c+l*xn.s,-(xn.z-r*xn.s+l*xn.c),0);if(n){let l=(n-1)*2;t.push(l+1,l+3,l+2,l+1,l+2,l)}}let s=new qt;return s.setAttribute("position",new _t(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function ST(i,e,t=12,n=6e3){let s=new Map,r=new _n,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let l=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(l.isMeshLambertMaterial||l===Cm)||l.transparent||a.matrixWorld.determinant()<=0)return;let c=[l.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(c);u||s.set(c,u=[]),u.push(a)});for(let a of s.values()){await e();let[l]=a,c=l.material.vertexColors,u=a.reduce((E,S)=>E+S.geometry.attributes.position.count,0),f=new Float32Array(u*3),h=new Float32Array(u*3),p=c&&new Float32Array(u*3).fill(1),m=new Map,v=0,d=a.reduce((E,S)=>E+(S.geometry.index||S.geometry.attributes.position).count,0),g=d>n*3;for(let E of a){let{position:S,normal:R,color:_}=E.geometry.attributes,A=E.geometry.index;o.getNormalMatrix(E.matrixWorld);for(let y=0;y<S.count;y++)r.fromBufferAttribute(S,y).applyMatrix4(E.matrixWorld).toArray(f,(v+y)*3),r.fromBufferAttribute(R,y).applyMatrix3(o).normalize().toArray(h,(v+y)*3),p&&_&&(p[(v+y)*3]=_.getX(y),p[(v+y)*3+1]=_.getY(y),p[(v+y)*3+2]=_.getZ(y));for(let y=0,T=(A||S).count;y<T;y+=3){let w=v+(A?A.getX(y):y),D=v+(A?A.getX(y+1):y+1),M=v+(A?A.getX(y+2):y+2),C=g?hn((f[w*3]+f[D*3]+f[M*3])/3/t)*1e3+hn((f[w*3+2]+f[D*3+2]+f[M*3+2])/3/t):0,N=m.get(C);N||m.set(C,N=[]),N.push(w,D,M)}v+=S.count,E.removeFromParent()}let x={position:new An(f,3),normal:new An(h,3),...p&&{color:new An(p,3)}};for(let E of m.values()){let S=new qt,R=new qi;for(let A in x)S.setAttribute(A,x[A]);S.setIndex(u>65535?new dr(E,1):new fr(E,1));for(let A of E)R.expandByPoint(r.fromArray(f,A*3));S.boundingBox=R,S.boundingSphere=R.getBoundingSphere(new rs);let _=new Ht(S,l.material);_.castShadow=l.castShadow,_.receiveShadow=l.receiveShadow,_.renderOrder=l.renderOrder,_.layers.mask=l.layers.mask,_.matrixAutoUpdate=!1,i.add(_)}}}async function MT(i,e,t,n={}){let s=n.rest||(()=>{});pT(i);let r=new Fi;r.background=new ut("#b48bb4"),r.fog=new Fl("#a585bd",35,56);let o=new ec("#fff",$t*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new Tn(2,2,260,194).rotateX(-$t/2),l=a.attributes.position;await s();for(let I=0;I<l.count;I++){let L=l.getX(I),J=l.getZ(I),q=44*L*(.4+.6*L*L),ie=34*J*(.33+.67*J*J);l.setX(I,q),l.setZ(I,ie),l.setY(I,Pn(q,ie))}await s(),a.computeVertexNormals();{let I=Qt(r,a,Ct(no,{freq:.6,vary:.35}));I.castShadow=!1,I.renderOrder=1}let c=[[dn[0],dn[1]-1,2.9,0,7]],u=[],f=(I,L,J,q=0,ie=1)=>(I.position.set(L,Pn(L,J)-.02,J),I.rotation.y=q,I.scale.setScalar(ie),r.add(I),I),h=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([I,L,J,q])=>[I,L,J*Ja,q*Ja]),p=(I,L,J)=>ms(I,L)>.9&&!Fm.some(([q,ie])=>ot(I-q,L-ie)<1)&&ot(I-ko[0],L-ko[1])>2&&ot(I-Yn[0],L-Yn[1])>J&&ot(I-dn[0],L-dn[1])>4.6&&ot(I-Um[0],L-Um[1])>1.8&&!Pc.some(([q,ie])=>ot(I-q,L-ie)<3.1||L>ie&&L-ie<6&&fn(I-q)<2.4)&&!h.some(([,,q,ie])=>ot(I-q,L-ie)<1.7)&&![ui.sleigh,ui.sled,ui.wood,...ui.nut,...ui.cane,...ui.gifts,...ui.ball,...ui.posts.flat()].some(([q,ie])=>ot(I-q,L-ie)<1.5),m=0;for(let[I,L,J]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let q=I*Ja,ie=L*1.15,Te=xn.x+q*xn.c+ie*xn.s,Ce=xn.z-q*xn.s+ie*xn.c;p(Te,Ce,1.8)&&(await s(),f(AT(J,16+m*3),Te,Ce,m*1.7),u.push([Te,Ce,.42*J]),c.push([Te,Ce,1.05*J,.5*J,2.6*J]),m++)}{let I=[[],[],[]],L=[[],[],[]],J=[],q=[];for(let ie=0;ie<5;ie++)await s(),q.push([Hm(301+ie*7,3),Hm(301+ie*7,2)]);$s=2718;for(let ie=0,Te=0;ie<104&&Te<9e3;Te++){let Ce=en(-31,31),fe=en(-29,6),pe=1.5+2.9*js()**1.5,Qe=pe*1.1,Je=en(.55,.98);if(!(fe<-14.5||fn(Ce)>17.4)||ms(Ce,fe)<.9+Qe||!p(Ce,fe,3)||Pc.some(([Mn,zn])=>ot(Ce-Mn,fe-zn)<3.6+Qe)||u.some(([Mn,zn,zt])=>ot(Ce-Mn,fe-zn)<zt+Qe*.6)||J.some(([Mn,zn,zt])=>ot(Ce-Mn,fe-zn)<(zt+Qe)*Je))continue;let Ye=fe<-19||fn(Ce)>23,at=Pn(Ce,fe)-.16*pe,Pt=en(0,6.28),Bt=en(.92,1.2),It=q[hn(js()*5)][Ye?1:0],Zt=Mn=>Mn.scale(pe,pe*Bt,pe).rotateY(Pt).translate(Ce,at,fe),[vn,ns,di]=Ye?L:I;di.push(Zt(new Gt(.08,.12,.9,7).translate(0,.4,0))),vn.push(Zt(It[0].clone())),ns.push(Zt(It[1].clone())),J.push([Ce,fe,Qe]),u.push([Ce,fe,.3+pe*.2]),ie++,ie%8===0&&await s()}for(let[ie,Te,Ce]of[I,L])for(let fe of[Qt(r,Ut(Ce),Ct("#6a3a3c")),Qt(r,Ut(ie),Ct("#525aa8")),Qt(r,Ut(Te),Ct(no,{vary:.3}))])fe.castShadow=ie===I[0]&&fe.material!==Ct("#6a3a3c"),ie===L[0]&&fe.layers.set(eo)}$s=99,await s();{let I=[],L=new wt(1,14,9);for(let J=0;J<300;J++){let q=en(-21,21),ie=en(-13,14),Te=en(.08,.3),Ce=js()*3;ms(q,ie)>.75&&!sx(q,ie)&&!Pc.some(([fe,pe])=>ot(q-fe,ie-pe)<2.2)&&I.push(L.clone().scale(Te*1.4,Te*.7,Te).rotateY(Ce).translate(q,Pn(q,ie)+Te*.1,ie))}Qt(r,Ut(I),Ct(no)).layers.set(eo)}{let[I,L]=Um,J=Pn(I,L),q=new yt;q.position.set(I,J-.05,L),q.rotation.y=.35,r.add(q);for(let[ie,Te]of[[.46,.4],[.33,1.03],[.23,1.5]])Qt(q,Wf,Ct(no,{vary:.25}),[0,Te,0],[0,0,0],ie);for(let ie of[-1,1])Qt(q,Wf,Ct("#2a2346"),[ie*.075,1.56,.2],[0,0,0],.028);for(let ie of[.95,1.1])Qt(q,Wf,Ct("#2a2346"),[0,ie,.325],[0,0,0],.03);Qt(q,new Ms(.04,.2,10).rotateX($t/2),Ct("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),Qt(q,new Rn(.25,.055,8,20).rotateX($t/2),Ct("#c4433c"),[0,1.3,0]),u.push([I,L,.5])}let v=Om.map(()=>[]),d=[],g=(I,L,J,q=1)=>v[hn(js()*10)%7%4].push([I,L,J,q]),x=new yt,E=Om.map(()=>[]),S=[];r.add(x),x.position.set(dn[0],Pn(...dn)-.04,dn[1]),x.scale.setScalar(Oc),await s();for(let[I,L,J,q]of[[5.9,7,...dn],...h]){await s();let{g:ie,bulbs:Te}=I>3?vT(I,L):xT(I,L),Ce=Pn(J,q)-.04;if(u.push([J,q,I>3?3.1:I*.2]),I>3){x.add(ie);for(let fe of Te)E[hn(js()*10)%7%4].push([...fe,1.55]);S.push([0,I*1.03,0,I]);continue}ie.position.set(J,Ce,q),r.add(ie),c.push([J,q,I*.36,0,I*1.1]);for(let fe of Te)g(fe[0]+J,fe[1]+Ce,fe[2]+q,1);d.push([J,Ce+I*1.03,q,I])}await s();let R=mv({scene:r,add:Qt,paint:Ct,height:Pn,present:Gm,wreath:wT,snowSlab:Tv,hang:g,block:u,screen:c,SNOW:no}),_={value:0};await s();for(let[I,L,J]of[[r,v,d],[x,E,S]]){let q=L.flatMap((Ye,at)=>Ye.map(Pt=>[...Pt,...Om[at]])),ie=q.length,Te=new Float32Array(ie+J.length).map(()=>js()),Ce="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",fe=new Mi(new wt(1,8,6),new tn({uniforms:{t:_},vertexShader:Ce+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),ie),pe=new Mi(new Tn(2,2),new tn({uniforms:{t:_},transparent:!0,depthWrite:!1,blending:as,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:ls,blendDstAlpha:Cn,vertexShader:Ce+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),ie+J.length),Qe=new ct,Je=new ut;q.forEach(([Ye,at,Pt,Bt,It,Zt],vn)=>{fe.setMatrixAt(vn,Qe.makeScale(.042*Bt,.048*Bt,.042*Bt).setPosition(Ye,at,Pt)),fe.setColorAt(vn,Je.set(Zt).lerp(new ut(It),.35)),pe.setMatrixAt(vn,Qe.makeScale(.2*Bt,.2*Bt,.2*Bt).setPosition(Ye,at,Pt)),pe.setColorAt(vn,Je.set(Zt))}),J.forEach(([Ye,at,Pt,Bt],It)=>{let Zt=.19*Bt;pe.setMatrixAt(ie+It,Qe.makeScale(Zt,Zt,Zt).setPosition(Ye,at,Pt)),pe.setColorAt(ie+It,Je.set("#ffb848"))});for(let Ye of[fe,pe])Ye.geometry.setAttribute("ph",new Es(Te,1)),Ye.frustumCulled=!1,I.add(Ye);pe.renderOrder=3}await s();for(let[I,L,J,q,ie,Te,Ce]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let fe=Gm(I,L,J,q);fe.position.set(ie,Pn(dn[0]+ie,dn[1]+Te)-Pn(...dn)+.02,Te),fe.rotation.y=Ce,x.add(fe),u.push([dn[0]+ie*Oc,dn[1]+Te*Oc,I*Oc*.75])}let A=420,y=new Mi(new wt(1,10,5).scale(.058,.01,.115),Ct("#b3a6dc"),A),T=new ct,w=new Yi,D=new Vn,M=new _n(1,1,1),C=new _n,N=new _n(0,0,0),z=new _n;for(let I=0;I<A;I++)y.setMatrixAt(I,T.compose(z.set(0,-9,0),D.identity(),N));y.frustumCulled=!1,y.layers.set(eo),r.add(y);let F=0,U=new Vn,Y=new _n(0,1,0),V=new _n,j=(I,L,J,q=1)=>{if(ms(I,L)<.26)return;let ie=Pn(I,L);V.set(ie-Pn(I+.1,L),.1,ie-Pn(I,L+.1)).normalize(),U.setFromUnitVectors(Y,V),y.setMatrixAt(F++%A,T.compose(z.set(I,ie+.001,L),D.setFromEuler(w.set(0,J,0)).premultiply(U),C.setScalar(q))),y.instanceMatrix.needsUpdate=!0};await s();let k=new Tc(Cv(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new _n(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ET}});k.rotation.x=-$t/2,k.material.side=Qn,k.frustumCulled=!1,r.add(k);let O=k.material.uniforms;O.lp.value=to.value,O.bk.value=Fv.value,O.dabs.value=Wm.value,O.fbt.value=Ts.value,O.moon.value=Sf.value,O.edge.value=gc.value,O.wv.value=zm.value;let $=new Ht(Cv(.25),new Zl({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));$.rotation.x=-$t/2,$.position.y=.005,$.receiveShadow=!0,$.frustumCulled=!1,r.add($),await s();let X=(()=>{let I=document.createElement("canvas");I.width=I.height=128;let L=I.getContext("2d"),J=L.createRadialGradient(64,64,0,64,64,64);J.addColorStop(0,"rgba(255,214,140,1)"),J.addColorStop(.12,"rgba(255,170,80,.55)"),J.addColorStop(.4,"rgba(255,120,60,.14)"),J.addColorStop(1,"rgba(255,100,60,0)"),L.fillStyle=J,L.fillRect(0,0,128,128);let q=new kl(I);return q.colorSpace=_i,q})(),ee=I=>{let L=new Ol(new Sa({map:X,blending:as,blendSrc:Xr,blendDst:Cn,blendSrcAlpha:ls,blendDstAlpha:Cn,depthWrite:!1,transparent:!0,fog:!1}));return L.scale.setScalar(I),r.add(L),L};await s();let W=_v({scene:r,add:Qt,paint:Ct,height:Pn,snowSlab:Tv,glow:ee,glowTex:X,block:u,SNOW:no,far:eo}),ae=[...R,W];await s(),await ST(r,s),await s();let se=60,te=8,xe={lamp:Rv(r,yT(),se),gift:Rv(r,_T(),se)},ue=new Mi(new Tn(2,2),new tn({uniforms:{map:{value:X}},transparent:!0,depthWrite:!1,blending:as,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:ls,blendDstAlpha:Cn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),se);ue.frustumCulled=!1,ue.renderOrder=3,ue.count=0,r.add(ue);let le=new Mi(new Tn(2,2).rotateX(-$t/2),new tn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:as,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:ls,blendDstAlpha:Cn,uniforms:{map:{value:X}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),se);le.frustumCulled=!1,le.renderOrder=2,le.count=0,le.layers.set(eo),r.add(le);let Ie=new Ht(new Tn(1,1).rotateX(-$t/2),new tn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:as,blendSrc:Xr,blendDst:mr,blendSrcAlpha:ls,blendDstAlpha:Cn}));Ie.renderOrder=2,r.add(Ie),await s();let ce=Ff({add:Qt,ball:Wf,capsule:mT,paint:Ct},!1,Uf());ce.root.scale.setScalar(1.06),r.add(ce.root);let we=ee(1.25),ye=[],Re=I=>(L,J,q)=>ms(L,J)>.35&&fn(L)<qn.x&&fn(J)<qn.z&&!u.some(([ie,Te,Ce])=>ot(L-ie,J-Te)<Ce+q)&&![...Zn,...ye].some(ie=>{if(ie===I())return!1;let Te=ot(L-ie.x,J-ie.z);return Te<(ie.size?.95:.55)&&Te<ot(I().x-ie.x,I().z-ie.z)});for(let[I,L]of[{at:Ci([-.4,-2.3,.9]),red:!0,horn:1},{at:Ci([-3.1,.9,1.7]),size:.9},{at:Ci([-4.2,1.3,2.4]),size:.62,lead:1},{at:Ci([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:Ci([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:Ci([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let J=ov({add:Qt,paint:Ct,scene:r,glow:ee,tag:I+2,own:Yf[I],height:es,free:Re(()=>J),...L,lead:L.lead&&ye[L.lead]});ye.push(J)}for(let I of[{kind:"rabbit",fur:"#a9785f",at:Ci([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:Ci([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:Ci([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:Ci([-.6,-6.3,.4]),scale:1.1}]){await s();let L=ye.length,J=uv({add:Qt,paint:Ct,scene:r,tag:L+2,own:Yf[L],height:es,free:Re(()=>J),...I});ye.push(J)}let Ee=ye[0],Ve=9,Pe=40,it=Array.from({length:Ve},(I,L)=>new _n(Yn[0],Pn(...Yn)+1.4-L*.07,Yn[1])),rt=new Mi(new wt(1,12,8),Ct("#f6ead8",{own:!0}),Pe);rt.castShadow=!0,rt.frustumCulled=!1,r.add(rt),$s=5;let Et=new ws({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let K=Array.from({length:600},()=>[en(-11,11),en(0,11),en(-11,11),.014+.034*js()**2.2,en(.45,.95),en(0,6)]),nn=new Mi(new kr(1,0),Et,K.length);nn.frustumCulled=!1,nn.layers.set(eo),r.add(nn);let St=Array.from({length:60},()=>({p:new _n(0,-9,0),v:new _n,life:0})),ln=0,Le=new Mi(new wt(1,6,4),new ws({color:"#e9e2ff",fog:!1}),St.length);Le.frustumCulled=!1,r.add(Le);let bt=new wi(27,1,1,90);bt.layers.enable(eo),k.getReflectionCamera(bt).layers.set(0);let qe=new tn({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new ve},f:{value:33},size:{value:new ve},fbt:Ts},vertexShader:km,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Za+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),xt=new Fi,H=new ji,B=new Ht(new Tn(2,2),qe);B.frustumCulled=!1,xt.add(B);let ne=I=>new gn(1,1,{type:Wn,depthBuffer:!1,...I}),Me=ne(),_e=ne(),Fe=ne(),Oe=ne(),me=ne(),Ae=ne(),Ue=ne({type:ci}),Ze=ne({minFilter:rn,magFilter:rn}),Q=ne({minFilter:rn,magFilter:rn}),de=ne({type:ci,minFilter:rn,magFilter:rn});qe.uniforms.bl.value=Oe.texture;let be=me,De=Ae,Be=(I,L,J={})=>new tn({depthTest:!1,depthWrite:!1,defines:J,uniforms:L,vertexShader:km,fragmentShader:I}),Ne=(I,L)=>{B.material=I,i.setRenderTarget(L),i.render(xt,H)},mt={value:kc.look},Se=Be(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:qe.uniforms.a,d:qe.uniforms.d,px:qe.uniforms.px,f:qe.uniforms.f,bs:qe.uniforms.bs},{BLUR:18}),ht={a:{value:Me.texture},d:qe.uniforms.d,px:qe.uniforms.px,size:qe.uniforms.size,f:qe.uniforms.f,bs:qe.uniforms.bs,m:{value:null},look:mt,fbt:Ts},$e="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Za+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `,We=Be($e+`float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,ht),Mt=Be($e+"uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}",{...ht,dir:{value:new ve}}),wn=Be("uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}",{m:ht.m,old:{value:null},shift:{value:new ve},k:{value:1}}),Ii=`vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`,rl=Be($e+"void main(){"+Ii+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,ht,{TAPS:2}),Vo=Be($e+"void main(){"+Ii+" gl_FragColor=vec4(e,R,1.);}",ht),Kc=new Uint8Array(65536);$s=19;for(let I=0;I<65536;I++)Kc[I]=js()*256;let ir=new Nr(Kc,256,256,Pa);ir.wrapS=ir.wrapT=Xi,ir.magFilter=ir.minFilter=ai,ir.needsUpdate=!0;let Fn={c0:{value:Ue.texture},f0:{value:Ze.texture},b:{value:3},k:{value:kc.power},gr:{value:kc.stroke},ice:{value:new ve},body:{value:new ve},size:ht.size,px:ht.px,tx:{value:new ve},grit:{value:ir},look:mt,fbt:Ts,st:{value:Q.texture},fr:{value:de.texture},ice0:{value:new ve},body0:{value:new ve},ice1:{value:new ve},body1:{value:new ve}},gs="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Za+`
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`,Qo=Be(gs+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,Fn),ol=Be(gs+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,Fn),al=Be(gs+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,Fn);function Wo(I,L,J){let q=nt(1,hn(I*zc.pic)),ie=nt(1,hn(L*zc.pic));for(let Te of[Me,Ue,Ze])Te.setSize(q,ie);Oe.setSize(nt(1,q>>1),nt(1,ie>>1));for(let Te of[_e,Fe,me,Ae])Te.setSize(nt(1,q>>2),nt(1,ie>>2));Se.defines.BLUR!==J.blur&&(Se.defines.BLUR=J.blur,Se.needsUpdate=!0),Fn.tx.value.set(1/q,1/ie),de.setSize(I,L),Q.setSize(nt(1,hn(Dt*J.marks)),nt(1,hn(Nn*J.marks)))}let Xo=(I,L)=>(I.project(bt),L.set((I.x*.5+.5)*Dt,(I.y*.5+.5)*Nn)),Yo=new _n,sr=new ve,oo=new _n(Yn[0],0,Yn[1]-3),Sr=new ve,ll=new ve,Jc=new ve,cl=0,ul=0,Zc=0,P=!1,Z=null;function he(I,L){let J=L||!I,q=Zc++%3;if(cl+=I,ul+=I,Xo(Yo.copy(oo),Sr),ot(oo.x-Vt.x,oo.z-Vt.z)>7&&(Jc.copy(Sr),oo.set(Vt.x,0,Vt.z-1.5),Xo(Yo.copy(oo),Sr),ll.add(Jc).sub(Sr)),Fn.ice.value.copy(Sr).add(ll),Xo(Yo.set(b.x,b.y+.8,b.z),Fn.body.value),Ne(Se,Oe),Ne(qe,Me),J||q===0){Ne(We,_e),ht.m.value=_e.texture,Mt.uniforms.dir.value.set(1,0),Ne(Mt,Fe),ht.m.value=Fe.texture,Mt.uniforms.dir.value.set(0,1),Ne(Mt,_e),ht.m.value=_e.texture;let ie=wn.uniforms;ie.old.value=De.texture,ie.k.value=L?1:1-Nc(-ul*5),ie.shift.value.set((Fn.ice.value.x-sr.x)/Dt,(Fn.ice.value.y-sr.y)/Nn),Ne(wn,be),[be,De]=[De,be],sr.copy(Fn.ice.value),ul=0,ht.m.value=De.texture,Ne(Vo,Ze)}ht.m.value=De.texture,Ne(rl,Ue),ht.m.value=null,(J||q===1)&&(Fn.b.value+=cl/kc.period,cl=0,Fn.ice0.value.copy(Fn.ice.value),Fn.body0.value.copy(Fn.body.value),Ne(Qo,Q)),(J||q===2)&&(Fn.ice1.value.copy(Fn.ice.value),Fn.body1.value.copy(Fn.body.value),Ne(ol,de)),Ne(al,Z)}let re=new gn(8,2,{depthBuffer:!1}),oe=Be("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Ue.texture},r:{value:new Rt}}),ke=new Uint8Array(64),je=async(I,L,J,q)=>(oe.uniforms.r.value.set(I,L,J,q),Ne(oe,re),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(re,0,0,8,2,ke),ke),He=(I,L)=>{let J=Kt(Un),q=Ge(Un),ie=(Je,Ye)=>{let at=Je*J-Ye*q,Pt=33-(Je*q+Ye*J);return[at,Pt]},Te=[Pn(...dn)+6.35*Oc,dn[1]],Ce=[b.y,nt(b.z,1.5)],fe=0,pe=22;for(let Je=0;Je<12;Je++){let Ye=([Bt,It])=>{let[Zt,vn]=ie(Bt-.4,It-fe);return Zt/vn*66/pe},at=Ye(Te),Pt=Ye(Ce);pe*=(at-Pt)/(I-L),pe=nt(16,pt(40,pe)),fe-=((Ye(Te)+Ye(Ce))/2-(I+L)/2)*pe/2/q}let Qe=Cs(dn[0],b.x,.5);return{x:Qe,z:fe+1.4,size:nt(pe,(nt(fn(b.x-Qe),fn(dn[0]-Qe)+1.6)+1.9+.45*nt(0,fn(dn[0]-Qe)-6))*2/bt.aspect)}},Xe=t()?0:1,st=null,lt=null,Tt=!1,tt=!1,dt,un=18,cn=null,Yt=!1,Un=.66,et=.1,kn=0,Dt=0,Nn=0,Jn=()=>{let I=getComputedStyle(document.documentElement);return[I.scrollPaddingTop,I.scrollPaddingRight,I.scrollPaddingBottom,I.scrollPaddingLeft].map(L=>parseFloat(L)||0)},ao=[0,0,0,0];function ki(I=kn){kn=I,ao=Jn(),Dt=lt?540:nt(1,e.clientWidth),Nn=lt?960:nt(1,e.clientHeight);let L=bv[kn],J=lt?2:n.dpr||pt(zc.dpr,nt(1,devicePixelRatio||1)),q=pt(J,Bv(26e5/(Dt*Nn))),ie=nt(1,hn(Dt*q)),Te=nt(1,hn(Nn*q));(e.width!==ie||e.height!==Te)&&i.setDrawingBufferSize(Dt,Nn,q);let Ce=nt(1,hn(ie*zc.pic)),fe=nt(1,hn(Te*zc.pic)),pe=!P&&dt&&dt.width===Ce&&dt.height===fe&&dt.samples===L.edge;P=!1,pe||(dt&&(dt.depthTexture.dispose(),dt.dispose()),dt=new gn(Ce,fe,{type:Wn,samples:L.edge,depthTexture:new Ss(Ce,fe)})),k.getRenderTarget().setSize(nt(1,hn(ie*L.mirror)),nt(1,hn(Te*L.mirror))),qe.uniforms.a.value=dt.texture,qe.uniforms.d.value=dt.depthTexture,qe.uniforms.px.value.set(1/Dt,1/Nn),qe.uniforms.size.value.set(Dt,Nn),Wo(ie,Te,L),bt.aspect=Dt/Nn,Yt=bt.aspect>1.15;let Qe=Yt?10:12*nt(1,.6/bt.aspect);Un=Yt?.6:.66,cn=null,bt.clearViewOffset(),un=Qe,qe.uniforms.bs.value=nt(.55,pt(1,Nn/Qe/85)),pe||(Pi=!0),Li=!0}let fi=Ev(r,{LAMP:Qm,LAMPS:Gc,lamps:to,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[In(-14,14),In(.3,3.4),In(-10,8)],vel:()=>[In(.2,.5),In(.2,.5),In(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[In(1,2),In(-.06,.04),0,In(.7,1.3)]}]}),Ot=0,On=!1,Hi=jp(r),Jt=gv(()=>[{x:W.x,z:W.z,y:W.lamp.y,big:7},{x:dn[0],z:dn[1],y:5.5,big:12},...Zn.map(I=>({x:I.x,z:I.z,y:I.y+.2+I.up})),...ye.map(I=>({x:I.x,z:I.z,y:I.y+1.1*I.size,big:7})),...u.filter(([I,L])=>ot(I-b.x,L-b.z)<9).map(([I,L])=>({x:I,z:L,y:Pn(I,L)+1,big:9}))]),b={x:Yn[0],z:Yn[1],y:Pn(...Yn),vx:0,vz:0,a:$t,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},ft=2,Pi=!0,gA=1,Li=!0,jc=!1,$c=null,E1=new _n(0,1,0),Zn=[],eu=Array.from({length:te},()=>({w:null,k:0})),xA=(I,L,J,q,ie)=>{let Te=J-dn[0],Ce=q-dn[1],fe=ot(Te,Ce);fe<3.8&&fe>.01&&(J=dn[0]+Te/fe*3.8,q=dn[1]+Ce/fe*3.8);for(let[Qe,Je,Ye,at,Pt]of c){let Bt=Je-q,It=J-Qe;Bt>at&&Bt<Pt&&fn(It)<Ye&&(J=Qe+(It<0?-Ye:Ye))}[J,q]=tu(J,q,.15);let pe={id:I,kind:L,x:J,z:q,y:es(J,q),turn:(J*7.3+q*3.1)%.9,born:ie,mark:-9,lit:ie<0,up:0};if(L!=="gift"){let Qe=fn(Ge(J*12.9+q*78.2)*437.5)%1,Je=.3;pe.tall=1.5+.45*Qe,pe.beat=Qe*6.283,pe.lean=new Vn().setFromUnitVectors(E1,new _n(es(J-Je,q)-es(J+Je,q),2*Je,es(J,q-Je)-es(J,q+Je)).normalize())}return Zn.push(pe),Li=!0,pe},S1=I=>{for(let L=Zn.length-1;L>=0;L--)Zn[L].id!=null&&!I.some(J=>J.id===Zn[L].id)&&Zn.splice(L,1);for(let L of I.slice(-se+1)){if(Zn.some(q=>q.id===L.id))continue;let J=Zn.find(q=>q.id==null&&ot(q.x-L.x,q.z-L.z)<.02);J?J.id=L.id:xA(L.id,L.kind,L.x,L.z,L.fresh?ft:-9)}for(let L of eu)L.w&&!Zn.includes(L.w)&&(L.w=null,L.k=0);Li=!0,t()&&(ft+=2,Tr(.03))},tu=(I,L,J=.25)=>{[I,L]=dT(I,L);for(let[q,ie,Te]of u){let Ce=I-q,fe=L-ie,pe=ot(Ce,fe),Qe=Te+J;if(pe<Qe){let Je=pe>1e-4?Qe/pe:1;I=q+(pe>1e-4?Ce:Qe)*Je,L=ie+(pe>1e-4?fe:0)*Je}}return[I,L]},qo=.24,ts=hn(qn.x*2/qo)+1,vA=hn(qn.z*2/qo)+1,nd=I=>[I%ts*qo-qn.x,hn(I/ts)*qo-qn.z],lo=(I,L,J=.27)=>fn(I)<=qn.x&&fn(L)<=qn.z&&!u.some(([q,ie,Te])=>ot(I-q,L-ie)<Te+J),Mr=Array.from({length:ts*vA},(I,L)=>lo(...nd(L)));{let I=new Uint8Array(Mr.length),L=[hn((Yn[1]+qn.z)/qo)*ts+hn((Yn[0]+qn.x)/qo)];for(I[L[0]]=1;L.length;){let J=L.pop(),q=J%ts;for(let ie of[q&&J-1,q<ts-1&&J+1,J-ts,J+ts])ie!==!1&&Mr[ie]&&!I[ie]&&(I[ie]=1,L.push(ie))}I.forEach((J,q)=>{Mr[q]=!!J})}let hl=(I,L)=>!u.some(([J,q,ie])=>{let Te=L[0]-I[0],Ce=L[1]-I[1],fe=nt(0,pt(1,((J-I[0])*Te+(q-I[1])*Ce)/(Te*Te+Ce*Ce||1)));return ot(I[0]+Te*fe-J,I[1]+Ce*fe-q)<ie+.27}),yA=(I,L,J)=>{let q=-1,ie=1e9;for(let Te=0;Te<Mr.length;Te++)if(J(Te)){let[Ce,fe]=nd(Te),pe=ot(Ce-I,fe-L);pe<ie&&(ie=pe,q=Te)}return q},id=(I,L,J=[b.x,b.z])=>{if(lo(I,L,.27)&&hl(J,[I,L]))return[[I,L]];let q=yA(...J,Ye=>Mr[Ye]),ie=new Float32Array(Mr.length).fill(1e9),Te=new Int32Array(Mr.length).fill(-1),Ce=[[q]];ie[q]=0;for(let Ye=0;Ye<Ce.length;Ye++)for(let at of Ce[Ye]||[]){if(hn(ie[at]*2)!==Ye)continue;let Pt=at%ts,Bt=hn(at/ts);for(let It=-1;It<=1;It++)for(let Zt=-1;Zt<=1;Zt++){let vn=Pt+It,ns=Bt+Zt,di=ns*ts+vn;if(vn<0||ns<0||vn>=ts||ns>=vA||!Mr[di])continue;let Mn=ie[at]+(It&&Zt?1.414:1);Mn<ie[di]-.001&&(ie[di]=Mn,Te[di]=at,(Ce[hn(Mn*2)]||=[]).push(di))}}let fe=yA(I,L,Ye=>ie[Ye]<1e9),pe=[];for(let Ye=fe;Ye>=0;Ye=Te[Ye])pe.unshift(nd(Ye));lo(I,L,.27)&&hl(pe.at(-1),[I,L])&&pe.push([I,L]);let Qe=[],Je=J;for(let Ye=0;Ye<pe.length;){let at=pe.length-1;for(;at>Ye&&!hl(Je,pe[at]);)at--;Qe.push(Je=pe[at]),Ye=at+1}return Qe},sd=(I,L,J=!0)=>{[I,L]=tu(I,L,.45),b.a=_r(b.a+b.spin),b.spin=b.spinV=0,b.run=ot(I-b.x,L-b.z)>si.far,b.path=id(I,L),b.best=99,b.stuck=b.tries=0,b.drop=jc,jc=!1,J&&ms(I,L)<0&&O.rp.value.set(I,L,ft)},_A="lamp",br=(I,L,J,q,ie)=>{for(let Te=0;Te<I;Te++){let Ce=St[ln++%St.length];Ce.p.set(L,b.y+.03,J),Ce.v.set(q+(Math.random()-.5)*.7,.35+Math.random()*.7,ie+(Math.random()-.5)*.7),Ce.life=.5+Math.random()*.3}},wA=()=>{let I=Ge(b.a),L=Kt(b.a),J=I>=-.2?1:-1,q=xA(null,_A,b.x+I*.28-L*J*.46,b.z+L*.28+I*J*.46,ft);$c={x:q.x,z:q.z},Ee.visit(q.x,q.z,b);for(let ie of ye)ie!==Ee&&ie.notice(q.x,q.z)},EA=()=>{b.drop&&(_A=b.drop,b.drop=!1,ms(b.x,b.z)<-.1?(b.spinV=b.yaw>=0?1:-1,b.spinT=0,b.spin=0,br(8,b.x,b.z,b.vx*.6,b.vz*.6)):(b.give=Va,wA()))};function SA(I){let L=ms(b.x,b.z)<-.1;b.ice+=((L?1:0)-b.ice)*pt(1,I*5);let J=0,q=0;if(b.path.length&&!b.spinV&&!b.give&&!b.fall){let[fe,pe]=b.path[0],Qe=fe-b.x,Je=pe-b.z,Ye=ot(Qe,Je),at=b.path.length===1,Pt=ot(b.vx,b.vz);if(Ye<(at?L?.4:.12:hl([b.x,b.z],b.path[1])?nt(L?.8:.3,Pt*.34):.3)&&(!at||!L||Pt<.4))b.path.shift(),b.best=99,b.stuck=0,at&&EA();else{let Bt=L?b.glide?nt(si.top,Pt):b.hurry?si.rush:si.careful:b.cap+=((b.run?si.run:si.walk)-b.cap)*pt(1,I*3.2),It=at?pt(Bt,L?.15+Ye*.5:.16+Ye*1.55):Bt;J=Qe/Ye*It,q=Je/Ye*It}if(b.path.length){let Bt=ot(b.path[0][0]-b.x,b.path[0][1]-b.z);Bt<b.best-.05?(b.best=Bt,b.stuck=0):(b.stuck+=I)>1.2&&(b.stuck=0,b.best=99,++b.tries>6?(b.path=[],EA()):b.path=id(...b.path.at(-1)))}jn.all.length&&([J,q]=D1(J,q))}else b.stuck=0;if((!b.path.length||L)&&(b.cap=pt(si.run,ot(b.vx,b.vz))),b.hurry=b.fall?0:nt(0,b.hurry-I),b.hurryK+=((L&&b.hurry?1:0)-b.hurryK)*pt(1,I*6),b.glide=L&&(!b.hurry||b.fall>0)&&(b.run||ot(b.vx,b.vz)>si.glide||b.fall>0),L&&!b.fall&&!b.spinV&&!b.give){let fe=ot(b.vx,b.vz),pe=(!b.wasIce&&fe>4?40:0)+nt(0,fe-2.4)*.1;Math.random()<pe*I&&(b.fall=1e-4,b.glide=!0,br(14,b.x,b.z,b.vx*.5,b.vz*.5))}if(L&&!b.wasIce&&(b.next=.8+Math.random()*.9),b.skid){let fe=b.skid;b.skid+=I,b.skid>si.skid?b.skid=0:fe<.42&&b.skid>=.42&&L&&!b.spinV&&!b.fall&&(b.doom||Math.random()<1/8)&&(b.fall=1e-4,b.glide=!0,b.doom=!1,br(12,b.x,b.z,b.vx*.5,b.vz*.5));let pe=1+.5*Nt(.3,0,b.skid)-.75*Nt(.3,.6,b.skid)*Nt(1.25,.85,b.skid);b.skid&&!b.glide&&(J*=pe,q*=pe)}else if(L&&!b.fall&&!b.spinV&&!b.give&&b.path.length&&!b.hurry){let fe=ot(b.vx,b.vz),pe=b.path.at(-1),Qe=hn(b.ph/$t);if(b.next-=fe*I,b.next<0&&fe>.55&&ot(pe[0]-b.x,pe[1]-b.z)>1.4&&(b.glide||Qe!==Ot)){b.skid=1e-4,b.next=2.8+Math.random()*2.4,b.foot=Qe%2?1:0,b.glide||(b.vx*=1.4,b.vz*=1.4);let Je=b.foot?1:-1;br(9,b.x+Ge(b.a)*.3+Kt(b.a)*.09*Je,b.z+Kt(b.a)*.3-Ge(b.a)*.09*Je,b.vx*.9,b.vz*.9)}}if(b.dash=L&&b.hurry&&!b.fall&&ot(b.vx,b.vz)>1.3?b.dash+I:0,b.dash>b.nerve&&!b.skid&&!b.spinV&&!b.give&&(b.skid=1e-4,b.doom=!0,b.dash=0,b.nerve=.8+Math.random()*.8,b.foot=hn(b.ph/$t)%2?1:0,br(10,b.x,b.z,b.vx*.8,b.vz*.8)),b.skid||(b.doom=!1),b.skidK=Nt(0,.15,b.skid)*Nt(.84,.42,b.skid),L&&!b.glide){let fe=1-Nc(-I*2.6);b.vx+=(J-b.vx)*fe,b.vz+=(q-b.vz)*fe}else if(L){let fe=J-b.vx,pe=q-b.vz,Qe=ot(fe,pe),Je=b.path.length&&!b.spinV&&!b.fall?pt(Qe,si.push*I):0;Qe>1e-4&&(b.vx+=fe/Qe*Je,b.vz+=pe/Qe*Je);let Ye=Nc(-I*(b.fall?.9:si.slip));b.vx*=Ye,b.vz*=Ye}else{let fe=b.fall?3:5,pe=pt(1,I*15);b.ax+=((J-b.vx)*fe-b.ax)*pe,b.az+=((q-b.vz)*fe-b.az)*pe,b.vx+=b.ax*I,b.vz+=b.az*I}if(L&&(b.ax=b.az=0),b.wasIce=L,b.dir!=null&&!b.thud&&b.fall>.4){b.thud=!0;let fe=b.x+Ge(b.dir)*.3,pe=b.z+Kt(b.dir)*.3;L?br(18,fe,pe,b.vx*.5,b.vz*.5):fi.toss(18,[fe,b.y+.1,pe],[0,1,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.075],life:[.5,1.1],fall:2.6,wide:1.5})}if(b.fall&&(b.fall+=I,b.fall>si.fall&&(b.fall=0,b.dir=null)),b.spinV){b.spinT+=I/1.4;let fe=pt(1,b.spinT),pe=1-(1-fe)**2.4;b.spin=b.spinV*pe*$t*2,fe>=1&&(b.a=_r(b.a+b.spin),b.spin=b.spinV=0,b.give=Va,wA())}let ie=ot(b.vx,b.vz),Te=b.a;{let fe=ie>.08&&!b.spinV&&!b.fall?_r(Hc(b.vx,b.vz)-b.a)*(L?1.7:6.5):0;b.turn+=(fe-b.turn)*pt(1,I*14),b.a+=b.turn*I}b.yaw+=(_r(b.a-Te)/nt(I,1e-4)-b.yaw)*pt(1,I*4),b.x+=b.vx*I,b.z+=b.vz*I;{let[fe,pe]=tu(b.x,b.z);if(b.tries<2)for(let Qe of ye){let Je=fe-Qe.x,Ye=pe-Qe.z,at=ot(Je,Ye),Pt=.2+.42*Qe.size;at<Pt&&at>.01&&(fe=Qe.x+Je/at*Pt,pe=Qe.z+Ye/at*Pt)}if(jn.all.length&&!(b.fall&&b.fall<.3)){let Qe=T1(fe,pe,I);Qe?[fe,pe]=Qe:(fe=b.x,pe=b.z)}{let Qe=fe-b.x,Je=pe-b.z,Ye=ot(Qe,Je);if(Ye>1e-6){let at=pt(0,(b.vx*Qe+b.vz*Je)/Ye);b.vx-=at*Qe/Ye,b.vz-=at*Je/Ye}}b.x=fe,b.z=pe}b.y+=(es(b.x,b.z)-b.y)*pt(1,I*14),b.runK+=((b.ice<.5&&!b.fall?Nt(2.7,4.2,ie):0)-b.runK)*pt(1,I*4);let Ce=(1-b.ice)*pt(1,ie/.5)*(b.fall?0:1);b.careK+=((b.ice>.5&&!b.glide&&ie>.06?1:0)-b.careK)*pt(1,I*5),b.ph+=I*$t*2*ie*(b.fall?0:b.ice<.5?1/(1.4+1.2*b.runK):b.careK/(.62+.5*b.hurryK))*(1-b.skidK),b.give=nt(0,b.give-I);{Jt.step(I,ft,b,ie<.08&&!b.spinV&&!b.give&&!b.fall&&!b.skid,pt(1,ie/si.walk));let fe=hn(b.ph/$t),pe=b.a+b.spin;if(fe!==Ot&&b.careK>.5&&(Ot=fe,br(2,b.x,b.z,0,0)),fe!==Ot&&(Ot=fe,Ce>.3)){let Je=fe%2?1:-1,Ye=b.x+Kt(pe)*.1*Je,at=b.z-Ge(pe)*.1*Je;j(Ye,at,pe),fi.toss(3,[Ye,b.y+.04,at],[-b.vx*.2,.5,-b.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let Qe=Jt.breath<-.2;if(Qe!==On&&(On=Qe,Qe&&Jt.calm>.5)){let Je=pe+Jt.yaw;fi.toss(3,[b.x+Ge(Je)*.24,b.y+1.5,b.z+Kt(Je)*.24],[Ge(Je)*.32,.1,Kt(Je)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}b.ice>.5&&ie>.7&&Math.random()<I*6*ie&&br(1,b.x,b.z,b.vx*.5,b.vz*.5);for(let fe of ye)fe.step(I,ft,b,j);ot(W.x-Vt.x,W.z-Vt.z)<14&&W.sparks(I,fi.toss);for(let fe of R)ot(fe.x-Vt.x,fe.z-Vt.z)<13&&Math.random()<I*2.2&&fi.toss(1,fe.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});tt||(Xe=nt(0,Xe-I/(Tt?1.6:8))),TA(),ce.top.updateWorldMatrix(!0,!1),MA.copy(ce.top.matrixWorld).invert(),ce.top.localToWorld(it[0].copy(M1));for(let fe=1;fe<Ve;fe++){let pe=it[fe],Qe=fe/8;pe.x+=I*(.4+.3*Ge(ft*1.7+fe*.5))*Qe,pe.y+=I*(-2.3+.5*Ge(ft*2.6-fe*.9)+pt(.6,ie*.45))*Qe,pe.z+=I*.25*Ge(ft*2.1-fe*.7)*Qe;for(let Je=0;Je<2;Je++){pe.applyMatrix4(MA);let Ye=ot(pe.x,pe.z)||1,at=pe.y>1.2?.15:.21+.1*Nt(1.1,.5,pe.y);Ye<at&&(pe.x*=at/Ye,pe.z*=at/Ye),pe.applyMatrix4(ce.top.matrixWorld),z.copy(pe).sub(it[fe-1]),pe.copy(it[fe-1]).addScaledVector(z,.085/(z.length()||1)),b.dir!=null&&(pe.y=nt(pe.y,b.y+.05))}}for(let fe of St)fe.life>0&&(fe.life-=I,fe.v.y-=3.2*I,fe.p.addScaledVector(fe.v,I),fe.p.y<b.y+.01&&(fe.life=0))}let M1=new _n(0,1.29,-.115),MA=new ct,oi={x:Yn[0],z:Yn[1]},Vt={x:Yn[0],z:Yn[1]},Xt={px:0,pz:0,zoom:1},rd=Jx(.34,1.2);function bA(I,L,J){let q=L.fall&&L.dir!=null?L.fall:0,ie=q?_r(L.dir-L.a):0,Te=q?pt(1,q/.42)**2*(1-.058*Ge(pt(1,nt(0,q-.42)/.3)*$t))*(1-Nt(1.5,2.35,q)):0,Ce=-Kt(ie),fe=Ge(ie),pe=nt(0,Ce),Qe=nt(0,-Ce),Je=q?Nt(1.35,2.1,q)*(1-Nt(2.45,3.3,q)):0,Ye=Te*Ge(q*13)*Nt(1.5,.5,q),at=ot(L.vx,L.vz),Pt=q?0:L.fall,Bt=L.ice*(1-Te),It=L.runK,Zt=pt(1,at/.5)*(1-Bt)*(L.fall?0:1),vn=Ge(L.ph)*Zt,ns=L.spinV?Ge(pt(1,L.spinT)*$t)**.5:0,di=I.root,Mn=bx(L.give),zn=J.breath*J.calm,zt=Pt?Nt(.08,.5,Pt)*(1-Nt(si.fall-1.1,si.fall-.15,Pt)):0,uo=Pt?Ge(pt(1,Pt/.55)*$t):0,ge=Pt?Ge(Nt(si.fall-1.4,si.fall-.1,Pt)*$t):0,Lt=Bt*(1-zt)*(Ge(ft*3.1)*.55+Ge(ft*5.3)*.3)*pt(1,.25+at/1.6+.5*L.careK),pn=It*Zt*(.035*fn(Kt(L.ph))-.045)+L.careK*(.012*fn(Kt(L.ph))-.05),Hn=L.skid,rr=L.skidK*(1-zt),Dr=L.foot?1:-1,Rr=1-zt,Cr=Nt(0,.18,Hn)*Nt(.7,.36,Hn)*Rr,ho=Nt(.56,.84,Hn)*Nt(1.28,.92,Hn)*Rr,Gi=Nt(0,.12,Hn)*Nt(si.skid,.9,Hn)*Rr,Ko=Gi*Ge(Hn*8.5)*Dr,Bs=L.hurryK*L.careK*(1-L.skidK)*Rr;I.slide.k=rr,I.slide.at[L.foot]=[.44,.035+.09*Nt(0,.2,Hn)*Nt(.62,.3,Hn),-.42,.1*Dr],I.slide.at[1-L.foot]=[-.15,0,.3,-.08*Dr],di.position.set(L.x,L.y,L.z),di.rotation.set((.06+.14*It)*Zt*pt(1,at/1.5)-.04*Bt*pt(1,at)*(1-zt)-.35*uo-.1*Cr+.05*ho,L.a+L.spin,.05*Lt+.12*uo*Ge(Pt*9)+.13*Ko),I.pelvis(-.06*Bt*(1-zt)-.015*Zt+pn+zn*.004-(Mv-.14)*zt-.085*rr-.03*ho,.1*zt-.05*rr,.02*Zt+.03*It*Zt+.04*Bt*(1-zt)+.01*Mn-zn*.008-.58*zt+.75*ge-.26*Cr+.16*ho+.04*Bs,J.yaw*.2*J.calm-.3*Dr*rr,.018*J.sway+.03*Lt+.1*Ko);let fd=L.careK*(1-zt),UA=Ge(L.ph),dl=Zt*(.13+.13*It+(.05+.03*It)*Kt(L.ph*2-.5))+Bt*(1-zt)*(.17+.045*Ge(ft*1.9))+.045*fd*Kt(L.ph*2)+.26*Mn+.025*zn+.045*J.calm*Ge(ft*.37)+.22*zt-.12*ge-.24*Cr+.22*ho+.1*Bs,NA=-(.14+.08*It)*vn-.1*fd*UA+J.yaw*.16*J.calm+.16*Dr*rr,dd=.055*vn-.08*J.sway-.06*Lt-.14*Ko;if(I.bend(dl,NA,dd),I.body.scale.set(1+.012*zn,1+.009*zn,1+.026*zn),zt>.02||ge>.02){let jt=.52*zt*(1-.6*ge);I.foot(0,Cs(.12,jt-.03,nt(zt,ge)),0,-.35*zt,-.12*zt),I.foot(1,Cs(-.12,jt+.06,nt(zt,ge)),0,-.35*zt,.12*zt)}else if(Bt<.5)I.gait(L.ph,1.4+1.2*It,.15+.85*It,Zt/nt(.5,1-Bt));else if(L.careK>.05&&!L.spinV)I.gait(L.ph,.62+.5*L.hurryK,.3*L.hurryK,L.careK);else{let jt=L.spinV?0:.25+.75*pt(1,at/.9);I.foot(0,.13*jt,0,0,-.09),I.foot(1,-.13*jt,0,0,.09)}if(Te>.01||Je>.01){let jt=Te,vi=jt*pe,Br=.14*jt*(1-pe);I.pelvis(-.34*Je*(1-jt)-(Mv-.15)*vi-.2*jt*(1-pe),-.06*Je,.5*Je-.42*vi),I.foot(0,.1*Je+jt*(.5*pe-.16*Qe+.06*Ye),Br*.55+.05*jt*fn(Ye),-.35*vi,-.1-.14*jt),I.foot(1,-.12*Je+jt*(.56*pe-.05*Qe-.06*Ye),Br*.3,-.35*vi,.1+.14*jt)}let I1=.38+.55*It,pl=uo*(1-zt);if(I.arm[0].rotation.set(-.7*dl+I1*vn-2*pl+.85*zt-1.1*ge-Gi*(1.25+1.05*Ge(Hn*12.5))+.7*Bs*Ge(L.ph),0,-.09-.7*Bt*(1-zt)-.75*ns-.022*zn+.12*Lt-.5*pl-.25*zt-.75*Gi),I.elbow[0].rotation.x=-.25-.2*fn(vn)-.25*Bt*(1-zt)-.9*It*Zt+.2*zt+.3*Gi,I.arm[1].rotation.set(-.04-.85*dl-.12*vn-.38*Mn-1.4*pl+.7*zt-.6*ge-Gi*(.95-.8*Ge(Hn*12.5))-.35*Bs*Ge(L.ph),0,.13+.35*Bt*(1-zt)+.6*ns+.022*zn-.08*Lt+.45*pl+.3*zt+.8*Gi),I.elbow[1].rotation.x=-.96+.4*Mn+.45*ns+.5*pl+.3*zt+.6*Gi,I.hang(.12*vn+.1*pt(1,at/2)+Ge(ft*2)*.05+.4*uo*Ge(Pt*11)+.45*Gi*Ge(Hn*11),-.22*ns+.1*Lt+.25*Ko),I.head.rotation.x=.04-.6*dl+.14*Mn+J.pitch-.02*zn+.25*zt-.2*uo+.16*Cr-.2*ho,I.head.rotation.y=J.yaw*(1-.36*J.calm)*(1-zt)+(.12+.07*It)*vn+.08*fd*UA,I.head.rotation.z=-.6*dd,L.write>.01||L.warm>.01||L.gaze>.01){let jt=L.write,vi=L.warm,Br=L.gaze,fo=I.arm,su=I.elbow,ru=Ge(ft*5.2)*jt;I.bend(dl+.34*jt+.1*vi-.13*Br,NA+.05*ru,dd),fo[0].rotation.x=Cs(fo[0].rotation.x,-.95+.07*ru,jt),fo[0].rotation.x=Cs(fo[0].rotation.x,-1.3+.03*Ge(ft*2.3),vi),fo[0].rotation.z+=.06*ru,su[0].rotation.x=Cs(su[0].rotation.x,-.35-.1*ru,nt(jt,vi)),fo[1].rotation.x=Cs(fo[1].rotation.x,-.75,vi),su[1].rotation.x=Cs(su[1].rotation.x,-.7,vi),I.head.rotation.x+=.12*jt-.5*Br}if(q){let jt=Te,vi=nt(jt,.8*Ge(pt(1,q/.4)*$t));I.bend(.55*Je+(.16*pe-.12*Qe)*jt,0,-.22*fe*jt),I.arm[0].rotation.set(-vi*(2.3*Qe+.5*pe+.9*fn(fe))-.8*Je,0,-.1-vi*(.35+1.05*pe+.5*fn(fe))+.15*Ye),I.elbow[0].rotation.x=-.25-.3*Qe*jt-.3*Je,I.arm[1].rotation.set(-vi*(2.2*Qe+.7*pe+.9*fn(fe))-.6*Je,0,.13+vi*(.35+.95*pe+.5*fn(fe))-.15*Ye),I.elbow[1].rotation.x=-.6+.3*jt,I.head.rotation.set(.1+(.3*pe-.45*Qe)*jt+.1*Je,0,-.2*fe*jt),di.quaternion.premultiply(D.setFromAxisAngle(z.set(Kt(L.dir),0,-Ge(L.dir)),jt*(1.52-1.36*pe)));let Br=.38*jt*(1-pe);di.position.x-=Ge(L.dir)*Br,di.position.z-=Kt(L.dir)*Br,di.position.y+=(.06*fn(fe)+.05*Qe)*jt*(1-pe),I.hang(.3*Ye,0)}}let TA=()=>bA(ce,b,Jt),jn=Lx({scene:r,paint:Ct,glow:ee,owns:Yf.slice(10),tag:12,pose:bA,surface:es,field:qn,icy:(I,L)=>ms(I,L)<-.1,MOVE:si}),nu=rx({scene:r,paint:Ct,ground:Pn,layer:eo}),co=new Ht(new Gt(.013,.02,1,7).translate(0,.5,0),Ct("#6b4a3c"));co.castShadow=!0,co.visible=!1,r.add(co);let b1=()=>{let I=nu.pen&&jn.all.find(Ce=>Ce.npc&&Ce.write>.5&&Ce.mesh.visible);if(co.visible=!!I,!I)return;let[L,J]=nu.pen,q=z.set(L,Pn(L,J),J),ie=I.P.elbow[0].localToWorld(V.set(0,-.25,0)).sub(q),Te=ie.length();co.position.copy(q),co.quaternion.setFromUnitVectors(Y,ie.divideScalar(Te)),co.scale.set(1,Te+.22,1)},DA=-1;function Tr(I){fi.draw(ft,Vt.x),Hi(),r.background.copy(En.sky),r.fog.color.copy(En.fog),O.rch.value=Ws.value,TA(),fn(En.hour-DA)>.03&&(DA=En.hour,Li=!0);let L=En.n,J=ce.root,q=ot(b.vx,b.vz),ie=new li(it);for(let ge=0;ge<Pe;ge++){let Lt=ge/(Pe-1);ie.getPoint(Lt,z),rt.setMatrixAt(ge,T.makeScale(.04+.012*Lt,.045,.04+.012*Lt).setPosition(z))}rt.instanceMatrix.needsUpdate=!0,J.updateMatrixWorld(!0),ce.lantern.localToWorld(z.set(0,-.212,0));let Te=1+.07*Ge(ft*7.3)+.05*Ge(ft*11.9);we.position.copy(z),we.scale.setScalar(1.3*Te*(1+.55*L)),to.value[0].set(z.x,z.y,z.z,.5*Te*(1+.5*L));let Ce=pt(1,q/.6);Ie.visible=!b.fall,Ie.position.set(b.x,b.y+.012,b.z),Ie.rotation.y=b.a+b.spin,Ie.scale.set(.62,1,.5+.3*Ce),Ie.material.uniforms.k.value=(.3+.3*b.ice)*(1-.4*L);let fe={lamp:0,gift:0},pe=0,Qe=t();Zn.forEach((ge,Lt)=>{ge.lit||(ge.lit=!0,Li=!0,fi.toss(ge.kind==="gift"?14:26,[ge.x,ge.y+.3,ge.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let pn=ft-ge.born,Hn=pn>1.6?1:Nt(0,.55,pn)*(1+.16*Ge(pt(1,pn/1.6)*$t)),rr=ft-ge.mark,Dr=rr<3.2?Ge(rr/3.2*$t)*(.75+.25*Kt(rr*7)):0;pn<4.4&&(Li=!0);let Rr=0,Cr=0;if(ge.tall){let Bs=Qe?1:Nt(.5,4.2,pn);ge.up=Bs*(ge.tall+(Qe?0:.07*Ge(ft*.9+ge.beat))),Qe||(Rr=Bs*.05*Ge(ft*.55+ge.beat*2),Cr=Bs*.06*Ge(ft*.8+ge.beat*3))}let ho=ge.kind==="gift"?.55:1,Gi=pn>=0&&pn<3?ho*Nt(.12,.5,pn)*Nt(2.8,.6,pn):0;if(Gi>pe){pe=Gi;let Bs=pt(1,nt(0,pn-.12)/2.4);zm.value.set(ge.x,ge.y+.3,ge.z,5.2*(1-(1-Bs)**2.2)),Xf.value=1.15*Gi}ge.glow=Hn*(1+1.1*Gi)*(1+.9*Dr)*(1+.06*Ge(ft*2.7+ge.z*3)),xe[ge.kind].set(fe[ge.kind]++,T.compose(z.set(ge.x+Rr,ge.y-.012+ge.up,ge.z),D.setFromEuler(w.set(Cr,ge.turn,-Cr*.7)),C.setScalar(1.18*Hn+.001)));let Ko=(ge.kind==="gift"?.52:.62)*(1+.75*L)*pt(ge.glow,2);T.makeScale(Ko,1,1).setPosition(ge.x+Rr,ge.y+.25+ge.up,ge.z),T.elements[5]=(ge.kind==="gift"?.6:.8)+.5*Dr,ue.setMatrixAt(Lt,T),ge.tall&&le.setMatrixAt(fe.lamp-1,T.compose(z.set(ge.x,ge.y+.02,ge.z),ge.lean,C.set(1.15,nt(.001,.34*(.45+.75*L)*pt(ge.glow,1.8)*pt(1,ge.up)),1.15)))}),le.count=fe.lamp,le.visible=fe.lamp>0,le.instanceMatrix.needsUpdate=!0,pe||(Xf.value=0),O.wk.value=Xf.value;for(let ge in xe)xe[ge].done(fe[ge]);ue.count=Zn.length,ue.visible=Zn.length>0,ue.instanceMatrix.needsUpdate=!0;for(let ge of ye)ge.root.visible=ot(ge.x-Vt.x,ge.z-Vt.z)<9+un/Xt.zoom*(.6+.5*bt.aspect)||lt||Xe>0,ge.draw(ft,L);jn.all.length&&jn.draw(ft,L,ge=>ot(ge.x-Vt.x,ge.z-Vt.z)<9+un/Xt.zoom*(.6+.5*bt.aspect)||lt||Xe>0),b1();for(let ge=1;ge<Gc;ge++)to.value[ge].w=0;let Je=ge=>ot(ge.x-Vt.x,ge.z-Vt.z)-(eu.some(Lt=>Lt.w===ge)?1:0),Ye=[...Zn].sort((ge,Lt)=>Je(ge)-Je(Lt)).slice(0,te),at=Ye.filter(ge=>!eu.some(Lt=>Lt.w===ge)),Pt=I?pt(1,I*1.6):1;eu.forEach((ge,Lt)=>{ge.w&&!Ye.includes(ge.w)?(ge.k=nt(0,ge.k-Pt),ge.k||(ge.w=null)):ge.w&&(ge.k=pt(1,ge.k+Pt)),!ge.w&&at.length&&(ge.w=at.shift(),ge.k=ge.w.born<0&&!Pi&&I?0:1);let pn=to.value[Lt+1];ge.w?pn.set(ge.w.x,ge.w.y+.3+ge.w.up*.5,ge.w.z,nt(1e-4,(ge.w.kind==="gift"?.3:.4)*(1+.9*L)*ge.k*ge.w.glow)):pn.set(0,-9,0,1e-4)}),K.forEach((ge,Lt)=>{let pn=((ge[1]-ft*ge[4]*.7)%11+11)%11;nn.setMatrixAt(Lt,T.makeScale(ge[3],ge[3],ge[3]).setPosition(Vt.x+ge[0]+Ge(ft*.5+ge[5])*.4,b.y+pn,Vt.z+ge[2]+Ge(ft*.37+ge[5]*2)*.3))}),nn.instanceMatrix.needsUpdate=!0,St.forEach((ge,Lt)=>{let pn=ge.life>0?.02*pt(1,ge.life*3):0;Le.setMatrixAt(Lt,T.makeScale(pn,pn,pn).setPosition(ge.p))}),Le.instanceMatrix.needsUpdate=!0;let Bt=Pi?1:1-Nc(-I*1.5),It=b.path.at(-1),Zt=0,vn=0;if(It){Zt=It[0]-b.x,vn=It[1]-b.z;let ge=ot(Zt,vn),Lt=pt(1,3/nt(ge,1e-4))*.35;Zt*=Lt,vn*=Lt}oi.x+=(b.x+Zt-oi.x)*Bt,oi.z+=(b.z+vn-oi.z)*Bt;let ns=-.06+Ge(ft*.17)*.06,di=Un+Ge(ft*.13)*.02;if(st){let ge=Pi||!I?1:1-Nc(-I*2.6);Xt.px+=(st.x-oi.x-Xt.px)*ge,Xt.pz+=(st.z-oi.z-Xt.pz)*ge}Vt.x=oi.x+Xt.px,Vt.z=oi.z+Xt.pz;let Mn=un/Xt.zoom,zn=lt?1:Nt(0,1,Xe);if(zn>0){let ge=lt?He(.5,-.5):He(Yt?.62:.66,Yt?-.55:-.42);Vt.x=Cs(Vt.x,ge.x,zn),Vt.z=Cs(Vt.z,ge.z,zn),Mn=Mn*(ge.size/Mn)**zn}qe.uniforms.bs.value=nt(.55,pt(1,Nn/Mn/85)),rd(bt,{me:b,x:Vt.x,y:es(Vt.x,Vt.z)+.4,z:Vt.z-1.4,yaw:ns,pitch:di,high:Mn,shift:cn,dt:I,fresh:Pi,pan:[Xt.px,Xt.pz],free:1-zn}),o.target.position.set(Vt.x,0,Vt.z),o.position.set(Vt.x,0,Vt.z).add(En.sun),o.target.updateMatrixWorld(),qe.uniforms.f.value=Cs(bt.position.distanceTo(J.position),33,Nt(1,4,ot(Xt.px,Xt.pz))),O.t.value=ft,_.value=ft,to.value[te+1].set(dn[0],Pn(...dn)+2.4,dn[1]+3.2,2.2+.2*Ge(ft*2.1)+.14*Ge(ft*3.7)),W.draw(ft,L);{let ge=ae.map(Lt=>[ot(Lt.x-Vt.x,Lt.z-Vt.z),Lt]).sort((Lt,pn)=>Lt[0]-pn[0]);for(let Lt=0;Lt<2;Lt++){let[pn,Hn]=ge[Lt];to.value[te+2+Lt].set(Hn.lamp.x,Hn.lamp.y,Hn.lamp.z,(Hn===W?1.5*W.power:1.5)*(1+.5*L)*Nt(15,9,pn)*(Lt?Nt(0,2.5,ge[2][0]-pn):1)*(1+.04*Ge(ft*3.3+Lt*2))+1e-4)}}iu=!iu,k.onBeforeRender=Pi||iu||!I?C1:()=>{},gA=q>.015||b.spinV||b.give||b.fall||b.skid||jn.busy||ye.some(ge=>ge.busy&&ot(ge.x-Vt.x,ge.z-Vt.z)<14),Li||=gA;let zt=Pi||!I||Li&&(bv[kn].shade<2||!iu);i.shadowMap.needsUpdate=zt,zt&&(Li=!1);let uo=Pi;Pi=!1,Uv.value.copy(J.matrixWorld).invert(),i.setRenderTarget(dt),i.render(r,bt),he(I,uo)}let RA=null,CA=performance.now()+2500;function BA(I,L,J){let q=Ge(L),ie=Kt(L);b.fall=1e-4,b.dir=L,b.skid=0,b.doom=!1,b.vx=q*1.035,b.vz=ie*1.035,b.ax=b.az=0,b.cap=0,b.thud=!1,CA=performance.now()+jn.CALM*1e3,Li=!0,jn.knock(I,_r(L+$t),J),fi.toss(12,[(b.x+I.x)/2,b.y+.9,(b.z+I.z)/2],[0,.6,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.06],life:[.4,.8],fall:2.4,wide:1.1})}let od=()=>!self.writing?.()&&!b.fall&&!b.spinV&&!b.give&&performance.now()>CA;function T1(I,L,J){for(let q of jn.all)for(let[ie,Te]of jn.body(q)){let Ce=I-ie,fe=L-Te,pe=ot(Ce,fe);if(!(pe>Di+.06)){if(pe<.01&&(Ce=.01,fe=0,pe=.01),Ce/=pe,fe/=pe,(q.vx-b.vx)*Ce+(q.vz-b.vz)*fe>.4&&jn.ready(q)&&od())return b.x=I,b.z=L,BA(q,Hc(Ce,fe)),RA?.(q.id),null;if(pe<Di){let Qe=pt(Di-pe,(ot(b.vx,b.vz)+.9)*J);I+=Ce*Qe,L+=fe*Qe}}}return tu(I,L)}function D1(I,L){let J=ot(I,L);if(J<.01)return[I,L];let q=I/J,ie=L/J;for(let Te of jn.all)for(let[Ce,fe]of jn.body(Te)){let pe=Ce-b.x,Qe=fe-b.z,Je=ot(pe,Qe),Ye=pe*q+Qe*ie,at=pe*ie-Qe*q;if(Je>1.5||Ye<0||fn(at)>Di+.1||jn.ready(Te)&&od())continue;let Pt=b.path.at(-1);if(Je<Di+.12&&b.path.length===1&&ot(Pt[0]-Ce,Pt[1]-fe)<Di)return b.path=[[b.x,b.z]],[0,0];let Bt=at>.2?-1:1,It=Nt(1.5,.75,Je);return[(q*(1-It)+ie*Bt*It)*J,(ie*(1-It)-q*Bt*It)*J]}return[I,L]}function R1(I){let L=nt(1,Math.round(I/.0167));for(let J=0;J<L;J++)ft+=I/L,SA(I/L);jn.all.length&&jn.step(I,b),nu.step(I)&&(Li=!0);for(let J of jn.all)if(J.npc){let q=hn(J.ph/$t);if(q!==J.beat&&(J.beat=q,ot(J.vx,J.vz)>.3&&J.ice<.5&&!J.fall)){let ie=q%2?1:-1;j(J.x+Kt(J.a)*.1*ie,J.z-Ge(J.a)*.1*ie,J.a,1.1)}}Tr(I)}let iu=!1,C1=k.onBeforeRender;ki(),sd(5.1,6.5,!1),b.path.push([2.7,2.3]);let ad=new wo,ld=new ve,cd=()=>{for(let I=0;I<1200&&(b.path.length||b.spinV||b.give||b.fall||b.skid);I++)ft+=.0167,SA(.0167);ft+=2,Pi=!0,Tr(.03)},fl=[],B1=I=>{let L=e.getBoundingClientRect();ld.set((I.clientX-L.left)/L.width*2-1,1-(I.clientY-L.top)/L.height*2);let J=IA(I.clientX-L.left,I.clientY-L.top,L);if(J){if(b.fall)fl.length=0;else{for(fl.push(ft);fl[0]<ft-2.2;)fl.shift();fl.length>2&&(b.hurry=2)}PA(),sd(...J),t()&&cd()}},IA=(I,L,J=e.getBoundingClientRect())=>{ld.set(I/J.width*2-1,1-L/J.height*2),ad.setFromCamera(ld,bt);let q=ad.ray.origin,ie=ad.ray.direction;if(ie.y>-.001)return null;let Te=-q.y/ie.y;for(let Ce=0;Ce<4;Ce++)Te=(es(q.x+ie.x*Te,q.z+ie.z*Te)-q.y)/ie.y;return Te>0?[q.x+ie.x*Te,q.z+ie.z*Te]:null},PA=()=>{st=null,Tt=!0,oi.x+=Xt.px,oi.z+=Xt.pz,rd.move(Xt.px,Xt.pz),Xt.px=Xt.pz=0},LA=()=>{let I=oi.x+Xt.px,L=oi.z+Xt.pz,J=qn.x+2,q=qn.z+3;Xt.px+=nt(-J,pt(J,I))-I,Xt.pz+=nt(-q,pt(q,L))-L,Li=!0,t()&&Tr(.03)},ud=new _n,hd=new _n,FA={show(I,L){Tt=!0,st={x:I,z:L+.6},t()&&(Li=!0,Tr(.03))},pan(I,L){st=null,Tt=!0,ud.setFromMatrixColumn(bt.matrixWorld,0).setY(0).normalize(),hd.setFromMatrixColumn(bt.matrixWorld,1).setY(0).normalize();let J=un/Xt.zoom/nt(1,Nn),q=1/nt(.34,bt.matrixWorld.elements[9]);Xt.px+=-ud.x*I*J+hd.x*L*J*q,Xt.pz+=-ud.z*I*J+hd.z*L*J*q,LA()},zoom(I,L,J){st=null,Tt=!0;let q=e.getBoundingClientRect(),ie=L==null?null:IA(L-q.left,J-q.top,q),Te=Xt.zoom;Xt.zoom=nt(.55,pt(2.6,Te*I));let Ce=Xt.zoom/Te;if(Ce!==1){if(ie){let fe=oi.x+Xt.px,pe=oi.z+Xt.pz;Xt.px+=ie[0]+(fe-ie[0])/Ce-fe,Xt.pz+=ie[1]+(pe-ie[1])/Ce-pe}LA()}},get zoomed(){return Xt.zoom}};return{ear:{get kind(){return b.ice>.5?"ice":"dry"},get x(){return(b.x-oi.x)/4},get speed(){return ot(b.vx,b.vz)},get push(){return b.careK},get spin(){return!!b.spinV||b.skidK>.5},step:()=>hn(b.ph/$t),river:0,wind:.75,get fire(){let I=ot(b.x-W.x,b.z-W.z);return Nt(9,1.2,I)**1.6},get fireX(){return(W.x-b.x)/5}},gaze:Jt,prepare:async()=>{let I=new Fi;for(let ie of[Se,qe,ol,We,Mt,wn,rl,Vo,Qo])I.add(new Ht(B.geometry,ie));i.setRenderTarget(dt);let L=i.compileAsync(r,bt),J=i.compileAsync(I,H);i.setRenderTarget(null);let q=i.compileAsync(new Fi().add(new Ht(B.geometry,al)),H);await Promise.all([L,J,q]).catch(()=>{})},colorAt:je,deer:Ee,herd:ye,get picture(){return dt},advance:R1,draw:Tr,settle:cd,resize:ki,sleep:()=>{P=!0;for(let I of[Me,_e,Fe,Oe,de,me,Ae,Ue,Ze,Q])I.setSize(1,1);dt.dispose(),dt.depthTexture.dispose(),k.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:B1,key:I=>{let L={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[I.key];L&&(I.preventDefault(),[L[0],L[1]]=Zx(L),PA(),sd(b.x+L[0]*3,b.z+L[1]*3),t()&&cd())},cam:FA,scene:r,camera:bt,me:b,wishes:Zn,show:S1,mark(I){let L=Zn.find(J=>J.id===I);L&&(L.mark=ft,FA.show(L.x,L.z))},take(){let I=$c;return $c=null,I},cancel(){b.drop=jc=!1,$c=null},undo(){for(let I=Zn.length-1;I>=0;I--)Zn[I].id==null&&Zn.splice(I,1);Li=!0},photo(I){lt=!0;try{ki(),Tr(0),I(e)}finally{lt=null,ki(),Tr(0)}},free:(I,L)=>lo(...L)&&hl(I,L),way:(I,L)=>{if(!lo(...L)||ms(...L)<.5)return null;let J=id(...L,I),q=I;for(let ie of J){let Te=Math.ceil(ot(ie[0]-q[0],ie[1]-q[1])/.3);for(let Ce=1;Ce<=Te;Ce++)if(ms(q[0]+(ie[0]-q[0])*Ce/Te,q[1]+(ie[1]-q[1])*Ce/Te)<.3)return null;q=ie}return J.length&&ot(q[0]-L[0],q[1]-L[1])<.3?J:null},scribe:nu,haze(I){let L=qe.uniforms.bs.value,J=-z.set(I.x,I.y+.8,I.z).applyMatrix4(bt.matrixWorldInverse).z-qe.uniforms.f.value,q=6*(1-L),ie=J>0?pt(1,nt(0,(J-3.2-q)/7))*4.6:pt(1,nt(0,(-J-3-q)/5))*6.5;return Nt(.2,1.5,ie)*(.8+.5*ie*L)},crown:I=>(ce.head.getWorldPosition(I),I.y+=.39,I),guests:jn,here:()=>({x:b.x,z:b.z,a:_r(b.a+b.spin),vx:b.vx,vz:b.vz,f:b.fall?3:b.spinV?4:b.skid?1+b.foot:b.give?5:0,d:b.fall?b.dir:null}),set onBump(I){RA=I},bumped(I,L,J){let q=jn.all.find(ie=>ie.id===I);if(q){if(b.dir!=null&&b.fall&&b.fall<.5){J&&L!=null&&q.fall&&(b.dir=_r(L+$t),q.dir=L);return}od()&&ot(q.x-b.x,q.z-b.z)<3.5&&BA(q,L!=null?_r(L+$t):Hc(b.x-q.x,b.z-q.z),!0)}},scatter(){for(let L=0;L<40;L++){let J=Yn[0]+(Math.random()*2-1)*2.4,q=Yn[1]+(Math.random()*2-1)*1;if(lo(J,q)){oi.x=Vt.x=b.x=J,oi.z=Vt.z=b.z=q,b.y=es(J,q),rd.move(J-Yn[0],q-Yn[1]),Pi=!0;break}}let I=b.path.at(-1);if(I)for(let L=0;L<20;L++){let J=I[0]+(Math.random()*2-1)*1.6,q=I[1]+(Math.random()*2-1)*.9;if(lo(J,q)){b.path[b.path.length-1]=[J,q];break}}},height:es,field:qn,set drop(I){jc=I},set shut(I){tt=I},stale:()=>Jn().join()!==ao.join(),set out(I){Z=I}}}var Ge,Kt,fn,pt,nt,$t,ot,Nc,hn,Bv,Hc,_n,qn,si,Mv,Cs,Yn,dn,Oc,Um,cT,no,eo,kc,zc,bv,$s,js,en,Nt,_r,xn,uT,Iv,hT,Pv,ms,fT,Vm,Pn,es,dT,Za,Gc,Qm,zm,Xf,Lv,to,km,Fv,Wm,Uv,Yf,Nv,Nm,Wf,mT,Dv,Om,ET,zv=mn(()=>{ni();jx();_m();Qa();yc();um();wc();Mm();hv();dv();Av();ka();xv();wv();Sv();ym();Of();_f();({sin:Ge,cos:Kt,abs:fn,min:pt,max:nt,PI:$t,hypot:ot,exp:Nc,floor:hn,sqrt:Bv,atan2:Hc}=Math),_n=G,qn={x:15.6,z:10.2},si={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},Mv=.7577,Cs=(i,e,t)=>i+(e-i)*t,Yn=[5.7,9.2],dn=[-6,-4.7],Oc=1.7,Um=[-8.7,3.3],cT=9,no="#ece6f4",eo=1,kc={look:.4,power:.165,period:4,stroke:.1},zc={dpr:2,pic:.72},bv=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],$s=7,js=()=>($s=$s*16807%2147483647,$s/2147483647),en=(i,e)=>i+(e-i)*js(),Nt=(i,e,t)=>(t=pt(1,nt(0,(t-i)/(e-i))),t*t*(3-2*t)),_r=i=>Hc(Ge(i),Kt(i)),xn={x:3.82,z:2.74,c:Kt(.94),s:Ge(.94)},uT=(i,e)=>[(i-xn.x)*xn.c-(e-xn.z)*xn.s,(i-xn.x)*xn.s+(e-xn.z)*xn.c],Iv=i=>-.2+.75*Ge(i*.32+.6)+.3*Ge(i*.8+1.3),hT=i=>.75*.32*Kt(i*.32+.6)+.3*.8*Kt(i*.8+1.3),Pv=i=>2.6+.3*Ge(i*.5+2),ms=(i,e)=>{let[t,n]=uT(i,e);return(fn(n-Iv(t))-Pv(t))/Bv(1+hT(t)**2)},fT=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${xn.x},${xn.z});vec2 p=vec2(w.x*${xn.c.toFixed(5)}-w.y*${xn.s.toFixed(5)},w.x*${xn.s.toFixed(5)}+w.y*${xn.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,Vm=(i,e)=>Ge(i*1.1+e*.7)*.5+Ge(i*.43-e*1.3+2)*.6+Ge(i*2.3+e*2.1)*.18,Pn=(i,e)=>{let t=ms(i,e),n=Nt(.3,1.6,t),s=nt(fn(i)/qn.x,fn(e)/qn.z),r=Nt(-13,-23,e);return-.5+Nt(0,.22,t)*.6+n*(.14+.1*Vm(i*1.6,e*1.6))+Nt(1.5,5,t)*(.12+.1*Ge(i*.5+e*.4))+Nt(1,1.8,s)*(1.6+1.4*r)*Nt(.2,4.5,t)},es=(i,e)=>nt(0,Pn(i,e)),dT=(i,e)=>[nt(-qn.x,pt(qn.x,i)),nt(-qn.z,pt(qn.z,e))],Za=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Gc=cT+3,Qm=`uniform vec4 lp[${Gc}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${Gc};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,zm={value:new Rt(0,-9,0,0)},Xf={value:0},Lv=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,to={value:Array.from({length:Gc},()=>new Rt(0,-9,0,0))},km="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Fv={value:1.3*kc.look},Wm={value:null},Uv={value:new ct},Yf=Array.from({length:10+pm},()=>({value:new ct})),Nv=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;Nm={};Wf=new wt(1,32,22),mT=(i,e)=>new Ki(i,e,8,20);Dv={green:"#4a4f98",snow:"#a9a3dc"};Om=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];ET="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Za+Qm+Nv+fT+Lv+`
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
 gl_FragColor=vec4(col,1.);}`});var Hv={};Jo(Hv,{start:()=>RT});function RT(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:l}={}){let c=new xf({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});c.shadowMap.enabled=!0,c.shadowMap.type=Eo,c.shadowMap.autoUpdate=!1,rm(c);let u=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u.matches&&!n,h={},p={},m=t,v=null,d=!n&&matchMedia("(pointer: coarse)").matches?gm.coarse:gm.fine,g=i.clientWidth,x=i.clientHeight,E=0,S=0,R=0,_=t,A=Gx(d),y=new tn({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new ve},fbt:Ts},vertexShader:vc,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+Io+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),T=new Ht(new Tn(2,2),y),w=new Fi().add(T),D=new ji;T.frustumCulled=!1;let M=()=>{let te=c.getDrawingBufferSize(new ve);return new gn(te.x,te.y,{depthBuffer:!1})},C=()=>new Promise(te=>setTimeout(te,60)),N=()=>{let te=performance.now();return async()=>{let xe=_!==m;performance.now()-te<(xe?30:5)||(await new Promise(ue=>setTimeout(ue,xe?0:24)),te=performance.now())}};async function z(te){let xe=[],ue=new gn(16,16,{type:Wn,samples:4});te.scene.traverse(le=>{(le.isMesh||le.isSprite)&&le.visible&&xe.push([le,le.frustumCulled])});for(let[le]of xe)le.visible=!1;for(let le=0;le<xe.length;){let Ie=performance.now(),ce=[];for(;le<xe.length&&ce.length<(_!==m?20:5);)ce.push(xe[le++]);for(let[we]of ce)we.visible=!0,we.frustumCulled=!1;c.shadowMap.needsUpdate=!1,c.setRenderTarget(ue),c.render(te.scene,te.camera),c.setRenderTarget(null);for(let[we,ye]of ce)we.visible=!1,we.frustumCulled=ye;await new Promise(we=>setTimeout(we,_!==m?0:24))}for(let[le]of xe)le.visible=!0;ue.dispose()}let F=Promise.resolve();function U(te){return p[te]||=F=F.catch(()=>{}).then(async()=>{R++;let xe=await bT[te](),ue=te!==t;ue&&await C();let le=await xe(c,i,f,{dpr:s,rest:ue&&!n?N():null});if(ue&&await C(),le.resize(d),await le.prepare(),ue){if(n||await z(le),!v){let Ie=M();le.out=Ie,le.draw(0),le.out=null,Ie.dispose()}le.sleep()}return h[te]=le}).catch(xe=>{throw delete p[te],xe}).finally(()=>{R--})}let Y=0,V=()=>{clearTimeout(Y),n||(Y=setTimeout(()=>{if(v)return V();U(e[(e.indexOf(m)+1)%e.length]).catch(te=>console.error(te))},1500))};function j(){v&&(h[v.from].sleep(),h[m].out=null,v.a.dispose(),v.b.dispose(),v=null,A.hold(),V())}async function k(te,xe=1){if(_=te,r?.(te),!h[te])try{await U(te)}catch(we){console.error(we),_===te&&(_=m,r?.(m));return}if(_!==te||(j(),te===m))return;let ue=m,le=h[te];if(f()){h[ue].sleep(),m=te,le.resize(d),le.settle(),V();return}let Ie=M(),ce=M();h[ue].out=Ie,h[ue].draw(0),h[ue].out=null,m=te,le.resize(d),le.out=ce,v={from:ue,a:Ie,b:ce,t:0},y.uniforms.a.value=Ie.texture,y.uniforms.b.value=ce.texture,y.uniforms.way.value=xe,y.uniforms.size.value.set(g,x),S=performance.now(),n||(cancelAnimationFrame(E),E=requestAnimationFrame(ee))}function O(te){if(n||Mf(te),vm(te*kv),h[m].advance(te*kv),a?.(te,h[m],m,En),v){if(v.t+=te/DT,v.t>=1){j(),h[m].draw(0);return}let xe=v.t;y.uniforms.turn.value=xe*xe*(3-2*xe),c.setRenderTarget(null),c.render(w,D)}}function $(){h[m]&&(g=i.clientWidth,x=i.clientHeight,j(),h[m].resize(d),f()&&h[m].draw(.03))}let X=0;function ee(te){E=requestAnimationFrame(ee);let xe=te-S;if(xe<30)return;if(S=te,te-X>1e3&&(X=te,h[m].stale()&&$()),v||R||xe>1500)A.hold();else{let le=A.note(xe,!h[m].me.path.length&&!ii.busy);le!=null&&(d=le,$())}let ue=l&&performance.now();O(TT(.09,xe/1e3)),l?.({gap:xe,work:performance.now()-ue,season:m,level:d,busy:!!(v||R)})}let W=()=>{f()&&h[m]&&!v&&(vm(0,!0),h[m].draw(.03))},ae={orbit:ii,look(te,xe,ue){qx(te,xe,ue),W()},front(){Kx(),W()},go:k,step:te=>k(e[(e.indexOf(_)+te+e.length)%e.length],te),get season(){return m},world:()=>h[m],tap:te=>{v||h[m].tap(te)},key:te=>{v||h[m].key(te)}};if(n)return Object.assign(ae,{evening:En,setHour:Bo,passEvening:Mf,worlds:h,renderer:c,frame:O,load:U,ready:U(t).then(()=>{h[t].draw(0)}),run(te,xe=.033){for(let ue=0;ue<te;ue+=xe)O(xe)},quality(te){d=te,$()}});l&&Object.assign(ae,{renderer:c,frame:O,me:()=>h[m].me,hold:()=>cancelAnimationFrame(E),resume:()=>{S=performance.now(),A.hold(),E=requestAnimationFrame(ee)}});let se=()=>{cancelAnimationFrame(E),S=performance.now(),A.hold(45),f()?(j(),h[m].settle()):E=requestAnimationFrame(ee)};return new ResizeObserver(()=>{(i.clientWidth!==g||i.clientHeight!==x)&&$()}).observe(i),u.addEventListener("change",se),U(t).then(()=>{h[t].draw(0),o?.(),se(),V()}).catch(te=>{console.error(te),o?.(te)}),ae}var bT,TT,IC,kv,DT,Gv=mn(()=>{ni();yc();Vx();ka();ym();bT={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(zv(),Ov))).make},{min:TT,max:IC}=Math,kv=1.2,DT=1.5});var Vv={};Jo(Vv,{makeSound:()=>IT});function IT(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,l,c,u,f,h,p,m,v,d=null,g=0,x=1,E,S=0,R="",_=-1e9,A=0,y=-1,T=0,w=0,D=(O,$)=>{let X=t.createGain();return X.gain.value=O,X.connect($),X},M=(O,$,X,ee)=>{let W=t.createBiquadFilter();return W.type=O,W.frequency.value=$,W.Q.value=X,W.connect(ee),W},C=(O,$,X=1)=>{let ee=t.createBufferSource();return ee.buffer=O,ee.loop=!0,ee.playbackRate.value=X,ee.connect($),ee.start(0,er()*3),ee},N=(O,$,X=.3)=>O.setTargetAtTime($,t.currentTime,X);function z(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=D(0,r);let O=$=>{let X=t.sampleRate*5,ee=t.sampleRate*.5|0,W=new Float32Array(X+ee),ae=0,se=0,te=0;for(let le=0;le<X+ee;le++){let Ie=er()*2-1;$?(ae=.997*ae+.03*Ie,se=.97*se+.06*Ie,te=.8*te+.09*Ie,W[le]=(ae+se+te)*1.3):W[le]=Ie*.5}let xe=t.createBuffer(1,X,t.sampleRate),ue=xe.getChannelData(0);ue.set(W.subarray(0,X));for(let le=0;le<ee;le++){let Ie=le/ee;ue[le]=W[le]*Math.sqrt(Ie)+W[X+le]*Math.sqrt(1-Ie)}return xe};l=[O(!1),O(!0)],c=D(0,o),u=M("bandpass",320,.7,c),C(l[1],u),f=D(0,o),v=M("bandpass",2400,.5,f),C(l[0],v,.8),h=D(0,o),C(l[1],M("bandpass",620,.6,D(1.5,h)),1.1),p=D(.2,h),C(l[0],M("bandpass",1900,.8,p),.7),E=D(0,o),C(l[1],M("lowpass",260,.5,E),.9),n=i?.(t,o),a=D(0,o),m=M("bandpass",2600,1.1,a),C(l[0],m)}function F({soft:O=0,type:$="bandpass",f:X,q:ee=.8,to:W=X,v:ae,up:se=.006,len:te,at:xe=0,pan:ue=0}){let le=t.currentTime+xe,Ie=t.createBufferSource(),ce=t.createGain(),we=t.createBiquadFilter();Ie.buffer=l[O],we.type=$,we.Q.value=ee,we.frequency.setValueAtTime(X,le),we.frequency.exponentialRampToValueAtTime(W,le+te),ce.gain.setValueAtTime(0,le),ce.gain.linearRampToValueAtTime(ae,le+se),ce.gain.exponentialRampToValueAtTime(4e-4,le+se+te),Ie.connect(we),we.connect(ce),U(ce,ue),Ie.start(le,er()*4),Ie.stop(le+se+te+.03)}function U(O,$){if(t.createStereoPanner){let X=t.createStereoPanner();X.pan.value=CT(-.7,qf(.7,$)),O.connect(X),X.connect(o)}else O.connect(o)}function Y({f:O,to:$,v:X,len:ee,at:W=0,pan:ae=0}){let se=t.currentTime+W,te=t.createOscillator(),xe=t.createGain();te.frequency.setValueAtTime(O,se),te.frequency.exponentialRampToValueAtTime($,se+ee),xe.gain.setValueAtTime(0,se),xe.gain.linearRampToValueAtTime(X,se+.008),xe.gain.exponentialRampToValueAtTime(4e-4,se+ee),te.connect(xe),U(xe,ae),te.start(se),te.stop(se+ee+.02)}let V=(O,$,X,ee,W,ae)=>{for(let se=0;se<O;se++)F({f:As(ee,W),q:2.2,v:X*As(.35,1),up:.002,len:As(.012,.035),at:er()**1.4*$,pan:ae})},j={grass(O,$){Y({f:105,to:52,v:.16*O,len:.09,pan:$}),F({soft:1,type:"lowpass",f:700,to:240,v:.34*O,len:.11,pan:$}),F({f:As(2100,3e3),to:1500,q:.6,v:.1*O,up:.03,len:.13,at:.02,pan:$})},dry(O,$){j.grass(O*.85,$),V(7,.11,.17*O,2600,5600,$)},water(O,$){F({f:900,to:420,q:.7,v:.34*O,up:.015,len:.24,pan:$}),F({f:3200,to:1800,q:.6,v:.1*O,up:.03,len:.2,pan:$});for(let X=0;X<3;X++){let ee=As(420,900);Y({f:ee,to:ee*1.7,v:.05*O,len:.07,at:.06+er()*.18,pan:$})}},ice(O,$){F({soft:1,f:480,to:300,q:1,v:.7*O,up:.03,len:.17,pan:$}),V(16,.24,.36*O,1300,3400,$),F({f:3400,to:5200,q:1.4,v:.07*O,up:.06,len:.26,at:.04,pan:$})}},k={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-T>1500&&++w>2&&(t.close().catch(()=>{}),t=null),t||(z(),_=performance.now(),w=0),t.state==="running"&&(w=0),T=performance.now();let O=performance.now(),$=t.state==="running"&&O-A>800&&t.currentTime===y;O-A>800&&(A=O,y=t.currentTime),$&&t.suspend().catch(()=>{}),($||t.state!=="running")&&t.resume().catch(()=>{}),N(o.gain,BT,.8)},get fresh(){return performance.now()-_<1500},set(O){if(s=O,O)return k.wake();t&&(N(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(O){t&&(O?t.suspend().catch(()=>{}):k.wake())},frame(O,$,X){if(!t||!s||t.state!=="running")return;n?.step(),g+=O;let ee=$.x*.6,W=$.speed,ae=.5+.3*io(g*.37)+.2*io(g*.83+1.3),se=.5+.5*io(g*.61+2)*io(g*.23);if(N(c.gain,$.wind*(.12+.3*ae*ae)),N(u.frequency,210+260*ae),N(f.gain,(X==="winter"?.012:.03)*$.wind*(.25+se)),N(v.frequency,1700+1500*se),N(h.gain,$.river*.25,.5),$.river&&(N(p.gain,.13+.07*io(g*1.9)*io(g*.7)),(x-=O)<0)){x=er()**2*.5;let le=As(380,1150);Y({f:le,to:le*As(1.3,1.9),v:As(.006,.026),len:As(.04,.11),pan:As(-.6,.6)})}let te=$.fire||0;if(N(E.gain,te*(.2+.06*io(g*5.3)*io(g*1.7)),.25),te>.02&&(S-=O)<0){S=er()**2*.55+.04;let le=er()**3,Ie=$.fireX*.6;F({f:As(1100,3600),q:1.6,v:te*(.1+.4*le),up:.001,len:As(.012,.04),pan:Ie}),le>.35&&V(4,.12,te*.22,1800,5200,Ie)}let xe=$.kind==="ice";N(a.gain,xe?qf(.075,W*.035)+($.spin?.05:0):0,.08),xe&&N(m.frequency,1900+620*W,.1);let ue=$.step();R!==X&&(R=X,d=ue),ue!==d&&(d=ue,(xe?$.push>.12:W>.2)&&j[$.kind](1.5*(xe?.5+.6*qf(1,$.push):.5+.5*qf(1,W/2.4)+er()*.12),ee))}};return k}var qf,CT,er,io,PC,LC,As,BT,Qv=mn(()=>{({min:qf,max:CT,random:er,sin:io,exp:PC,PI:LC}=Math),As=(i,e)=>i+(e-i)*er(),BT=.95});var $v={};Jo($v,{makeCarol:()=>WT,notes:()=>XT});function VT({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],l=r.split("|").map(Kv),c=o.split(" ").map(h=>h.split("+").map(p=>HT[p])),u=0,f=s?Kv(s):[];for(let[h,p]of f)a.push([u,e+h,p,.74]),u+=p;return l.forEach((h,p)=>{let m=u+p*n,v=c[p],d=p===l.length-1,g=0;for(let[x,E]of h)a.push([m+g,e+x,E+(d&&g+E>=n-.5?1:0),g===0?.9:.74]),g+=E;for(let x=0;x<n;x++){let E=v[x]||v[0],S=x===0||v[x]&&v[x]!==v[x-1];d&&x&&!S||a.push(S?[m+x,e-24+E[0],n-x,.46]:[m+x,e-12+E[x%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:l,chords:c,meter:n,list:a.sort((h,p)=>h[0]-p[0]),beats:u+l.length*n+1}}function QT(){let i=[],e=0;for(let[t,n,s]of[[Wv,Xv,0],[Wv,Xv,1],[NT,kT,1]]){let r=e;t.forEach(([o,a],l)=>{let c=l===t.length-1;i.push([r,so+o,a+(c?1:0),l&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let l=e+1+a*3,c=f=>Array.isArray(o[0])?o[f]:o,u=a===n.length-1;i.push([l,so-24+c(0)[0],3,.5]),u?i.push([l+.5,so-12+7,2,.2],[l+1,so-12+12,2,.2]):(i.push([l+1,so-12+c(1)[1],2,.24],[l+2,so-12+c(2)[2],1.5,.24]),s&&i.push([l+.5,so-12+c(0)[2],2,.15],[l+1.5,so-12+c(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function WT(i,e){let t=jv(),n=i.createGain();n.gain.value=FT,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let h=0;h<2;h++){let p=o.getChannelData(h),m=0;for(let v=0;v<r;v++)m+=(Xm()*2-1-m)*.35,p[v]=m*Jv(1-v/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let l=(h,p,m,v)=>{let d=UT(p),g=PT(1,(p-50)/36),x=1.1+1.5*(1-g)+.35*m,E=i.createGain();E.connect(n),E.connect(a);for(let[S,R,_]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-g),.34],[5.42,.05,.09]]){if(d*S>9e3)continue;let A=i.createOscillator(),y=i.createGain();A.frequency.value=d*S,y.gain.setValueAtTime(0,h),y.gain.linearRampToValueAtTime(v*R*.2,h+.004),y.gain.exponentialRampToValueAtTime(8e-5,h+x*_),A.connect(y),y.connect(E),A.start(h),A.stop(h+x*_+.02),S===1&&(A.onended=()=>E.disconnect())}},c=null,u=0,f=0;return{step(){let h=i.currentTime;for(c==null&&(c=h+1.6);;){let{list:p,beats:m,beat:v}=t[u];if(f>=p.length){f=0,c+=m*v+LT,u=(u+1)%t.length;continue}let[d,g,x,E]=p[f],S=d>m-7?(d-m+7)**2*.012:0,R=c+(d+S)*v;if(R>h+.35)return;f++,R>h-.25&&l(Math.max(h,R)+Xm()*.008,g,x,E*(.93+.1*Xm()))}}}}var PT,Xm,Jv,LT,FT,UT,so,Wv,NT,zi,OT,zT,ja,Vc,Zv,Xv,kT,HT,Ym,Yv,qv,GT,Kv,jv,XT,e1=mn(()=>{({min:PT,random:Xm,pow:Jv}=Math),LT=5,FT=.9,UT=i=>440*Jv(2,(i-69)/12),so=74,Wv=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],NT=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],zi=[0,4,7],OT=[2,5,9],zT=[4,7,11],ja=[5,9,12],Vc=[7,11,14],Zv=[9,12,16],Xv=[zi,zi,ja,zi,ja,[zi,ja,Vc],[zi,zi,Vc],zi],kT=[zi,zT,ja,zi,Zv,[zi,ja,Vc],[zi,zi,Vc],zi],HT={I:zi,ii:OT,II:[2,6,9],IV:ja,V:Vc,vi:Zv},Ym="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",Yv="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",qv="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",GT=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${qv} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${qv} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${Ym} -5:.5 | ${Ym} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${Ym}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${Yv} | ${Yv} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],Kv=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));jv=()=>[QT(),...GT.map(VT)];XT=jv});ni();var fc="https://vgkmoxogtehhzrncoaej.supabase.co",dc="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var Vp=3e4,OM=6e4,Ro=!!(fc&&dc),Do=null,pc=()=>{if(Do)return Do;try{Do=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(Do||"")){Do=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",Do)}catch{}}return Do};async function Na(i,e){let t=await fetch(`${fc}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:dc,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var zM=i=>Na("winter_read",{p_path:i}),J0=i=>Na("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:pc()}),Z0=i=>Na("winter_remove",{p_id:i,p_device:pc()}),Qp=(i=null,e=null)=>Na("winter_admin",{p_pass:i,p_ticket:e,p_device:pc()}),j0=()=>Na("winter_visit",{p_device:pc()}),Wp=()=>Na("winter_visits",{p_device:pc()});function $0(i,e,t){let n=!0,s=0,r=!1,o="",a=Vp,l=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await zM(i),f=JSON.stringify(u);a=f===o?Math.min(OM,a*1.4):Vp,n&&f!==o&&(e(u),o=f)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(l,a))}},c=()=>{document.hidden||(a=Vp,l())};return document.addEventListener("visibilitychange",c),l(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",c)}}function ex(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}_f();Of();_f();var{PI:Sb,abs:Mb,cos:mm,exp:Fx,floor:Ux,hypot:hs,max:Nx,min:Ec,random:fs,sin:Am,sqrt:bb,atan2:Sc}=Math,zf=i=>Sc(Am(i),mm(i)),Tb=2.85,Db=220;function Ox({id:i,look:e,home:t,spots:n,pages:s=[],words:r=[],fire:o,tree:a,walk:l,world:c}){let{guests:u,free:f,way:h,scribe:p,here:m}=c,{hear:v}=u,d={x:t[0],z:t[1],a:0,vx:0,vz:0,f:0,d:void 0},g=null,x=[],E=-1,S=1,R=null,_=0,A=0,y=0,T=null,w=0,D=0,M=[],C=0,N=k=>k[Ux(fs()*k.length)],z=()=>{g=null,x=[]},F=k=>{let O=hs(k[0]-d.x,k[1]-d.z)<.15?[]:h([d.x,d.z],k);return O?(x=O,g=x.shift()||null,!0):!1},U=()=>{T?.on&&T.text&&p.end(),T=null,R=null,d.f>5&&(d.f=0),z()},Y={stroll(k){for(let O=0;O<12;O++){let $=Ux(fs()*n.length);if($===E)continue;let X=fs()*Sb*2,ee=bb(fs())*n[$][2],W=[n[$][0]+Am(X)*ee,n[$][1]+mm(X)*ee];if(!(hs(W[0]-d.x,W[1]-d.z)<2.8||hs(W[0]-k.x,W[1]-k.z)<1.3)&&F(W))return E=$,{at:W,stay:1+fs()*2}}},write(k){if(!p?.empty||!r.length)return;let O=r[C%r.length],$=s.filter(ae=>ae[2]>=mc(O)&&hs(ae[0]-k.x,ae[1]-k.z)>2.4),X=N($);if(!X)return;let ee=X[1]-Oa-.42,W=[X[0]-mc(O)/2,ee];if(!(!f(W,[X[0]+mc(O)/2,ee])||!F(W)))return C++,{at:W,text:O,x:X[0],z:X[1],f:6,a:0}},warm(){if(o&&F(o.slice(0,2)))return{at:o,stay:5+fs()*3,f:7,to:[o[2],o[3]]}},gaze(){if(a&&F(a.slice(0,2)))return{at:a,stay:4+fs()*2,f:8,to:[a[2],a[3]]}},deer(){let k=N((c.herd||[]).filter(X=>hs(X.x-t[0],X.z-t[1])<10));if(!k)return;let O=hs(d.x-k.x,d.z-k.z)||1,$=[k.x+(d.x-k.x)/O*1.25,k.z+(d.z-k.z)/O*1.25];if(F($))return{at:$,stay:3.5+fs()*1.5,beast:k,once:5}}};function V(k){M.length||(M=["warm","gaze","deer","write"].sort(()=>fs()-.5));let O=D++===0?"write":D%2?"stroll":M.shift();R=null,T=Y[O](k)||Y.stroll(k)||null,T&&(T.t=0)}function j(k){let O=T;if(O.t+=k,O.on||(O.on=!0,O.text&&(O.long=p.begin(O.text,O.x,O.z),O.far=0),O.once?(d.f=O.once,y=0,setTimeout(()=>{d.f===O.once&&(d.f=0)},700)):O.f&&(d.f=O.f,y=0)),O.to?R=Sc(O.to[0]-d.x,O.to[1]-d.z):O.beast?R=Sc(O.beast.x-d.x,O.beast.z-d.z):O.a!=null&&(R=O.a),!O.text)return O.t>O.stay;if(O.t>.9&&O.far<=O.long+.1&&(O.far+=k*1.25,p.write(O.far)&&(O.far=O.long+9,O.done=O.t)),O.done)return d.f===6&&(p.end(),d.f=0,y=0),O.t>O.done+1.8}return{id:i,get deed(){return T},bump(){U(),_=Tb,w=0,S=1+fs();let k=u.all.find(O=>O.id===i)?.dir??0;d.d=k,d.f=3,d.vx=Am(k)*1.24,d.vz=mm(k)*1.24,y=0},greet(k){_>0||(T?.text&&T.on&&U(),w=6,R=Sc(k.x-d.x,k.z-d.z),d.f=5,setTimeout(()=>{d.f===5&&(d.f=0)},700),y=0)},tick(){let k=performance.now(),O=Ec(.1,(k-A)/1e3),$=m();A||(A=k),A=k;let X=0,ee=0;if(_>0){_-=O;let le=Fx(-O*3.4);X=d.vx*le,ee=d.vz*le,_<=0&&(d.f=0,d.d=void 0)}else{if(w>0)(w-=O)<=0&&(R=null,T?.on&&T.f&&d.f!==T.f&&(d.f=T.f));else if(g){let Ie=g[0]-d.x,ce=g[1]-d.z,we=hs(Ie,ce);if(we<.12||x.length&&we<.5&&f([d.x,d.z],x[0]))g=x.shift()||null;else{let ye=x.length?l:Ec(l,.25+we*1.6),Re=Ie/we,Ee=ce/we,Ve=$.x-d.x,Pe=$.z-d.z,it=Ve*Re+Pe*Ee,rt=Ve*Ee-Pe*Re;if(it>0&&it<1.8&&Mb(rt)<.85){let Et=(rt>0?-1:1)*.9,K=hs(1,Et),nn=Re;Re=(Re+Ee*Et)/K,Ee=(Ee-nn*Et)/K}X=Re*ye,ee=Ee*ye}}else if(T){if(!T.on&&hs(T.at[0]-d.x,T.at[1]-d.z)>.4)U();else if(j(O))U(),S=.4+fs()*1.2;else if(T.text&&p.pen){let Ie=p.pen[0]-.12-d.x;X=Nx(-.5,Ec(.5,Ie*1.6)),ee=(T.at[1]-d.z)*1.5}}else(S-=O)<0&&(V($),S=1+fs()*1.5);let le=1-Fx(-O*6);X=d.vx+(X-d.vx)*le,ee=d.vz+(ee-d.vz)*le}let W=d.x+X*O,ae=d.z+ee*O,se=W-$.x,te=ae-$.z,xe=hs(se,te);if(xe<Di){let le=u.all.find(Ie=>Ie.id===i);if($.f||!le||!u.ready(le)){let Ie=Di/Nx(xe,.01);W=$.x+se*Ie,ae=$.z+te*Ie,g&&hs(W-d.x,ae-d.z)<.3*O&&z()}}!f([d.x,d.z],[W,ae])&&f([d.x,d.z],[d.x,d.z])&&(W=d.x,ae=d.z,X=ee=0,z()),d.x=W,d.z=ae,d.vx=X,d.vz=ee;let ue=hs(X,ee);_<=0&&(R!=null?d.a=zf(d.a+zf(R-d.a)*Ec(1,O*5)):ue>.1&&(d.a=zf(d.a+zf(Sc(X,ee)-d.a)*Ec(1,O*7)))),k-y>(ue>.05||d.f||R!=null||!y?Db:1500)&&(y=k,v({id:i,look:e,t:k/1e3,x:d.x,z:d.z,a:d.a,vx:ue>.05?X:0,vz:ue>.05?ee:0,f:d.f,d:d.d}))}}}Of();wc();var zR=Nf+1,Rb=2,zx=3e4,Cb=7e4,Bb=6e5,kx=3e5,Ib=(i,e)=>e<5?Math.max(220,i*i*25):Math.max(400,i*i*30)*(e>16?3:1),Pb=new Set(Kr.map(i=>i[0])),Lo=(i,e)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=e,Fo=(i,e)=>+i.toFixed(e);function Hx({look:i,state:e,hear:t,leave:n,clear:s,bumped:r,field:o,nearest:a}){let l=[...crypto.getRandomValues(new Uint8Array(4))].map(k=>k.toString(16).padStart(2,"0")).join(""),c=new Map,u="everyone",f=0,h=null,p=!1,m=0,v=0,d=0,g=0,x=0,E=0,S=0,R=null,_=performance.now(),A=!1,y=!0,T=0,w=!1,D=!1,M=()=>`realtime:winter-walk-${u}-${f}`,C=(k,O,$=M())=>{h?.readyState===1&&h.send(JSON.stringify({topic:$,event:k,payload:O,ref:String(++m),join_ref:"1"}))};function N(k){let O=e();!O||!p||(R=O,S=performance.now(),C("broadcast",{type:"broadcast",event:"p",payload:{i:l,l:i,t:Fo(S/1e3,2),x:Fo(O.x,2),z:Fo(O.z,2),a:Fo(O.a,2),u:Fo(O.vx,2),w:Fo(O.vz,2),f:O.f,...O.f===3&&O.d!=null&&{d:Fo(O.d,2)},...k}}))}function z(k){if(!k||typeof k!="object"||typeof k.i!="string"||!/^[a-f0-9]{8}$/.test(k.i)||k.i===l)return;if(k.q===1){w&&(D=!0);return}if(k.b===1){c.delete(k.i)&&n(k.i);return}if(!Pb.has(k.l)||!Lo(k.t,1e8)||!Lo(k.x,o.x+.5)||!Lo(k.z,o.z+.5)||!Lo(k.a,7)||!Lo(k.u,12)||!Lo(k.w,12)||![0,1,2,3,4,5].includes(k.f)||k.d!==void 0&&!Lo(k.d,3.2))return;let O=performance.now(),$=c.get(k.i);if(!$&&c.size>=Nf){k.h===1&&l<[...c.keys()].sort()[0]&&O-T>1e3&&(T=O,C("broadcast",{type:"broadcast",event:"p",payload:{i:l,q:1}}));return}if($){if($.room=Math.min(6,$.room+(O-$.at)/180)-1,$.room<0){$.room=0;return}$.at=O}else c.set(k.i,{at:O,room:5});t({id:k.i,look:k.l,t:k.t,x:k.x,z:k.z,a:k.a,vx:k.u,vz:k.w,f:k.f,d:k.d}),k.f===3&&k.o===l&&r(k.i,k.d,k.i<l),k.h===1&&!E&&(E=setTimeout(()=>{E=0,N()},100+Math.random()*500))}function F(){for(let k of c.keys())n(k);c.clear(),s()}function U(k){clearTimeout(d),clearInterval(g),clearTimeout(x),clearTimeout(E),E=0;let O=h;if(h=null,O){if(O.onclose=O.onmessage=O.onerror=O.onopen=null,p&&!k&&O.readyState===1)try{O.send(JSON.stringify({topic:M(),event:"broadcast",payload:{type:"broadcast",event:"p",payload:{i:l,b:1}},ref:String(++m),join_ref:"1"}))}catch{}try{O.close()}catch{}}p=!1,F()}function Y(k){U(!0),!(A||!y)&&(d=setTimeout(V,k??Math.min(kx,2e3*2**v++)*(.7+Math.random()*.6)))}function V(){if(h||A||!y||document.hidden)return;try{h=new WebSocket(`${fc.replace("http","ws")}/realtime/v1/websocket?apikey=${dc}&vsn=1.0.0`)}catch{return Y()}x=setTimeout(Y,12e3);let k=!0;h.onopen=()=>C("phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}}),h.onclose=h.onerror=()=>Y(),h.onmessage=O=>{if(k=!0,typeof O.data!="string"||O.data.length>1e3)return;let $;try{$=JSON.parse(O.data)}catch{return}if($?.topic===M())if($.event==="broadcast")p&&$.payload?.event==="p"&&z($.payload.payload);else if($.event==="phx_reply"&&!p&&$.ref==="1"){if($.payload?.status!=="ok")return Y();clearTimeout(x),p=w=!0,D=!1,N({h:1}),x=setTimeout(()=>{v=0,w=!1,D&&(f+1<Rb?(f++,Y(100)):(f=0,Y(kx)))},1800)}else($.event==="phx_error"||$.event==="phx_close")&&Y()},m=0,g=setInterval(()=>{if(!k)return Y();k=!1,C("heartbeat",{},"phoenix")},25e3)}let j=()=>{_=performance.now(),y||(y=!0,V())};for(let k of["pointerdown","keydown"])addEventListener(k,j,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?U():(v=0,V())}),addEventListener("pagehide",()=>U()),addEventListener("pageshow",k=>{k.persisted&&V()}),V(),{id:l,move(k){k!==u&&(U(),u=k,f=0,v=0,V())},bump(k){c.has(k)&&N({o:k})},stop(){A=!0,U()},tick(){if(!p)return;let k=performance.now();for(let[ae,se]of c)k-se.at>Cb&&(c.delete(ae),n(ae));if(k-_>Bb){y=!1,U();return}let O=e();if(!O||!R||!c.size&&k-S<zx)return;let $=Math.hypot(O.vx,O.vz)>.12,X=Math.hypot(R.vx,R.vz)>.12,ee=Ib(c.size+1,a?.()??9),W=$&&X&&Math.abs(Math.atan2(O.vx*R.vz-O.vz*R.vx,O.vx*R.vx+O.vz*R.vz))>.5;(k-S>($?ee:zx)||k-S>ee*.45&&($!==X||W||O.f!==R.f))&&N()}}}wc();var qT=location.origin+location.pathname,r1="hello",tr="everyone",o1=40,Jf=200,ze=i=>document.getElementById(i),Ln=ze("view"),lA=ze("lamps"),Er={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},a1=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},l1={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},ed=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,Jf),t1=0,xi=i=>{let e=ze("toast");e.textContent=i,e.classList.add("show"),clearTimeout(t1),t1=setTimeout(()=>e.classList.remove("show"),2600)},c1=i=>Yc.has(i.id)?"익명 (나)":"익명",u1={lamp:"등불",gift:"선물 상자"},KT=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,il=i=>{sl();let e=ze(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},sl=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||i.id==="shot"&&e.target===i.firstElementChild||e.target.closest("[data-close]"))&&sl()}));addEventListener("keydown",i=>{i.key==="Escape"&&(sl(),nr(),mA())});var Kn=null,qm=!0,Sn={id:tr,name:""},Zf=!1,hi=[],Yc=new Set(Er.get("mine",[])),$m=()=>Er.get("myPath",null),cA=()=>Er.get("local",[]),Ho=null,Dn=null,Go=new Map;function td(){let i=Sn.id!==tr;ze("title").hidden=!i,document.body.classList.toggle("named",i),ze("name").textContent=i?Sn.name+"의 겨울 길":"";let e=hi.length;ze("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=ze("ask"),n=Sn.id===tr?Zf:$m()?.id!==Sn.id;t.classList.toggle("show",n&&!hi.some(s=>Yc.has(s.id))),ze("askText").textContent=Sn.id===tr?"친구가 소원을 남겨 달래요.":(Sn.name==="친구"?"친구가":Sn.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function uA(){let i=new Set(hi.slice(-o1).map(e=>e.id));for(let[e,t]of Go)i.has(e)||(t.remove(),Go.delete(e));for(let e of hi){if(!i.has(e.id)||Go.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(u1[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),h1(e)}),lA.append(t),Go.set(e.id,t)}td(),hA(),jf()}function hA(){Kn?.world?.()?.show(hi.slice(-o1))}var an=new G;function jf(){let i=Kn?.world?.();if(!i)return;v2(i),x2(i);let e=i.camera,t=Ln.clientWidth,n=Ln.clientHeight;for(let s of i.wishes){let r=Go.get(s.id);if(!r)continue;an.set(s.x,s.y+.24+s.up,s.z).project(e);let o=an.z>1||Math.abs(an.x)>1.05||Math.abs(an.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(an.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));an.set(s.x,s.y+.24+s.up,s.z).project(e);let l=`translate(${((an.x+1)/2*t).toFixed(1)}px,${((1-an.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==l&&(r.style.transform=r.at=l)}}function h1(i){ze("cardWho").textContent=c1(i),ze("cardText").textContent=i.text,ze("cardWhen").textContent=a1(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),$f=i,qc=0,A1(),ze("card").classList.add("show"),Kn?.world?.()?.mark(i.id)}var nr=()=>ze("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||nr()},!0);var f1,JT=new Promise(i=>{f1=i}),Km=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),ZT=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function Jm(i){i&&(i.shut=!0,await Promise.all([Km(JT,2500),Km(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),Km(ZT(12),3e3)]),i.shut=!1),self.lift?.()}var Zm=null,tl=[];function jT(){Zm?.(),Zm=null,hi=[];for(let n of Go.values())n.remove();Go.clear();let i=n=>{tl=tl.filter(r=>performance.now()-r.since<15e3);let s=[...cA(),...tl].filter(r=>r.path===Sn.id);hi=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),uA(),f1()};if(!Ro){i([]);return}ze("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:Sn.id,text:ed(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;Zm=$0(Sn.id,n=>{t=!0,n.name&&(Sn.name=n.name),i(e(n.wishes))},()=>{t||(i([]),ze("tally").textContent="불빛을 아직 불러오지 못했어요")})}function d1(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:tr;if(Zf=i===r1,Sn={id:e,name:""},e!==tr){let t=$m()?.id===e?$m().name:null;Sn.name=t||"친구"}td(),jT(),el?.move(Sn.id)}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?x1(i):d1(i)});var ri=ze("wishText");ri.maxLength=Jf;var fA=()=>{ze("wishCount").textContent=ri.value.length+" / "+Jf,ze("wishCount").classList.toggle("near",ri.value.length>=Jf-20),ze("send").setAttribute("aria-disabled",!ed(ri.value))};ri.addEventListener("input",fA);var $a=window.visualViewport,dA=()=>{if(!$a||$a.scale>1.01)return;let i=ze("write").style;i.setProperty("--top",$a.offsetTop+"px"),i.setProperty("--tall",$a.height+"px"),i.setProperty("--full",innerHeight+"px")};$a?.addEventListener("resize",dA);$a?.addEventListener("scroll",dA);ze("leave").addEventListener("click",()=>{nr(),ze("writeSub").textContent=Ro?Sn.id===tr?"이름 없이 남아요.":(Sn.name==="친구"?"친구의":Sn.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",ze("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",fA(),dA(),il("write"),Ro||xi("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>ri.focus({preventScroll:!0}),300)});ze("askGo").addEventListener("click",()=>ze("leave").click());var p1=()=>{Zf&&(Zf=!1,td())};ze("leave").addEventListener("click",p1);Ln.addEventListener("pointerdown",p1);var Bi=null;function nl(){let i=ed(ri.value);!i||!ze("write").classList.contains("show")||(Kn?.world?.()?.take(),Bi={text:i,kind:Math.random()<.5?"lamp":"gift"},sl(),ri.blur(),ze("hint").classList.add("show"),ze("bar").style.visibility="hidden")}var $T=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),eA=!1,m1=0,pA="";ri.addEventListener("keydown",i=>{pA=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),nl()):$T(ri.value.slice(0,ri.selectionEnd))&&(i.isComposing?eA=!0:setTimeout(nl)))});ri.addEventListener("compositionend",()=>{eA&&setTimeout(nl),eA=!1});ri.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(nl))});addEventListener("pointerdown",()=>{m1=performance.now(),pA=""},!0);ri.addEventListener("blur",()=>{performance.now()-m1>600&&pA!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&nl()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,l=e()*6,c=0;return Array.from({length:r},(u,f)=>(c=e()<.05?1.6+e()*1.8:c*.45,[f/r*100,1.7+.8*Math.sin(f*o+a)+.5*Math.sin(f*o*2.7+l)+e()*1.1+c,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([l,c,u])=>{let f=(c+u*r).toFixed(2)+"px",h=`calc(100% - ${f})`,p=l.toFixed(2)+"%",m=(100-l).toFixed(2)+"%";return[`${p} ${f}`,`${h} ${p}`,`${m} ${h}`,`${f} ${m}`][a]}).join()).join()+")";ze("paper").style.setProperty("--torn",s(0)),ze("paper").style.setProperty("--face",s(1))}ze("send").addEventListener("mousedown",i=>i.preventDefault());ze("send").addEventListener("click",()=>ed(ri.value)?nl():ri.focus({preventScroll:!0}));ze("write").firstElementChild.addEventListener("click",i=>{i.target!==ri&&i.target!==ze("send")&&ri.focus({preventScroll:!0})});function mA(){Bi&&Kn?.world?.()?.cancel(),Bi=null,ze("hint").classList.remove("show"),ze("bar").style.visibility=""}ze("unhint").addEventListener("click",mA);function e2(i){if(!Bi)return;let e=Kn?.world?.();if(!e)return;Bi.at=performance.now(),ze("hint").classList.remove("show");let t=Ln.getBoundingClientRect(),n=new wo;n.setFromCamera(new ve((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Bi.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function t2(){if(!Bi?.at)return;let i=Kn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Bi.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Bi.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Bi.tapped[1]))],r={path:Sn.id,text:Bi.text,kind:Bi.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};mA(),n2(r)}async function n2(i){let e=null,t="";if(Ro)try{e=await J0(i)}catch(s){t=l1[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){Kn?.world?.()?.undo(),hA(),xi(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};Yc.add(n.id),Er.set("mine",[...Yc].slice(-200)),ri.value="",fA(),e||Er.set("local",[...cA(),n].slice(-60)),e&&tl.push({...n,since:performance.now()}),n.path===Sn.id&&!hi.some(s=>s.id===n.id)&&(hi.push(n),uA()),xi(e?(u1[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),td()}var $f=null,qc=0,tA=!1;function A1(){ze("cardDo").hidden=!tA&&($f.local||Yc.has($f.id)),ze("cardDo").textContent=tA?qc?"정말 지우기":"지우기":qc?"신고 보내기":"신고"}ze("cardDo").addEventListener("click",async()=>{let i=$f;if(!i)return;if(!qc){qc=1,A1();return}nr();let e="removed";if(!i.local)try{e=await Z0(i.id)}catch(t){xi(l1[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){xi("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&Er.set("local",cA().filter(t=>t.id!==i.id)),tl=tl.filter(t=>t.id!==i.id),hi=hi.filter(t=>t.id!==i.id),uA(),xi("지웠어요")});var ro=null,g1=i=>{tA=i,Er.set("admin",i)};Er.get("admin",!1)&&Ro&&Qp().then(i=>g1(i==="ok")).catch(()=>{});function x1(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(ro=e[1]||null,history.replaceState(null,"",location.pathname+location.search),ze("adminSub").textContent=ro?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",ze("adminPass").autocomplete=ro?"new-password":"current-password",ze("adminPass").value="",nA(null),il("admin"),!ro&&Er.get("admin",!1)&&Wp().then(t=>{t&&!ro&&nA(t)}).catch(()=>{}))}function nA(i){ze("adminForm").hidden=!!i,ze("visits").hidden=!i,i&&(ze("adminSub").textContent="이 기기에서 소원을 지울 수 있어요.",ze("visitToday").textContent=i.today.toLocaleString("ko-KR")+"명",ze("visitAll").textContent=i.all.toLocaleString("ko-KR")+"명")}if(Ro&&!navigator.webdriver&&new URLSearchParams(location.search).get("count")!=="0"){let i=()=>{document.hidden||(document.removeEventListener("visibilitychange",i),setTimeout(()=>j0().catch(()=>{}),3e3))};document.addEventListener("visibilitychange",i),i()}ze("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=ze("adminPass").value,t=ze("adminGo");if(e.length<8){xi("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{if(await Qp(e,ro)==="ok"){g1(!0),ro=null,ze("adminPass").value="",ze("adminPass").blur();let s=await Wp().catch(()=>null);s?nA(s):(sl(),xi("이제 이 기기에서 소원을 지울 수 있어요"))}else xi(ro?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){xi(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var iA=null,wr=null,n1=parseFloat(new URLSearchParams(location.search).get("hour")),jm=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function AA(i,e=!1){if(i===wr&&i==null)return;wr=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;iA?.holdHour(i,e||t),t&&Kn?.world?.()?.draw(.03),v1()}function v1(){let i=new Date,e=wr??i.getHours()+i.getMinutes()/60;ze("timeNow").textContent=wr==null?`실제 시간 ${jm(e)}`:jm(e),ze("timeBar").value=e,ze("timeBar").setAttribute("aria-valuetext",jm(e)),ze("timeBtn").classList.toggle("set",wr!=null);for(let t of ze("times").children)t.setAttribute("aria-pressed",String(t.value===""?wr==null:wr===+t.value))}ze("timeBtn").addEventListener("click",()=>{nr(),il("time"),v1()});ze("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&AA(e.value===""?null:+e.value)});ze("timeBar").addEventListener("input",i=>AA(+i.target.value,!0));isFinite(n1)&&AA(n1,!0);ze("seeBtn").addEventListener("click",()=>{nr();let i=ze("seeList");if(i.textContent="",ze("seeH").textContent=Sn.id===tr?"남겨진 소원":Sn.name+"님의 길에 남겨진 소원",ze("seeSub").textContent=(hi.length?`불빛 ${hi.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!hi.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(ze("tally").textContent)?ze("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...hi].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=KT(e.kind),s.textContent=e.text,r.textContent=c1(e)+" · "+a1(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{sl(),h1(e)})}il("see")});var sA=qT+"#"+r1,y1="겨울 들판에 소원 하나 남겨 줘";ze("askBtn").addEventListener("click",async()=>{if(nr(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:y1,url:sA});return}catch(i){if(i?.name==="AbortError")return}ze("linkText").value=sA,il("share")});ze("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(y1+`
`+sA),xi("메시지와 링크를 복사했어요")}catch{let i=ze("linkText");i.focus(),i.select(),xi("링크를 길게 눌러 복사해 주세요")}});var Xc=null,Wc="";async function i2(){let i=Kn?.world?.();if(!i){xi("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(r=>t.drawImage(r,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(Sn.id===tr?"두고 가는 저녁":ze("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(hi.length?`불빛 ${hi.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",Sn.id!==tr&&t.fillText("두고 가는 저녁",540,1830),Xc=await new Promise(r=>e.toBlob(r,"image/png")),Wc&&URL.revokeObjectURL(Wc),Wc=Xc?URL.createObjectURL(Xc):e.toDataURL("image/png");let s=ze("shotImg");s.src=Wc,await s.decode?.().catch(()=>{}),il("shot"),s2(s)}function s2(i){if(matchMedia("(prefers-reduced-motion: reduce)").matches||!i.animate)return;let e=i.getBoundingClientRect(),t=innerWidth,n=innerHeight,s=t<n?Math.max(t/e.width,n/e.height):n/e.height,r=`translate(${t/2-e.left-e.width/2}px,${n/2-e.top-e.height/2}px) scale(${s})`,o=1050;i.animate([{transform:r,borderRadius:"0px"},{transform:r,borderRadius:"0px",offset:.36,easing:"cubic-bezier(.3,.7,.2,1)"},{transform:"none",borderRadius:"14px"}],{duration:o}),ze("flash").animate([{opacity:0},{opacity:.85,offset:.18,easing:"ease-out"},{opacity:0}],{duration:520});for(let l of ze("shot").querySelectorAll(".sub,.row"))l.animate([{opacity:0,transform:"translateY(10px)"},{opacity:0,transform:"translateY(10px)",offset:.62},{opacity:1,transform:"none"}],{duration:o+150,easing:"ease-out"})}ze("shotBtn").addEventListener("click",()=>{nr(),i2().catch(i=>{console.error(i),xi("장면을 담지 못했어요")})});ze("saveShot").addEventListener("click",async()=>{if(!Xc)return;let i="두고가는저녁_겨울길.png",e=new File([Xc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=Wc,t.download=i,t.click()});var i1="",r2=i=>{let e=i.glass.toFixed(2);e!==i1&&document.documentElement.style.setProperty("--glass",i1=e)},o2=ex(),a2=!1,el=null,l2=[.7,.8],c2="explorer",u2=[[.2,.7,1],[-5.4,.2,1],[2.2,-4.6,1],[3,-2.2,.8],[-9.4,1,.8],[-5.4,4.2,1.4],[-2.2,2.7,.9]],h2=new Date().getFullYear()+(new Date().getMonth()>5?1:0),f2=["Merry Xmas",String(h2),"Be happy","♥"],d2=[.05,-.35,-1.3,-.75],p2=[-2.6,-3.7,-6,-4.7];function m2(i){let e=matchMedia("(prefers-reduced-motion: reduce)").matches;if(i&&!Ho){Ho=Ox({id:"dailywook",look:c2,home:l2,spots:u2,pages:Kp,words:f2,fire:d2,tree:p2,walk:1.15,world:i}),Ho.tick();let n=i.guests.all.find(s=>s.npc);e&&n&&(n.show=1),Dn=document.createElement("button"),Dn.id="plate",Dn.type="button",Dn.innerHTML='<b aria-live="polite">dailywook</b>',Dn.addEventListener("click",_1),lA.append(Dn),i.onBump=s=>{s===Ho.id?Ho.bump():el?.bump(s)}}if(!a2||el||!i||e)return;i.scatter();let t=i.guests;el=Hx({look:Uf()[0],field:i.field,hear:t.hear,leave:t.leave,clear:t.clear,bumped:i.bumped,state:()=>{let n=i.here();return n.vx*=1.2,n.vz*=1.2,n},nearest:()=>t.nearest(i.here())}),el.move(Sn.id)}var A2=["Merry Christmas!","Happy New Year!","You did great this year.","Thank you for this year.","Be happy, always.","May your new year be warm.","Good things are coming.","See you next year!"],Qc=[],s1="",rA=0;function _1(){Dn&&(nr(),Qc.length||(Qc=A2.map(i=>[Math.random(),i]).sort((i,e)=>i[0]-e[0]).map(i=>i[1]),Qc.at(-1)===s1&&Qc.reverse()),!Dn.sore&&(oA(s1=Qc.pop()),clearTimeout(rA),rA=setTimeout(()=>oA("dailywook"),5500),Ho.greet(Kn.world().camera.position)))}function oA(i){let e=Dn.firstChild;e.textContent=i,Dn.classList.toggle("says",i!=="dailywook"),e.style.animation="none",e.offsetWidth,e.style.animation="",Dn.wide=Dn.offsetWidth,jf()}function g2(i,e){let t=e?.guests.all.find(p=>p.npc);if(!t)return!1;let n=Ln.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top,o=()=>(an.project(e.camera),[(an.x+1)/2*n.width,(1-an.y)/2*n.height]);an.set(t.x,t.y,t.z);let a=o();e.guests.above(t,an);let l=o(),c=l[0]-a[0],u=l[1]-a[1],f=c*c+u*u||1,h=Math.max(0,Math.min(1,((s-a[0])*c+(r-a[1])*u)/f));return Math.hypot(a[0]+c*h-s,a[1]+u*h-r)<Math.max(20,Math.sqrt(f)*.24)}var aA=i=>i.fall>.3&&i.fall<2.3,Kf=new Map;function x2(i){for(let e of[i.me,...i.guests.all])if(!e.npc&&aA(e)&&!Kf.has(e)){let t=document.createElement("p");t.className="ouch",t.setAttribute("aria-hidden","true"),t.innerHTML="<b>아야!</b>",lA.append(t),Kf.set(e,t)}for(let[e,t]of Kf){if(!aA(e)||e.leaving){t.remove(),Kf.delete(e);continue}e===i.me?i.crown(an):i.guests.above(e,an),w1(t,i,e),an.project(i.camera),t.hidden=an.z>1||Math.abs(an.x)>1.1||Math.abs(an.y)>1.1,t.style.transform=`translate(${((an.x+1)/2*Ln.clientWidth).toFixed(1)}px,${((1-an.y)/2*Ln.clientHeight).toFixed(1)}px) translate(-50%,-100%) rotate(${e===i.me?3:-3}deg)`}}function w1(i,e,t){let n=Math.round(e.haze(t)*10)/10,s=n<.15?"":`blur(${n}px)`;i.mist!==s&&(i.style.filter=i.mist=s)}function v2(i){let e=i.guests.all.find(h=>h.npc);if(!Dn||!e)return;let t=aA(e);t!==Dn.sore&&(Dn.sore=t,clearTimeout(rA),oA(t?"아야!":"dailywook"));let n=i.camera,s=Ln.clientWidth,r=Ln.clientHeight;i.guests.above(e,an);let o=n.position.distanceTo(an);w1(Dn,i,e),an.project(n);let a=an.z>1||Math.abs(an.x)>1.2||Math.abs(an.y)>1.2;if(Dn.hidden!==a&&(Dn.hidden=a),a)return;let l=Math.min(1.4,.85+r/(2*o*Math.tan(n.fov*Math.PI/360))/250),c=(Dn.wide||0)*l/2+8,u=(an.x+1)/2*s;Dn.classList.contains("says")&&Math.abs(an.x)<1.05&&(u=Math.max(c,Math.min(s-c,u)));let f=`translate(${u.toFixed(1)}px,${((1-an.y)/2*r).toFixed(1)}px) translate(-50%,-100%) rotate(-2deg) scale(${l.toFixed(2)})`;Dn.at!==f&&(Dn.style.transform=Dn.at=f)}var y2=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=ze("leave").getBoundingClientRect(),o=Ln.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),l=document.documentElement,c=l.classList.contains("band")?.6:0,u=c?l.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],f=0;for(let h=0;h<64;h+=4){let p=m=>i((a[h+m]*(1-c)+(u[m]||0)*c)*.7+76.5);f+=(.2126*p(0)+.7152*p(1)+.0722*p(2))/16}ze("leave").classList.toggle("day",f>(ze("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(Gv(),Hv)),Promise.resolve().then(()=>(Qv(),Vv)),Promise.resolve().then(()=>(e1(),$v)),Promise.resolve().then(()=>(ka(),cx))]),s=e(t);iA=n,wr!=null&&iA.holdHour(wr,!0),Kn=i(Ln,{seasons:["winter"],first:"winter",onFrame:(x,E,S,R)=>{qm=!0,s?.frame(x,E.ear,S),r2(R),o2.frame(R.hour),el?.tick(),Ho?.tick(),y2(Kn?.world?.())},onReady:x=>{if(x){Ln.remove(),Jm();return}Ln.classList.add("on"),m2(Kn.world()),hA(),jf(),Jm(Kn.world())}});let r=ze("sound");if(!s)r.remove();else{let x=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}x();for(let E of["touchend","pointerup","click","keydown"])addEventListener(E,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),x();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}xi(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&xi(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,l=0,c=null,u=0,f=0,h=()=>Kn.world?.()?.cam,p=(x,E,S=0)=>Kn.look(S-x*.0062,E*.005,1);for(let x of[Ln,ze("lamps")])x.addEventListener("pointerdown",E=>{if(o.set(E.pointerId,[E.clientX,E.clientY]),x===Ln)try{Ln.setPointerCapture(E.pointerId)}catch{}o.size===1?(a=[E.clientX,E.clientY],l=0,u=performance.now()):(l=2,c=null)});addEventListener("pointermove",x=>{let E=o.get(x.pointerId);if(!E)return;let S=[x.clientX,x.clientY],R=h();if(o.set(x.pointerId,S),!R)return;if(o.size>=2){let[T,w]=[...o.values()],D=(T[0]+w[0])/2,M=(T[1]+w[1])/2,C=Math.max(1,Math.hypot(T[0]-w[0],T[1]-w[1])),N=Math.atan2(w[1]-T[1],w[0]-T[0]);if(!c){c={x:D,y:M,gap:C,lean:N,x0:D,y0:M,gap0:C,spun:0,turning:!1,pinching:!1};return}let z=Math.atan2(Math.sin(N-c.lean),Math.cos(N-c.lean));c.spun+=z,!c.turning&&(Math.hypot(D-c.x0,M-c.y0)>12||Math.abs(c.spun)>.14)?c.turning=!0:c.turning&&p(D-c.x,M-c.y,z),!c.pinching&&Math.abs(Math.log(C/c.gap0))>.09?c.pinching=!0:c.pinching&&R.zoom(C/c.gap,D,M),Object.assign(c,{x:D,y:M,gap:C,lean:N});return}if(l===2)return;let _=!l;if(_&&Math.hypot(S[0]-a[0],S[1]-a[1])<=6)return;l=1;let[A,y]=_?[S[0]-a[0],S[1]-a[1]]:[S[0]-E[0],S[1]-E[1]];x.buttons&2?p(A,y):R.pan(A,y)});let m=x=>{o.has(x.pointerId)&&(f=performance.now(),o.delete(x.pointerId),o.size<2&&(c=null),!o.size&&l&&(l=performance.now()))};addEventListener("pointerup",m),addEventListener("pointercancel",m),Ln.addEventListener("contextmenu",x=>x.preventDefault()),Ln.addEventListener("wheel",x=>{x.preventDefault(),h()?.zoom(Math.exp(-x.deltaY*(x.ctrlKey?.01:.0015)),x.clientX,x.clientY)},{passive:!1});let v=()=>l>2&&performance.now()-l<400;ze("lamps").addEventListener("click",x=>{v()&&(x.stopPropagation(),x.preventDefault())},!0),Ln.addEventListener("click",x=>{if(v()||f-u>450&&x.pointerType!=="mouse")return;nr();let E=Kn.world?.();if(!Bi&&g2(x,E)){_1();return}E&&(E.drop=Bi?Bi.kind:!1),e2(x),Kn.tap(x)}),Ln.addEventListener("keydown",x=>Kn.key(x)),Ln.addEventListener("webglcontextlost",()=>{let x=()=>{if(!(document.hidden||self.writing())){clearInterval(E);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},E=setInterval(x,1e3)});let d=matchMedia("(prefers-reduced-motion: reduce)"),g=()=>{requestAnimationFrame(g),!(!qm&&!d.matches)&&(qm=!1,jf(),t2())};requestAnimationFrame(g)}catch(i){console.error(i),Ln.remove(),Jm()}})();d1(location.hash.slice(1));x1(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
