var f1=Object.defineProperty;var vn=(i,e)=>()=>(i&&(e=i(i=0)),e);var Wo=(i,e)=>{for(var t in e)f1(i,t,{get:e[t],enumerable:!0})};function d1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function m1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wg(){let i=Tl("canvas");return i.style.display="block",i}function Dl(...i){let e="THREE."+i.shift();da?da("log",e,...i):console.log(e,...i)}function Xg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function At(...i){i=Xg(i);let e="THREE."+i.shift();if(da)da("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Xg(i);let e="THREE."+i.shift();if(da)da("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bs(...i){let e=i.join(" ");e in MA||(MA[e]=!0,At(...i))}function Yg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function A1(i,e){return(i%e+e)%e}function rd(i,e,t){return(1-t)*i+t*e}function ef(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function g1(){let i={enabled:!0,workingColorSpace:Ml,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pr?bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ml]:{primaries:e,whitePoint:n,transfer:bl,toXYZ:TA,fromXYZ:DA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:TA,fromXYZ:DA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),i}function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ld(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}function dd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function _d(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lo.fromArray(i,r);let a=s.x*Math.abs(lo.x)+s.y*Math.abs(lo.y)+s.z*Math.abs(lo.z),l=e.dot(lo),c=t.dot(lo),u=n.dot(lo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function NA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function au(i,e,t,n,s,r){ra.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ml.x=r*ra.x-s*ra.y,ml.y=s*ra.x+r*ra.y):ml.copy(ra),i.copy(e),i.x+=ml.x,i.y+=ml.y,i.applyMatrix4(jg)}function L1(i,e,t,n,s,r,o,a){let l;if(e.side===Si?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hr,a),l===null)return null;xu.copy(a),xu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xu);return c<t.near||c>t.far?null:{distance:c,point:xu.clone(),object:i}}function vu(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,hu),i.getVertexAttribute("position",l,fu),i.getVertexAttribute("position",c,du);let u=L1(i,e,t,n,hu,fu,du,WA);if(u){let h=new H;ga.getBarycoord(WA,hu,fu,du,h),s&&(i.getVertexAttribute("uv",a,pu),i.getVertexAttribute("uv",l,mu),i.getVertexAttribute("uv",c,Au),u.uv=new xe().addScaledVector(pu,h.x).addScaledVector(mu,h.y).addScaledVector(Au,h.z)),r&&(i.getVertexAttribute("uv1",a,pu),i.getVertexAttribute("uv1",l,mu),i.getVertexAttribute("uv1",c,Au),u.uv1=new xe().addScaledVector(pu,h.x).addScaledVector(mu,h.y).addScaledVector(Au,h.z)),o&&(i.getVertexAttribute("normal",a,GA),i.getVertexAttribute("normal",l,VA),i.getVertexAttribute("normal",c,QA),u.normal=new H().addScaledVector(GA,h.x).addScaledVector(VA,h.y).addScaledVector(QA,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};ga.getNormal(hu,fu,du,f.normal),u.face=f,u.barycoord=h}return u}function Ap(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function ng(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function O1(i,e){let t=1-i;return t*t*e}function z1(i,e){return 2*(1-i)*i*e}function k1(i,e){return i*i*e}function wl(i,e,t,n){return O1(i,e)+z1(i,t)+k1(i,n)}function H1(i,e){let t=1-i;return t*t*t*e}function G1(i,e){let t=1-i;return 3*t*t*i*e}function V1(i,e){return 3*(1-i)*i*i*e}function Q1(i,e){return i*i*i*e}function El(i,e,t,n,s){return H1(i,e)+G1(i,t)+V1(i,n)+Q1(i,s)}function W1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$g(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=J1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Vl(r,o,t,a,l,c,0),o}function $g(i,e,t,n,s){let r;if(s===ay(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ig(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ig(o/n|0,i[o],i[o+1],r);return r&&wa(r,r.next)&&(Wl(r),r=r.next),r}function po(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||bn(t.prev,t,t.next)===0)){if(Wl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ty(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Y1(i,n,s,r):X1(i)){e.push(l.i,i.i,c.i),Wl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=q1(po(i),e),Vl(i,e,t,n,s,r,2)):o===2&&K1(i,e,t,n,s,r):Vl(po(i),e,t,n,s,r,1);break}}}function X1(i){let e=i.prev,t=i,n=i.next;if(bn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&_l(s,a,r,l,o,c,p.x,p.y)&&bn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Y1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),v=Math.max(a,l,c),A=Math.max(u,h,f),g=zd(d,p,e,t,n),x=zd(v,A,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=g&&S&&S.z<=x;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=A&&E!==s&&E!==o&&_l(a,u,l,h,c,f,E.x,E.y)&&bn(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=A&&S!==s&&S!==o&&_l(a,u,l,h,c,f,S.x,S.y)&&bn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=A&&E!==s&&E!==o&&_l(a,u,l,h,c,f,E.x,E.y)&&bn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=A&&S!==s&&S!==o&&_l(a,u,l,h,c,f,S.x,S.y)&&bn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function q1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wa(n,s)&&t0(n,t,t.next,s)&&Ql(n,s)&&Ql(s,n)&&(e.push(n.i,t.i,s.i),Wl(t),Wl(t.next),t=i=s),t=t.next}while(t!==i);return po(t)}function K1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sy(o,a)){let l=n0(o,a);o=po(o,o.next),l=po(l,l.next),Vl(o,e,t,n,s,r,0),Vl(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function J1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=$g(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(iy(c))}s.sort(Z1);for(let r=0;r<s.length;r++)t=j1(s[r],t);return t}function Z1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function j1(i,e){let t=$1(i,e);if(!t)return e;let n=n0(t,i);return po(n,n.next),po(t,t.next)}function $1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(wa(i,t))return t;do{if(wa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&e0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ql(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&ey(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function ey(i,e){return bn(i.prev,i,e.prev)<0&&bn(e.next,i,i.next)<0}function ty(i,e,t,n){let s=i;do s.z===0&&(s.z=zd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ny(s)}function ny(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function zd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function iy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function e0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _l(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&e0(i,e,t,n,s,r,o,a)}function sy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ry(i,e)&&(Ql(i,e)&&Ql(e,i)&&oy(i,e)&&(bn(i.prev,i,e.prev)||bn(i,e.prev,e))||wa(i,e)&&bn(i.prev,i,i.next)>0&&bn(e.prev,e,e.next)>0)}function bn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wa(i,e){return i.x===e.x&&i.y===e.y}function t0(i,e,t,n){let s=Su(bn(i,e,t)),r=Su(bn(i,e,n)),o=Su(bn(t,n,i)),a=Su(bn(t,n,e));return!!(s!==r&&o!==a||s===0&&Eu(i,t,e)||r===0&&Eu(i,n,e)||o===0&&Eu(t,i,n)||a===0&&Eu(t,e,n))}function Eu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Su(i){return i>0?1:i<0?-1:0}function ry(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&t0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ql(i,e){return bn(i.prev,i,i.next)<0?bn(i,e,i.next)>=0&&bn(i,i.prev,e)>=0:bn(i,e,i.prev)<0||bn(i,i.next,e)<0}function oy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function n0(i,e){let t=kd(i.i,i.x,i.y),n=kd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ig(i,e,t,n){let s=kd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ay(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function sg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function cy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function yo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(og(s))s.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(og(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ai(i){let e={};for(let t=0;t<i.length;t++){let n=yo(i[t]);for(let s in n)e[s]=n[s]}return e}function og(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}function aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function i0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function py(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=i0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dy(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function ag(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function pg(i,e){return i.distance-e.distance}function Qd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qd(r[o],e,t,!0)}}function yp(i,e,t,n){let s=Ey(n);switch(t){case cp:return i*e;case Da:return i*e/s.components*s.byteLength;case vh:return i*e/s.components*s.byteLength;case Qr:return i*e*2/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case up:return i*e*3/s.components*s.byteLength;case cs:return i*e*4/s.components*s.byteLength;case _h:return i*e*4/s.components*s.byteLength;case jl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Mh:return Math.max(i,16)*Math.max(e,8)/4;case wh:case Sh:return Math.max(i,8)*Math.max(e,8)/2;case bh:case Th:case Ch:case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dh:case nc:case Bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xh:case Yh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case Jh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ic:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(i){switch(i){case li:case rp:return{byteLength:1,components:1};case Ta:case op:case Vn:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case Es:case Ah:case mi:return{byteLength:4,components:1};case ap:case lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var mg,Xd,Ag,Ao,gg,Ma,Hr,Si,Gn,go,ba,Yd,qd,Kd,os,xo,xg,vg,yg,_g,as,Cn,wg,Eg,Gr,fr,Sg,Mg,bg,Tg,Dg,Cg,Rg,Bg,Ig,Bu,Iu,Pu,ha,Lu,Fu,Uu,Nu,ph,Pg,Lg,Ns,Jd,Zd,jd,$d,ep,tp,np,Ld,Fg,ip,dr,Vr,Jl,Zl,Qi,Rs,Ou,nn,mh,sp,ai,Ug,ls,li,rp,op,Ta,Ah,Es,mi,Vn,gh,xh,vo,ap,lp,cp,up,cs,Is,Os,Da,vh,Qr,yh,_h,jl,$l,ec,tc,wh,Eh,Sh,Mh,bh,Th,Dh,Ch,Rh,nc,Bh,Ih,Ph,Lh,Fh,Uh,Nh,Oh,zh,kh,Hh,Gh,Vh,Qh,Wh,Xh,Yh,qh,Kh,Jh,ic,Zh,Sl,zu,Cu,Fd,Ud,Nd,Od,Ng,jh,Og,pr,vi,Ml,bl,tn,Ru,zg,kg,Hg,Gg,hp,Vg,Qg,fp,dp,pp,$h,mp,is,fa,p1,MA,da,qg,Ps,di,sd,ku,xe,ii,H,od,bA,vt,ad,TA,DA,Wt,Xo,Hu,x1,pa,v1,cd,_i,Ct,Gu,An,Cl,Vu,ht,Yo,ms,y1,_1,Dr,Zc,Hi,CA,RA,Wi,ma,w1,BA,qo,ir,jc,ul,E1,S1,IA,PA,LA,FA,M1,Ko,ud,hd,fd,wi,yt,b1,Aa,Zg,As,oo,ct,pi,Rl,Bi,gs,sr,pd,rr,Jo,Zo,UA,md,Ad,gd,xd,vd,yd,ga,Xi,or,xs,$c,jo,$o,ea,Cr,Rr,ao,hl,eu,tu,lo,T1,Hn,nu,D1,mn,Bl,cr,ur,_t,C1,fl,wd,ss,R1,ns,Ed,ta,Gi,dl,Ds,iu,su,qt,Il,xi,xa,Sd,B1,I1,Vi,P1,Ls,va,na,pl,ia,sa,ra,ml,jg,ru,Al,ou,OA,Md,zA,Pl,ar,bd,lu,cu,ya,vs,kA,co,uu,HA,hu,fu,du,GA,VA,QA,pu,mu,Au,Td,gu,WA,xu,Ht,gl,XA,YA,qA,xl,yu,Dd,KA,Cd,Ir,Qu,Pr,JA,F1,Lr,ys,oa,ZA,_u,jA,U1,vl,yl,Yi,uo,N1,wu,Fr,$A,Wu,Ll,Fl,_s,Ul,Nl,Zn,qi,Gt,ws,Xu,Ki,_a,Yu,eg,tg,Rd,Bd,Id,Ei,Ol,qu,zl,Ku,kl,Hl,fo,Ju,Zu,Gl,Fs,Hd,ho,hr,ly,Ur,Us,Tn,St,Dn,rs,Xl,nf,hy,fy,$t,ju,Nr,$u,eh,Or,th,nh,ih,sh,Ji,zr,rh,oh,ah,Yl,kr,lh,ch,s0,uh,hh,Pd,cg,ug,fh,bu,Tu,Cs,Zi,Br,hg,fg,yi,ql,Gd,Kl,Ea,la,ca,Sa,dh,xp,my,vp,Ay,gy,xy,vy,yy,_y,wy,Du,Vd,yn,ZT,dg,mo,Wd,_p=vn(()=>{mg=0,Xd=1,Ag=2,Ao=1,gg=2,Ma=3,Hr=0,Si=1,Gn=2,go=0,ba=1,Yd=2,qd=3,Kd=4,os=5,xo=100,xg=101,vg=102,yg=103,_g=104,as=200,Cn=201,wg=202,Eg=203,Gr=204,fr=205,Sg=206,Mg=207,bg=208,Tg=209,Dg=210,Cg=211,Rg=212,Bg=213,Ig=214,Bu=0,Iu=1,Pu=2,ha=3,Lu=4,Fu=5,Uu=6,Nu=7,ph=0,Pg=1,Lg=2,Ns=0,Jd=1,Zd=2,jd=3,$d=4,ep=5,tp=6,np=7,Ld="attached",Fg="detached",ip=300,dr=301,Vr=302,Jl=303,Zl=304,Qi=1e3,Rs=1001,Ou=1002,nn=1003,mh=1004,sp=1005,ai=1006,Ug=1007,ls=1008,li=1009,rp=1010,op=1011,Ta=1012,Ah=1013,Es=1014,mi=1015,Vn=1016,gh=1017,xh=1018,vo=1020,ap=35902,lp=35899,cp=1021,up=1022,cs=1023,Is=1026,Os=1027,Da=1028,vh=1029,Qr=1030,yh=1031,_h=1033,jl=33776,$l=33777,ec=33778,tc=33779,wh=35840,Eh=35841,Sh=35842,Mh=35843,bh=36196,Th=37492,Dh=37496,Ch=37488,Rh=37489,nc=37490,Bh=37491,Ih=37808,Ph=37809,Lh=37810,Fh=37811,Uh=37812,Nh=37813,Oh=37814,zh=37815,kh=37816,Hh=37817,Gh=37818,Vh=37819,Qh=37820,Wh=37821,Xh=36492,Yh=36494,qh=36495,Kh=36283,Jh=36284,ic=36285,Zh=36286,Sl=2300,zu=2301,Cu=2302,Fd=2303,Ud=2400,Nd=2401,Od=2402,Ng=3200,jh=0,Og=1,pr="",vi="srgb",Ml="srgb-linear",bl="linear",tn="srgb",Ru=7680,zg=519,kg=512,Hg=513,Gg=514,hp=515,Vg=516,Qg=517,fp=518,dp=519,pp=35044,$h=35048,mp="300 es",is=2e3,fa=2001;p1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(p1.Float16Array=Float16Array);MA={},da=null;qg={[Bu]:Bu,[Pu]:Uu,[Lu]:Lu,[ha]:Fu,[Iu]:Iu,[Uu]:Pu,[Nu]:Nu,[Fu]:ha},Ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=Math.PI/180,ku=180/Math.PI;xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let A=l*f+c*d+u*p+h*v;A<0&&(f=-f,d=-d,p=-p,v=-v,A=-A);let g=1-a;if(A<.9995){let x=Math.acos(A),E=Math.sin(x);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return od.copy(this).projectOnVector(e),this.sub(od)}reflect(e){return this.sub(od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},od=new H,bA=new ii,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],A=s[3],g=s[6],x=s[1],E=s[4],S=s[7],C=s[2],_=s[5],m=s[8];return r[0]=o*v+a*x+l*C,r[3]=o*A+a*E+l*_,r[6]=o*g+a*S+l*m,r[1]=c*v+u*x+h*C,r[4]=c*A+u*E+h*_,r[7]=c*g+u*S+h*m,r[2]=f*v+d*x+p*C,r[5]=f*A+d*E+p*_,r[8]=f*g+d*S+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ad.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ad.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ad=new vt,TA=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),DA=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=g1();Hu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xo===void 0&&(Xo=Tl("canvas")),Xo.width=e.width,Xo.height=e.height;let s=Xo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(lr(t[n]/255)*255):t[n]=lr(t[n]);return{data:t,width:e.width,height:e.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x1=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ld(s[o].image)):r.push(ld(s[o]))}else r=ld(s);n.url=r}return t||(e.images[this.uuid]=n),n}};v1=0,cd=new H,_i=class i extends Ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=ai,o=ls,a=cs,l=li,c=i.DEFAULT_ANISOTROPY,u=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=mr(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cd).x}get height(){return this.source.getSize(cd).y}get depth(){return this.source.getSize(cd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){At(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case Ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case Ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=ip;_i.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=zt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],A=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-A)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+A)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(d+1)/2,C=(g+1)/2,_=(u+f)/4,m=(h+v)/4,y=(p+A)/4;return E>S&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=_/n,r=m/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((A-p)*(A-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(A-p)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gu=class extends Ps{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Gu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cl=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vu=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,A)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,A){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yo.setFromMatrixColumn(e,0).length(),r=1/Yo.setFromMatrixColumn(e,1).length(),o=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,_1)}lookAt(e,t,n){let s=this.elements;return Hi.subVectors(e,t),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),Dr.crossVectors(n,Hi),Dr.lengthSq()===0&&(Math.abs(n.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),Dr.crossVectors(n,Hi)),Dr.normalize(),Zc.crossVectors(Hi,Dr),s[0]=Dr.x,s[4]=Zc.x,s[8]=Hi.x,s[1]=Dr.y,s[5]=Zc.y,s[9]=Hi.y,s[2]=Dr.z,s[6]=Zc.z,s[10]=Hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],A=n[10],g=n[14],x=n[3],E=n[7],S=n[11],C=n[15],_=s[0],m=s[4],y=s[8],D=s[12],w=s[1],T=s[5],M=s[9],R=s[13],N=s[2],O=s[6],F=s[10],L=s[14],W=s[3],G=s[7],Z=s[11],k=s[15];return r[0]=o*_+a*w+l*N+c*W,r[4]=o*m+a*T+l*O+c*G,r[8]=o*y+a*M+l*F+c*Z,r[12]=o*D+a*R+l*L+c*k,r[1]=u*_+h*w+f*N+d*W,r[5]=u*m+h*T+f*O+d*G,r[9]=u*y+h*M+f*F+d*Z,r[13]=u*D+h*R+f*L+d*k,r[2]=p*_+v*w+A*N+g*W,r[6]=p*m+v*T+A*O+g*G,r[10]=p*y+v*M+A*F+g*Z,r[14]=p*D+v*R+A*L+g*k,r[3]=x*_+E*w+S*N+C*W,r[7]=x*m+E*T+S*O+C*G,r[11]=x*y+E*M+S*F+C*Z,r[15]=x*D+E*R+S*L+C*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],A=e[11],g=e[15],x=l*d-c*f,E=a*d-c*h,S=a*f-l*h,C=o*d-c*u,_=o*f-l*u,m=o*h-a*u;return t*(v*x-A*E+g*S)-n*(p*x-A*C+g*_)+s*(p*E-v*C+g*m)-r*(p*S-v*_+A*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],A=e[14],g=e[15],x=t*a-n*o,E=t*l-s*o,S=t*c-r*o,C=n*l-s*a,_=n*c-r*a,m=s*c-r*l,y=u*v-h*p,D=u*A-f*p,w=u*g-d*p,T=h*A-f*v,M=h*g-d*v,R=f*g-d*A,N=x*R-E*M+S*T+C*w-_*D+m*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(a*R-l*M+c*T)*O,e[1]=(s*M-n*R-r*T)*O,e[2]=(v*m-A*_+g*C)*O,e[3]=(f*_-h*m-d*C)*O,e[4]=(l*w-o*R-c*D)*O,e[5]=(t*R-s*w+r*D)*O,e[6]=(A*S-p*m-g*E)*O,e[7]=(u*m-f*S+d*E)*O,e[8]=(o*M-a*w+c*y)*O,e[9]=(n*w-t*M-r*y)*O,e[10]=(p*_-v*S+g*x)*O,e[11]=(h*S-u*_-d*x)*O,e[12]=(a*D-o*T-l*y)*O,e[13]=(t*T-n*D+s*y)*O,e[14]=(v*E-p*C-A*x)*O,e[15]=(u*C-h*E+f*x)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,A=o*h,g=a*h,x=l*c,E=l*u,S=l*h,C=n.x,_=n.y,m=n.z;return s[0]=(1-(v+g))*C,s[1]=(d+S)*C,s[2]=(p-E)*C,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(f+g))*_,s[6]=(A+x)*_,s[7]=0,s[8]=(p+E)*m,s[9]=(A-x)*m,s[10]=(1-(f+v))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Yo.set(s[0],s[1],s[2]).length(),a=Yo.set(s[4],s[5],s[6]).length(),l=Yo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ms.copy(this);let c=1/o,u=1/a,h=1/l;return ms.elements[0]*=c,ms.elements[1]*=c,ms.elements[2]*=c,ms.elements[4]*=u,ms.elements[5]*=u,ms.elements[6]*=u,ms.elements[8]*=h,ms.elements[9]*=h,ms.elements[10]*=h,t.setFromRotationMatrix(ms),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=is,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===is)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fa)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=is,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===is)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===fa)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yo=new H,ms=new ht,y1=new H(0,0,0),_1=new H(1,1,1),Dr=new H,Zc=new H,Hi=new H,CA=new ht,RA=new ii,Wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return CA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(CA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return RA.setFromEuler(this),this.setFromQuaternion(RA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w1=0,BA=new H,qo=new ii,ir=new ht,jc=new H,ul=new H,E1=new H,S1=new ii,IA=new H(1,0,0),PA=new H(0,1,0),LA=new H(0,0,1),FA={type:"added"},M1={type:"removed"},Ko={type:"childadded",child:null},ud={type:"childremoved",child:null},hd=!0,fd=!0,wi=class i extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Wi,n=new ii,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new vt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=hd,this.matrixWorldAutoUpdate=fd,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qo.setFromAxisAngle(e,t),this.quaternion.multiply(qo),this}rotateOnWorldAxis(e,t){return qo.setFromAxisAngle(e,t),this.quaternion.premultiply(qo),this}rotateX(e){return this.rotateOnAxis(IA,e)}rotateY(e){return this.rotateOnAxis(PA,e)}rotateZ(e){return this.rotateOnAxis(LA,e)}translateOnAxis(e,t){return BA.copy(e).applyQuaternion(this.quaternion),this.position.add(BA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(IA,e)}translateY(e){return this.translateOnAxis(PA,e)}translateZ(e){return this.translateOnAxis(LA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jc.copy(e):jc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(ul,jc,this.up):ir.lookAt(jc,ul,this.up),this.quaternion.setFromRotationMatrix(ir),s&&(ir.extractRotation(s.matrixWorld),qo.setFromRotationMatrix(ir),this.quaternion.premultiply(qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(FA),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M1),ud.child=e,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(FA),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,e,E1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,S1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fd=e}};wi.DEFAULT_UP=new H(0,1,0);yt=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},b1={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let A=t.getJointPose(v,n),g=this._getHandJoint(c,v);A!==null&&(g.matrix.fromArray(A.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=A.radius),g.visible=A!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},oo={h:0,s:0,l:0};ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=A1(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dd(o,r,e+1/3),this.g=dd(o,r,e),this.b=dd(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function n(r){r!==void 0&&parseFloat(r)<1&&At("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:At("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);At("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let n=Zg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):At("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Wt.workingToColorSpace(pi.copy(this),e),Math.round(zt(pi.r*255,0,255))*65536+Math.round(zt(pi.g*255,0,255))*256+Math.round(zt(pi.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(pi.copy(this),t);let n=pi.r,s=pi.g,r=pi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=vi){Wt.workingToColorSpace(pi.copy(this),e);let t=pi.r,n=pi.g,s=pi.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(oo),As.s===0&&(As.h=oo.h),oo.s===0&&(oo.h=As.h);let n=rd(As.h,oo.h,t),s=rd(As.s,oo.s,t),r=rd(As.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new ct;ct.NAMES=Zg;Rl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gs=new H,sr=new H,pd=new H,rr=new H,Jo=new H,Zo=new H,UA=new H,md=new H,Ad=new H,gd=new H,xd=new Ct,vd=new Ct,yd=new Ct,ga=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gs.subVectors(e,t),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gs.subVectors(s,t),sr.subVectors(n,t),pd.subVectors(e,t);let o=gs.dot(gs),a=gs.dot(sr),l=gs.dot(pd),c=sr.dot(sr),u=sr.dot(pd),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return xd.setScalar(0),vd.setScalar(0),yd.setScalar(0),xd.fromBufferAttribute(e,t),vd.fromBufferAttribute(e,n),yd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xd,r.x),o.addScaledVector(vd,r.y),o.addScaledVector(yd,r.z),o}static isFrontFacing(e,t,n,s){return gs.subVectors(n,t),sr.subVectors(e,t),gs.cross(sr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gs.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),gs.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Jo.subVectors(s,n),Zo.subVectors(r,n),md.subVectors(e,n);let l=Jo.dot(md),c=Zo.dot(md);if(l<=0&&c<=0)return t.copy(n);Ad.subVectors(e,s);let u=Jo.dot(Ad),h=Zo.dot(Ad);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Jo,o);gd.subVectors(e,r);let d=Jo.dot(gd),p=Zo.dot(gd);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Zo,a);let A=u*p-d*h;if(A<=0&&h-u>=0&&d-p>=0)return UA.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(UA,a);let g=1/(A+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Jo,o).addScaledVector(Zo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xs):xs.fromBufferAttribute(r,o),xs.applyMatrix4(e.matrixWorld),this.expandByPoint(xs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$c.copy(n.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xs),xs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hl),eu.subVectors(this.max,hl),jo.subVectors(e.a,hl),$o.subVectors(e.b,hl),ea.subVectors(e.c,hl),!_d(T1,jo,$o,ea,eu)))return!1;Cr.subVectors($o,jo),Rr.subVectors(ea,$o),ao.subVectors(jo,ea);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-ao.z,ao.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,ao.z,0,-ao.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-ao.y,ao.x,0];return _d(t,jo,$o,ea,eu)?(tu.crossVectors(Cr,Rr),t=[tu.x,tu.y,tu.z],_d(t,jo,$o,ea,eu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},or=[new H,new H,new H,new H,new H,new H,new H,new H],xs=new H,$c=new Xi,jo=new H,$o=new H,ea=new H,Cr=new H,Rr=new H,ao=new H,hl=new H,eu=new H,tu=new H,lo=new H,T1=[1,0,0,0,1,0,0,0,1];Hn=new H,nu=new xe,D1=0,mn=class extends Ps{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pp,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXY(t,nu.x,nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix3(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jg(e,this.array)}},Bl=class extends mn{constructor(e,t,n){super(new Uint8Array(e),t,n)}},cr=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ur=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_t=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},C1=new Xi,fl=new H,wd=new H,ss=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):C1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);let t=fl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(wd)),this.expandByPoint(fl.copy(e.center).sub(wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},R1=0,ns=new ht,Ed=new wi,ta=new H,Gi=new Xi,dl=new Xi,Ds=new H,iu=new H,su=new H,qt=class i extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d1(e)?ur:cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,t,n){return ns.makeTranslation(e,t,n),this.applyMatrix4(ns),this}scale(e,t,n){return ns.makeScale(e,t,n),this.applyMatrix4(ns),this}lookAt(e){return Ed.lookAt(e),Ed.updateMatrix(),this.applyMatrix4(Ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(iu.addVectors(this.boundingBox.min,Gi.min),su.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(iu),this.boundingBox.expandByPoint(su)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dl.setFromBufferAttribute(a),this.morphTargetsRelative?(iu.addVectors(Gi.min,dl.min),su.addVectors(Gi.max,dl.max),Gi.expandByPoint(iu),Gi.expandByPoint(su)):(Gi.expandByPoint(dl.min),Gi.expandByPoint(dl.max))}Gi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ds.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ds));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ds.fromBufferAttribute(a,c),l&&(ta.fromBufferAttribute(e,c),Ds.add(ta)),s=Math.max(s,n.distanceToSquared(Ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new H,l[D]=new H;let u=new H,h=new H,f=new H,d=new xe,p=new xe,v=new xe,A=new H,g=new H;function x(D,w,T){c[D]=c[w]=c[T]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,T),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let M=1/(p.x*v.y-v.x*p.y);isFinite(M)&&(A.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(M),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(M),a[D].add(A),a[w].add(A),a[T].add(A),l[D].add(g),l[w].add(g),l[T].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,w=E.length;D<w;++D){let T=E[D],M=T.start,R=T.count;for(let N=M,O=Math.min(e.count,M+R);N<O;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new H,C=new H,_=new H,m=new H;function y(D){_.fromBufferAttribute(s,D),m.copy(_);let w=a[D];S.copy(w),S.sub(_.multiplyScalar(_.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),C.crossVectors(m,w);let M=C.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,M)}for(let D=0,w=n.count;D<w;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),A=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,A),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,A),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ds.fromBufferAttribute(e,t),Ds.normalize(),e.setXYZ(t,Ds.x,Ds.y,Ds.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,A=l.length;v<A;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new mn(f,u,h)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pp,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=NA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=NA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};xi=new H,xa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Dl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Dl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jg(e,this.data.array)}},Sd=new H,B1=new H,I1=new vt,Vi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sd.subVectors(n,t).cross(B1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I1.getNormalMatrix(e),s=this.coplanarPoint(Sd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},P1=0,Ls=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=ba,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=fr,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ru,this.stencilZFail=Ru,this.stencilZPass=Ru,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){At(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},va=class extends Ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pl=new H,ia=new H,sa=new H,ra=new xe,ml=new xe,jg=new ht,ru=new H,Al=new H,ou=new H,OA=new xe,Md=new xe,zA=new xe,Pl=class extends wi{constructor(e=new va){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Il(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new xa(n,3,0,!1)),na.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=na,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),jg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;au(ru.set(-.5,-.5,0),sa,o,ia,s,r),au(Al.set(.5,-.5,0),sa,o,ia,s,r),au(ou.set(.5,.5,0),sa,o,ia,s,r),OA.set(0,0),Md.set(1,0),zA.set(1,1);let a=e.ray.intersectTriangle(ru,Al,ou,!1,pl);if(a===null&&(au(Al.set(-.5,.5,0),sa,o,ia,s,r),Md.set(0,1),a=e.ray.intersectTriangle(ru,ou,Al,!1,pl),a===null))return;let l=e.ray.origin.distanceTo(pl);l<e.near||l>e.far||t.push({distance:l,point:pl.clone(),uv:ga.getInterpolation(pl,ru,Al,ou,OA,Md,zA,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};ar=new H,bd=new H,lu=new H,cu=new H,ya=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ar.copy(this.origin).addScaledVector(this.direction,t),ar.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bd.copy(e).add(t).multiplyScalar(.5),lu.copy(t).sub(e).normalize(),cu.copy(this.origin).sub(bd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lu),a=cu.dot(this.direction),l=-cu.dot(lu),c=cu.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bd).addScaledVector(lu,f),d}intersectSphere(e,t){if(e.radius<0)return null;ar.subVectors(e.center,this.origin);let n=ar.dot(this.direction),s=ar.dot(ar)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ar)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,A=t.z-o.z,g=n.x-o.x,x=n.y-o.y,E=n.z-o.z,S=Math.abs(l),C=Math.abs(c),_=Math.abs(u),m,y,D,w,T,M,R,N,O,F,L,W;if(S>=C&&S>=_?(D=l,M=h,O=p,W=g,l>=0?(m=c,y=u,w=f,T=d,R=v,N=A,F=x,L=E):(m=u,y=c,w=d,T=f,R=A,N=v,F=E,L=x)):C>=_?(D=c,M=f,O=v,W=x,c>=0?(m=u,y=l,w=d,T=h,R=A,N=p,F=E,L=g):(m=l,y=u,w=h,T=d,R=p,N=A,F=g,L=E)):(D=u,M=d,O=A,W=E,u>=0?(m=l,y=c,w=h,T=f,R=p,N=v,F=g,L=x):(m=c,y=l,w=f,T=h,R=v,N=p,F=x,L=g)),D===0)return null;let G=m/D,Z=y/D,k=1/D,V=w-G*M,$=T-Z*M,Y=R-G*O,ie=N-Z*O,X=F-G*W,ae=L-Z*W,ne=X*ie-ae*Y,ee=V*ae-$*X,ve=Y*$-ie*V;if(s){if(ne<0||ee<0||ve<0)return null}else if((ne<0||ee<0||ve<0)&&(ne>0||ee>0||ve>0))return null;let fe=ne+ee+ve;if(fe===0)return null;let ce=k*(ne*M+ee*O+ve*W);return(fe>0?ce<0:ce>0)?null:this.at(ce/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kA=new ht,co=new ya,uu=new ss,HA=new H,hu=new H,fu=new H,du=new H,GA=new H,VA=new H,QA=new H,pu=new xe,mu=new xe,Au=new xe,Td=new Ct,gu=new Ct,WA=new H,xu=new H,Ht=class extends wi{constructor(e=new qt,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){gu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Td.fromBufferAttribute(o[c],t),a?gu.addScaledVector(Td,h):gu.addScaledVector(Td.sub(n),h))}n.add(gu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(r),co.copy(e.ray).recast(e.near),!(uu.containsPoint(co.origin)===!1&&(co.intersectSphere(uu,HA)===null||co.origin.distanceToSquared(HA)>(e.far-e.near)**2))&&(kA.copy(r).invert(),co.copy(e.ray).applyMatrix4(kA),!(n.boundingBox!==null&&co.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let A=f[p],g=o[A.materialIndex],x=Math.max(A.start,d.start),E=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let S=x,C=E;S<C;S+=3){let _=a.getX(S),m=a.getX(S+1),y=a.getX(S+2);s=vu(this,g,e,n,c,u,h,_,m,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let A=p,g=v;A<g;A+=3){let x=a.getX(A),E=a.getX(A+1),S=a.getX(A+2);s=vu(this,o,e,n,c,u,h,x,E,S),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let A=f[p],g=o[A.materialIndex],x=Math.max(A.start,d.start),E=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let S=x,C=E;S<C;S+=3){let _=S,m=S+1,y=S+2;s=vu(this,g,e,n,c,u,h,_,m,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let A=p,g=v;A<g;A+=3){let x=A,E=A+1,S=A+2;s=vu(this,o,e,n,c,u,h,x,E,S),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};gl=new Ct,XA=new Ct,YA=new Ct,qA=new Ct,xl=new Ct,yu=new H,Dd=new ss,KA=new ht,Cd=new ya,Ir=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ld,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yu),this.boundingBox.expandByPoint(yu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ss),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yu),this.boundingSphere.expandByPoint(yu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dd.copy(this.boundingSphere),Dd.applyMatrix4(s),e.ray.intersectsSphere(Dd)!==!1&&(KA.copy(s).invert(),Cd.copy(e.ray).applyMatrix4(KA),!(this.boundingBox!==null&&Cd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(xl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,xl),n.x=xl.x,n.y=xl.y,n.z=xl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fg?this.bindMatrixInverse.copy(this.bindMatrix).invert():At("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;XA.fromBufferAttribute(s.attributes.skinIndex,e),YA.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(gl.copy(t),t.set(0,0,0,0)):(gl.set(t.x,t.y,t.z,1),t.set(0,0,0)),gl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=YA.getComponent(r);if(o!==0){let a=XA.getComponent(r);qA.copy(gl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(qA,o)}}return t.isVector4&&(t.w=gl.w),t.applyMatrix4(this.bindMatrixInverse)}},Qu=class extends wi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends _i{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,u=nn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},JA=new ht,F1=new ht,Lr=class i{constructor(e=[],t=[]){this.uuid=mr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){At("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:F1;JA.multiplyMatrices(a,t[r]),JA.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pr(t,e,e,cs,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(At("Skeleton: No bone found with UUID:",r),o=new Qu),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ys=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new ht,ZA=new ht,_u=[],jA=new Xi,U1=new ht,vl=new Ht,yl=new ss,Yi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),jA.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(jA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),yl.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(yl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vl.geometry=this.geometry,vl.material=this.material,vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(n),e.ray.intersectsSphere(yl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),ZA.multiplyMatrices(n,oa),vl.matrixWorld=ZA,vl.raycast(e,_u);for(let o=0,a=_u.length;o<a;o++){let l=_u[o];l.instanceId=r,l.object=this,t.push(l)}_u.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,Da,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},uo=new ss,N1=new xe(.5,.5),wu=new H,Fr=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=is,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],A=r[10],g=r[11],x=r[12],E=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,d-u,g-p,C-x).normalize(),s[1].setComponents(c+o,d+u,g+p,C+x).normalize(),s[2].setComponents(c+a,d+h,g+v,C+E).normalize(),s[3].setComponents(c-a,d-h,g-v,C-E).normalize(),n)s[4].setComponents(l,f,A,S).normalize(),s[5].setComponents(c-l,d-f,g-A,C-S).normalize();else if(s[4].setComponents(c-l,d-f,g-A,C-S).normalize(),t===is)s[5].setComponents(c+l,d+f,g+A,C+S).normalize();else if(t===fa)s[5].setComponents(l,f,A,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uo)}intersectsSprite(e){uo.center.set(0,0,0);let t=N1.distanceTo(e.center);return uo.radius=.7071067811865476+t,uo.applyMatrix4(e.matrixWorld),this.intersectsSphere(uo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wu.x=s.normal.x>0?e.max.x:e.min.x,wu.y=s.normal.y>0?e.max.y:e.min.y,wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$A=new ht,Wu=class i{constructor(){this.coordinateSystem=is,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$A.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix($A,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Ll=class extends _i{constructor(e=[],t=dr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fl=class extends _i{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_s=class extends _i{constructor(e,t,n=Es,s,r,o,a=nn,l=nn,c,u=Is,h=1){if(u!==Is&&u!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ul=class extends _s{constructor(e,t=Es,n=dr,s,r,o=nn,a=nn,l,c=Is){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nl=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function p(v,A,g,x,E,S,C,_,m,y,D){let w=S/m,T=C/y,M=S/2,R=C/2,N=_/2,O=m+1,F=y+1,L=0,W=0,G=new H;for(let Z=0;Z<F;Z++){let k=Z*T-R;for(let V=0;V<O;V++){let $=V*w-M;G[v]=$*x,G[A]=k*E,G[g]=N,c.push(G.x,G.y,G.z),G[v]=0,G[A]=0,G[g]=_>0?1:-1,u.push(G.x,G.y,G.z),h.push(V/m),h.push(1-Z/y),L+=1}}for(let Z=0;Z<y;Z++)for(let k=0;k<m;k++){let V=f+k+O*Z,$=f+k+O*(Z+1),Y=f+(k+1)+O*(Z+1),ie=f+(k+1)+O*Z;l.push(V,$,ie),l.push($,Y,ie),W+=6}a.addGroup(d,W,D),d+=W,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qi=class i extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,v=s+1,A=new H,g=new H;for(let x=0;x<=p;x++){let E=0,S=0,C=0,_=0;if(x<=n){let D=x/n,w=D*Math.PI/2;S=-u-e*Math.cos(w),C=e*Math.sin(w),_=-e*Math.cos(w),E=D*h}else if(x<=n+r){let D=(x-n)/r;S=-u+D*t,C=e,_=0,E=h+D*f}else{let D=(x-n-r)/n,w=D*Math.PI/2;S=u+e*Math.sin(w),C=e*Math.cos(w),_=e*Math.sin(w),E=h+f+D*h}let m=Math.max(0,Math.min(1,E/d)),y=0;x===0?y=-.5/s:x===p&&(y=.5/s);for(let D=0;D<=s;D++){let w=D/s,T=w*Math.PI*2,M=Math.sin(T),R=Math.cos(T);g.x=-C*R,g.y=S,g.z=C*M,a.push(g.x,g.y,g.z),A.set(-C*R,_,C*M),A.normalize(),l.push(A.x,A.y,A.z),c.push(w+y,m)}if(x>0){let D=(x-1)*v;for(let w=0;w<s;w++){let T=D+w,M=D+w+1,R=x*v+w,N=x*v+w+1;o.push(T,M,R),o.push(M,N,R)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gt=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],A=n/2,g=0;x(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function x(){let S=new H,C=new H,_=0,m=(t-e)/n;for(let y=0;y<=r;y++){let D=[],w=y/r,T=w*(t-e)+e;for(let M=0;M<=s;M++){let R=M/s,N=R*l+a,O=Math.sin(N),F=Math.cos(N);C.x=T*O,C.y=-w*n+A,C.z=T*F,h.push(C.x,C.y,C.z),S.set(O,m,F).normalize(),f.push(S.x,S.y,S.z),d.push(R,1-w),D.push(p++)}v.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let w=v[D][y],T=v[D+1][y],M=v[D+1][y+1],R=v[D][y+1];(e>0||D!==0)&&(u.push(w,T,R),_+=3),(t>0||D!==r-1)&&(u.push(T,M,R),_+=3)}c.addGroup(g,_,0),g+=_}function E(S){let C=p,_=new xe,m=new H,y=0,D=S===!0?e:t,w=S===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,A*w,0),f.push(0,w,0),d.push(.5,.5),p++;let T=p;for(let M=0;M<=s;M++){let N=M/s*l+a,O=Math.cos(N),F=Math.sin(N);m.x=D*F,m.y=A*w,m.z=D*O,h.push(m.x,m.y,m.z),f.push(0,w,0),_.x=O*.5+.5,_.y=F*.5*w+.5,d.push(_.x,_.y),p++}for(let M=0;M<s;M++){let R=C+M,N=T+M;S===!0?u.push(N,N+1,R):u.push(N+1,N,R),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xu=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new H,S=new H,C=new H;for(let _=0;_<t.length;_+=3)d(t[_+0],E),d(t[_+1],S),d(t[_+2],C),l(E,S,C,x)}function l(x,E,S,C){let _=C+1,m=[];for(let y=0;y<=_;y++){m[y]=[];let D=x.clone().lerp(S,y/_),w=E.clone().lerp(S,y/_),T=_-y;for(let M=0;M<=T;M++)M===0&&y===_?m[y][M]=D:m[y][M]=D.clone().lerp(w,M/T)}for(let y=0;y<_;y++)for(let D=0;D<2*(_-y)-1;D++){let w=Math.floor(D/2);D%2===0?(f(m[y][w+1]),f(m[y+1][w]),f(m[y][w])):(f(m[y][w+1]),f(m[y+1][w+1]),f(m[y+1][w]))}}function c(x){let E=new H;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(x),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function u(){let x=new H;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let S=A(x)/2/Math.PI+.5,C=g(x)/Math.PI+.5;o.push(S,1-C)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){let E=o[x+0],S=o[x+2],C=o[x+4],_=Math.max(E,S,C),m=Math.min(E,S,C);_>.9&&m<.1&&(E<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,E){let S=x*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function p(){let x=new H,E=new H,S=new H,C=new H,_=new xe,m=new xe,y=new xe;for(let D=0,w=0;D<r.length;D+=9,w+=6){x.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),_.set(o[w+0],o[w+1]),m.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),C.copy(x).add(E).add(S).divideScalar(3);let T=A(C);v(_,w+0,x,T),v(m,w+2,E,T),v(y,w+4,S,T)}}function v(x,E,S,C){C<0&&x.x===1&&(o[E]=x.x-1),S.x===0&&S.z===0&&(o[E]=C/2/Math.PI+.5)}function A(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new ht;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_a=class extends Ki{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yu=class extends _a{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};eg=new H,tg=new H,Rd=new Ap,Bd=new Ap,Id=new Ap,Ei=class extends Ki{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(tg.subVectors(s[0],s[1]).add(s[0]),c=tg);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(eg.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=eg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),A<1e-4&&(A=v),Rd.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,A),Bd.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,A),Id.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,A)}else this.curveType==="catmullrom"&&(Rd.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Bd.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Id.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Rd.calc(l),Bd.calc(l),Id.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ol=class extends Ki{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(El(e,s.x,r.x,o.x,a.x),El(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qu=class extends Ki{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(El(e,s.x,r.x,o.x,a.x),El(e,s.y,r.y,o.y,a.y),El(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends Ki{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ku=class extends Ki{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Ki{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wl(e,s.x,r.x,o.x),wl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Ki{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wl(e,s.x,r.x,o.x),wl(e,s.y,r.y,o.y),wl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ng(a,l.x,c.x,u.x,h.x),ng(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Yu,CatmullRomCurve3:Ei,CubicBezierCurve:Ol,CubicBezierCurve3:qu,EllipseCurve:_a,LineCurve:zl,LineCurve3:Ku,QuadraticBezierCurve:kl,QuadraticBezierCurve3:Hl,SplineCurve:fo}),Zu=class extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gl=class extends Zu{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zl(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new kl(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ol(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new _a(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends Gl{constructor(e){super(e),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Gl().fromJSON(s))}return this}};Hd=class{static triangulate(e,t,n=2){return W1(e,t,n)}},ho=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sg(e),rg(n,e);let o=e.length;t.forEach(sg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rg(n,t[l]);let a=Hd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};hr=class i extends qt{constructor(e=new Fs([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ly,E,S=!1,C,_,m,y;if(g){E=g.getSpacedPoints(u),S=!0,f=!1;let le=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(u,le),_=new H,m=new H,y=new H}f||(A=0,d=0,p=0,v=0);let D=a.extractPoints(c),w=D.shape,T=D.holes;!ho.isClockWise(w)&&(w=w.reverse());for(let le=0,we=T.length;le<we;le++){let _e=T[le];ho.isClockWise(_e)&&(T[le]=_e.reverse())}function R(le){let _e=10000000000000001e-36,Ne=le[0];for(let be=1;be<=le.length;be++){let Ve=be%le.length,Fe=le[Ve],rt=Fe.x-Ne.x,at=Fe.y-Ne.y,Mt=rt*rt+at*at,q=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ne.x),Math.abs(Ne.y)),ln=_e*q*q;if(Mt<=ln){le.splice(Ve,1),be--;continue}Ne=Fe}}R(w),T.forEach(R);let N=T.length,O=w;for(let le=0;le<N;le++){let we=T[le];w=w.concat(we)}function F(le,we,_e){return we||mt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,_e)}let L=w.length;function W(le,we,_e){let Ne,be,Ve,Fe=le.x-we.x,rt=le.y-we.y,at=_e.x-le.x,Mt=_e.y-le.y,q=Fe*Fe+rt*rt,ln=Fe*Mt-rt*at;if(Math.abs(ln)>Number.EPSILON){let wt=Math.sqrt(q),on=Math.sqrt(at*at+Mt*Mt),Re=we.x-rt/wt,bt=we.y+Fe/wt,Ke=_e.x-Mt/on,xt=_e.y+at/on,z=((Ke-Re)*Mt-(xt-bt)*at)/(Fe*Mt-rt*at);Ne=Re+Fe*z-le.x,be=bt+rt*z-le.y;let B=Ne*Ne+be*be;if(B<=2)return new xe(Ne,be);Ve=Math.sqrt(B/2)}else{let wt=!1;Fe>Number.EPSILON?at>Number.EPSILON&&(wt=!0):Fe<-Number.EPSILON?at<-Number.EPSILON&&(wt=!0):Math.sign(rt)===Math.sign(Mt)&&(wt=!0),wt?(Ne=-rt,be=Fe,Ve=Math.sqrt(q)):(Ne=Fe,be=rt,Ve=Math.sqrt(q/2))}return new xe(Ne/Ve,be/Ve)}let G=[];for(let le=0,we=O.length,_e=we-1,Ne=le+1;le<we;le++,_e++,Ne++)_e===we&&(_e=0),Ne===we&&(Ne=0),G[le]=W(O[le],O[_e],O[Ne]);let Z=[],k,V=G.concat();for(let le=0,we=N;le<we;le++){let _e=T[le];k=[];for(let Ne=0,be=_e.length,Ve=be-1,Fe=Ne+1;Ne<be;Ne++,Ve++,Fe++)Ve===be&&(Ve=0),Fe===be&&(Fe=0),k[Ne]=W(_e[Ne],_e[Ve],_e[Fe]);Z.push(k),V=V.concat(k)}let $;if(A===0)$=ho.triangulateShape(O,T);else{let le=[],we=[];for(let _e=0;_e<A;_e++){let Ne=_e/A,be=d*Math.cos(Ne*Math.PI/2),Ve=p*Math.sin(Ne*Math.PI/2)+v;for(let Fe=0,rt=O.length;Fe<rt;Fe++){let at=F(O[Fe],G[Fe],Ve);ee(at.x,at.y,-be),Ne===0&&le.push(at)}for(let Fe=0,rt=N;Fe<rt;Fe++){let at=T[Fe];k=Z[Fe];let Mt=[];for(let q=0,ln=at.length;q<ln;q++){let wt=F(at[q],k[q],Ve);ee(wt.x,wt.y,-be),Ne===0&&Mt.push(wt)}Ne===0&&we.push(Mt)}}$=ho.triangulateShape(le,we)}let Y=$.length,ie=p+v;for(let le=0;le<L;le++){let we=f?F(w[le],V[le],ie):w[le];S?(m.copy(C.normals[0]).multiplyScalar(we.x),_.copy(C.binormals[0]).multiplyScalar(we.y),y.copy(E[0]).add(m).add(_),ee(y.x,y.y,y.z)):ee(we.x,we.y,0)}for(let le=1;le<=u;le++)for(let we=0;we<L;we++){let _e=f?F(w[we],V[we],ie):w[we];S?(m.copy(C.normals[le]).multiplyScalar(_e.x),_.copy(C.binormals[le]).multiplyScalar(_e.y),y.copy(E[le]).add(m).add(_),ee(y.x,y.y,y.z)):ee(_e.x,_e.y,h/u*le)}for(let le=A-1;le>=0;le--){let we=le/A,_e=d*Math.cos(we*Math.PI/2),Ne=p*Math.sin(we*Math.PI/2)+v;for(let be=0,Ve=O.length;be<Ve;be++){let Fe=F(O[be],G[be],Ne);ee(Fe.x,Fe.y,h+_e)}for(let be=0,Ve=T.length;be<Ve;be++){let Fe=T[be];k=Z[be];for(let rt=0,at=Fe.length;rt<at;rt++){let Mt=F(Fe[rt],k[rt],Ne);S?ee(Mt.x,Mt.y+E[u-1].y,E[u-1].x+_e):ee(Mt.x,Mt.y,h+_e)}}}X(),ae();function X(){let le=s.length/3;if(f){let we=0,_e=L*we;for(let Ne=0;Ne<Y;Ne++){let be=$[Ne];ve(be[2]+_e,be[1]+_e,be[0]+_e)}we=u+A*2,_e=L*we;for(let Ne=0;Ne<Y;Ne++){let be=$[Ne];ve(be[0]+_e,be[1]+_e,be[2]+_e)}}else{for(let we=0;we<Y;we++){let _e=$[we];ve(_e[2],_e[1],_e[0])}for(let we=0;we<Y;we++){let _e=$[we];ve(_e[0]+L*u,_e[1]+L*u,_e[2]+L*u)}}n.addGroup(le,s.length/3-le,0)}function ae(){let le=s.length/3,we=0;ne(O,we),we+=O.length;for(let _e=0,Ne=T.length;_e<Ne;_e++){let be=T[_e];ne(be,we),we+=be.length}n.addGroup(le,s.length/3-le,1)}function ne(le,we){let _e=le.length;for(;--_e>=0;){let Ne=_e,be=_e-1;be<0&&(be=le.length-1);for(let Ve=0,Fe=u+A*2;Ve<Fe;Ve++){let rt=L*Ve,at=L*(Ve+1),Mt=we+Ne+rt,q=we+be+rt,ln=we+be+at,wt=we+Ne+at;fe(Mt,q,ln,wt)}}}function ee(le,we,_e){l.push(le),l.push(we),l.push(_e)}function ve(le,we,_e){ce(le),ce(we),ce(_e);let Ne=s.length/3,be=x.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Qe(be[0]),Qe(be[1]),Qe(be[2])}function fe(le,we,_e,Ne){ce(le),ce(we),ce(Ne),ce(we),ce(_e),ce(Ne);let be=s.length/3,Ve=x.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);Qe(Ve[0]),Qe(Ve[1]),Qe(Ve[3]),Qe(Ve[1]),Qe(Ve[2]),Qe(Ve[3])}function ce(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function Qe(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ju[s.type]().fromJSON(s)),new i(n,e.options)}},ly={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],A=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-h),new xe(f,1-p),new xe(v,1-g)]:[new xe(a,1-l),new xe(u,1-h),new xe(d,1-p),new xe(A,1-g)]}};Ur=class i extends Xu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Us=class i extends qt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new H,f=new xe,d=new H,p=new H,v=new H,A=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:A=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-A,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:A=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-A,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=t;x++){let E=n+x*u*s,S=Math.sin(E),C=Math.cos(E);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*S,h.y=e[_].y,h.z=e[_].x*C,o.push(h.x,h.y,h.z),f.x=x/t,f.y=_/(e.length-1),a.push(f.x,f.y);let m=l[3*_+0]*S,y=l[3*_+1],D=l[3*_+0]*C;c.push(m,y,D)}}for(let x=0;x<t;x++)for(let E=0;E<e.length-1;E++){let S=E+x*e.length,C=S,_=S+e.length,m=S+e.length+1,y=S+1;r.push(C,_,y),r.push(m,y,_)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Tn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],A=[];for(let g=0;g<u;g++){let x=g*f-o;for(let E=0;E<c;E++){let S=E*h-r;p.push(S,-x,0),v.push(0,0,1),A.push(E/a),A.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let E=x+c*g,S=x+c*(g+1),C=x+1+c*(g+1),_=x+1+c*g;d.push(E,S,_),d.push(S,C,_)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},St=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new H,f=new H,d=[],p=[],v=[],A=[];for(let g=0;g<=n;g++){let x=[],E=g/n,S=o+E*a,C=e*Math.cos(S),_=Math.sqrt(e*e-C*C),m=0;g===0&&o===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let D=y/t,w=s+D*r;h.x=-_*Math.cos(w),h.y=C,h.z=_*Math.sin(w),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),A.push(D+m,1-E),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let E=u[g][x+1],S=u[g][x],C=u[g+1][x],_=u[g+1][x+1];(g!==0||o>0)&&d.push(E,S,_),(g!==n-1||l<Math.PI)&&d.push(S,C,_)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new H,d=new H,p=new H;for(let v=0;v<=n;v++){let A=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(A))*Math.cos(x),d.y=(e+t*Math.cos(A))*Math.sin(x),d.z=t*Math.sin(A),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let A=1;A<=s;A++){let g=(s+1)*v+A-1,x=(s+1)*(v-1)+A-1,E=(s+1)*(v-1)+A,S=(s+1)*v+A;l.push(g,x,S),l.push(x,E,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},rs=class i extends qt{constructor(e=new Hl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new xe,u=new H,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function v(){for(let E=0;E<t;E++)A(E);A(r===!1?t:0),x(),g()}function A(E){u=e.getPointAt(E/t,u);let S=o.normals[E],C=o.binormals[E];for(let _=0;_<=s;_++){let m=_/s*Math.PI*2,y=Math.sin(m),D=-Math.cos(m);l.x=D*S.x+y*C.x,l.y=D*S.y+y*C.y,l.z=D*S.z+y*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let C=(s+1)*(E-1)+(S-1),_=(s+1)*E+(S-1),m=(s+1)*E+S,y=(s+1)*(E-1)+S;p.push(C,_,y),p.push(_,m,y)}}function x(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ju[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xl=class extends Ls{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ct(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};nf={clone:yo,merge:Ai},hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hy,this.fragmentShader=fy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=uy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ju=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nr=class extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$u=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Or=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},th=class extends Or{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ud,endingEnd:Ud}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nd:r=e,a=2*t-n;break;case Od:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nd:o=e,l=2*n-t;break;case Od:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,A=v*p,g=-f*A+2*f*v-f*p,x=(1+f)*A+(-1.5-2*f)*v+(-.5+f)*p+1,E=(-1-d)*A+(1.5+d)*v+.5*p,S=d*A-d*v;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+x*o[c+C]+E*o[l+C]+S*o[h+C];return r}},nh=class extends Or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},ih=class extends Or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sh=class extends Or{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),v=1-p;for(let A=0;A!==a;++A)r[A]=o[c+A]*v+o[l+A]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],A=o[l+p],g=d*f+p*2,x=h[g],E=h[g+1],S=e*f+p*2,C=u[S],_=u[S+1],m=py(n,t,x,C,s);r[p]=i0(m,v,E,_,A)}return r}};Ji=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Mu(e.settings)&&(n.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sl:t=this.InterpolantFactoryMethodDiscrete;break;case zu:t=this.InterpolantFactoryMethodLinear;break;case Cu:t=this.InterpolantFactoryMethodSmooth;break;case Fd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return At("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sl;case this.InterpolantFactoryMethodLinear:return zu;case this.InterpolantFactoryMethodSmooth:return Cu;case this.InterpolantFactoryMethodBezier:return Fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Mu(this.settings)&&(ag(this.settings.inTangents,e),ag(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Mu(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){mt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&m1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ji.prototype.ValueTypeName="";Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=zu;zr=class extends Ji{constructor(e,t,n){super(e,t,n)}};zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Sl;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;rh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}};rh.prototype.ValueTypeName="color";oh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}};oh.prototype.ValueTypeName="number";ah=class extends Or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};Yl.prototype.ValueTypeName="quaternion";Yl.prototype.InterpolantFactoryMethodSmooth=void 0;kr=class extends Ji{constructor(e,t,n){super(e,t,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Sl;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;lh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}};lh.prototype.ValueTypeName="vector";ch=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s0=new ch,uh=class{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";hh=class extends wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pd=new ht,cg=new H,ug=new H,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(cg),ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ug),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bu=new H,Tu=new ii,Cs=new H,Zi=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bu,Tu,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Tu,Cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bu,Tu,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Tu,Cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Br=new H,hg=new xe,fg=new xe,yi=class extends Zi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ku*2*Math.atan(Math.tan(sd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,hg,fg),t.subVectors(fg,hg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ql=class extends Zi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gd=class extends fh{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kl=class extends hh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new Gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ea=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},la=-90,ca=1,Sa=class extends wi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yi(la,ca,e,t);s.layers=this.layers,this.add(s);let r=new yi(la,ca,e,t);r.layers=this.layers,this.add(r);let o=new yi(la,ca,e,t);o.layers=this.layers,this.add(o);let a=new yi(la,ca,e,t);a.layers=this.layers,this.add(a);let l=new yi(la,ca,e,t);l.layers=this.layers,this.add(l);let c=new yi(la,ca,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dh=class extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xp="\\[\\]\\.:\\/",my=new RegExp("["+xp+"]","g"),vp="[^"+xp+"]",Ay="[^"+xp.replace("\\.","")+"]",gy=/((?:WC+[\/:])*)/.source.replace("WC",vp),xy=/(WCOD+)?/.source.replace("WCOD",Ay),vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vp),yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vp),_y=new RegExp("^"+gy+xy+vy+yy+"$"),wy=["material","materials","bones","map"],Du=["__proto__","constructor","prototype"],Vd=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(my,"")}static parseTrackName(e){let t=_y.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){At("PropertyBinding: No target node found for track: "+this.path+".");return}if(Du.includes(n)||Du.includes(t.objectIndex)||Du.includes(s)||Du.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=Vd;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ZT=new Float32Array(1),dg=new ht,mo=class{constructor(e,t,n=0,s=1/0){this.ray=new ya(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dg),this}intersectObject(e,t=!0,n=[]){return Qd(e,this,n,t),n.sort(pg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Qd(e[s],this,n,t);return n.sort(pg),n}};Wd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function b0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cy(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],A=f[p];A.start<=v.start+v.count+1?v.count=Math.max(v.count,A.start+A.count-v.start):(++d,f[d]=A)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let A=f[p];i.bufferSubData(u,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function af(i,e,t){return new oc(i,{minFilter:ls,generateMipmaps:e,type:Vn,colorSpace:Ml,depthBuffer:t})}function Ra(i,e,t){return new $t({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Si,blending:go,depthTest:!1,depthWrite:!1})}function r0(i){return Ra(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function o0(i){return Ra(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function hE(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function dE(i,e,t,n,s,r){let o=new ct(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(C){let _=C.isScene===!0?C.background:null;if(_&&_.isTexture){let m=_.mapping;(m===dr||m===Vr||m===Jl||m===Zl)&&C.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=A(C):_=e.get(_)}return _}function A(C){let _=C.background,m=d.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(C,m));let y=C.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==y){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Sp(i)),m.renderTarget=p.fromTexture(_,y,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function g(C){let _=!1,m=v(C);m===null?E(o,a):m&&m.isColor&&(E(m,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(C,_){let m=v(_);m&&m.isCubeTexture?(c===void 0&&(c=new Ht(new Zn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:yo(ks.backgroundCube.uniforms),vertexShader:ks.backgroundCube.vertexShader,fragmentShader:ks.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fE.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(T0),c.material.toneMapped=Wt.getTransfer(m.colorSpace)!==tn,(u!==m||h!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ht(new Tn(2,2),new $t({name:"BackgroundMaterial",uniforms:yo(ks.background.uniforms),vertexShader:ks.background.vertexShader,fragmentShader:ks.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(m.colorSpace)!==tn,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,_){C.getRGB(sf,gp(i)),t.buffers.color.setClear(sf.r,sf.g,sf.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,_=1){o.set(C),a=_,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,E(o,a)},render:g,addToRenderList:x,dispose:S}}function pE(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,M,R,N,O){let F=!1,L=h(T,N,R,M);r!==L&&(r=L,c(r.object)),F=d(T,N,R,O),F&&p(T,N,R,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(T,M,R,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,M,R,N){let O=N.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let L=T.isInstancedMesh===!0?T.id:0,W=F[L];W===void 0&&(W={},F[L]=W);let G=W[R.id];G===void 0&&(G={},W[R.id]=G);let Z=G[O];return Z===void 0&&(Z=f(l()),G[O]=Z),Z}function f(T){let M=[],R=[],N=[];for(let O=0;O<t;O++)M[O]=0,R[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:R,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,M,R,N){let O=r.attributes,F=M.attributes,L=0,W=R.getAttributes();for(let G in W)if(W[G].location>=0){let k=O[G],V=F[G];if(V===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),k===void 0||k.attribute!==V||V&&k.data!==V.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function p(T,M,R,N){let O={},F=M.attributes,L=0,W=R.getAttributes();for(let G in W)if(W[G].location>=0){let k=F[G];k===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(k=T.instanceColor));let V={};V.attribute=k,k&&k.data&&(V.data=k.data),O[G]=V,L++}r.attributes=O,r.attributesNum=L,r.index=N}function v(){let T=r.newAttributes;for(let M=0,R=T.length;M<R;M++)T[M]=0}function A(T){g(T,0)}function g(T,M){let R=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;R[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),O[T]!==M&&(i.vertexAttribDivisor(T,M),O[T]=M)}function x(){let T=r.newAttributes,M=r.enabledAttributes;for(let R=0,N=M.length;R<N;R++)M[R]!==T[R]&&(i.disableVertexAttribArray(R),M[R]=0)}function E(T,M,R,N,O,F,L){L===!0?i.vertexAttribIPointer(T,M,R,O,F):i.vertexAttribPointer(T,M,R,N,O,F)}function S(T,M,R,N){v();let O=N.attributes,F=R.getAttributes(),L=M.defaultAttributeValues;for(let W in F){let G=F[W];if(G.location>=0){let Z=O[W];if(Z===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let k=Z.normalized,V=Z.itemSize,$=e.get(Z);if($===void 0)continue;let Y=$.buffer,ie=$.type,X=$.bytesPerElement,ae=ie===i.INT||ie===i.UNSIGNED_INT||Z.gpuType===Ah;if(Z.isInterleavedBufferAttribute){let ne=Z.data,ee=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ve=Z.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe,ne.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let fe=0;fe<G.locationSize;fe++)A(G.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let fe=0;fe<G.locationSize;fe++)E(G.location+fe,V/G.locationSize,ie,k,ee*X,(ve+V/G.locationSize*fe)*X,ae)}else{if(Z.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)g(G.location+ne,Z.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ne=0;ne<G.locationSize;ne++)A(G.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ne=0;ne<G.locationSize;ne++)E(G.location+ne,V/G.locationSize,ie,k,V*X,V/G.locationSize*ne*X,ae)}}else if(L!==void 0){let k=L[W];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(G.location,k);break;case 3:i.vertexAttrib3fv(G.location,k);break;case 4:i.vertexAttrib4fv(G.location,k);break;default:i.vertexAttrib1fv(G.location,k)}}}}x()}function C(){D();for(let T in n){let M=n[T];for(let R in M){let N=M[R];for(let O in N){let F=N[O];for(let L in F)u(F[L].object),delete F[L];delete N[O]}}delete n[T]}}function _(T){if(n[T.id]===void 0)return;let M=n[T.id];for(let R in M){let N=M[R];for(let O in N){let F=N[O];for(let L in F)u(F[L].object),delete F[L];delete N[O]}}delete n[T.id]}function m(T){for(let M in n){let R=n[M];for(let N in R){let O=R[N];if(O[T.id]===void 0)continue;let F=O[T.id];for(let L in F)u(F[L].object),delete F[L];delete O[T.id]}}}function y(T){for(let M in n){let R=n[M],N=T.isInstancedMesh===!0?T.id:0,O=R[N];if(O!==void 0){for(let F in O){let L=O[F];for(let W in L)u(L[W].object),delete L[W];delete O[F]}delete R[N],Object.keys(R).length===0&&delete n[M]}}}function D(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:A,disableUnusedAttributes:x}}function mE(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function AE(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==cs&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let y=m===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==li&&m!==mi&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(At("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:A,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:C,samples:_}}function gE(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,A=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!A)r?u(null):c();else{let x=r?0:n,E=x*4,S=g.clippingState||null;l.value=S,S=u(p,f,E,d);for(let C=0;C!==E;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,A=null;if(v!==0){if(A=l.value,p!==!0||A===null){let g=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(A===null||A.length<g)&&(A=new Float32Array(g));for(let E=0,S=d;E!==v;++E,S+=4)o.copy(h[E]).applyMatrix4(x,a),o.normal.toArray(A,S),A[S+3]=o.constant}l.value=A,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,A}}function EE(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${D0}u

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
	`)}function SE(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function ME(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vE}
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
	`)}function bE(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Jl||d===Zl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new oc(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Jl||d===Zl,v=d===dr||d===Vr;if(p||v){let A=t.get(f),g=A!==void 0?A.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new lf(i)),A=p?n.fromEquirectangular(f,A):n.fromCubemap(f,A),A.texture.pmremVersion=f.pmremVersion,t.set(f,A),A.texture;if(A!==void 0)return A.texture;{let x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new lf(i)),A=p?n.fromEquirectangular(f):n.fromCubemap(f),A.texture.pmremVersion=f.pmremVersion,t.set(f,A),f.addEventListener("dispose",u),A.texture):null}}}return f}function a(f,d){return d===Jl?f.mapping=dr:d===Zl&&(f.mapping=Vr),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function TE(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function DE(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let A in p.attributes)e.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let A in v)e.update(v[A],i.ARRAY_BUFFER)}function h(p){let v=p.index,A=p.attributes.position,g=0;if(A===void 0)return;let x=v!==null?v.count:A.count-1,E=A.count>=65535?ur:cr,S=new E(Math.ceil(x/3)*6,1),C=S.array;if(v!==null){let m=v.array;g=v.version;for(let y=0,D=0;y<x;y+=3){let w=m[y+0],T=m[y+1],M=m[y+2];C[D++]=w,C[D++]=T,C[D++]=T,C[D++]=M,C[D++]=M,C[D++]=w}}else{g=A.version;for(let m=0,y=0;m<x;m+=3){let D=m+0,w=m+1,T=m+2;C[y++]=D,C[y++]=w,C[y++]=w,C[y++]=T,C[y++]=T,C[y++]=D}}S.version=g;let _=r.get(p);_&&e.remove(_),r.set(p,S)}function f(p){let v=r.get(p);if(v){let A=p.index;A!==null&&v.version<A.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function CE(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let A=0;A<d;A++)v+=f[A];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function RE(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function BE(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let D=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let S=a.attributes.position.count*E,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*C*4*h),m=new Cl(_,S,C,h);m.type=mi,m.needsUpdate=!0;let y=E*4;for(let w=0;w<h;w++){let T=A[w],M=g[w],R=x[w],N=S*C*4*w;for(let O=0;O<T.count;O++){let F=O*y;d===!0&&(s.fromBufferAttribute(T,O),_[N+F+0]=s.x,_[N+F+1]=s.y,_[N+F+2]=s.z,_[N+F+3]=0),p===!0&&(s.fromBufferAttribute(M,O),_[N+F+4]=s.x,_[N+F+5]=s.y,_[N+F+6]=s.z,_[N+F+7]=0),v===!0&&(s.fromBufferAttribute(R,O),_[N+F+8]=s.x,_[N+F+9]=s.y,_[N+F+10]=s.z,_[N+F+11]=R.itemSize===4?s.w:1)}}f={count:h,texture:m,size:new xe(S,C)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function IE(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function LE(i,e,t,n,s,r){let o=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let h=new ju({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ht(u,h),d=new ql(-1,1,1,-1,0,1),p=null,v=null,A=!1,g,x=null,E=[],S=!1,C=performance.now();this.setSize=function(_,m){o.setSize(_,m),a!==null&&a.setSize(_,m),l!==null&&l.setSize(_,m);for(let y=0;y<E.length;y++){let D=E[y];D.setSize&&D.setSize(_,m)}},this.setEffects=function(_){E=_,S=E.length>0&&E[0].isRenderPass===!0;let m=o.width,y=o.height;E.length>0&&a===null&&(a=new An(m,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new An(m,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(w=>w.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new _s(m,y),r===!0&&(c.format=Os,c.type=vo)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let w=0;w<E.length;w++){let T=E[w];T.setSize&&T.setSize(m,y),D&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(_,m){if(A||_.toneMapping===Ns&&E.length===0)return!1;if(x=m,m!==null){let y=m.width,D=m.height;(o.width!==y||o.height!==D)&&this.setSize(y,D)}return S===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Ns,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,A=!0;let m=performance.now(),y=(m-C)/1e3;C=m;let D=o,w=a;for(let T=0;T<E.length;T++){let M=E[T];M.enabled!==!1&&(M.render(_,w,D,y),M.needsSwap!==!1&&(D=w,w=w===a?l:a))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,h.defines={},Wt.getTransfer(p)===tn&&(h.defines.SRGB_TRANSFER="");let T=PE[v];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(x),_.render(f,d),x=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=c0[s];if(r===void 0&&(r=new Float32Array(s),c0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uf(i,e){let t=u0[e];t===void 0&&(t=new Int32Array(e),u0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function FE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function UE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2fv(this.addr,e),$n(t,e)}}function NE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jn(t,e))return;i.uniform3fv(this.addr,e),$n(t,e)}}function OE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4fv(this.addr,e),$n(t,e)}}function zE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$n(t,e)}else{if(jn(t,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),$n(t,n)}}function kE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$n(t,e)}else{if(jn(t,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),$n(t,n)}}function HE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$n(t,e)}else{if(jn(t,n))return;h0.set(n),i.uniformMatrix4fv(this.addr,!1,h0),$n(t,n)}}function GE(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function VE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2iv(this.addr,e),$n(t,e)}}function QE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3iv(this.addr,e),$n(t,e)}}function WE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4iv(this.addr,e),$n(t,e)}}function XE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function YE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2uiv(this.addr,e),$n(t,e)}}function qE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3uiv(this.addr,e),$n(t,e)}}function KE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4uiv(this.addr,e),$n(t,e)}}function hf(i){return i.version===0&&(i.compareFunction=dp,i.needsUpdate=!0),i}function JE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hf(B0):r=R0,t.setTexture2D(e||r,s)}function ZE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||L0,s)}function jE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hf(I0):r=F0,t.setTextureCube(e||r,s)}function $E(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||P0,s)}function eS(i){switch(i){case 5126:return FE;case 35664:return UE;case 35665:return NE;case 35666:return OE;case 35674:return zE;case 35675:return kE;case 35676:return HE;case 5124:case 35670:return GE;case 35667:case 35671:return VE;case 35668:case 35672:return QE;case 35669:case 35673:return WE;case 5125:return XE;case 36294:return YE;case 36295:return qE;case 36296:return KE;case 35678:case 36198:case 36298:case 36306:case 35682:return JE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return jE;case 36289:case 36303:case 36311:case 36292:return $E}}function tS(i,e){i.uniform1fv(this.addr,e)}function nS(i,e){let t=Ba(e,this.size,2);i.uniform2fv(this.addr,t)}function iS(i,e){let t=Ba(e,this.size,3);i.uniform3fv(this.addr,t)}function sS(i,e){let t=Ba(e,this.size,4);i.uniform4fv(this.addr,t)}function rS(i,e){let t=Ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oS(i,e){let t=Ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aS(i,e){let t=Ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lS(i,e){i.uniform1iv(this.addr,e)}function cS(i,e){i.uniform2iv(this.addr,e)}function uS(i,e){i.uniform3iv(this.addr,e)}function hS(i,e){i.uniform4iv(this.addr,e)}function fS(i,e){i.uniform1uiv(this.addr,e)}function dS(i,e){i.uniform2uiv(this.addr,e)}function pS(i,e){i.uniform3uiv(this.addr,e)}function mS(i,e){i.uniform4uiv(this.addr,e)}function AS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hf(B0):o=R0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function gS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||L0,r[o])}function xS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hf(I0):o=F0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function vS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||P0,r[o])}function yS(i){switch(i){case 5126:return tS;case 35664:return nS;case 35665:return iS;case 35666:return sS;case 35674:return rS;case 35675:return oS;case 35676:return aS;case 5124:case 35670:return lS;case 35667:case 35671:return cS;case 35668:case 35672:return uS;case 35669:case 35673:return hS;case 5125:return fS;case 36294:return dS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return vS}}function p0(i,e){i.seq.push(e),i.map[e.id]=e}function _S(i,e,t){let n=i.name,s=n.length;for(wp.lastIndex=0;;){let r=wp.exec(n),o=wp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){p0(t,c===void 0?new Mp(a,i,e):new bp(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Tp(a),p0(t,h)),t=h}}}function m0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function SS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function MS(i){Wt._getMatrix(A0,Wt.workingColorSpace,i);let e=`mat3( ${A0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case bl:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function g0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+SS(i.getShaderSource(e),a)}else return r}function bS(i,e){let t=MS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function DS(i,e){let t=TS[e];return t===void 0?(At("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function CS(){Wt.getLuminanceCoefficients(rf);let i=rf.x.toFixed(4),e=rf.y.toFixed(4),t=rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function BS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rc(i){return i!==""}function x0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Dp(i){return i.replace(PS,LS)}function LS(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dp(t)}function y0(i){return i.replace(FS,US)}function US(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function OS(i){return NS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function kS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function GS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":HS[i.combine]||"ENVMAP_BLENDING_NONE"}function VS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=OS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kS(t),h=GS(t),f=RS(t),d=BS(r),p=s.createProgram(),v,A,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rc).join(`
`),v.length>0&&(v+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rc).join(`
`),A.length>0&&(A+=`
`)):(v=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),A=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ns?"#define TONE_MAPPING":"",t.toneMapping!==Ns?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ns?DS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,bS("linearToOutputTexel",t.outputColorSpace),CS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rc).join(`
`)),o=Dp(o),o=x0(o,t),o=v0(o,t),a=Dp(a),a=x0(a,t),a=v0(a,t),o=y0(o),a=y0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,A=["#define varying in",t.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let x=g+v+o,E=g+A+a,S=m0(s,s.VERTEX_SHADER,x),C=m0(s,s.FRAGMENT_SHADER,E);s.attachShader(p,S),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(w){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(p)||"",M=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(C)||"",N=T.trim(),O=M.trim(),F=R.trim(),L=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,C);else{let G=g0(s,S,"vertex"),Z=g0(s,C,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+G+`
`+Z)}else N!==""?At("WebGLProgram: Program Info Log:",N):(O===""||F==="")&&(W=!1);W&&(w.diagnostics={runnable:L,programLog:N,vertexShader:{log:O,prefix:v},fragmentShader:{log:F,prefix:A}})}s.deleteShader(S),s.deleteShader(C),m=new Ca(s,p),y=IS(s,p)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,wS)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ES++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}function WS(i){return i===Qr||i===nc||i===ic}function XS(i,e,t,n,s,r){let o=new ma,a=new Cp,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,y,D,w,T,M){let R=w.fog,N=T.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,L=e.get(m.envMap||O,F),W=f[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&At("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,k=Z!==void 0?Z.length:0,V=0;N.morphAttributes.position!==void 0&&(V=1),N.morphAttributes.normal!==void 0&&(V=2),N.morphAttributes.color!==void 0&&(V=3);let $,Y,ie,X;if(W){let We=ks[W];$=We.vertexShader,Y=We.fragmentShader}else{$=m.vertexShader,Y=m.fragmentShader;let We=a.getVertexShaderStage(m),Et=a.getFragmentShaderStage(m);a.update(m,We,Et),ie=We.id,X=Et.id}let ae=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ee=T.isInstancedMesh===!0,ve=T.isBatchedMesh===!0,fe=!!m.map,ce=!!m.matcap,Qe=!!L,le=Qe&&L.isPMREMTexture===!0,we=!!m.aoMap,_e=!!m.lightMap,Ne=!!m.bumpMap&&m.wireframe===!1,be=!!m.normalMap,Ve=!!m.displacementMap,Fe=!!m.emissiveMap,rt=!!m.metalnessMap,at=!!m.roughnessMap,Mt=m.anisotropy>0,q=m.clearcoat>0,ln=m.diffuseRoughness>0,wt=m.dispersion>0,on=m.retroreflectivity>0,Re=m.iridescence>0,bt=m.sheen>0,Ke=m.transmission>0,xt=Mt&&!!m.anisotropyMap,z=q&&!!m.clearcoatMap,B=q&&!!m.clearcoatNormalMap,te=q&&!!m.clearcoatRoughnessMap,Se=ln&&!!m.diffuseRoughnessMap,ye=Re&&!!m.iridescenceMap,Be=Re&&!!m.iridescenceThicknessMap,Ue=bt&&!!m.sheenColorMap,me=bt&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,Ie=!!m.specularColorMap,Ze=!!m.specularIntensityMap,Q=Ke&&!!m.transmissionMap,de=Ke&&!!m.thicknessMap,Me=!!m.gradientMap,De=!!m.alphaMap,Ce=m.alphaTest>0,Pe=!!m.alphaHash,pt=!!m.extensions,Ee=Ns;m.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ut=le?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,$e={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:Y,defines:m.defines,customVertexShaderID:ie,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:ve,batchingColor:ve&&T._colorsTexture!==null,instancing:ee,instancingColor:ee&&T.instanceColor!==null,instancingMorph:ee&&T.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:fe,matcap:ce,envMap:Qe,envMapMode:Qe&&L.mapping,envMapPMREM:le,envMapMaxLod:le?ut.length-1:null,envMapSize:le?ut[0].width:null,aoMap:we,lightMap:_e,bumpMap:Ne,normalMap:be,displacementMap:Ve,emissiveMap:Fe,normalMapObjectSpace:be&&m.normalMapType===Og,normalMapTangentSpace:be&&m.normalMapType===jh,packedNormalMap:be&&m.normalMapType===jh&&WS(m.normalMap.format),metalnessMap:rt,roughnessMap:at,anisotropy:Mt,anisotropyMap:xt,clearcoat:q,clearcoatMap:z,clearcoatNormalMap:B,clearcoatRoughnessMap:te,diffuseRoughness:ln,diffuseRoughnessMap:Se,dispersion:wt,retroreflection:on,iridescence:Re,iridescenceMap:ye,iridescenceThicknessMap:Be,sheen:bt,sheenColorMap:Ue,sheenRoughnessMap:me,specularMap:Ae,specularColorMap:Ie,specularIntensityMap:Ze,transmission:Ke,transmissionMap:Q,thicknessMap:de,gradientMap:Me,opaque:m.transparent===!1&&m.blending===ba&&m.alphaToCoverage===!1,alphaMap:De,alphaTest:Ce,alphaHash:Pe,combine:m.combine,mapUv:fe&&d(m.map.channel),aoMapUv:we&&d(m.aoMap.channel),lightMapUv:_e&&d(m.lightMap.channel),bumpMapUv:Ne&&d(m.bumpMap.channel),normalMapUv:be&&d(m.normalMap.channel),displacementMapUv:Ve&&d(m.displacementMap.channel),emissiveMapUv:Fe&&d(m.emissiveMap.channel),metalnessMapUv:rt&&d(m.metalnessMap.channel),roughnessMapUv:at&&d(m.roughnessMap.channel),anisotropyMapUv:xt&&d(m.anisotropyMap.channel),clearcoatMapUv:z&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:B&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(m.sheenRoughnessMap.channel),specularMapUv:Ae&&d(m.specularMap.channel),specularColorMapUv:Ie&&d(m.specularColorMap.channel),specularIntensityMapUv:Ze&&d(m.specularIntensityMap.channel),transmissionMapUv:Q&&d(m.transmissionMap.channel),thicknessMapUv:de&&d(m.thicknessMap.channel),alphaMapUv:De&&d(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||Mt),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!N.attributes.uv&&(fe||De),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&be===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:V,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(We=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:fe&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===tn,decodeVideoTextureEmissive:Fe&&m.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(m.emissiveMap.colorSpace)===tn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Gn,flipSided:m.side===Si,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&m.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)y.push(D),y.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(A(y,m),g(y,m)),y.push(m.customProgramCacheKey),y.join()}function A(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function g(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let y=f[m.type],D;if(y){let w=ks[y];D=nf.clone(w.uniforms)}else D=m.uniforms;return D}function E(m,y){let D=u.get(y);return D!==void 0?++D.usedTimes:(D=new VS(i,y,m,s),c.push(D),u.set(y,D)),D}function S(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function C(m){a.remove(m)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:_}}function YS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function w0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function E0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,A,g){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:A,group:g},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=A,x.group=g),e++,x}function l(f,d,p,v,A,g,x){x.reversedDepth===!0&&(A=-A);let E=a(f,d,p,v,A,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(f,d,p,v,A,g){let x=a(f,d,p,v,A,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||qS),n.length>1&&n.sort(d||w0),s.length>1&&s.sort(d||w0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function KS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new E0,i.set(n,[o])):s>=r.length?(o=new E0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function JS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ct};break;case"SpotLight":t={position:new H,direction:new H,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function ZS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function $S(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eM(i){let e=new JS,t=ZS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ht,o=new ht;function a(c){let u=0,h=0,f=0,d=0,p=0,v=0,A=0,g=0,x=0,E=0,S=0,C=0,_=0,m=0,y=0,D=0;c.sort($S);for(let T=0,M=c.length;T<M;T++){let R=c[T],N=R.color,O=R.intensity,F=R.distance,L=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Qr?L=R.shadow.map.texture:L=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*O,h+=N.g*O,f+=N.b*O;else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=L;let k=G.getViewportCount();for(let V=0;V<k;V++)n.sunShadowMatrix[v+V]=G.getMatrix(V),n.sunShadowCascade[v+V]=G._cascadeData[V];v+=k,p++}n.sun[d]=W,d++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[A]=Z,n.directionalShadowMap[A]=L,n.directionalShadowMatrix[A]=R.shadow.matrix,C++}n.directional[A]=W,A++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(N).multiplyScalar(O),W.distance=F,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[x]=W;let G=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,G.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=L,m++}x++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(N).multiplyScalar(O),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=W,E++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(O),W.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[S]=W,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let w=n.hash;(w.sunLength!==d||w.directionalLength!==A||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==E||w.hemiLength!==S||w.numSunShadows!==p||w.numDirectionalShadows!==C||w.numPointShadows!==_||w.numSpotShadows!==m||w.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=A,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,w.sunLength=d,w.directionalLength=A,w.pointLength=g,w.spotLength=x,w.rectAreaLength=E,w.hemiLength=S,w.numSunShadows=p,w.numDirectionalShadows=C,w.numPointShadows=_,w.numSpotShadows=m,w.numSpotMaps=y,n.version=jS++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,A=0,g=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(S.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let C=n.hemi[A];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),A++}}}return{setup:a,setupView:l,state:n}}function S0(i){let e=new eM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new S0(i),e.set(s,[a])):r>=o.length?(a=new S0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function oM(i,e,t){let n=new Fr,s=new xe,r=new xe,o=new Ct,a=new $u,l=new eh,c={},u=t.maxTextureSize,h={[Hr]:Si,[Si]:Hr,[Gn]:Gn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(p,f),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let g=this.type;this.render=function(_,m,y){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||_.length===0)return;this.type===gg&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let D=i.getRenderTarget(),w=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),M=i.state;M.setBlending(go),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let R=g!==this.type;R&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=_.length;N<O;N++){let F=_[N],L=F.shadow;if(L===void 0){At("WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let W=L.getFrameExtents();s.multiply(W),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,L.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||R===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ma){if(F.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new An(s.x,s.y,{format:Qr,type:Vn,minFilter:ai,magFilter:ai,generateMipmaps:!1}),L.map.texture.name=F.name+".shadowMap",L.map.depthTexture=new _s(s.x,s.y,mi),L.map.depthTexture.name=F.name+".shadowMapDepth",L.map.depthTexture.format=Is,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=nn,L.map.depthTexture.magFilter=nn}else F.isPointLight?(L.map=new oc(s.x),L.map.depthTexture=new Ul(s.x,Es)):(L.map=new An(s.x,s.y),L.map.depthTexture=new _s(s.x,s.y,Es)),L.map.depthTexture.name=F.name+".shadowMap",L.map.depthTexture.format=Is,this.type===Ao?(L.map.depthTexture.compareFunction=G?fp:hp,L.map.depthTexture.minFilter=ai,L.map.depthTexture.magFilter=ai):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=nn,L.map.depthTexture.magFilter=nn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let Z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();F.isPointLight!==!0&&L.updateMatrices(F,y);let k=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let V=0;V<Z;V++){let $=L.getCamera(V);if(F.isPointLight){let Y=L.camera,ie=L.matrix,X=F.distance||Y.far;X!==Y.far&&(Y.far=X,Y.updateProjectionMatrix()),sc.setFromMatrixPosition(F.matrixWorld),Y.position.copy(sc),Ep.copy(Y.position),Ep.add(sM[V]),Y.up.copy(rM[V]),Y.lookAt(Ep),Y.updateMatrixWorld(),ie.makeTranslation(-sc.x,-sc.y,-sc.z),M0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),L._frustum.setFromProjectionMatrix(M0,Y.coordinateSystem,Y.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,V),i.clear();else{V===0&&(i.setRenderTarget(L.map),i.clear());let Y=L.getViewport(V);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),M.viewport(o)}n=L.getFrustum(V),S(m,y,$,F,k,this.type)}L.isPointLightShadow!==!0&&this.type===Ma&&x(L,y),L.needsUpdate=!1}g=this.type,A.needsUpdate=!1,i.setRenderTarget(D,w,T)};function x(_,m){let y=e.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new An(s.x,s.y,{format:Qr,type:Vn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(m,null,y,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(m,null,y,d,v,null)}function E(_,m,y,D){let w=null,T=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)w=T;else if(w=y.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let M=w.uuid,R=m.uuid,N=c[M];N===void 0&&(N={},c[M]=N);let O=N[R];O===void 0&&(O=w.clone(),N[R]=O,m.addEventListener("dispose",C)),w=O}if(w.visible=m.visible,w.wireframe=m.wireframe,D===Ma?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:h[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let M=i.properties.get(w);M.light=y}return w}function S(_,m,y,D,w,T){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&T===Ma)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let N=e.update(_),O=_.material;if(Array.isArray(O)){let F=N.groups;for(let L=0,W=F.length;L<W;L++){let G=F[L],Z=O[G.materialIndex];if(Z&&Z.visible){let k=E(_,Z,D,T);_.onBeforeShadow(i,_,m,y,N,k,G),i.renderBufferDirect(y,null,N,k,_,G),_.onAfterShadow(i,_,m,y,N,k,G)}}}else if(O.visible){let F=E(_,O,D,T);_.onBeforeShadow(i,_,m,y,N,F,null),i.renderBufferDirect(y,null,N,F,_,null),_.onAfterShadow(i,_,m,y,N,F,null)}}let R=_.children;for(let N=0,O=R.length;N<O;N++)S(R[N],m,y,D,w,T)}function C(_){_.target.removeEventListener("dispose",C);for(let y in c){let D=c[y],w=_.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}function aM(i,e){function t(){let Q=!1,de=new Ct,Me=null,De=new Ct(0,0,0,0);return{setMask:function(Ce){Me!==Ce&&!Q&&(i.colorMask(Ce,Ce,Ce,Ce),Me=Ce)},setLocked:function(Ce){Q=Ce},setClear:function(Ce,Pe,pt,Ee,ut){ut===!0&&(Ce*=Ee,Pe*=Ee,pt*=Ee),de.set(Ce,Pe,pt,Ee),De.equals(de)===!1&&(i.clearColor(Ce,Pe,pt,Ee),De.copy(de))},reset:function(){Q=!1,Me=null,De.set(-1,0,0,0)}}}function n(){let Q=!1,de=!1,Me=null,De=null,Ce=null;return{setReversed:function(Pe){if(de!==Pe){let pt=e.get("EXT_clip_control");Pe?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),de=Pe;let Ee=Ce;Ce=null,this.setClear(Ee)}},getReversed:function(){return de},setTest:function(Pe){Pe?ne(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Pe){Me!==Pe&&!Q&&(i.depthMask(Pe),Me=Pe)},setFunc:function(Pe){if(de&&(Pe=qg[Pe]),De!==Pe){switch(Pe){case Bu:i.depthFunc(i.NEVER);break;case Iu:i.depthFunc(i.ALWAYS);break;case Pu:i.depthFunc(i.LESS);break;case ha:i.depthFunc(i.LEQUAL);break;case Lu:i.depthFunc(i.EQUAL);break;case Fu:i.depthFunc(i.GEQUAL);break;case Uu:i.depthFunc(i.GREATER);break;case Nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Pe}},setLocked:function(Pe){Q=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,de&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){Q=!1,Me=null,De=null,Ce=null,de=!1}}}function s(){let Q=!1,de=null,Me=null,De=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null;return{setTest:function($e){Q||($e?ne(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!Q&&(i.stencilMask($e),de=$e)},setFunc:function($e,We,Et){(Me!==$e||De!==We||Ce!==Et)&&(i.stencilFunc($e,We,Et),Me=$e,De=We,Ce=Et)},setOp:function($e,We,Et){(Pe!==$e||pt!==We||Ee!==Et)&&(i.stencilOp($e,We,Et),Pe=$e,pt=We,Ee=Et)},setLocked:function($e){Q=$e},setClear:function($e){ut!==$e&&(i.clearStencil($e),ut=$e)},reset:function(){Q=!1,de=null,Me=null,De=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,A=!1,g=null,x=null,E=null,S=null,C=null,_=null,m=null,y=new ct(0,0,0),D=0,w=!1,T=null,M=null,R=null,N=null,O=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,W=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=W>=2);let Z=null,k={},V=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),Y=new Ct().fromArray(V),ie=new Ct().fromArray($);function X(Q,de,Me,De){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(Q,Pe),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Me;pt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(de+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let ae={};ae[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(ha),be(!1),Ve(Xd),ne(i.CULL_FACE),_e(go);function ne(Q){u[Q]!==!0&&(i.enable(Q),u[Q]=!0)}function ee(Q){u[Q]!==!1&&(i.disable(Q),u[Q]=!1)}function ve(Q,de){return Q===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===de&&f[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),f[i.DRAW_FRAMEBUFFER]=de,f[i.READ_FRAMEBUFFER]=de,!0):f[Q]===de?!1:(i.bindFramebuffer(Q,de),f[Q]=de,!0)}function fe(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),f[Q]||null}function ce(Q,de){let Me=p,De=!1;if(Q){Me=d.get(de),Me===void 0&&(Me=[],d.set(de,Me));let Ce=Q.textures;if(Me.length!==Ce.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,pt=Ce.length;Pe<pt;Pe++)Me[Pe]=i.COLOR_ATTACHMENT0+Pe;Me.length=Ce.length,De=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,De=!0);De&&i.drawBuffers(Me)}function Qe(Q){return v!==Q?(i.useProgram(Q),v=Q,!0):!1}let le={[xo]:i.FUNC_ADD,[xg]:i.FUNC_SUBTRACT,[vg]:i.FUNC_REVERSE_SUBTRACT};le[yg]=i.MIN,le[_g]=i.MAX;let we={[as]:i.ZERO,[Cn]:i.ONE,[wg]:i.SRC_COLOR,[Gr]:i.SRC_ALPHA,[Dg]:i.SRC_ALPHA_SATURATE,[bg]:i.DST_COLOR,[Sg]:i.DST_ALPHA,[Eg]:i.ONE_MINUS_SRC_COLOR,[fr]:i.ONE_MINUS_SRC_ALPHA,[Tg]:i.ONE_MINUS_DST_COLOR,[Mg]:i.ONE_MINUS_DST_ALPHA,[Cg]:i.CONSTANT_COLOR,[Rg]:i.ONE_MINUS_CONSTANT_COLOR,[Bg]:i.CONSTANT_ALPHA,[Ig]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(Q,de,Me,De,Ce,Pe,pt,Ee,ut,$e){if(Q===go){A===!0&&(ee(i.BLEND),A=!1);return}if(A===!1&&(ne(i.BLEND),A=!0),Q!==os){if(Q!==g||$e!==w){if((x!==xo||C!==xo)&&(i.blendEquation(i.FUNC_ADD),x=xo,C=xo),$e)switch(Q){case ba:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yd:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",Q);break}else switch(Q){case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",Q);break}E=null,S=null,_=null,m=null,y.set(0,0,0),D=0,g=Q,w=$e}return}Ce=Ce||de,Pe=Pe||Me,pt=pt||De,(de!==x||Ce!==C)&&(i.blendEquationSeparate(le[de],le[Ce]),x=de,C=Ce),(Me!==E||De!==S||Pe!==_||pt!==m)&&(i.blendFuncSeparate(we[Me],we[De],we[Pe],we[pt]),E=Me,S=De,_=Pe,m=pt),(Ee.equals(y)===!1||ut!==D)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ut),y.copy(Ee),D=ut),g=Q,w=!1}function Ne(Q,de){Q.side===Gn?ee(i.CULL_FACE):ne(i.CULL_FACE);let Me=Q.side===Si;de&&(Me=!Me),be(Me),Q.blending===ba&&Q.transparent===!1?_e(go):_e(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let De=Q.stencilWrite;a.setTest(De),De&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),rt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(Q){T!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),T=Q)}function Ve(Q){Q!==mg?(ne(i.CULL_FACE),Q!==M&&(Q===Xd?i.cullFace(i.BACK):Q===Ag?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),M=Q}function Fe(Q){Q!==R&&(L&&i.lineWidth(Q),R=Q)}function rt(Q,de,Me){Q?(ne(i.POLYGON_OFFSET_FILL),(N!==de||O!==Me)&&(N=de,O=Me,o.getReversed()&&(de=-de,Me=-Me),i.polygonOffset(de,Me))):ee(i.POLYGON_OFFSET_FILL)}function at(Q){Q?ne(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Mt(Q){Q===void 0&&(Q=i.TEXTURE0+F-1),Z!==Q&&(i.activeTexture(Q),Z=Q)}function q(Q,de,Me){Me===void 0&&(Z===null?Me=i.TEXTURE0+F-1:Me=Z);let De=k[Me];De===void 0&&(De={type:void 0,texture:void 0},k[Me]=De),(De.type!==Q||De.texture!==de)&&(Z!==Me&&(i.activeTexture(Me),Z=Me),i.bindTexture(Q,de||ae[Q]),De.type=Q,De.texture=de)}function ln(){let Q=k[Z];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function on(){try{i.compressedTexImage3D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function Re(){try{i.texSubImage2D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function bt(){try{i.texSubImage3D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function z(){try{i.texStorage2D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function B(){try{i.texStorage3D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function te(){try{i.texImage2D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function Se(){try{i.texImage3D(...arguments)}catch(Q){mt("WebGLState:",Q)}}function ye(Q){return h[Q]!==void 0?h[Q]:i.getParameter(Q)}function Be(Q,de){h[Q]!==de&&(i.pixelStorei(Q,de),h[Q]=de)}function Ue(Q){Y.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Y.copy(Q))}function me(Q){ie.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),ie.copy(Q))}function Ae(Q,de){let Me=c.get(de);Me===void 0&&(Me=new WeakMap,c.set(de,Me));let De=Me.get(Q);De===void 0&&(De=i.getUniformBlockIndex(de,Q.name),i.uniformBlockBinding(de,De,De),Me.set(Q,De))}function Ie(Q,de,Me){let Ce=c.get(de).get(Q);l[Ce]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Me),l[Ce]=Me)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,k={},f={},l={},d=new WeakMap,p=[],v=null,A=!1,g=null,x=null,E=null,S=null,C=null,_=null,m=null,y=new ct(0,0,0),D=0,w=!1,T=null,M=null,R=null,N=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ee,bindFramebuffer:ve,getBoundFramebuffer:fe,drawBuffers:ce,useProgram:Qe,setBlending:_e,setMaterial:Ne,setFlipSided:be,setCullFace:Ve,setLineWidth:Fe,setPolygonOffset:rt,setScissorTest:at,activeTexture:Mt,bindTexture:q,unbindTexture:ln,compressedTexImage2D:wt,compressedTexImage3D:on,texImage2D:te,texImage3D:Se,pixelStorei:Be,getParameter:ye,updateUBOMapping:Ae,uniformBlockBinding:Ie,texStorage2D:z,texStorage3D:B,texSubImage2D:Re,texSubImage3D:bt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:xt,scissor:Ue,viewport:me,reset:Ze}}function lM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(z=>p.delete(z)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,B){return A?new OffscreenCanvas(z,B):Tl("canvas")}function x(z,B,te){let Se=1,ye=xt(z);if((ye.width>te||ye.height>te)&&(Se=te/Math.max(ye.width,ye.height)),Se<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Be=Math.floor(Se*ye.width),Ue=Math.floor(Se*ye.height);f===void 0&&(f=g(Be,Ue));let me=B?g(Be,Ue):f;return me.width=Be,me.height=Ue,me.getContext("2d").drawImage(z,0,0,Be,Ue),At("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Be+"x"+Ue+")."),me}else return"data"in z&&At("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),z;return z}function E(z){return z.type===mi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function S(z){i.generateMipmap(z)}function C(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(z,B,te,Se,ye,Be=!1){if(z!==null){if(i[z]!==void 0)return i[z];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ue;Se&&(Ue=e.get("EXT_texture_norm16"),Ue||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=B;if(B===i.RED&&(te===i.FLOAT&&(me=i.R32F),te===i.HALF_FLOAT&&(me=i.R16F),te===i.UNSIGNED_BYTE&&(me=i.R8),te===i.UNSIGNED_SHORT&&Ue&&(me=Ue.R16_EXT),te===i.SHORT&&Ue&&(me=Ue.R16_SNORM_EXT)),B===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.R8UI),te===i.UNSIGNED_SHORT&&(me=i.R16UI),te===i.UNSIGNED_INT&&(me=i.R32UI),te===i.BYTE&&(me=i.R8I),te===i.SHORT&&(me=i.R16I),te===i.INT&&(me=i.R32I)),B===i.RG&&(te===i.FLOAT&&(me=i.RG32F),te===i.HALF_FLOAT&&(me=i.RG16F),te===i.UNSIGNED_BYTE&&(me=i.RG8),te===i.UNSIGNED_SHORT&&Ue&&(me=Ue.RG16_EXT),te===i.SHORT&&Ue&&(me=Ue.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.RG8UI),te===i.UNSIGNED_SHORT&&(me=i.RG16UI),te===i.UNSIGNED_INT&&(me=i.RG32UI),te===i.BYTE&&(me=i.RG8I),te===i.SHORT&&(me=i.RG16I),te===i.INT&&(me=i.RG32I)),B===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.RGB8UI),te===i.UNSIGNED_SHORT&&(me=i.RGB16UI),te===i.UNSIGNED_INT&&(me=i.RGB32UI),te===i.BYTE&&(me=i.RGB8I),te===i.SHORT&&(me=i.RGB16I),te===i.INT&&(me=i.RGB32I)),B===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),te===i.UNSIGNED_INT&&(me=i.RGBA32UI),te===i.BYTE&&(me=i.RGBA8I),te===i.SHORT&&(me=i.RGBA16I),te===i.INT&&(me=i.RGBA32I)),B===i.RGB&&(te===i.UNSIGNED_SHORT&&Ue&&(me=Ue.RGB16_EXT),te===i.SHORT&&Ue&&(me=Ue.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),B===i.RGBA){let Ae=Be?bl:Wt.getTransfer(ye);te===i.FLOAT&&(me=i.RGBA32F),te===i.HALF_FLOAT&&(me=i.RGBA16F),te===i.UNSIGNED_BYTE&&(me=Ae===tn?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Ue&&(me=Ue.RGBA16_EXT),te===i.SHORT&&Ue&&(me=Ue.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function m(z,B){let te;return z?B===null||B===Es||B===vo?te=i.DEPTH24_STENCIL8:B===mi?te=i.DEPTH32F_STENCIL8:B===Ta&&(te=i.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Es||B===vo?te=i.DEPTH_COMPONENT24:B===mi?te=i.DEPTH_COMPONENT32F:B===Ta&&(te=i.DEPTH_COMPONENT16),te}function y(z,B){return E(z)===!0||z.isFramebufferTexture&&z.minFilter!==nn&&z.minFilter!==ai?Math.log2(Math.max(B.width,B.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?B.mipmaps.length:1}function D(z){let B=new WeakRef(z);n.get(z).__ref=B,p.add(B),v.register(z,B,B)}function w(z){let B=n.get(z).__ref;B!==void 0&&(p.delete(B),v.unregister(B))}function T(z){R(z.target)}function M(z){N(z.target)}function R(z){z.removeEventListener("dispose",T),w(z),F(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&h.delete(z)}function N(z){z.removeEventListener("dispose",M),w(z),W(z)}function O(){for(let z of p){let B=z.deref();B!==void 0&&(B.isRenderTarget===!0?N(B):R(B))}p.clear(),h.clear()}function F(z){let B=n.get(z);if(B.__webglInit===void 0)return;let te=z.source,Se=d.get(te);if(Se){let ye=Se[B.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&L(z),Object.keys(Se).length===0&&d.delete(te)}n.remove(z)}function L(z){let B=n.get(z);i.deleteTexture(B.__webglTexture);let te=z.source,Se=d.get(te);delete Se[B.__cacheKey],o.memory.textures--}function W(z){let B=n.get(z);B.__depthDisposeCallback&&B.__depthDisposeCallback();let te=z.depthTexture;if(te&&te.renderTarget===z&&R(te),z.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(B.__webglFramebuffer[ye]))for(let Be=0;Be<B.__webglFramebuffer[ye].length;Be++)i.deleteFramebuffer(B.__webglFramebuffer[ye][Be]);else i.deleteFramebuffer(B.__webglFramebuffer[ye]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[ye])}else{if(Array.isArray(B.__webglFramebuffer))for(let ye=0;ye<B.__webglFramebuffer.length;ye++)i.deleteFramebuffer(B.__webglFramebuffer[ye]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ye=0;ye<B.__webglColorRenderbuffer.length;ye++)B.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[ye]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let Se=z.textures;for(let ye=0,Be=Se.length;ye<Be;ye++){let Ue=n.get(Se[ye]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(Se[ye])}n.remove(z)}let G=0;function Z(){G=0}function k(){return G}function V(z){G=z}function $(){let z=G;return z>=s.maxTextures&&At("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,z}function Y(z){let B=[];return B.push(z.wrapS),B.push(z.wrapT),B.push(z.wrapR||0),B.push(z.magFilter),B.push(z.minFilter),B.push(z.anisotropy),B.push(z.internalFormat),B.push(z.format),B.push(z.type),B.push(z.generateMipmaps),B.push(z.mipmapsAutoUpdate),B.push(z.premultiplyAlpha),B.push(z.flipY),B.push(z.unpackAlignment),B.push(z.colorSpace),B.join()}function ie(z,B){let te=n.get(z);if(z.isVideoTexture&&bt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&te.__version!==z.version){let Se=z.image;if(Se===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(te,z,B);return}}else z.isExternalTexture&&(te.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+B)}function X(z,B){let te=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){_e(te,z,B);return}else z.isExternalTexture&&(te.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+B)}function ae(z,B){let te=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){_e(te,z,B);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+B)}function ne(z,B){let te=n.get(z);if(z.version>0&&te.__version!==z.version){Ne(te,z,B);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+B)}let ee={[Qi]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[Ou]:i.MIRRORED_REPEAT},ve={[nn]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[sp]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Ug]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},fe={[kg]:i.NEVER,[dp]:i.ALWAYS,[Hg]:i.LESS,[hp]:i.LEQUAL,[Gg]:i.EQUAL,[fp]:i.GEQUAL,[Vg]:i.GREATER,[Qg]:i.NOTEQUAL};function ce(z,B){let te=B.magFilter,Se=B.minFilter;if(B.type===mi&&B.format!==Is&&B.format!==Os&&e.has("OES_texture_float_linear")===!1&&((te!==nn||Se!==nn&&Se!==mh)&&Bs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=nn,Se=Se!==nn&&Se!==ai&&B.mipmaps.length>0?mh:nn),i.texParameteri(z,i.TEXTURE_WRAP_S,ee[B.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,ee[B.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,ee[B.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ve[te]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ve[Se]),B.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,fe[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===nn||B.minFilter!==sp&&B.minFilter!==ls||B.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function Qe(z,B){let te=!1;z.__webglInit===void 0&&(z.__webglInit=!0,B.addEventListener("dispose",T),D(B));let Se=B.source,ye=d.get(Se);ye===void 0&&(ye={},d.set(Se,ye));let Be=Y(B);if(Be!==z.__cacheKey){ye[Be]===void 0&&(ye[Be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ye[Be].usedTimes++;let Ue=ye[z.__cacheKey];Ue!==void 0&&(ye[z.__cacheKey].usedTimes--,Ue.usedTimes===0&&L(B)),z.__cacheKey=Be,z.__webglTexture=ye[Be].texture}return te}function le(z,B,te){return Math.floor(Math.floor(z/te)/B)}function we(z,B,te,Se){let Be=z.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,te,Se,B.data);else{Be.sort((Ze,Q)=>Ze.start-Q.start);let Ue=0;for(let Ze=1;Ze<Be.length;Ze++){let Q=Be[Ue],de=Be[Ze],Me=Q.start+Q.count,De=le(de.start,B.width,4),Ce=le(Q.start,B.width,4);de.start<=Me+1&&De===Ce&&le(de.start+de.count-1,B.width,4)===De?Q.count=Math.max(Q.count,de.start+de.count-Q.start):(++Ue,Be[Ue]=de)}Be.length=Ue+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let Ze=0,Q=Be.length;Ze<Q;Ze++){let de=Be[Ze],Me=Math.floor(de.start/4),De=Math.ceil(de.count/4),Ce=Me%B.width,Pe=Math.floor(Me/B.width),pt=De,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,pt,Ee,te,Se,B.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function _e(z,B,te){let Se=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(Se=i.TEXTURE_3D);let ye=Qe(z,B),Be=B.source;t.bindTexture(Se,z.__webglTexture,i.TEXTURE0+te);let Ue=n.get(Be);if(Be.version!==Ue.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let Ee=Wt.getPrimaries(Wt.workingColorSpace),ut=B.colorSpace===pr?null:Wt.getPrimaries(B.colorSpace),$e=B.colorSpace===pr||Ee===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let Ae=x(B.image,!1,s.maxTextureSize);Ae=Ke(B,Ae);let Ie=r.convert(B.format,B.colorSpace),Ze=r.convert(B.type),Q=_(B.internalFormat,Ie,Ze,B.normalized,B.colorSpace,B.isVideoTexture);ce(Se,B);let de,Me=B.mipmaps,De=B.isVideoTexture!==!0,Ce=Ue.__version===void 0||ye===!0,Pe=Be.dataReady,pt=y(B,Ae);if(B.isDepthTexture)Q=m(B.format===Os,B.type),Ce&&(De?t.texStorage2D(i.TEXTURE_2D,1,Q,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,Q,Ae.width,Ae.height,0,Ie,Ze,null));else if(B.isDataTexture)if(Me.length>0){De&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,Q,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],De?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,Q,de.width,de.height,0,Ie,Ze,de.data);B.generateMipmaps=!1}else De?(Ce&&t.texStorage2D(i.TEXTURE_2D,pt,Q,Ae.width,Ae.height),Pe&&we(B,Ae,Ie,Ze)):t.texImage2D(i.TEXTURE_2D,0,Q,Ae.width,Ae.height,0,Ie,Ze,Ae.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){De&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Q,Me[0].width,Me[0].height,Ae.depth);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)if(de=Me[Ee],B.format!==cs)if(Ie!==null)if(De){if(Pe)if(B.layerUpdates.size>0){let $e=yp(de.width,de.height,B.format,B.type);for(let We of B.layerUpdates){let Et=de.data.subarray(We*$e/de.data.BYTES_PER_ELEMENT,(We+1)*$e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,We,de.width,de.height,1,Ie,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,Ae.depth,Ie,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,Q,de.width,de.height,Ae.depth,0,de.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,Ae.depth,Ie,Ze,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,Q,de.width,de.height,Ae.depth,0,Ie,Ze,de.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{De&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,Q,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],B.format!==cs?Ie!==null?De?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,Q,de.width,de.height,0,de.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,Q,de.width,de.height,0,Ie,Ze,de.data)}else if(B.isDataArrayTexture)if(De){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Q,Ae.width,Ae.height,Ae.depth),Pe)if(B.layerUpdates.size>0){let Ee=yp(Ae.width,Ae.height,B.format,B.type);for(let ut of B.layerUpdates){let $e=Ae.data.subarray(ut*Ee/Ae.data.BYTES_PER_ELEMENT,(ut+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Ae.width,Ae.height,1,Ie,Ze,$e)}B.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ie,Ze,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,Ae.width,Ae.height,Ae.depth,0,Ie,Ze,Ae.data);else if(B.isData3DTexture)De?(Ce&&t.texStorage3D(i.TEXTURE_3D,pt,Q,Ae.width,Ae.height,Ae.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ie,Ze,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,Q,Ae.width,Ae.height,Ae.depth,0,Ie,Ze,Ae.data);else if(B.isFramebufferTexture){if(Ce)if(De)t.texStorage2D(i.TEXTURE_2D,pt,Q,Ae.width,Ae.height);else{let Ee=Ae.width,ut=Ae.height;for(let $e=0;$e<pt;$e++)t.texImage2D(i.TEXTURE_2D,$e,Q,Ee,ut,0,Ie,Ze,null),Ee>>=1,ut>>=1}}else if(B.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),Ae.hasAttribute("drawable")||Ae.setAttribute("drawable",""),Ae.parentNode!==Ee){Ee.appendChild(Ae),h.add(B),Ee.onpaint=Et=>{let wn=Et.changedElements;for(let Ci of h)wn.includes(Ci.image)&&(Ci.needsUpdate=!0)},Ee.requestPaint();return}let ut;try{ut=Ee.getElementImageDefaultSize(Ae)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;Ee.requestPaint();return}let $e=Math.ceil(ut.width),We=Math.ceil(ut.height);if($e===0||We===0)return;(Ce||z.__width!==$e||z.__height!==We)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,We,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=$e,z.__height=We),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ae,{width:$e,height:We}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(De&&Ce){let Ee=xt(Me[0]);t.texStorage2D(i.TEXTURE_2D,pt,Q,Ee.width,Ee.height)}for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],De?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ie,Ze,de):t.texImage2D(i.TEXTURE_2D,Ee,Q,Ie,Ze,de);B.generateMipmaps=!1}else if(De){if(Ce){let Ee=xt(Ae);t.texStorage2D(i.TEXTURE_2D,pt,Q,Ee.width,Ee.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ze,Ae)}else t.texImage2D(i.TEXTURE_2D,0,Q,Ie,Ze,Ae);E(B)&&B.mipmapsAutoUpdate===!0&&S(Se),Ue.__version=Be.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function Ne(z,B,te){if(B.image.length!==6)return;let Se=Qe(z,B),ye=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+te);let Be=n.get(ye);if(ye.version!==Be.__version||Se===!0){t.activeTexture(i.TEXTURE0+te);let Ue=Wt.getPrimaries(Wt.workingColorSpace),me=B.colorSpace===pr?null:Wt.getPrimaries(B.colorSpace),Ae=B.colorSpace===pr||Ue===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ie=B.isCompressedTexture||B.image[0].isCompressedTexture,Ze=B.image[0]&&B.image[0].isDataTexture,Q=[];for(let We=0;We<6;We++)!Ie&&!Ze?Q[We]=x(B.image[We],!0,s.maxCubemapSize):Q[We]=Ze?B.image[We].image:B.image[We],Q[We]=Ke(B,Q[We]);let de=Q[0],Me=r.convert(B.format,B.colorSpace),De=r.convert(B.type),Ce=_(B.internalFormat,Me,De,B.normalized,B.colorSpace),Pe=B.isVideoTexture!==!0,pt=Be.__version===void 0||Se===!0,Ee=ye.dataReady,ut=y(B,de);ce(i.TEXTURE_CUBE_MAP,B);let $e;if(B.isDepthTexture){if(Ce=m(B.format===Os,B.type),pt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,de.width,de.height);else for(let We=0;We<6;We++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ce,de.width,de.height,0,Me,De,null)}else if(Ie){Pe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,de.width,de.height);for(let We=0;We<6;We++){$e=Q[We].mipmaps;for(let Et=0;Et<$e.length;Et++){let wn=$e[Et];B.format!==cs?Me!==null?Pe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,0,0,wn.width,wn.height,Me,wn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,Ce,wn.width,wn.height,0,wn.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,0,0,wn.width,wn.height,Me,De,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,Ce,wn.width,wn.height,0,Me,De,wn.data)}}}else{if($e=B.mipmaps,Pe&&pt){$e.length>0&&ut++;let We=xt(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,We.width,We.height)}for(let We=0;We<6;We++)if(Ze){Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Q[We].width,Q[We].height,Me,De,Q[We].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ce,Q[We].width,Q[We].height,0,Me,De,Q[We].data);for(let Et=0;Et<$e.length;Et++){let Ci=$e[Et].image[We].image;Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,0,0,Ci.width,Ci.height,Me,De,Ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,Ce,Ci.width,Ci.height,0,Me,De,Ci.data)}}else{Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Me,De,Q[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ce,Me,De,Q[We]);for(let Et=0;Et<$e.length;Et++){let wn=$e[Et];Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,0,0,Me,De,wn.image[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,Ce,Me,De,wn.image[We])}}}E(B)&&B.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Be.__version=ye.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function be(z,B,te,Se,ye,Be){let Ue=r.convert(te.format,te.colorSpace),me=r.convert(te.type),Ae=_(te.internalFormat,Ue,me,te.normalized,te.colorSpace),Ie=n.get(B),Ze=n.get(te);if(Ze.__renderTarget=B,!Ie.__hasExternalTextures){let Q=Math.max(1,B.width>>Be),de=Math.max(1,B.height>>Be);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Be,Ae,Q,de,B.depth,0,Ue,me,null):t.texImage2D(ye,Be,Ae,Q,de,0,Ue,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Re(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ye,Ze.__webglTexture,0,on(B)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,ye,Ze.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(z,B,te){if(i.bindRenderbuffer(i.RENDERBUFFER,z),B.depthBuffer){let Se=B.depthTexture,ye=Se&&Se.isDepthTexture?Se.type:null,Be=m(B.stencilBuffer,ye),Ue=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(B),Be,B.width,B.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(B),Be,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Be,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,z)}else{let Se=B.textures;for(let ye=0;ye<Se.length;ye++){let Be=Se[ye],Ue=r.convert(Be.format,Be.colorSpace),me=r.convert(Be.type),Ae=_(Be.internalFormat,Ue,me,Be.normalized,Be.colorSpace);Re(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(B),Ae,B.width,B.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(B),Ae,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(z,B,te){let Se=B.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=n.get(B.depthTexture);ye.__renderTarget=B;let Be=Se?B.depthTexture.image[0]:B.depthTexture.image;(!ye.__webglTexture||Be.width!==B.width||Be.height!==B.height)&&(Be.width=B.width,Be.height=B.height,B.depthTexture.needsUpdate=!0),Se?ne(B.depthTexture,0):ie(B.depthTexture,0);let Ue=ye.__webglTexture,me=on(B),Ae=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ie=B.depthTexture.format===Os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===Is)Re(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Ae,Ue,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Ae,Ue,0);else if(B.depthTexture.format===Os)Re(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Ae,Ue,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Ae,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(z){let B=n.get(z),te=z.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==z.depthTexture){let Se=z.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),Se){let ye=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,Se.removeEventListener("dispose",ye)};Se.addEventListener("dispose",ye),B.__depthDisposeCallback=ye}B.__boundDepthTexture=Se}if(z.depthTexture&&!B.__autoAllocateDepthBuffer)if(te)for(let Se=0;Se<6;Se++)Fe(B.__webglFramebuffer[Se],z,Se);else z.texture.mipmaps.length>0?Fe(B.__webglFramebuffer[0],z,0):Fe(B.__webglFramebuffer,z,0);else if(te){B.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[Se]),B.__webglDepthbuffer[Se]===void 0)B.__webglDepthbuffer[Se]=i.createRenderbuffer(),Ve(B.__webglDepthbuffer[Se],z,!1);else{let ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=B.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Ve(B.__webglDepthbuffer,z,!1);else{let ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(z,B,te){let Se=n.get(z);B!==void 0&&be(Se.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&rt(z)}function Mt(z){let B=z.texture,te=n.get(z),Se=n.get(B);z.addEventListener("dispose",M),D(z);let ye=z.textures,Be=z.isWebGLCubeRenderTarget===!0,Ue=ye.length>1;if(Ue||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=B.version,o.memory.textures++),Be){te.__webglFramebuffer=[];for(let me=0;me<6;me++)if(B.mipmaps.length>0){te.__webglFramebuffer[me]=[];for(let Ae=0;Ae<B.mipmaps.length;Ae++)te.__webglFramebuffer[me][Ae]=i.createFramebuffer()}else te.__webglFramebuffer[me]=i.createFramebuffer()}else{if(B.mipmaps.length>0){te.__webglFramebuffer=[];for(let me=0;me<B.mipmaps.length;me++)te.__webglFramebuffer[me]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let me=0,Ae=ye.length;me<Ae;me++){let Ie=n.get(ye[me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Re(z)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let me=0;me<ye.length;me++){let Ae=ye[me];te.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[me]);let Ie=r.convert(Ae.format,Ae.colorSpace),Ze=r.convert(Ae.type),Q=_(Ae.internalFormat,Ie,Ze,Ae.normalized,Ae.colorSpace,z.isXRRenderTarget===!0),de=on(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,te.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(te.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),ce(i.TEXTURE_CUBE_MAP,B);for(let me=0;me<6;me++)if(B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)be(te.__webglFramebuffer[me][Ae],z,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ae);else be(te.__webglFramebuffer[me],z,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);E(B)?S(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let me=0,Ae=ye.length;me<Ae;me++){let Ie=ye[me],Ze=n.get(Ie),Q=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Q=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,Ze.__webglTexture),ce(Q,Ie),be(te.__webglFramebuffer,z,Ie,i.COLOR_ATTACHMENT0+me,Q,0),E(Ie)&&S(Q)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(me=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Se.__webglTexture),ce(me,B),B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)be(te.__webglFramebuffer[Ae],z,B,i.COLOR_ATTACHMENT0,me,Ae);else be(te.__webglFramebuffer,z,B,i.COLOR_ATTACHMENT0,me,0);E(B)?S(me):B.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&rt(z)}function q(z){let B=z.textures;for(let te=0,Se=B.length;te<Se;te++){let ye=B[te];if(E(ye)&&ye.mipmapsAutoUpdate===!0){let Be=C(z),Ue=n.get(ye).__webglTexture;t.bindTexture(Be,Ue),S(Be),t.unbindTexture()}}}let ln=[];function wt(z){if(z.samples>0){if(Re(z)===!1){let B=z.textures,te=z.width,Se=z.height,ye=i.COLOR_BUFFER_BIT,Be=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(z),me=B.length>1;if(me)for(let Ie=0;Ie<B.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<B.length;Ie++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let Ze=n.get(B[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,te,Se,0,0,te,Se,ye,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+Ie),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&ln.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ie=0;Ie<B.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let Ze=n.get(B[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let B=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function on(z){return Math.min(s.maxSamples,z.samples)}function Re(z){let B=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function bt(z){let B=o.render.frame;u.get(z)!==B&&(u.set(z,B),z.update())}function Ke(z,B){let te=z.colorSpace,Se=z.format,ye=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||te!==Ml&&te!==pr&&(Wt.getTransfer(te)===tn?(Se!==cs||ye!==li)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",te)),B}function xt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=Z,this.getTextureUnits=k,this.setTextureUnits=V,this.setTexture2D=ie,this.setTexture2DArray=X,this.setTexture3D=ae,this.setTextureCube=ne,this.rebindTextures=at,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re,this.dispose=O}function cM(i,e){function t(n,s=pr){let r,o=Wt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rp)return i.BYTE;if(n===op)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Ah)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===cp)return i.ALPHA;if(n===up)return i.RGB;if(n===cs)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===Qr)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===_h)return i.RGBA_INTEGER;if(n===jl||n===$l||n===ec||n===tc)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===Eh||n===Sh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Th||n===Dh||n===Ch||n===Rh||n===nc||n===Bh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bh||n===Th)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ch)return r.COMPRESSED_R11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nc)return r.COMPRESSED_RG11_EAC;if(n===Bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ih||n===Ph||n===Lh||n===Fh||n===Uh||n===Nh||n===Oh||n===zh||n===kh||n===Hh||n===Gh||n===Vh||n===Qh||n===Wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ih)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xh||n===Yh||n===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xh)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Jh||n===ic||n===Zh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function dM(i,e){function t(A,g){A.matrixAutoUpdate===!0&&A.updateMatrix(),g.value.copy(A.matrix)}function n(A,g){g.color.getRGB(A.fogColor.value,gp(i)),g.isFog?(A.fogNear.value=g.near,A.fogFar.value=g.far):g.isFogExp2&&(A.fogDensity.value=g.density)}function s(A,g,x,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(A,g):g.isMeshLambertMaterial?(r(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(A,g),h(A,g)):g.isMeshPhongMaterial?(r(A,g),u(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(A,g),f(A,g),g.isMeshPhysicalMaterial&&d(A,g,S)):g.isMeshMatcapMaterial?(r(A,g),p(A,g)):g.isMeshDepthMaterial?r(A,g):g.isMeshDistanceMaterial?(r(A,g),v(A,g)):g.isMeshNormalMaterial?r(A,g):g.isLineBasicMaterial?(o(A,g),g.isLineDashedMaterial&&a(A,g)):g.isPointsMaterial?l(A,g,x,E):g.isSpriteMaterial?c(A,g):g.isShadowMaterial?(A.color.value.copy(g.color),A.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(A,g){A.opacity.value=g.opacity,g.color&&A.diffuse.value.copy(g.color),g.emissive&&A.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.bumpMap&&(A.bumpMap.value=g.bumpMap,t(g.bumpMap,A.bumpMapTransform),A.bumpScale.value=g.bumpScale,g.side===Si&&(A.bumpScale.value*=-1)),g.normalMap&&(A.normalMap.value=g.normalMap,t(g.normalMap,A.normalMapTransform),A.normalScale.value.copy(g.normalScale),g.side===Si&&A.normalScale.value.negate()),g.displacementMap&&(A.displacementMap.value=g.displacementMap,t(g.displacementMap,A.displacementMapTransform),A.displacementScale.value=g.displacementScale,A.displacementBias.value=g.displacementBias),g.emissiveMap&&(A.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,A.emissiveMapTransform)),g.specularMap&&(A.specularMap.value=g.specularMap,t(g.specularMap,A.specularMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest);let x=e.get(g),E=x.envMap,S=x.envMapRotation;E&&(A.envMap.value=E,A.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(U0),A.reflectivity.value=g.reflectivity,A.ior.value=g.ior,A.refractionRatio.value=g.refractionRatio),g.lightMap&&(A.lightMap.value=g.lightMap,A.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,A.lightMapTransform)),g.aoMap&&(A.aoMap.value=g.aoMap,A.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,A.aoMapTransform))}function o(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform))}function a(A,g){A.dashSize.value=g.dashSize,A.totalSize.value=g.dashSize+g.gapSize,A.scale.value=g.scale}function l(A,g,x,E){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.size.value=g.size*x,A.scale.value=E*.5,g.map&&(A.map.value=g.map,t(g.map,A.uvTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function c(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.rotation.value=g.rotation,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function u(A,g){A.specular.value.copy(g.specular),A.shininess.value=Math.max(g.shininess,1e-4)}function h(A,g){g.gradientMap&&(A.gradientMap.value=g.gradientMap)}function f(A,g){A.metalness.value=g.metalness,g.metalnessMap&&(A.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,A.metalnessMapTransform)),A.roughness.value=g.roughness,g.roughnessMap&&(A.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,A.roughnessMapTransform)),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)}function d(A,g,x){A.ior.value=g.ior,g.diffuseRoughness>0&&(A.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),g.sheen>0&&(A.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),A.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(A.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,A.sheenColorMapTransform)),g.sheenRoughnessMap&&(A.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,A.sheenRoughnessMapTransform))),g.clearcoat>0&&(A.clearcoat.value=g.clearcoat,A.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(A.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,A.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(A.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Si&&A.clearcoatNormalScale.value.negate())),g.dispersion>0&&(A.dispersion.value=g.dispersion),g.retroreflectivity>0&&(A.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(A.iridescence.value=g.iridescence,A.iridescenceIOR.value=g.iridescenceIOR,A.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(A.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,A.iridescenceMapTransform)),g.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),g.transmission>0&&(A.transmission.value=g.transmission,A.transmissionSamplerMap.value=x.texture,A.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(A.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,A.transmissionMapTransform)),A.thickness.value=g.thickness,g.thicknessMap&&(A.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=g.attenuationDistance,A.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(A.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(A.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=g.specularIntensity,A.specularColor.value.copy(g.specularColor),g.specularColorMap&&(A.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,A.specularColorMapTransform)),g.specularIntensityMap&&(A.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,g){g.matcap&&(A.matcap.value=g.matcap)}function v(A,g){let x=e.get(g).light;A.referencePosition.value.setFromMatrixPosition(x.matrixWorld),A.nearDistance.value=x.shadow.camera.near,A.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pM(i,e,t,n){let s={},r={};function o(x,E){let S=E.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,E){let S=s[x.id];S===void 0&&(p(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",A));let C=E.program;n.updateUBOMapping(x,C);let _=e.render.frame;r[x.id]!==_&&(c(x),r[x.id]=_)}function l(x){let E=i.createBuffer(),S=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],S=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let _=0,m=S.length;_<m;_++){let y=S[_];if(Array.isArray(y))for(let D=0,w=y.length;D<w;D++)u(y[D],_,D,C);else u(y,_,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,S,C){if(f(x,E,S,C)===!0){let _=x.__offset,m=x.value;if(Array.isArray(m)){let y=0;for(let D=0;D<m.length;D++){let w=m[D],T=v(w,!0);h(w,x.__data,y),y+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function h(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function f(x,E,S,C){let _=x.value,m=E+"_"+S;if(Array.isArray(_)){C[m]===void 0&&(C[m]=[]);let y=C[m],D=!1;for(let w=0;w<_.length;w++)d(_[w],y,w)===!0&&(D=!0);return D}return d(_,C,m)}function d(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let C=E[S];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function p(x){let E=x.uniforms,S=0,C=16;for(let m=0,y=E.length;m<y;m++){let D=Array.isArray(E[m])?E[m]:[E[m]];for(let w=0,T=D.length;w<T;w++){let M=D[w],R=Array.isArray(M.value)?M.value:[M.value],N=Array.isArray(E[m])||Array.isArray(M.value),O=S;for(let L=0,W=R.length;L<W;L++){let G=R[L],Z=v(G,N),k=S%C,V=k%Z.boundary,$=k+V;S+=V,$!==0&&C-$<Z.storage&&(S+=C-$),L===0&&(O=S),S+=Z.storage}let F=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new F((S-O)/Float32Array.BYTES_PER_ELEMENT),M.__offset=O}}let _=S%C;return _>0&&(S+=C-_),x.__size=S,x.__cache={},this}function v(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):At("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function A(x){let E=x.target;E.removeEventListener("dispose",A),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}function AM(){return zs===null&&(zs=new Pr(mM,16,16,Qr,Vn),zs.name="DFG_LUT",zs.minFilter=ai,zs.magFilter=ai,zs.wrapS=Rs,zs.wrapT=Rs,zs.generateMipmaps=!1,zs.needsUpdate=!0),zs}var Ry,By,Iy,Py,Ly,Fy,Uy,Ny,Oy,zy,ky,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Ky,Jy,Zy,jy,$y,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,C_,R_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,G_,V_,Q_,W_,X_,Y_,q_,K_,J_,Z_,j_,$_,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,Aw,gw,xw,vw,yw,_w,ww,Ew,Sw,Mw,bw,Tw,Dw,Cw,Rw,Bw,Iw,Pw,Lw,Fw,Uw,Nw,Ow,zw,kw,Hw,Gw,Vw,Qw,Ww,Xw,Yw,qw,Kw,Jw,Zw,jw,$w,eE,tE,nE,iE,sE,rE,oE,aE,lE,Lt,oc,of,cE,a0,uE,Sp,qe,ks,sf,fE,T0,l0,xE,vE,D0,C0,yE,_E,wE,lf,PE,R0,B0,I0,P0,L0,F0,c0,u0,h0,f0,d0,Mp,bp,Tp,wp,Ca,wS,ES,A0,TS,rf,PS,FS,NS,zS,HS,QS,Cp,Rp,jS,nM,iM,sM,rM,M0,sc,Ep,uM,hM,Bp,Ip,fM,U0,mM,zs,cf,si=vn(()=>{_p();_p();Ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,By=`#ifdef USE_ALPHAHASH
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
#endif`,Iy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uy=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oy=`#ifdef USE_BATCHING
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
#endif`,zy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vy=`#ifdef USE_IRIDESCENCE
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
#endif`,Qy=`#ifdef USE_BUMPMAP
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$y=`#define PI 3.141592653589793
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
} // validated`,e_=`vec3 transformedNormal = objectNormal;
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
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r_="gl_FragColor = linearToOutputTexel( gl_FragColor );",o_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,__=`#ifdef USE_ANISOTROPY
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
#endif`,w_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,T_=`uniform sampler2D dfgLUT;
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
}`,D_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z_=`#if defined( USE_POINTS_UV )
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
#endif`,k_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`#ifdef USE_MORPHTARGETS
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
#endif`,X_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ew=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ow=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pw=`float getShadowMask() {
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
}`,mw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,gw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xw=`#ifdef USE_SKINNING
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
#endif`,vw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_w=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ww=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ew=`#ifdef USE_TRANSMISSION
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
#endif`,Sw=`#ifdef USE_TRANSMISSION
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
#endif`,Mw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rw=`uniform sampler2D t2D;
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
}`,Bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iw=`uniform float backgroundBlurriness;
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`#include <common>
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
}`,Uw=`#if DEPTH_PACKING == 3200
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
}`,Nw=`#define DISTANCE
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
}`,Ow=`#define DISTANCE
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
}`,zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hw=`uniform float scale;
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Qw=`uniform vec3 diffuse;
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
}`,Ww=`#define LAMBERT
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
}`,Xw=`#define LAMBERT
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
}`,Yw=`#define MATCAP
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
}`,qw=`#define MATCAP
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
}`,Kw=`#define NORMAL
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
}`,Jw=`#define NORMAL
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
}`,Zw=`#define PHONG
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
}`,jw=`#define PHONG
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
}`,$w=`#define STANDARD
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
}`,eE=`#define STANDARD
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
}`,tE=`#define TOON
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
}`,nE=`#define TOON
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
}`,iE=`uniform float size;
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
}`,sE=`uniform vec3 diffuse;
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
}`,rE=`#include <common>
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
}`,oE=`uniform vec3 color;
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
}`,aE=`uniform float rotation;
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
}`,lE=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Ry,alphahash_pars_fragment:By,alphamap_fragment:Iy,alphamap_pars_fragment:Py,alphatest_fragment:Ly,alphatest_pars_fragment:Fy,aomap_fragment:Uy,aomap_pars_fragment:Ny,batching_pars_vertex:Oy,batching_vertex:zy,begin_vertex:ky,beginnormal_vertex:Hy,bsdfs:Gy,iridescence_fragment:Vy,bumpmap_pars_fragment:Qy,clipping_planes_fragment:Wy,clipping_planes_pars_fragment:Xy,clipping_planes_pars_vertex:Yy,clipping_planes_vertex:qy,color_fragment:Ky,color_pars_fragment:Jy,color_pars_vertex:Zy,color_vertex:jy,common:$y,defaultnormal_vertex:e_,displacementmap_pars_vertex:t_,displacementmap_vertex:n_,emissivemap_fragment:i_,emissivemap_pars_fragment:s_,colorspace_fragment:r_,colorspace_pars_fragment:o_,envmap_fragment:a_,envmap_common_pars_fragment:l_,envmap_pars_fragment:c_,envmap_pars_vertex:u_,envmap_physical_pars_fragment:__,envmap_vertex:h_,fog_vertex:f_,fog_pars_vertex:d_,fog_fragment:p_,fog_pars_fragment:m_,gradientmap_pars_fragment:A_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:v_,lights_pars_begin:y_,lights_toon_fragment:w_,lights_toon_pars_fragment:E_,lights_phong_fragment:S_,lights_phong_pars_fragment:M_,lights_physical_fragment:b_,lights_physical_pars_fragment:T_,lights_fragment_begin:D_,lights_fragment_maps:C_,lights_fragment_end:R_,lightprobes_pars_fragment:B_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:F_,map_fragment:U_,map_pars_fragment:N_,map_particle_fragment:O_,map_particle_pars_fragment:z_,metalnessmap_fragment:k_,metalnessmap_pars_fragment:H_,morphinstance_vertex:G_,morphcolor_vertex:V_,morphnormal_vertex:Q_,morphtarget_pars_vertex:W_,morphtarget_vertex:X_,normal_fragment_begin:Y_,normal_fragment_maps:q_,normal_pars_fragment:K_,normal_pars_vertex:J_,normal_vertex:Z_,normalmap_pars_fragment:j_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:ew,clearcoat_pars_fragment:tw,iridescence_pars_fragment:nw,opaque_fragment:iw,packing:sw,premultiplied_alpha_fragment:rw,project_vertex:ow,dithering_fragment:aw,dithering_pars_fragment:lw,roughnessmap_fragment:cw,roughnessmap_pars_fragment:uw,shadowmap_pars_fragment:hw,shadowmap_pars_vertex:fw,shadowmap_vertex:dw,shadowmask_pars_fragment:pw,skinbase_vertex:mw,skinning_pars_vertex:Aw,skinning_vertex:gw,skinnormal_vertex:xw,specularmap_fragment:vw,specularmap_pars_fragment:yw,tonemapping_fragment:_w,tonemapping_pars_fragment:ww,transmission_fragment:Ew,transmission_pars_fragment:Sw,uv_pars_fragment:Mw,uv_pars_vertex:bw,uv_vertex:Tw,worldpos_vertex:Dw,background_vert:Cw,background_frag:Rw,backgroundCube_vert:Bw,backgroundCube_frag:Iw,cube_vert:Pw,cube_frag:Lw,depth_vert:Fw,depth_frag:Uw,distance_vert:Nw,distance_frag:Ow,equirect_vert:zw,equirect_frag:kw,linedashed_vert:Hw,linedashed_frag:Gw,meshbasic_vert:Vw,meshbasic_frag:Qw,meshlambert_vert:Ww,meshlambert_frag:Xw,meshmatcap_vert:Yw,meshmatcap_frag:qw,meshnormal_vert:Kw,meshnormal_frag:Jw,meshphong_vert:Zw,meshphong_frag:jw,meshphysical_vert:$w,meshphysical_frag:eE,meshtoon_vert:tE,meshtoon_frag:nE,points_vert:iE,points_frag:sE,shadow_vert:rE,shadow_frag:oE,sprite_vert:aE,sprite_frag:lE},oc=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ll(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Si,blending:go});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=ai),new Sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},of=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new Ht(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===dr||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=o0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};cE=256,a0=256,uE=512,Sp=class{constructor(e){this._cubeMapGenerator=new of(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ef(6/r),16),cE),a=Math.min(2*o,a0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=af(o,!1,!1),n.texture.minFilter=ai);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hE());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===dr||e.mapping===Vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ef(s),a0),uE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=af(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};qe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ks={basic:{uniforms:Ai([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Ai([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Ai([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Ai([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Ai([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ct(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Ai([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Ai([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Ai([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Ai([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Ai([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Ai([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Ai([qe.common,qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Ai([qe.lights,qe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ks.physical={uniforms:Ai([ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};sf={r:0,b:0,g:0},fE=new ht,T0=new vt;T0.set(-1,0,0,0,1,0,0,0,1);l0=256,xE=3,vE=20,D0=256,C0=16,yE=3,_E=new H,wE=new ct,lf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new of(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=_E}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(wE));let A=new Sa(n,s,u);return A.position.copy(a),A.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l0,ef(e))}_fromTexture(e,t){e.mapping===dr||e.mapping===Vr?this._setSize(e.image.length===0?l0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),n=Math.log2(e)-xE;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=EE(),this._integrationMaterial=SE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/C0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yE)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(D0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ME());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};PE={[Jd]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[jd]:"CINEON_TONE_MAPPING",[$d]:"ACES_FILMIC_TONE_MAPPING",[tp]:"AGX_TONE_MAPPING",[np]:"NEUTRAL_TONE_MAPPING",[ep]:"CUSTOM_TONE_MAPPING"};R0=new _i,B0=new _s(1,1),I0=new Ul(1),P0=new Cl,L0=new Vu,F0=new Ll,c0=[],u0=[],h0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);Mp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eS(t.type)}},bp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yS(t.type)}},Tp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wp=/(\w+)(\])?(\[|\.)?/g;Ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_S(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};wS=37297,ES=0;A0=new vt;TS={[Jd]:"Linear",[Zd]:"Reinhard",[jd]:"Cineon",[$d]:"ACESFilmic",[tp]:"AgX",[np]:"Neutral",[ep]:"Custom"};rf=new H;PS=/^[ \t]*#include +<([\w\d./]+)>/gm;FS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NS={[Ao]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};zS={[Vr]:"ENVMAP_MODE_REFRACTION"};HS={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Lg]:"ENVMAP_BLENDING_ADD"};QS=0,Cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rp(e),t.set(e,n)),n}},Rp=class{constructor(e){this.id=QS++,this.code=e,this.usedTimes=0}};jS=0;nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],rM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],M0=new ht,sc=new H,Ep=new H;uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`,Bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:uM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ip=class extends Ps{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",A=new Bp,g={},x=t.getContextAttributes(),E=null,S=null,C=[],_=[],m=new xe,y=null,D=null,w=new yi;w.viewport=new Ct;let T=new yi;T.viewport=new Ct;let M=[w,T],R=new dh,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=C[Y];return ie===void 0&&(ie=new Aa,C[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=C[Y];return ie===void 0&&(ie=new Aa,C[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=C[Y];return ie===void 0&&(ie=new Aa,C[Y]=ie),ie.getHandSpace()};function F(Y){let ie=_.indexOf(Y.inputSource);if(ie===-1)return;let X=C[ie];X!==void 0&&(X.update(Y.inputSource,Y.frame,c||o),X.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<C.length;Y++){let ie=_[Y];ie!==null&&(_[Y]=null,C[Y].disconnect(ie))}N=null,O=null,A.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(E),d=null,f=null,h=null,s=null,S=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ae=null,ne=null;x.depth&&(ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?Os:Is,ae=x.stencil?vo:Es);let ee={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new An(f.textureWidth,f.textureHeight,{format:cs,type:li,depthTexture:new _s(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let X={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new An(d.framebufferWidth,d.framebufferHeight,{format:cs,type:li,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function W(Y){for(let ie=0;ie<Y.removed.length;ie++){let X=Y.removed[ie],ae=_.indexOf(X);ae>=0&&(_[ae]=null,C[ae].disconnect(X))}for(let ie=0;ie<Y.added.length;ie++){let X=Y.added[ie],ae=_.indexOf(X);if(ae===-1){for(let ee=0;ee<C.length;ee++)if(ee>=_.length){_.push(X),ae=ee;break}else if(_[ee]===null){_[ee]=X,ae=ee;break}if(ae===-1)break}let ne=C[ae];ne&&ne.connect(X)}}function G(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,X=Y.far;A.texture!==null&&(A.depthNear>0&&(ie=A.depthNear),A.depthFar>0&&(X=A.depthFar)),R.near=T.near=w.near=ie,R.far=T.far=w.far=X,(N!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,O=R.far),R.layers.mask=Y.layers.mask|6,w.layers.mask=R.layers.mask&-5,T.layers.mask=R.layers.mask&-3;let ae=Y.parent,ne=R.cameras;G(R,ae);for(let ee=0;ee<ne.length;ee++)G(ne[ee],ae);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,R,ae)};function Z(Y,ie,X){X===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(X.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ku*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)},this.getCameraTexture=function(Y){return g[Y]};let k=null;function V(Y,ie){if(u=ie.getViewerPose(c||o),p=ie,u!==null){let X=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ae=!1;X.length!==R.cameras.length&&(R.cameras.length=0,ae=!0);for(let fe=0;fe<X.length;fe++){let ce=X[fe],Qe=null;if(d!==null)Qe=d.getViewport(ce);else{let we=h.getViewSubImage(f,ce);Qe=we.viewport,fe===0&&(e.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(S))}let le=M[fe];le===void 0&&(le=new yi,le.layers.enable(fe),le.viewport=new Ct,M[fe]=le),le.matrix.fromArray(ce.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ce.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),fe===0&&(R.matrix.copy(le.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ae===!0&&R.cameras.push(le)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let fe=h.getDepthInformation(X[0]);fe&&fe.isValid&&fe.texture&&A.init(fe,s.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let fe=0;fe<X.length;fe++){let ce=X[fe].camera;if(ce){let Qe=g[ce];Qe||(Qe=new Nl,g[ce]=Qe);let le=h.getCameraImage(ce);Qe.sourceTexture=le}}}}for(let X=0;X<C.length;X++){let ae=_[X],ne=C[X];ae!==null&&ne!==void 0&&ne.update(ae,ie,c||o)}k&&k(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let $=new b0;$.setAnimationLoop(V),this.setAnimationLoop=function(Y){k=Y},this.dispose=function(){}}},fM=new ht,U0=new vt;U0.set(-1,0,0,0,1,0,0,0,1);mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zs=null;cf=class{constructor(e={}){let{canvas:t=Wg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,A=new Set([_h,yh,vh]),g=new Set([li,Es,Ta,vo,gh,xh]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,_=null,m=[],y=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,M=null,R=null,N=null,O=null;this._outputColorSpace=vi;let F=0,L=0,W=null,G=-1,Z=null,k=new Ct,V=new Ct,$=null,Y=new ct(0),ie=0,X=t.width,ae=t.height,ne=1,ee=null,ve=null,fe=new Ct(0,0,X,ae),ce=new Ct(0,0,X,ae),Qe=!1,le=new Fr,we=new Wu,_e=!1,Ne=!1,be=new ht,Ve=new H,Fe=new Ct,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Mt(){return W===null?ne:1}let q=n;function ln(I,K){return t.getContext(I,K)}let wt,on,Re,bt,Ke,xt,z,B,te,Se,ye,Be,Ue,me,Ae,Ie,Ze,Q,de,Me,De,Ce,Pe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",We,!1),q===null){let K="webgl2";if(q=ln(K,I),q===null)throw ln(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(I){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",We,!1),mt("WebGLRenderer: "+I.message),I}function pt(){wt=new TE(q),wt.init(),De=new cM(q,wt),on=new AE(q,wt,e,De),Re=new aM(q,wt),on.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),R=q.createFramebuffer(),N=q.createFramebuffer(),O=q.createFramebuffer(),bt=new RE(q),Ke=new YS,xt=new lM(q,wt,Re,Ke,on,De,bt),z=new bE(w),B=new Cy(q),Ce=new pE(q,B),te=new DE(q,B,bt,Ce),Se=new IE(q,te,B,Ce,bt),Q=new BE(q,on,xt),Ae=new gE(Ke),ye=new XS(w,z,wt,on,Ce,Ae),Be=new dM(w,Ke),Ue=new KS,me=new tM(wt),Ze=new dE(w,z,Re,Se,p,l),Ie=new oM(w,Se,on),Pe=new pM(q,bt,on,Re),de=new mE(q,wt,bt),Me=new CE(q,wt,bt),bt.programs=ye.programs,w.capabilities=on,w.extensions=wt,w.properties=Ke,w.renderLists=Ue,w.shadowMap=Ie,w.state=Re,w.info=bt}v!==li&&(D=new LE(v,t.width,t.height,a,s,r));let Ee=new Ip(w,q);this.xr=Ee,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let I=wt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=wt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(I){I===void 0||I===ne||(ne=I,this.setSize(X,ae,!1))},this.getSize=function(I){return I.set(X,ae)},this.setSize=function(I,K,ue=!0){if(Ee.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}X=I,ae=K,t.width=Math.floor(I*ne),t.height=Math.floor(K*ne),ue===!0&&(t.style.width=I+"px",t.style.height=K+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(X*ne,ae*ne).floor()},this.setDrawingBufferSize=function(I,K,ue){X=I,ae=K,ne=ue,t.width=Math.floor(I*ue),t.height=Math.floor(K*ue),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(v===li){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(k)},this.getViewport=function(I){return I.copy(fe)},this.setViewport=function(I,K,ue,se){I.isVector4?fe.set(I.x,I.y,I.z,I.w):fe.set(I,K,ue,se),Re.viewport(k.copy(fe).multiplyScalar(Mt()).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,K,ue,se){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,K,ue,se),Re.scissor(V.copy(ce).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(I){Re.setScissorTest(Qe=I)},this.setOpaqueSort=function(I){ee=I},this.setTransparentSort=function(I){ve=I},this.getClearColor=function(I){return I.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ue=!0){let se=0;if(I){let oe=!1;if(W!==null){let ze=W.texture.format;oe=A.has(ze)}if(oe){let ze=W.texture.type,je=g.has(ze),ke=Ze.getClearColor(),Xe=Ze.getClearAlpha(),nt=ke.r,lt=ke.g,Tt=ke.b;je?(x[0]=nt,x[1]=lt,x[2]=Tt,x[3]=Xe,q.clearBufferuiv(q.COLOR,0,x)):(E[0]=nt,E[1]=lt,E[2]=Tt,E[3]=Xe,q.clearBufferiv(q.COLOR,0,E))}else se|=q.COLOR_BUFFER_BIT}K&&(se|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&q.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),M=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",We,!1),D!==null&&D.dispose(),Ze.dispose(),Ue.dispose(),me.dispose(),xt.dispose(),Ke.dispose(),z.dispose(),Se.dispose(),te.dispose(),Ce.dispose(),Pe.dispose(),ye.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",$s),Ee.removeEventListener("sessionend",Pn),ps.stop()};function ut(I){I.preventDefault(),Dl("WebGLRenderer: Context Lost."),T=!0}function $e(){Dl("WebGLRenderer: Context Restored."),T=!1;let I=bt.autoReset,K=Ie.enabled,ue=Ie.autoUpdate,se=Ie.needsUpdate,oe=Ie.type;pt(),bt.autoReset=I,Ie.enabled=K,Ie.autoUpdate=ue,Ie.needsUpdate=se,Ie.type=oe}function We(I){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Et(I){let K=I.target;K.removeEventListener("dispose",Et),wn(K)}function wn(I){Ci(I),Ke.remove(I)}function Ci(I){let K=Ke.get(I).programs;K!==void 0&&(K.forEach(function(ue){ye.releaseProgram(ue)}),(I.isShaderMaterial||I.isNodeMaterial)&&ye.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ue,se,oe,ze){K===null&&(K=rt);let je=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,ke=Vc(I,K,ue,se,oe);Re.setMaterial(se,je);let Xe=ue.index,nt=1;if(se.wireframe===!0){if(Xe=te.getWireframeAttribute(ue),Xe===void 0)return;nt=2}let lt=ue.drawRange,Tt=ue.attributes.position,tt=lt.start*nt,ft=(lt.start+lt.count)*nt;ze!==null&&(tt=Math.max(tt,ze.start*nt),ft=Math.min(ft,(ze.start+ze.count)*nt)),Xe!==null?(tt=Math.max(tt,0),ft=Math.min(ft,Xe.count)):Tt!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Tt.count));let cn=ft-tt;if(cn<0||cn===1/0)return;Ce.setup(oe,se,ke,ue,Xe);let an,Yt=de;if(Xe!==null&&(an=B.get(Xe),Yt=Me,Yt.setIndex(an)),oe.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Mt()),Yt.setMode(q.LINES)):Yt.setMode(q.TRIANGLES);else if(oe.isLine){let Ln=se.linewidth;Ln===void 0&&(Ln=1),Re.setLineWidth(Ln*Mt()),oe.isLineSegments?Yt.setMode(q.LINES):oe.isLineLoop?Yt.setMode(q.LINE_LOOP):Yt.setMode(q.LINE_STRIP)}else oe.isPoints?Yt.setMode(q.POINTS):oe.isSprite&&Yt.setMode(q.TRIANGLES);if(oe.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Ln=oe._multiDrawStarts,et=oe._multiDrawCounts,zn=oe._multiDrawCount,Dt=Xe?B.get(Xe).bytesPerElement:1,Fn=Ke.get(se).currentProgram.getUniforms();for(let Kn=0;Kn<zn;Kn++)Fn.setValue(q,"_gl_DrawID",Kn),Yt.render(Ln[Kn]/Dt,et[Kn])}else if(oe.isInstancedMesh)Yt.renderInstances(tt,cn,oe.count);else if(ue.isInstancedBufferGeometry){let Ln=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,et=Math.min(ue.instanceCount,Ln);Yt.renderInstances(tt,cn,et)}else Yt.render(tt,cn)};function el(I,K,ue,se){M!==null&&I.isNodeMaterial&&M.setObject(se,I),_e===!0&&Ae.setState(I,ue,!1),I.transparent===!0&&I.side===Gn&&I.forceSinglePass===!1?(I.side=Si,I.needsUpdate=!0,er(I,K,se),I.side=Hr,I.needsUpdate=!0,er(I,K,se),I.side=Gn):er(I,K,se)}this.compile=function(I,K,ue=null){ue===null&&(ue=I),M!==null&&M.renderStart(I,K,ue),_=me.get(ue),_.init(K),y.push(_),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(K.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),I!==ue&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(K.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),_.setupLights(),M!==null&&M.updateLights(_.state.lightsArray),Ne=this.localClippingEnabled,_e=Ae.init(this.clippingPlanes,Ne),_e===!0&&Ae.setGlobalState(this.clippingPlanes,K),M!==null&&Ie.render(_.state.shadowsArray,ue,K);let se=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let ze=oe.material;if(ze)if(Array.isArray(ze))for(let je=0;je<ze.length;je++){let ke=ze[je];el(ke,ue,K,oe),se.add(ke)}else el(ze,ue,K,oe),se.add(ze)}),_=y.pop(),M!==null&&M.renderEnd(),se},this.compileAsync=function(I,K,ue=null){let se=this.compile(I,K,ue);return new Promise(oe=>{function ze(){if(se.forEach(function(je){let Xe=Ke.get(je).currentProgram;(Xe===void 0||Xe.isReady())&&se.delete(je)}),se.size===0){oe(I);return}setTimeout(ze,10)}wt.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Oo=null;function Gc(I){Oo&&Oo(I)}function $s(){ps.stop()}function Pn(){ps.start()}let ps=new b0;ps.setAnimationLoop(Gc),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(I){Oo=I,Ee.setAnimationLoop(I),I===null?ps.stop():ps.start()},Ee.addEventListener("sessionstart",$s),Ee.addEventListener("sessionend",Pn),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;M!==null&&M.renderStart(I,K);let ue=Ee.enabled===!0&&Ee.isPresenting===!0,se=D!==null&&(W===null||ue)&&D.begin(w,W);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(K),K=Ee.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,K,W),_=me.get(I,y.length),_.init(K),_.state.textureUnits=xt.getTextureUnits(),y.push(_),be.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?we.setFromArrayCamera(K):le.setFromProjectionMatrix(be,is,K.reversedDepth),Ne=this.localClippingEnabled,_e=Ae.init(this.clippingPlanes,Ne),C=Ue.get(I,m.length),C.init(),m.push(C),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let je=w.xr.getDepthSensingMesh();je!==null&&zo(je,K,-1/0,w.sortObjects)}zo(I,K,0,w.sortObjects),C.finish(),M!==null&&M.updateLights(_.state.lightsArray),w.sortObjects===!0&&C.sort(ee,ve),at=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,at&&Ze.addToRenderList(C,I),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Ae.beginShadows();let oe=_.state.shadowsArray;if(Ie.render(oe,I,K),_e===!0&&Ae.endShadows(),(se&&D.hasRenderPass())===!1){let je=C.opaque,ke=C.transmissive;if(_.setupLights(),K.isArrayCamera){let Xe=K.cameras;if(ke.length>0)for(let nt=0,lt=Xe.length;nt<lt;nt++){let Tt=Xe[nt];nl(je,ke,I,Tt)}at&&Ze.render(I);for(let nt=0,lt=Xe.length;nt<lt;nt++){let Tt=Xe[nt];tl(C,I,Tt,Tt.viewport)}}else ke.length>0&&nl(je,ke,I,K),at&&Ze.render(I),tl(C,I,K)}W!==null&&L===0&&(xt.updateMultisampleRenderTarget(W),xt.updateRenderTargetMipmap(W)),se&&D.end(w),I.isScene===!0&&I.onAfterRender(w,I,K),Ce.resetDefaultState(),G=-1,Z=null,y.pop(),y.length>0?(_=y[y.length-1],xt.setTextureUnits(_.state.textureUnits),_e===!0&&Ae.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,M!==null&&M.renderEnd()};function zo(I,K,ue,se){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let je=K.isArrayCamera?we:le;if(!I.frustumCulled||I.intersectsFrustum(je)){se&&Fe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(be);let ke=Se.update(I),Xe=I.material;Xe.visible&&C.push(I,ke,Xe,ue,Fe.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){let je=K.isArrayCamera?we:le;if(!I.frustumCulled||I.intersectsFrustum(je)){let ke=Se.update(I),Xe=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Fe.copy(I.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Fe.copy(ke.boundingSphere.center)),Fe.applyMatrix4(I.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){let nt=ke.groups;for(let lt=0,Tt=nt.length;lt<Tt;lt++){let tt=nt[lt],ft=Xe[tt.materialIndex];ft&&ft.visible&&C.push(I,ke,ft,ue,Fe.z,tt,K)}}else Xe.visible&&C.push(I,ke,Xe,ue,Fe.z,null,K)}}}let ze=I.children;for(let je=0,ke=ze.length;je<ke;je++)zo(ze[je],K,ue,se)}function tl(I,K,ue,se){let{opaque:oe,transmissive:ze,transparent:je}=I;_.setupLightsView(ue),_e===!0&&Ae.setGlobalState(w.clippingPlanes,ue),se&&Re.viewport(k.copy(se)),oe.length>0&&ko(oe,K,ue),ze.length>0&&ko(ze,K,ue),je.length>0&&ko(je,K,ue),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function nl(I,K,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[se.id]===void 0){let tt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[se.id]=new An(1,1,{generateMipmaps:!0,type:tt?Vn:li,minFilter:ls,samples:Math.max(4,on.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ze=_.state.transmissionRenderTarget[se.id],je=se.viewport||k;ze.setSize(je.z*w.transmissionResolutionScale,je.w*w.transmissionResolutionScale);let ke=w.getRenderTarget(),Xe=w.getActiveCubeFace(),nt=w.getActiveMipmapLevel();w.setRenderTarget(ze),w.getClearColor(Y),ie=w.getClearAlpha(),ie<1&&w.setClearColor(16777215,.5),w.clear(),at&&Ze.render(ue);let lt=w.toneMapping;w.toneMapping=Ns;let Tt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),_.setupLightsView(se),_e===!0&&Ae.setGlobalState(w.clippingPlanes,se),ko(I,ue,se),xt.updateMultisampleRenderTarget(ze),xt.updateRenderTargetMipmap(ze),wt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,cn=K.length;ft<cn;ft++){let an=K[ft],{object:Yt,geometry:Ln,material:et,group:zn}=an;if(et.side===Gn&&Yt.layers.test(se.layers)){let Dt=et.side;et.side=Si,et.needsUpdate=!0,Ho(Yt,ue,se,Ln,et,zn),et.side=Dt,et.needsUpdate=!0,tt=!0}}tt===!0&&(xt.updateMultisampleRenderTarget(ze),xt.updateRenderTargetMipmap(ze))}w.setRenderTarget(ke,Xe,nt),w.setClearColor(Y,ie),Tt!==void 0&&(se.viewport=Tt),w.toneMapping=lt}function ko(I,K,ue){let se=K.isScene===!0?K.overrideMaterial:null;for(let oe=0,ze=I.length;oe<ze;oe++){let je=I[oe],{object:ke,geometry:Xe,group:nt}=je,lt=je.material;lt.allowOverride===!0&&se!==null&&(lt=se),ke.layers.test(ue.layers)&&Ho(ke,K,ue,Xe,lt,nt)}}function Ho(I,K,ue,se,oe,ze){M!==null&&oe.isNodeMaterial&&M.setObject(I,oe),I.onBeforeRender(w,K,ue,se,oe,ze),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(w,K,ue,se,I,ze),oe.transparent===!0&&oe.side===Gn&&oe.forceSinglePass===!1?(oe.side=Si,oe.needsUpdate=!0,w.renderBufferDirect(ue,K,se,oe,I,ze),oe.side=Hr,oe.needsUpdate=!0,w.renderBufferDirect(ue,K,se,oe,I,ze),oe.side=Gn):w.renderBufferDirect(ue,K,se,oe,I,ze),I.onAfterRender(w,K,ue,se,oe,ze)}function Go(I){let K=0;for(let ue of I)ue.texture!==null&&K++;return K}function er(I,K,ue){K.isScene!==!0&&(K=rt);let se=Ke.get(I),oe=_.state.lights,ze=_.state.shadowsArray,je=oe.state.version,ke=ye.getParameters(I,oe.state,ze,K,ue,_.state.lightProbeGridArray),Xe=ye.getProgramCacheKey(ke),nt=se.programs;se.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,se.fog=K.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;se.envMap=z.get(I.envMap||se.environment,lt),se.envMapRotation=se.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",Et),nt=new Map,se.programs=nt,se.programVariants=new Map);let Tt=nt.get(Xe);if(Tt!==void 0){if(se.currentProgram===Tt&&se.lightsStateVersion===je)return il(I,ke),Tt}else ke.uniforms=ye.getUniforms(I),M!==null&&I.isNodeMaterial&&M.build(I,ue,ke),I.onBeforeCompile(ke,w),Tt=ye.acquireProgram(ke,Xe),nt.set(Xe,Tt),se.uniforms=ke.uniforms;let tt=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=Ae.uniform),il(I,ke),se.needsLights=rl(I),se.lightsStateVersion=je,se.needsLights&&(tt.ambientLightColor.value=oe.state.ambient,tt.sunLights.value=oe.state.sun,tt.sunLightShadows.value=oe.state.sunShadow,tt.directionalLights.value=oe.state.directional,tt.directionalLightShadows.value=oe.state.directionalShadow,tt.spotLights.value=oe.state.spot,tt.spotLightShadows.value=oe.state.spotShadow,tt.rectAreaLights.value=oe.state.rectArea,tt.ltc_1.value=oe.state.rectAreaLTC1,tt.ltc_2.value=oe.state.rectAreaLTC2,tt.pointLights.value=oe.state.point,tt.pointLightShadows.value=oe.state.pointShadow,tt.hemisphereLights.value=oe.state.hemi,tt.sunShadowMatrix.value=oe.state.sunShadowMatrix,tt.sunShadowCascade.value=oe.state.sunShadowCascade,tt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,tt.spotLightMatrix.value=oe.state.spotLightMatrix,tt.spotLightMap.value=oe.state.spotLightMap,tt.pointShadowMatrix.value=oe.state.pointShadowMatrix),se.numLightProbeGrids=Go(_.state.lightProbeGridArray),se.currentProgram=Tt,se.uniformsList=null,Tt}function to(I,K,ue,se,oe){let ze=Ke.get(I),je=ze.currentProgram.id+","+se+","+oe,ke=ze.programVariants.get(je);return ke===void 0?(ke=er(I,K,ue),ze.programVariants.set(je,ke)):(ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=se,ze.toneMapping=oe),ke}function _r(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Ca.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function il(I,K){let ue=Ke.get(I);ue.outputColorSpace=K.outputColorSpace,ue.batching=K.batching,ue.batchingColor=K.batchingColor,ue.instancing=K.instancing,ue.instancingColor=K.instancingColor,ue.instancingMorph=K.instancingMorph,ue.skinning=K.skinning,ue.morphTargets=K.morphTargets,ue.morphNormals=K.morphNormals,ue.morphColors=K.morphColors,ue.morphTargetsCount=K.morphTargetsCount,ue.numClippingPlanes=K.numClippingPlanes,ue.numIntersection=K.numClipIntersection,ue.vertexAlphas=K.vertexAlphas,ue.vertexTangents=K.vertexTangents,ue.toneMapping=K.toneMapping}function Vc(I,K,ue,se,oe){K.isScene!==!0&&(K=rt),xt.resetTextureUnits();let ze=K.fog,je=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?K.environment:null,ke=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Wt.workingColorSpace,Xe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,nt=z.get(se.envMap||je,Xe),lt=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Tt=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ue.morphAttributes.position,ft=!!ue.morphAttributes.normal,cn=!!ue.morphAttributes.color,an=Ns;se.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(an=w.toneMapping);let Yt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ln=Yt!==void 0?Yt.length:0,et=Ke.get(se),zn=_.state.lights;if(_e===!0&&(Ne===!0||I!==Z)){let Kt=I===Z&&se.id===G;Ae.setState(se,I,Kt)}let Dt=!1,Fn=!1;se.version===et.__version?et.needsLights&&et.lightsStateVersion!==zn.state.version||oe.isBatchedMesh&&et.batching===!1||!oe.isBatchedMesh&&et.batching===!0||oe.isBatchedMesh&&et.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&et.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&et.instancing===!1||!oe.isInstancedMesh&&et.instancing===!0||oe.isSkinnedMesh&&et.skinning===!1||!oe.isSkinnedMesh&&et.skinning===!0||oe.isInstancedMesh&&et.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&et.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&et.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&et.instancingMorph===!1&&oe.morphTexture!==null||et.envMap!==nt||se.fog===!0&&et.fog!==ze||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ae.numPlanes||et.numIntersection!==Ae.numIntersection)||et.vertexAlphas!==lt||et.vertexTangents!==Tt||et.morphTargets!==tt||et.morphNormals!==ft||et.morphColors!==cn||et.morphTargetsCount!==Ln||et.numLightProbeGrids!==Go(_.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==ke||et.toneMapping!==an)&&(Fn=!0):(Dt=!0,et.__version=se.version);let Kn=et.currentProgram;(Dt===!0||Fn===!0)&&(Kn=Fn===!0?to(se,K,oe,ke,an):er(se,K,oe),M&&se.isNodeMaterial&&M.onUpdateProgram(se,Kn,et));let no=!1,Ni=!1,hi=!1,Nt=Kn.getUniforms(),Un=et.uniforms;if(Re.useProgram(Kn.program)&&(no=!0,Ni=!0,hi=!0),se.id!==G&&(G=se.id,Ni=!0),no||Z!==I){Re.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Nt.setValue(q,"projectionMatrix",I.projectionMatrix),Nt.setValue(q,"viewMatrix",I.matrixWorldInverse);let b=Nt.map.cameraPosition;b!==void 0&&b.setValue(q,Ve.setFromMatrixPosition(I.matrixWorld)),on.logarithmicDepthBuffer&&Nt.setValue(q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Nt.setValue(q,"isOrthographic",I.isOrthographicCamera===!0),Z!==I&&(Z=I,Ni=!0,hi=!0)}if(et.needsLights&&(zn.state.sunShadowMap.length>0&&Nt.setValue(q,"sunShadowMap",zn.state.sunShadowMap,xt),zn.state.directionalShadowMap.length>0&&Nt.setValue(q,"directionalShadowMap",zn.state.directionalShadowMap,xt),zn.state.spotShadowMap.length>0&&Nt.setValue(q,"spotShadowMap",zn.state.spotShadowMap,xt),zn.state.pointShadowMap.length>0&&Nt.setValue(q,"pointShadowMap",zn.state.pointShadowMap,xt)),oe.isSkinnedMesh){Nt.setOptional(q,oe,"bindMatrix"),Nt.setOptional(q,oe,"bindMatrixInverse");let Kt=oe.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Nt.setValue(q,"boneTexture",Kt.boneTexture,xt))}oe.isBatchedMesh&&(Nt.setOptional(q,oe,"batchingTexture"),Nt.setValue(q,"batchingTexture",oe._matricesTexture,xt),Nt.setOptional(q,oe,"batchingIdTexture"),Nt.setValue(q,"batchingIdTexture",oe._indirectTexture,xt),Nt.setOptional(q,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Nt.setValue(q,"batchingColorTexture",oe._colorsTexture,xt));let Oi=ue.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&Q.update(oe,ue,Kn),(Ni||et.receiveShadow!==oe.receiveShadow)&&(et.receiveShadow=oe.receiveShadow,Nt.setValue(q,"receiveShadow",oe.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&K.environment!==null&&(Un.envMapIntensity.value=K.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=AM()),Ni){if(Nt.setValue(q,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&sl(Un,hi),ze&&se.fog===!0&&Be.refreshFogUniforms(Un,ze),Be.refreshMaterialUniforms(Un,se,ne,ae,_.state.transmissionRenderTarget[I.id]),et.needsLights&&et.numLightProbeGrids>0){let Kt=S,b=0;for(let dt of _.state.lightProbeGridArray)dt.texture!==null&&(Kt.textures[b]=dt.texture,Kt.min[b]=dt.boundingBox.min,Kt.max[b]=dt.boundingBox.max,Kt.resolution[b]=dt.resolution,Kt.intensity[b]=dt.intensity,b++);for(let dt in Kt)Kt[dt].length=b;Un.probesSH.value=Kt.textures,Un.probesMin.value=Kt.min,Un.probesMax.value=Kt.max,Un.probesResolution.value=Kt.resolution,Un.probesIntensity.value=Kt.intensity}Ca.upload(q,_r(et),Un,xt)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ca.upload(q,_r(et),Un,xt),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Nt.setValue(q,"center",oe.center),Nt.setValue(q,"modelViewMatrix",oe.modelViewMatrix),Nt.setValue(q,"normalMatrix",oe.normalMatrix),Nt.setValue(q,"modelMatrix",oe.matrixWorld),se.uniformsGroups!==void 0){let Kt=se.uniformsGroups;for(let b=0,dt=Kt.length;b<dt;b++){let Ri=Kt[b];Pe.update(Ri,Kn),Pe.bind(Ri,Kn)}}return Kn}function sl(I,K){I.ambientLightColor.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function rl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(I,K,ue){let se=Ke.get(I);se.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ke.get(I.texture).__webglTexture=K,Ke.get(I.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ue=Ke.get(I);ue.__webglFramebuffer=K,ue.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ue=0){W=I,F=K,L=ue;let se=null,oe=!1,ze=!1;if(I){let ke=Ke.get(I);if(ke.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(q.FRAMEBUFFER,ke.__webglFramebuffer),k.copy(I.viewport),V.copy(I.scissor),$=I.scissorTest,Re.viewport(k),Re.scissor(V),Re.setScissorTest($),G=-1;return}else if(ke.__webglFramebuffer===void 0)xt.setupRenderTarget(I);else if(ke.__hasExternalTextures)xt.rebindTextures(I,Ke.get(I.texture).__webglTexture,Ke.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(ke.__boundDepthTexture!==lt){if(lt!==null&&Ke.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(I)}}let Xe=I.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ze=!0);let nt=Ke.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[K])?se=nt[K][ue]:se=nt[K],oe=!0):I.samples>0&&xt.useMultisampledRTT(I)===!1?se=Ke.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?se=nt[ue]:se=nt,k.copy(I.viewport),V.copy(I.scissor),$=I.scissorTest}else k.copy(fe).multiplyScalar(ne).round(),V.copy(ce).multiplyScalar(ne).round(),$=Qe;if(ue!==0&&(se=R),Re.bindFramebuffer(q.FRAMEBUFFER,se)&&Re.drawBuffers(I,se),Re.viewport(k),Re.scissor(V),Re.setScissorTest($),oe){let ke=Ke.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,ke.__webglTexture,ue)}else if(ze){let ke=K;for(let Xe=0;Xe<I.textures.length;Xe++){let nt=Ke.get(I.textures[Xe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Xe,nt.__webglTexture,ue,ke)}}else if(I!==null&&ue!==0){let ke=Ke.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ke.__webglTexture,ue)}G=-1};function Qc(I){let K=Ke.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=on.textureFormatReadable(I.format),K.__typeReadable=on.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,ue,se,oe,ze,je,ke=0){if(!(I&&I.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let nt=Re.getBoundFramebuffer(q.READ_FRAMEBUFFER);Re.bindFramebuffer(q.READ_FRAMEBUFFER,Xe);try{let lt=I.textures[ke],Tt=lt.format,tt=lt.type;I.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ke);let ft=Qc(lt);if(ft.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-se&&ue>=0&&ue<=I.height-oe&&q.readPixels(K,ue,se,oe,De.convert(Tt),De.convert(tt),ze)}finally{Re.bindFramebuffer(q.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,K,ue,se,oe,ze,je,ke=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(K>=0&&K<=I.width-se&&ue>=0&&ue<=I.height-oe){let nt=Re.getBoundFramebuffer(q.READ_FRAMEBUFFER);Re.bindFramebuffer(q.READ_FRAMEBUFFER,Xe);let lt=I.textures[ke],Tt=lt.format,tt=lt.type;I.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ke);let ft=Qc(lt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,cn),q.bufferData(q.PIXEL_PACK_BUFFER,ze.byteLength,q.STREAM_READ),q.readPixels(K,ue,se,oe,De.convert(Tt),De.convert(tt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(q.READ_FRAMEBUFFER,nt);let an=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Yg(q,an,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,cn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ze),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(cn),q.deleteSync(an),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ue=0){let se=Math.pow(2,-ue),oe=Math.floor(I.image.width*se),ze=Math.floor(I.image.height*se),je=K!==null?K.x:0,ke=K!==null?K.y:0;xt.setTexture2D(I,0),Re.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ue,0,0,je,ke,oe,ze),Re.unbindTexture()},this.copyTextureToTexture=function(I,K,ue=null,se=null,oe=0,ze=0){let je,ke,Xe,nt,lt,Tt,tt,ft,cn,an=I.isCompressedTexture?I.mipmaps[ze]:I.image;if(ue!==null)je=ue.max.x-ue.min.x,ke=ue.max.y-ue.min.y,Xe=ue.isBox3?ue.max.z-ue.min.z:1,nt=ue.min.x,lt=ue.min.y,Tt=ue.isBox3?ue.min.z:0;else{let Nt=Math.pow(2,-oe);je=Math.floor(I.width*Nt),ke=Math.floor(I.height*Nt),I.isDataArrayTexture?Xe=an.depth:I.isData3DTexture?Xe=Math.floor(an.depth*Nt):Xe=1,nt=0,lt=0,Tt=0}se!==null?(tt=se.x,ft=se.y,cn=se.z):(tt=0,ft=0,cn=0);let Yt=De.convert(K.format),Ln=De.convert(K.type),et;K.isData3DTexture?(xt.setTexture3D(K,0),et=q.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(xt.setTexture2DArray(K,0),et=q.TEXTURE_2D_ARRAY):(xt.setTexture2D(K,0),et=q.TEXTURE_2D),Re.activeTexture(q.TEXTURE0),Re.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),Re.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Re.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);let zn=Re.getParameter(q.UNPACK_ROW_LENGTH),Dt=Re.getParameter(q.UNPACK_IMAGE_HEIGHT),Fn=Re.getParameter(q.UNPACK_SKIP_PIXELS),Kn=Re.getParameter(q.UNPACK_SKIP_ROWS),no=Re.getParameter(q.UNPACK_SKIP_IMAGES);Re.pixelStorei(q.UNPACK_ROW_LENGTH,an.width),Re.pixelStorei(q.UNPACK_IMAGE_HEIGHT,an.height),Re.pixelStorei(q.UNPACK_SKIP_PIXELS,nt),Re.pixelStorei(q.UNPACK_SKIP_ROWS,lt),Re.pixelStorei(q.UNPACK_SKIP_IMAGES,Tt);let Ni=I.isDataArrayTexture||I.isData3DTexture,hi=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Nt=Ke.get(I),Un=Ke.get(K),Oi=Ke.get(Nt.__renderTarget),Kt=Ke.get(Un.__renderTarget);Re.bindFramebuffer(q.READ_FRAMEBUFFER,Oi.__webglFramebuffer),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let b=0;b<Xe;b++)Ni&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ke.get(I).__webglTexture,oe,Tt+b),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ke.get(K).__webglTexture,ze,cn+b)),q.blitFramebuffer(nt,lt,nt+je,lt+ke,tt,ft,tt+je,ft+ke,q.DEPTH_BUFFER_BIT,q.NEAREST);Re.bindFramebuffer(q.READ_FRAMEBUFFER,null),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(oe!==0||I.isRenderTargetTexture||Ke.has(I)){let Nt=Ke.get(I),Un=Ke.get(K);Re.bindFramebuffer(q.READ_FRAMEBUFFER,N),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,O);for(let Oi=0;Oi<Xe;Oi++)Ni?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Nt.__webglTexture,oe,Tt+Oi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Nt.__webglTexture,oe),hi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Un.__webglTexture,ze,cn+Oi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Un.__webglTexture,ze),oe!==0?q.blitFramebuffer(nt,lt,nt+je,lt+ke,tt,ft,tt+je,ft+ke,q.COLOR_BUFFER_BIT,q.NEAREST):hi?q.copyTexSubImage3D(et,ze,tt,ft,cn+Oi,nt,lt,je,ke):q.copyTexSubImage2D(et,ze,tt,ft,nt,lt,je,ke);Re.bindFramebuffer(q.READ_FRAMEBUFFER,null),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else hi?I.isDataTexture||I.isData3DTexture?q.texSubImage3D(et,ze,tt,ft,cn,je,ke,Xe,Yt,Ln,an.data):K.isCompressedArrayTexture?q.compressedTexSubImage3D(et,ze,tt,ft,cn,an.width,an.height,Xe,Yt,an.data):q.texSubImage3D(et,ze,tt,ft,cn,je,ke,Xe,Yt,Ln,an):I.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ze,tt,ft,je,ke,Yt,Ln,an.data):I.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ze,tt,ft,an.width,an.height,Yt,an.data):q.texSubImage2D(q.TEXTURE_2D,ze,tt,ft,je,ke,Yt,Ln,an);Re.pixelStorei(q.UNPACK_ROW_LENGTH,zn),Re.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Dt),Re.pixelStorei(q.UNPACK_SKIP_PIXELS,Fn),Re.pixelStorei(q.UNPACK_SKIP_ROWS,Kn),Re.pixelStorei(q.UNPACK_SKIP_IMAGES,no),ze===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&q.generateMipmap(et),Re.unbindTexture()},this.initRenderTarget=function(I){Ke.get(I).__webglFramebuffer===void 0&&xt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?xt.setTextureCube(I,0):I.isData3DTexture?xt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?xt.setTexture2DArray(I,0):xt.setTexture2D(I,0),Re.unbindTexture()},this.resetState=function(){F=0,L=0,W=null,Re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}});var W0={};Wo(W0,{EDGE:()=>hc,GLIM:()=>df,HOURS:()=>Eo,MOON:()=>pf,dimmer:()=>Op,evening:()=>En,holdHour:()=>EM,passEvening:()=>mf,reach:()=>Hs,setHour:()=>So});function So(i){i=(i%24+24)%24;let e=0;for(;Eo[e+1][0]<=i;)e++;let t=Up[Eo[e][1]],n=Up[Eo[e+1][1]],s=wM((i-Eo[e][0])/(Eo[e+1][0]-Eo[e][0])),r=(o,a,l)=>o.set(Pa(a[0],l[0],s),Pa(a[1],l[1],s),Pa(a[2],l[2],s));df.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(pf.value,t.ice,n.ice),r(hc.value,t.edge,n.edge),r(En.dim,t.dim,n.dim),r(En.sun,t.sun,n.sun),En.sky.setRGB(...t.sky.map((o,a)=>Pa(o,n.sky[a],s))),En.fog.setRGB(...t.fog.map((o,a)=>Pa(o,n.fog[a],s)));for(let o of["n","red","glass"])En[o]=Pa(t[o],n[o],s);En.hour=i,Hs.value=3.4+4.6*En.n}function EM(i,e){Q0=i,ff=!e,e&&So(i??Np())}function mf(i){let e=Q0??Np();if(ff){let t=((e-En.hour)%24+36)%24-12;ff=Math.abs(t)>.01,So(ff?En.hour+t*(1-Math.exp(-i*5)):e);return}(V0+=i)>2&&(V0=0,So(e))}function Op(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=En.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var yM,_M,wM,Pa,Up,Eo,G0,uc,En,Hs,df,pf,hc,Np,V0,Q0,ff,La=vn(()=>{si();({min:yM,max:_M}=Math),wM=i=>(i=yM(1,_M(0,i)),i*i*(3-2*i)),Pa=(i,e,t)=>i+(e-i)*t,Up={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},Eo=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],G0=i=>new ct(i).toArray();for(let i of Object.values(Up))i.sky=G0(i.sky),i.fog=G0(i.fog);uc=()=>new H,En={hour:0,n:0,red:0,glass:.69,sky:new ct,fog:new ct,dim:uc(),sun:uc()},Hs={value:3.4},df={value:Array.from({length:5},uc)},pf={value:uc()},hc={value:uc()};Np=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},V0=0,Q0=null,ff=!1;So(Np())});var Xp={};Wo(Xp,{BK:()=>J0,BRUSH:()=>Y0,DABS:()=>Qp,FBT:()=>Ss,FIELD:()=>gf,FULL_QUAD:()=>dc,LAMP:()=>Gp,LAMPS:()=>vf,MAX_LIGHTS:()=>X0,NOISE:()=>Mo,OWN:()=>Z0,SUNBEAM:()=>xf,add:()=>$0,bakeDabs:()=>IM,bakeNoise:()=>Wp,ball:()=>PM,between:()=>K0,capsule:()=>LM,grassPaint:()=>FM,lamps:()=>Vp,mood:()=>Hp,paint:()=>j0,reseed:()=>q0,rnd:()=>kp,smooth:()=>CM,wind:()=>fc,wrap:()=>RM});function Wp(i){let e=new An(1024,1024,{type:Vn,depthBuffer:!1,generateMipmaps:!0,minFilter:ls,wrapS:Qi,wrapT:Qi}),t=new Ht(new Tn(2,2),new $t({depthTest:!1,vertexShader:dc,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new Bi;n.add(t),i.setRenderTarget(e),i.render(n,new Zi),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),Ss.value=e.texture}function IM(i){let e=new An(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ls,wrapS:Qi,wrapT:Qi,anisotropy:4}),t=new $t({depthTest:!1,vertexShader:dc,fragmentShader:"varying vec2 v;"+Mo+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new Tn(2,2),t);n.frustumCulled=!1;let s=new Bi;s.add(n),i.setRenderTarget(e),i.render(s,new Zi),i.setRenderTarget(null),Qp.value=e.texture}function j0(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if(zp[a])return zp[a];let l=new Nr({color:i,emissive:e});return l.onBeforeCompile=c=>{c.uniforms.lp=Vp,c.uniforms.rch=Hs,c.uniforms.bk=J0,c.uniforms.dabs=Qp,c.uniforms.own=Z0,c.uniforms.wt=fc.time,c.uniforms.fbt=Ss,c.uniforms.md=Hp,c.uniforms.fq={value:t},c.uniforms.vy={value:n},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+Mo+xf+Gp+BM).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},l.customProgramCacheKey=()=>"paint"+s+r+o,zp[a]=l}function $0(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function FM(i,{tip:e=.4,stiff:t=1}={}){let n=new Nr({color:i,side:Gn});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:Vp,rch:Hs,md:Hp,wt:fc.time,press:fc.press,ring:fc.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${Mo}${xf}${Gp}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${gf.x.toFixed(2)},${gf.z.toFixed(2)}))/${gf.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+Mo+xf).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var SM,MM,bM,TM,DM,X0,Y0,Af,q0,kp,K0,CM,RM,Mo,Hp,xf,fc,vf,Gp,Vp,dc,J0,Qp,Z0,BM,Ss,zp,PM,LM,gf,pc=vn(()=>{si();La();({sin:SM,cos:MM,min:bM,max:TM,atan2:DM}=Math),X0=9,Y0={look:.4,power:.165,period:4,stroke:.1},Af=7,q0=i=>{Af=i},kp=()=>(Af=Af*16807%2147483647,Af/2147483647),K0=(i,e)=>i+(e-i)*kp(),CM=(i,e,t)=>(t=bM(1,TM(0,(t-i)/(e-i))),t*t*(3-2*t)),RM=i=>DM(SM(i),MM(i)),Mo=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Hp={value:Array.from({length:9},()=>new H)},xf=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,fc={time:{value:0},press:{value:null},ring:{value:new H(0,0,-9)}},vf=X0+2,Gp=`uniform vec4 lp[${vf}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${vf};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,Vp={value:Array.from({length:vf},()=>new Ct(0,-9,0,0))},dc="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",J0={value:1.3*Y0.look},Qp={value:null},Z0={value:new ht},BM=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,Ss={value:null};zp={};PM=new St(1,32,22),LM=(i,e)=>new qi(i,e,8,20);gf={x:0,z:-.5,size:27,n:128}});var ex,tx,nx,ix=vn(()=>{ex="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",tx="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",nx="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function kM(){let i=new Int16Array(Yp(ex)),e=new Uint8Array(Yp(nx)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,l,c]=[0,1,2].map(p=>i[o*3+p]/2e4),u=Pi(.74,.51,l)*Pi(0,.16,Math.abs(c)),h=Pi(-.12,.12,a),f=c>0?5:7,d=Pi(Sf-.17,Sf+.15,l);for(let p of[0,1])!n[o*4+p]&&d&&(s[o*4+2]+=s[o*4+p]*d,s[o*4+p]*=1-d,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,f,f+1,0],o*4),s.set([1-u,u*(1-h),u*h,0],o*4))}let r=new qt().setIndex(new mn(new Uint16Array(Yp(tx)),1));return r.setAttribute("position",new mn(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new mn(n,4)),r.setAttribute("skinWeight",new mn(s,4)),r.computeVertexNormals(),r}function Ef(i,e=26){let t=[],n=[],s=e+1;for(let[a,l,c,u]of i)for(let h=0;h<=e;h++){let f=h/e*2*Qs,d=Ua(f),p=bo(f);t.push(Math.sign(p)*Math.abs(p)**.9*u*(1+.1*d*Pi(.08,.12,l)),a,c+d*l)}for(let a=0;a+1<i.length;a++)for(let l=0;l<e;l++){let c=a*s+l,u=c+s;n.push(c,c+1,u,c+1,u+1,u)}let r=new qt().setIndex(n);r.setAttribute("position",new _t(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let l=a*s,c=l+e,u=new H().fromBufferAttribute(o,l).add(new H().fromBufferAttribute(o,c)).normalize();o.setXYZ(l,u.x,u.y,u.z),o.setXYZ(c,u.x,u.y,u.z)}return r}function HM(){let i=[];for(let r=0;r+1<yf.length;r++)for(let o of r<9?[0,.5]:[0])i.push(yf[r].map((a,l)=>Vs(a,yf[r+1][l],o)));i.push(yf.at(-1));let e=Ef(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=Pi(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new mn(n,4)),e.setAttribute("skinWeight",new mn(s,4)),e}function GM(){let i=Ef([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-wf,.125,.036,.065],[-wf,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-wf+.013*Pi(-.035,-.022,n)*(1-Pi(.02,.06,n)))}return i.computeVertexNormals(),i}function Mf({add:i,ball:e,capsule:t,paint:n}=Xp,s=!1,r=null){let o=wf+(s?.034:0),a=Fa-Gs-o,l=new yt,c=new yt,u={root:l,body:c};l.rotation.order="YXZ",l.add(c);let h=(L,W)=>"#"+new ct(L).multiplyScalar(W).getHexString(),f=r?r[1]:"#c58a55",d=r?.[3]??"#3a2530",p=r?.[5]??"#f6ead8",v="#f0c4a4",A=(L,W,G,Z=c,k=e,V,$)=>i(Z,k,n(G,{...$,own:!0}),L,V,W);u.knee=[],u.ankle=[];let g=[];u.leg=[-1,1].map((L,W)=>{let G=new yt,Z=u.knee[W]=new yt,k=u.ankle[W]=new yt;G.rotation.order="ZYX",G.position.set(L*.085,Fa,0),l.add(G),Z.position.y=-Gs,G.add(Z),k.position.y=-a,Z.add(k),A([0,0,0],1,"#2e2747",G,ax(Gs,.078,.056)),A([0,0,0],1,"#2e2747",Z,ax(a*.75,.056,.05));let[V,$,Y]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new ct(r[2]).lerp(new ct("#ffffff"),.14).getHexString(),h(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],ie=ae=>-a+ae,X=new Ir(HM(),n(V,{own:!0}));if(X.castShadow=X.receiveShadow=!0,X.frustumCulled=!1,l.add(X),g.push([X,Z,k]),A([0,0,0],1,Y,k,GM()),A([0,ie(.171),-.004],1,$,Z,Ef([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let ae=0;ae<5;ae++){let ne=.02+ae*.028,ee=[.088,.074,.064,.06,.06][ae];A([0,ie(ne),ee],[.026,.006,.008],Y,Z)}for(let ae of[-.05,.1])A([0,-.112,ae],1,"#8f93c4",k,new Gt(.011,.011,.03,8));A([0,-.124,.03],1,"#8f93c4",k,new Zn(.014,.03,.29))}else A([0,ie(.068),-.004],1,Y,Z,Ef([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),A([L*.061,ie(.068),.012],[.006,.014,.014],"#d8b06a",Z);return G}),l.updateMatrixWorld(!0);for(let[L,W,G]of g){let Z=G.matrixWorld.clone(),k=Z.clone().invert();L.applyMatrix4(Z),L.updateMatrixWorld(!0),L.bind(new Lr([W,G],[W,G].map(V=>V.matrixWorld.clone().invert())),L.matrixWorld.clone())}c.position.y=qp;let x=u.waist=new yt,E=u.top=new yt,S=new yt;x.rotation.order="YXZ",x.position.y=S.position.y=Sf,E.position.y=-Sf,x.add(E),c.add(x,S),u.bend=(L,W=0,G=0)=>{x.rotation.set(L,W,G),S.quaternion.identity().slerp(x.quaternion,.5)},A([0,0,0],[1,1,.87],r?h(f,.45):"#8a5438",S,new Dn(.17,.017,8,36).rotateX(Qs/2)),u.elbow=[],u.arm=[-1,1].map((L,W)=>{let G=new yt,Z=u.elbow[W]=new yt;return G.position.set(L*.175,1.17,0),E.add(G),Z.position.set(L*.03,-.2,0),Z.rotation.order="ZYX",Z.rotation.z=L*ox,G.add(Z),A([L*.0053,-.2128,0],.045,v,Z),G});let C=[0,1,2,3].map(L=>{let W=new yt;return W.position.set(L%2?.085:-.085,Fa-qp,0),c.add(W),W}),_=[c,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...C,E];u.arm.forEach((L,W)=>{L.rotation.z=(W?1:-1)*(zM-ox)}),l.updateMatrixWorld(!0);let m=c.matrixWorld.clone().invert(),y=_.map(L=>m.clone().multiply(L.matrixWorld).invert()),D=u.coat=new Ir(kM(),n(f,{own:!0}));D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1,c.add(D),D.bind(new Lr(_,y),new ht),A([0,1.28,0],1,p,E,new Dn(.105,.058,14,30),[Qs/2,0,0]),A([0,1.33,0],1,p,E,new Dn(.095,.045,14,30),[Qs/2+.12,0,0]);let w=u.head=new yt;w.position.set(0,1.49,0),E.add(w),A([0,0,.012],[.135,.152,.138],v,w);let T=r?.[4];A([0,.035,-.028],T?[.15,.15,.148]:[.162,.16,.158],d,w),T?A([0,-.03,-.055],[.142,.085,.105],d,w):A([0,-.06,-.05],[.166,.115,.128],d,w);for(let L of[-1,1])T?(A([L*.138,-.018,.01],[.02,.036,.027],v,w),A([L*.052,.036,.142],[.027,.0085,.008],d,w,e,[0,0,-L*.1])):A([L*.125,-.045,.03],[.045,.115,.08],d,w),A([L*.05,-.005,.143],[.0115,.017,.008],"#33202a",w),T||A([L*.078,-.045,.125],[.026,.016,.012],"#e88f7d",w);T?(A([0,.005,.148],[.017,.021,.019],v,w),A([.03,.115,.075],[.1,.042,.07],d,w,e,[.35,0,-.22]),A([-.075,.1,.07],[.052,.036,.062],d,w,e,[.3,0,.5])):A([0,.095,.085],[.128,.062,.078],d,w,e,[.35,0,0]);let M=u.lantern=new yt;M.position.set(.0124,-.2341,.02),u.elbow[1].add(M),A([0,-.09,0],1,"#3a2a35",M,new Dn(.05,.006,6,20));for(let L of[-.135,-.29])A([0,L,0],1,"#3a2a35",M,new Gt(.062,.062,.018,20));A([0,-.212,0],[.05,.068,.05],"#ffe0bd",M,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let R=new ii,N=new ii,O=new Wi;u.hang=(L,W=0)=>{N.setFromEuler(O.set(l.rotation.x,0,l.rotation.z,"YXZ")).multiply(c.quaternion).multiply(x.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),M.quaternion.copy(N.invert()).multiply(R.setFromEuler(O.set(L,0,W,"XYZ")))};let F=new H;return u.pelvis=(L,W,G,Z=0,k=0)=>{for(let V of u.leg)V.position.y=Fa+L,V.position.z=W;c.rotation.set(G,Z,k),c.position.set(0,Fa+L,W).sub(F.set(0,Fa-qp,0).applyEuler(c.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(L,W,G=0,Z=0,k=0)=>{if(u.slide.k){let ve=u.slide.k,fe=u.slide.at[L];W=Vs(W,fe[0],ve),G=Vs(G,fe[1],ve),Z=Vs(Z,fe[2],ve),k=Vs(k,fe[3],ve)}let V=u.leg[L],$=Z>0?VM:QM,Y=(V.position.y-G-o*Ua(Z)-$*bo(Z))/Ua(k),ie=W+$*(1-Ua(Z))+o*bo(Z)-V.position.z,X=_f(Gs+a-.002,Kp(.12,NM(Y,ie))),ae=-OM(ie,Y)-rx((Gs*Gs+X*X-a*a)/(2*Gs*X)),ne=Qs-rx((Gs*Gs+a*a-X*X)/(2*Gs*a));V.rotation.set(ae,0,k),u.knee[L].rotation.x=ne,u.ankle[L].rotation.x=Z-ae-ne;let ee=ae-c.rotation.x;C[L].rotation.set(_f(0,ee+.4),0,k*.6),C[L+2].rotation.set(Kp(0,ee)*.8,0,k*.8)},u.gait=(L,W,G,Z)=>{let k=Vs(.6,.37,G),V=k*W,$=Vs(.01,-.07,G);for(let Y=0;Y<2;Y++){let ie=((L/(2*Qs)+Y/2)%1+1)%1,X=Vs(.55,.75,G),ae=Vs(.3,.12,G),ne,ee=0,ve;if(ie<k){let fe=ie/k;ne=V*(.5-fe),ve=X*Pi(.48,1.05,fe)-ae*(1-Pi(0,.22,fe))}else{let fe=(ie-k)/(1-k),ce=-V*(1-k)/k*.7,Qe=fe*fe*(3-2*fe);ne=V*(Qe-.5)+ce*(fe*(1-fe)*(1-fe)-fe*fe*(1-fe)),ee=Vs(.06,.2,G)*bo(Qs*fe**.8),ve=X*.985*(1-Pi(.1,.75,fe))+.5*G*bo(Qs*_f(1,fe/.75))-ae*Pi(.6,1,fe)}u.foot(Y,($+ne)*Z+(Y?.012:-.012)*(1-Z),ee*Z,ve*Z)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var Qs,_f,Kp,bo,Ua,NM,rx,OM,Pi,Vs,zM,ox,Yp,ax,yf,Na,lx,Fa,Gs,wf,VM,QM,Sf,qp,Jp=vn(()=>{si();pc();ix();({PI:Qs,min:_f,max:Kp,sin:bo,cos:Ua,hypot:NM,acos:rx,atan2:OM}=Math),Pi=(i,e,t)=>(t=_f(1,Kp(0,(t-i)/(e-i))),t*t*(3-2*t)),Vs=(i,e,t)=>i+(e-i)*t,zM=.62,ox=.14,Yp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;ax=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=Qs/2*s/6;n.push(new xe(t*bo(r),-i-t*Ua(r)))}for(let s=0;s<=6;s++){let r=Qs/2*s/6;n.push(new xe(e*Ua(r),e*bo(r)))}return new Us(n,20)},yf=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];Na=1.5,lx=i=>i&&Pi(0,.45,Na-i)*Pi(0,.8,i),Fa=.7577,Gs=.372,wf=.105,VM=.145,QM=-.08,Sf=.92,qp=.086});function cx(i,e=22,t=16){let n=new Ei(i.map(u=>mc(u[0],u[1],u[2]))),s=new Ei(i.map((u,h)=>mc(h,u[3],0))),r=new rs(n,e,1,t,!1),o=r.attributes.position,a=mc(),l=mc(),c=mc();for(let u=0;u<=e;u++){n.getPointAt(u/e,a),s.getPoint(n.getUtoTmapping(u/e),l);for(let h=0;h<=t;h++){let f=u*(t+1)+h;c.fromBufferAttribute(o,f).sub(a).multiplyScalar(Math.max(.001,l.y)).add(a),o.setXYZ(f,c.x,c.y,c.z)}}return r.computeVertexNormals(),r}function WM(i,e,t,n=.7,s=1.12){let r=i.coat.geometry,o=r.attributes.position,a=r.attributes.skinIndex,l=r.attributes.skinWeight,c=9;for(let u=0;u<o.count;u++)c=Math.min(c,o.getY(u));for(let u=0;u<o.count;u++){let h=0;for(let g=0;g<4;g++)a.array[u*4+g]>0&&a.array[u*4+g]<5&&(h+=l.array[u*4+g]);let f=o.getX(u),d=o.getY(u),p=o.getZ(u),v=Math.hypot(f,p),A=1-h;if(d<.92){let g=(.92-d)/(.92-c),x=.188+.02*g,E=v>x?x/v:1;f*=1+(E-1)*A,p*=1+(E-1)*A,d+=(.92-g*(.92-n)-d)*A}else{let g=1+(s-1)*Math.min(1,(d-.92)/.16)*A;f*=g,p*=1+(g-1)*.5}o.setXYZ(u,f,d,p)}r.computeVertexNormals(),e(i.body,"ball",t,[0,.7,0],[.165,.115,.135]),i.leg.forEach((u,h)=>{e(u,ux([[.001,-.39],[.082,-.385],[.09,-.2],[.1,-.04],[.085,.03],[.001,.05]]),t),e(i.knee[h],ux([[.07,-.215],[.094,-.205],[.092,-.12],[.086,0],[.001,.02]]),t)})}var mc,Zp,ux,XM,hx,fx=vn(()=>{si();mc=(i,e,t)=>new H(i,e,t),Zp=Math.PI;ux=i=>new Us(i.map(([e,t])=>new xe(e,t)),30);XM=(i,e,t)=>new Zn(i,e,t),hx={explorer:{look:["explorer","#3f8f8a","#4a3a3a","#2a2024",!0,"#2f5f66"],size:1.09,tall:1.94,dress(i,e){let t="#e8d3b4",n="#8a5636";WM(i,e,"#4b4150",.68,1.16),e(i.head,cx([[0,.04,-.014,.001],[0,.045,-.014,.17],[0,.14,-.02,.168],[0,.215,-.024,.12],[0,.235,-.024,.001]]),n),e(i.head,"ball",t,[0,.125,.105],[.135,.062,.05],[-.15,0,0]);for(let s of[-1,1])e(i.head,"ball",n,[s*.165,-.03,-.015],[.036,.13,.085],[0,0,s*.2]),e(i.head,"ball",t,[s*.152,-.045,.01],[.033,.11,.085],[0,0,s*.2]);e(i.head,"ball",n,[0,-.02,-.12],[.14,.13,.07]),e(i.top,new Dn(.125,.05,12,28).rotateX(Zp/2),"#d9573a",[0,1.262,0]),e(i.body,XM(.012,.5,.012),"#f0d9a8",[0,.97,.185]),e(i.top,"ball","#c96a34",[0,1.04,-.27],[.215,.27,.15]),e(i.top,"ball","#a9532a",[0,.95,-.385],[.13,.11,.06]),e(i.top,new qi(.095,.36,6,16).rotateZ(Zp/2),"#5f7fb4",[0,1.36,-.27]);for(let s of[-1,1])e(i.top,new Dn(.098,.013,8,22).rotateY(Zp/2),"#4a3228",[s*.13,1.36,-.27]),e(i.top,cx([[s*.13,1.24,-.12,.001],[s*.135,1.255,-.08,.026],[s*.135,1.235,.1,.026],[s*.13,1.1,.185,.024],[s*.14,.95,.16,.022],[s*.15,.93,.1,.001]]),"#4a3228")}}}});function bf(){let i=Wr.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=Wr.find(n=>n[0]===t)}catch{}if(!e){e=Wr[Math.floor(Math.random()*Wr.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var Wr,Ac=vn(()=>{Wr=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function ZM(i,e,t){let n=(_,m)=>{let y=new vs({color:_});return m?.glow&&y.color.set(m.glow).multiplyScalar(2.2),y},s=(_,m,y,D=[0,0,0],w=[0,0,0],T=1)=>{let M=new Ht(m,y);return M.position.set(...D),M.rotation.set(...w),typeof T=="number"?M.scale.setScalar(T):M.scale.set(...T),_.add(M),M},r=new St(1,16,12),o=Mf({add:s,ball:r,capsule:(_,m)=>new qi(_,m,4,10),paint:n},!1,i);t?.(o,(_,m,y,D,w,T,M)=>s(_,m==="ball"?r:m,n(y,M),D,T,w));let a=[],l=[],c=[],u=[],h=[],f=[],d=[],p=[],v=[],A=new ht,g=new Map,x=new H,E=new vt;o.root.traverse(_=>{_.isMesh&&a.push(_)});for(let _ of a){let m=_.geometry,y=m.attributes,D=u.length/3,w=_.material.color,T,M;_.isSkinnedMesh?(T=_.bindMatrix,M=l.length,l.push(..._.skeleton.bones),c.push(..._.skeleton.boneInverses)):(_.updateMatrix(),T=_.matrix,M=g.get(_.parent),M==null&&(g.set(_.parent,M=l.length),l.push(_.parent),c.push(A))),E.getNormalMatrix(T);for(let R=0;R<y.position.count;R++){x.fromBufferAttribute(y.position,R).applyMatrix4(T),u.push(x.x,x.y,x.z),x.fromBufferAttribute(y.normal,R).applyMatrix3(E).normalize(),h.push(x.x,x.y,x.z),f.push(w.r,w.g,w.b);for(let N=0;N<4;N++){let O=_.isSkinnedMesh?y.skinWeight.array[R*4+N]:N?0:1;p.push(O),d.push(O?M+(_.isSkinnedMesh?y.skinIndex.array[R*4+N]:0):0)}}if(m.index)for(let R of m.index.array)v.push(D+R);else for(let R=0;R<y.position.count;R++)v.push(D+R)}for(let _ of a)_.removeFromParent(),_.geometry.dispose();let S=new qt().setIndex(v);for(let[_,m,y]of[["position",u,3],["normal",h,3],["color",f,3],["skinWeight",p,4]])S.setAttribute(_,new _t(m,y));S.setAttribute("skinIndex",new Bl(d,4));let C=new Ir(S,e);return C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,C.bind(new Lr(l,c),A),{P:o,mesh:C}}function Ax({scene:i,paint:e,glow:t,owns:n,tag:s,pose:r,surface:o,field:a,icy:l,MOVE:c}){let u=[],h=Array.from({length:em},(M,R)=>R),f={breath:0,calm:0,yaw:0,pitch:0,sway:0},d=()=>performance.now()/1e3,p=!1,v=M=>{i.remove(M.P.root,M.mesh),M.light.removeFromParent(),M.light.material.dispose(),M.mesh.geometry.dispose(),M.mesh.skeleton.dispose(),h.push(M.slot),u.splice(u.indexOf(M),1),p=!0};function A(M,R){let N=h.pop(),O=hx[R];if(N==null)return null;let F=e("#ffffff",{own:s+N});F.vertexColors=!0;let{P:L,mesh:W}=ZM(O?O.look:Wr.find(k=>k[0]===R),F,O?.dress),G=t(1.25);L.root.scale.setScalar(1.06),i.add(L.root,W);let Z={id:M,slot:N,npc:!!O,size:1.06*(O?.size??1),tall:O?.tall??1.76,tip:O?.tip??[0,-.212,0],P:L,mesh:W,light:G,came:d(),calm:0,same:0,fell:-99,dir:null,lag:.5,buf:[],at:0,off:null,wait:.5,show:0,leaving:!1,flag:0,x:0,y:0,z:0,vx:0,vz:0,a:0,spin:0,spinV:0,spinT:0,give:0,ice:0,runK:0,fall:0,ph:0,careK:0,skid:0,skidK:0,foot:0,hurryK:0};return u.push(Z),Z}function g(M){let R=u.find(W=>W.id===M.id);if(R?.leaving&&(v(R),R=null),R||=A(M.id,M.look),!R)return;let N=d(),O=N-M.t;(R.off==null||Math.abs(O-R.off)>4)&&(R.off=O,R.buf.length=0),R.off=On(R.off+.004,O);let F=R.buf.at(-1),L={t:M.t,x:M.x,z:M.z,a:M.a,vx:M.vx,vz:M.vz,f:M.f,d:M.d};if(!(F&&L.t<=F.t)){if(F){let W=L.t-F.t;W<3&&Ms(F.vx,F.vz)>.12&&(R.wait+=(On(2,bs(.36,W*1.05+.1))-R.wait)*.35),W>3&&R.buf.push({...F,t:L.t-.4,vx:0,vz:0,f:0})}(!F||Ms(L.x-F.x,L.z-F.z)>JM)&&(R.buf.length=0,R.show=0,Object.assign(R,{x:L.x,z:L.z,y:o(L.x,L.z),a:L.a,vx:0,vz:0,ice:l(L.x,L.z)?1:0})),R.buf.push(L),R.buf.length>24&&R.buf.shift()}}let x=M=>{let R=u.find(N=>N.id===M);R&&(R.leaving=!0)};function E(M,R,N){M.flag=R,R===1||R===2?(M.skid=1e-4,M.foot=R-1):R===3?d()-M.fell>2.7&&(M.fall=1e-4,M.dir=N??null,M.skid=0,M.fell=d(),M.calm=M.fell+mx):R===4?(M.spinV=1,M.spinT=0):R===5&&(M.give=Na)}function S(M,R,N=M/1.2){p=u.length>0&&p;let O=p;p=!1;for(let F of[...u]){if(F.show=On(1,bs(0,F.show+(F.leaving?-M:M)/.7)),F.leaving&&!F.show){v(F);continue}let L=F.buf,W=L.at(-1),G=$p(5.5,3,W?On(Ms(W.x-R.x,W.z-R.z),Ms(F.x-R.x,F.z-R.z)):99);F.lag+=On(.9*N,bs(-.9*N,F.wait*(1-G)-.06*G-F.lag));let Z=d()-F.off-F.lag;for(;L.length>1&&L[1].t<=Z;)L.shift(),L[0].f!==F.flag&&E(F,L[0].f,L[0].d);let k=L[0],V=L[1];if(!k)continue;let $=k.x,Y=k.z,ie=k.a;if(V&&Z>k.t){let _e=V.t-k.t,Ne=On(1,(Z-k.t)/_e),be=Ne*Ne,Ve=be*Ne,Fe=[2*Ve-3*be+1,(Ve-2*be+Ne)*_e,3*be-2*Ve,(Ve-be)*_e];$=Fe[0]*k.x+Fe[1]*k.vx+Fe[2]*V.x+Fe[3]*V.vx,Y=Fe[0]*k.z+Fe[1]*k.vz+Fe[2]*V.z+Fe[3]*V.vz,ie=k.a+px(V.a-k.a)*Ne}else if(!V&&Z>k.t){let _e=.45+.35*G,Ne=On(_e,Z-k.t),be=Ne-Ne*Ne/(2*_e)*(1-.6*G);$+=k.vx*be,Y+=k.vz*be}$=On(a.x,bs(-a.x,$)),Y=On(a.z,bs(-a.z,Y));let X=Ms($-F.x,Y-F.z),ae=On(1,M*12),ne=F.x+($-F.x)*ae,ee=F.z+(Y-F.z)*ae,ve=Ms(ne-F.x,ee-F.z),fe=On(1,8*M/bs(ve,1e-6)),ce=(ne-F.x)*fe/bs(M,1e-4),Qe=(ee-F.z)*fe/bs(M,1e-4),le=On(1,M*10);F.x+=(ne-F.x)*fe,F.z+=(ee-F.z)*fe,F.vx+=(ce-F.vx)*le,F.vz+=(Qe-F.vz)*le;{let _e=F.x-R.x,Ne=F.z-R.z,be=Ms(_e,Ne);if(be<Mi){let Ve=be>.01?Mi/be:0;F.x=R.x+(Ve?_e*Ve:Mi),F.z=R.z+Ne*Ve}}F.y+=(o(F.x,F.z)-F.y)*On(1,M*14),F.spinV||(F.a+=px(ie-F.a)*On(1,M*9));let we=Ms(F.vx,F.vz);if(F.ice+=((l(F.x,F.z)?1:0)-F.ice)*On(1,M*5),F.runK+=((F.ice<.5&&!F.fall?$p(2.7,4.2,we):0)-F.runK)*On(1,M*4),F.careK+=((F.ice>.5&&we>.06&&we<1.7&&!F.fall?1:0)-F.careK)*On(1,M*5),F.skid&&(F.skid+=M)>c.skid&&(F.skid=0),F.skidK+=((F.skid?1:0)-F.skidK)*On(1,M*9),F.fall&&(F.fall+=M)>c.fall&&(F.fall=0),F.spinV){F.spinT+=M/1.4;let _e=On(1,F.spinT);F.spin=(1-(1-_e)**2.4)*dx*2,_e>=1&&(F.spin=F.spinV=0)}F.give=bs(0,F.give-M),F.ph+=M*dx*2*we*(F.fall?0:F.ice<.5?1/(1.4+1.2*F.runK):F.careK/.62)*(1-F.skidK),(F.show<1||F.mesh.visible)&&(X>.003||we>.015||F.fall||F.skid||F.spinV||F.give||F.show<1)&&(p=!0)}for(let F=0;F<u.length;F++)for(let L=0;L<F;L++){let W=u[F],G=u[L],Z=W.x-G.x,k=W.z-G.z,V=Ms(Z,k);if(V<Mi&&V>.01){let $=(Mi/V-1)/2;W.x+=Z*$,W.z+=k*$,G.x-=Z*$,G.z-=k*$}}p||=O&&u.some(F=>F.mesh.visible&&Ms(F.vx,F.vz)>.01)}let C=M=>{let R=d();return M.show>=1&&!M.leaving&&R-M.came>KM&&R>M.calm&&R>M.same&&!M.fall&&!M.spinV&&!M.give},_=M=>M.show<.5||M.leaving?[]:M.dir!=null&&M.fall>.3&&M.fall<2?[0,.35,.7].map(R=>[M.x+jp(M.dir)*R,M.z+Math.cos(M.dir)*R]):[[M.x,M.z]],m=M=>u.reduce((R,N)=>N.npc?R:On(R,Ms(N.x-M.x,N.z-M.z)),99),y=(M,R,N)=>{N&&M.buf.splice(0,M.buf.length-1),M.fell=-99,E(M,3,R),M.flag=3,M.same=d()+qM,p=!0},D=new H;function w(M,R,N){for(let O of u){let F=O.buf.length>0&&N(O);if(O.mesh.visible=O.light.visible=F,!F)continue;let L=$p(0,1,O.show);r(O.P,O,{...f,breath:jp(M*1.9+O.slot)}),O.P.root.scale.setScalar(O.size*bs(.001,L)),O.P.root.updateMatrixWorld(!0),n[O.slot].value.copy(O.P.root.matrixWorld).invert(),O.P.lantern.localToWorld(D.set(...O.tip)),O.light.position.copy(D),O.light.scale.setScalar(1.3*L*(1+.07*jp(M*7.3+O.slot*2))*(1+.55*R))}}return{above:(M,R)=>M.P.head.getWorldPosition(R).add(D.set(0,(M.tall-1.49)*M.size+.1,0)),hear:g,leave:x,clear:()=>{for(let M of u)M.npc||(M.leaving=!0)},step:S,draw:w,all:u,ready:C,body:_,nearest:m,knock:y,CALM:mx,get busy(){return p}}}var dx,On,bs,Ms,eC,YM,jp,Tf,$p,px,em,Mi,mx,qM,KM,JM,Df=vn(()=>{si();Jp();fx();Ac();({PI:dx,min:On,max:bs,hypot:Ms,floor:eC,atan2:YM,sin:jp}=Math),Tf=7,$p=(i,e,t)=>(t=On(1,bs(0,(t-i)/(e-i))),t*t*(3-2*t)),px=i=>YM(Math.sin(i),Math.cos(i)),em=Tf+1,Mi=.6,mx=4.4,qM=6.5,KM=1.2,JM=7});function wx(i){let s=[],r=45,o=0,a=0,l=0,c=null,u=!1,h=f=>(i=f,s=[],o=a=0,r=10,f);return{get level(){return i},hold(f=10){s=[],o=0,r=Math.max(r,f)},note(f,d){if(r>0)return r--,null;if(s.push(f),s.length<30&&s.reduce((A,g)=>A+g)<2400)return null;let p=s.sort((A,g)=>A-g).slice(0,Math.ceil(s.length*.8)),v=p.reduce((A,g)=>A+g)/p.length;if(s=[],c?.down){let{from:A,was:g}=c;if(c=null,v>37&&v>g*.92)return l=A,u=!0,h(A)}return v>37?(a=0,c?.up?(l=i+1,c=null,h(l)):u||i>=ub||++o<2?null:(c={down:!0,from:i,was:v},h(i+1))):(o=0,c?.up&&a>=2&&(c=null),a=v<35?a+1:0,i>l&&a>=5&&d?(c={up:!0},h(i-1)):null)}}}var sm,ub,Ex=vn(()=>{sm={fine:0,coarse:1},ub=2});function om(i,e){let t=e?1:1-bx(-i*8);ei.busy=Bf(Li.yaw-ei.yaw)+Bf(Li.pitch-ei.pitch)+Bf(Li.zoom-ei.zoom)>.004;for(let n of["yaw","pitch","zoom"])ei[n]=ei.busy?ei[n]+(Li[n]-ei[n])*t:Li[n]}function Rx(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:l,z:c,yaw:u,pitch:h,high:f,shift:d,dt:p,fresh:v,pan:A=[0,0],free:g=1}){let x=v?1:1-bx(-p*2.4);t.x+=(o.x-t.x)*x,t.z+=(o.z-t.z)*x,Tx=[i-h,e-h];let E=ei.yaw*g,S=ei.pitch*g,C=vc(0,1,(db(E,S*.8)+1.2*Bf(fb(ei.zoom)))/.55);C=C*C*(3-2*C);let _=33,m=u*(1-.6*C)+E,y=vc(Mx(i,h-.02),e,h+S),D=rm(a,t.x+A[0],C),w=rm(l,(o.y||0)+.85,C),T=rm(c,t.z+A[1]-.4,C),M=f/ei.zoom,R=[M,d?C:0,r.aspect,d].join();return R!==n&&(n=R,d&&r.setViewOffset(d[0],d[1],d[2]*(1-C),d[3]*(1-C),d[0],d[1]),r.fov=2*pb(M/66)*180/mb,r.updateProjectionMatrix()),r.position.set(D+If(m)*xc(y)*_,w+If(y)*_,T+xc(m)*xc(y)*_),r.lookAt(D,w,T),r.updateMatrixWorld(),m},{move(s,r){t.x+=s,t.z+=r}})}var Mx,hb,Bf,If,xc,bx,fb,db,pb,mb,vc,rm,Sx,Ab,gb,ei,Li,Tx,Dx,Cx,Bx,am=vn(()=>{({min:Mx,max:hb,abs:Bf,sin:If,cos:xc,exp:bx,log:fb,hypot:db,atan:pb,PI:mb}=Math),vc=(i,e,t)=>Mx(e,hb(i,t)),rm=(i,e,t)=>i+(e-i)*t,Sx=1.05,Ab=2.3,gb=.85,ei={yaw:0,pitch:0,zoom:1,busy:!1},Li={yaw:0,pitch:0,zoom:1},Tx=[-.3,.5],Dx=(i,e,t=1)=>{Li.yaw=vc(-Sx,Sx,Li.yaw+i),Li.pitch=vc(...Tx,Li.pitch+e),Li.zoom=vc(gb,Ab,Li.zoom*t)},Cx=()=>{Li.yaw=Li.pitch=0,Li.zoom=1};Bx=([i,e])=>[i*xc(ei.yaw)+e*If(ei.yaw),e*xc(ei.yaw)-i*If(ei.yaw)]});var yc,Ix=vn(()=>{si();yc=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ct(t.color):new ct(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Vi,h=new H,f=new H,d=new H,p=new ht,v=new H(0,0,-1),A=new Ct,g=new H,x=new H,E=new Ct,S=new ht,C=new An(r,o,{samples:c,type:Vn}),_=new $t({name:l.name!==void 0?l.name:"unspecified",uniforms:nf.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=C.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=S,this.material=_,this.onBeforeRender=function(m,y,D){let w=this.getReflectionCamera(D);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(D.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),p.extractRotation(D.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),x.subVectors(f,v),x.reflect(h).negate(),x.add(f),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(h),w.lookAt(x),w.far=D.far,w.updateMatrixWorld(),w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(w.projectionMatrix),S.multiply(w.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(w.matrixWorldInverse),A.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let M=w.projectionMatrix;w.isOrthographicCamera?(E.x=(Math.sign(A.x)+M.elements[8])/M.elements[0],E.y=(Math.sign(A.y)+M.elements[9])/M.elements[5],E.z=-D.far,E.w=1):(E.x=(Math.sign(A.x)+M.elements[8])/M.elements[0],E.y=(Math.sign(A.y)+M.elements[9])/M.elements[5],E.z=-1,E.w=(1+M.elements[10])/M.elements[14]),A.multiplyScalar(2/A.dot(E)),M.elements[2]=A.x,M.elements[6]=A.y,w.isOrthographicCamera?(M.elements[10]=A.z-a,M.elements[14]=A.w-1):(M.elements[10]=A.z+1-a,M.elements[14]=A.w),n.visible=!1;let R=m.getRenderTarget(),N=m.xr.enabled,O=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(C),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(y,w),m.xr.enabled=N,m.shadowMap.autoUpdate=O,m.setRenderTarget(R);let F=D.viewport;F!==void 0&&m.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let y=this._reflectionCameras.get(m);return y===void 0&&(y=m.clone(),this._reflectionCameras.set(m,y)),y}}};yc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function us(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_c.copy(e),_c[n]=0,_c.normalize();let c=.5*o/(o+a),u=1-_c.angleTo(i)/l;return Math.sign(_c[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _c,Ro,lm=vn(()=>{si();_c=new H;Ro=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new H,A=.5/o;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*A,c.y-=Math.sign(c.y)*A,c.z-=Math.sign(c.z)*A,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[x+0]=us(v,c,"z","y",r,n),d[x+1]=1-us(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-us(v,c,"z","y",r,n),d[x+1]=1-us(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-us(v,c,"x","z",r,e),d[x+1]=us(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-us(v,c,"x","z",r,e),d[x+1]=1-us(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-us(v,c,"x","y",r,e),d[x+1]=1-us(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=us(v,c,"x","y",r,e),d[x+1]=1-us(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ft(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Px(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let p=Px(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Px(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?mi:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new mn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Nx(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),h=0;for(let _ of n){let m=_.itemSize;for(let y=0;y<r;y++)for(let D=0;D<m;D++){let w=Math.trunc(_.getComponent(y,D)*l+c)+0;u[y*s+h+D]=w===w?w:.5}h+=m}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),v=new Uint32Array(r).fill(4294967295),A=new Uint32Array(r),g=new Uint32Array(o),x=0;for(let _=0;_<o;_++){let m=t?t.getX(_):_,y=v[m];if(y===4294967295){let D=m*s,w=-2128831035;for(let M=0;M<s;M++)Ux[0]=u[D+M],w^=Lx[0]^Lx[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let T=w&d;for(;;){let M=p[T];if(M===4294967295){A[x]=m,y=x++,p[T]=m;break}let R=M*s,N=!0;for(let O=0;O<s;O++)if(u[R+O]!==u[D+O]){N=!1;break}if(N){y=v[M];break}T=T+1&d}v[m]=y}g[_]=y}let E=A.subarray(0,x),S=new Map,C=i.clone();for(let _ in i.attributes)C.setAttribute(_,Fx(i.attributes[_],E,S));for(let _ in i.morphAttributes)C.morphAttributes[_]=i.morphAttributes[_].map(m=>Fx(m,E,S));return C.setIndex(x>65535?new ur(g.buffer,1):new cr(g,1)),C}function Fx(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Ux,Lx,Oa=vn(()=>{si();Ux=new Float64Array(1),Lx=new Int32Array(Ux.buffer)});function hs(i,e,t=10){let n=new Ei(i.map(l=>zx(...l))),s=14,r=new rs(n,s,1,t),o=r.attributes.position,a=zx();for(let l=0;l<=s;l++){let c=l/s,u=c*(e.length-1),h=Ws(e.length-2,Math.floor(u)),f=e[h]+(e[h+1]-e[h])*(u-h);n.getPointAt(c,a);for(let d=0;d<=t;d++){let p=l*(t+1)+d;o.setXYZ(p,a.x+(o.getX(p)-a.x)*f,a.y+(o.getY(p)-a.y)*f,a.z+(o.getZ(p)-a.z)*f)}}return r.computeVertexNormals(),r}function kx({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:l,size:c=1,red:u=!1,horn:h=0,coat:f="#cf9163",lead:d=null}){let p=f,v="#6e4442",A="#ecd6c4",g="#d8ae84",x=(X,ae,ne,ee)=>i(X,Ft(ne),e(ae,{own:r,vary:.5,...ee})),E=(X,ae,ne,ee)=>{let ve=new yt;return ve.position.set(ae,ne,ee),X.add(ve),ve},S=new yt;S.scale.setScalar(c),t.add(S);let C=E(S,0,0,0);x(C,p,[sn(.225,.24,.42,0,.87,0),sn(.21,.25,.23,0,.89,.25,.2),sn(.215,.235,.22,0,.89,-.25)]),x(C,A,[sn(.13,.1,.32,0,.735,.02),sn(.055,.09,.05,0,.96,-.45,-.5)]);let _=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([X,ae],ne)=>{let ee=E(C,X*.115,.76,ae),ve=ne>1,fe=E(ee,0,-.36,ve?-.03:0);return x(ee,p,[hs([[0,.06,0],[0,-.14,ve?.035:0],[0,-.37,ve?-.03:0]],ve?[.105,.08,.04]:[.085,.06,.04])]),x(fe,v,[hs([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Gt(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:ee,knee:fe,back:ve,off:[0,.5,.75,.25][ne]}}),m=E(C,0,.98,.33);x(m,p,[hs([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&x(m,"#c4433c",[new Dn(.128,.03,10,26).rotateX(Pf/2+.5).translate(0,.06,.05)]),u&&x(m,"#f0c070",[sn(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let y=E(m,0,.39,.19);x(y,p,[sn(.115,.118,.145,0,.015,.01),sn(.077,.072,.12,0,-.035,.14,.12)]),x(y,A,[sn(.055,.045,.07,0,-.066,.165)]);let D=[-1,1].map(X=>{let ae=E(y,X*.085,.055,-.035);return x(ae,p,[new St(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ht().makeScale(X,1,1))]).material.side=Gn,ae});x(y,"#2a1c2a",[-1,1].map(X=>sn(.016,.024,.018,X*.094,.03,.08))),h&&x(y,g,[-1,1].flatMap(X=>[hs([[X*.04,.08,-.03],[X*.13,.22,-.1],[X*.24,.36,-.1],[X*.23,.54,-.02]],[.021,.019,.016,.007],8),hs([[X*.1,.17,-.08],[X*.12,.26,.02],[X*.11,.33,.07]],[.016,.013,.006],8),hs([[X*.22,.33,-.1],[X*.31,.42,-.12],[X*.34,.52,-.1]],[.015,.012,.006],8)])),x(y,u?"#ff6a55":"#3a2632",[new St(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,h||x(y,p,[sn(.05,.035,.05,0,.12,-.03)]);let w=u&&n(.6);w&&w.material.color.set("#ff4a38");let T={x:l[0],z:l[1],y:0,a:l[2],v:0,busy:!0,root:S,size:c},M=null,R=Xr(1,6),N=0,O=0,F=0,L=0,W=0,G=null,Z=0,k=0,V=0,$=0,Y=0,ie=(X,ae)=>{for(let ne=1;ne<=8;ne++)if(!o(T.x+(X-T.x)*ne/8,T.z+(ae-T.z)*ne/8,.3))return!1;return!0};return T.visit=(X,ae,ne)=>{G={x:X,z:ae},Z=9,F=0;let ee=T.x>X?1:-1;for(let ve of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let fe=X+Qn(ve*ee)*1.2,ce=ae+Ar(ve*ee)*1.2;if(za(fe-ne.x,ce-ne.z)>.85&&o(fe,ce,.3)&&ie(fe,ce)){M=[fe,ce],$=0,Z=20;return}}},T.notice=(X,ae)=>{!M&&za(X-T.x,ae-T.z)<7&&(G={x:X,z:ae},Z=Xr(4,8),F=0)},T.step=(X,ae,ne,ee)=>{let ve=za(ne.x-T.x,ne.z-T.z);if(Z=Yr(0,Z-X),Z||(G=null),Y=Yr(0,Y-X),!Y&&ne.path.length&&ve<.45+.5*c){let Ve=qr(T.x-ne.x,T.z-ne.z);Y=2;for(let Fe of[.9,-.9,.4,-.4,1.5,-1.5]){let rt=T.x+Qn(Ve+Fe)*1.5,at=T.z+Ar(Ve+Fe)*1.5;if(o(rt,at,.3)&&ie(rt,at)){M=[rt,at],$=0;break}}}if(M){let Ve=M[0]-T.x,Fe=M[1]-T.z,rt=za(Ve,Fe),at=Lf(qr(Ve,Fe)-T.a);$+=X,T.a+=Yr(-1.7*X,Ws(1.7*X,at));let Mt=(rt>3?1.15:.7)*Ox(1.5,.3,cm(at))*Ox(0,.5,rt+.12);T.v+=(Mt-T.v)*Ws(1,X*3),(rt<.15||$>16||ve<.8&&!Y&&cm(Lf(qr(ne.x-T.x,ne.z-T.z)-T.a))<.8)&&(M=null,R=Xr(4,9),$=0)}else{if(T.v+=(0-T.v)*Ws(1,X*4),R-=X,G&&T.v<.1&&(T.a+=Yr(-.9*X,Ws(.9*X,Lf(qr(G.x-T.x,G.z-T.z)-T.a)*.6))),R<0&&!G)if(ve>2.4&&!(d&&za(d.x-T.x,d.z-T.z)>3)&&hm()<.55&&!F)F=1,R=Xr(4,7);else{F=0,R=Xr(3,6);for(let Ve=0;Ve<12;Ve++){let Fe=d&&za(d.x-T.x,d.z-T.z)>2.2,rt=Fe?qr(d.x-T.x,d.z-T.z)+Xr(-.7,.7):T.a+Xr(-2,2),at=Xr(.8,3.2),Mt=T.x+Qn(rt)*at,q=T.z+Ar(rt)*at;if(o(Mt,q,.32)&&ie(Mt,q)){M=[Mt,q],$=0;break}}}ve<2&&(F=0)}o(T.x+Qn(T.a)*T.v*X,T.z+Ar(T.a)*T.v*X,.2)?(T.x+=Qn(T.a)*T.v*X,T.z+=Ar(T.a)*T.v*X):M&&(M=null,R=1),T.y=a(T.x,T.z),N+=X*T.v/(.82*c);let fe=Math.floor(N*2);if(fe!==V){V=fe;let Ve=fe%2?.1*c:-.1*c;ee(T.x+Ar(T.a)*Ve,T.z-Qn(T.a)*Ve,T.a,.72*c)}O+=((M?0:F)-O)*(1-um(-X*1.7));let ce=ve<3.4&&!O.toFixed(1).startsWith("1")?ne:G,Qe=ce?Yr(-1.1,Ws(1.1,Lf(qr(ce.x-T.x,ce.z-T.z)-T.a))):.45*Qn(ae*.37)*Qn(ae*.23+1),le=ce&&ce!==ne?.35:0;L+=(Qe*(1-O)-L)*(1-um(-X*2.2)),W+=(le-W)*(1-um(-X*2)),k=hm()<X*.35?1:Yr(0,k-X*3.5),T.busy=T.v>.03||O>.02&&O<.97||cm(Qe-L)>.1;let we=Ws(1,T.v/.6),_e=Qn(N*Pf*4)*we;S.position.set(T.x,T.y,T.z),S.rotation.y=T.a;let Ne=a(T.x+Qn(T.a)*.3*c,T.z+Ar(T.a)*.3*c),be=a(T.x-Qn(T.a)*.3*c,T.z-Ar(T.a)*.3*c);C.rotation.x+=(-qr(Ne-be,.6*c)*.45-C.rotation.x)*Ws(1,X*5),C.position.y=.012*_e+.004*Qn(ae*1.6);for(let Ve of _){let Fe=((N+Ve.off)%1+1)%1,rt=Fe<.62,at=rt?Fe/.62:(Fe-.62)/.38,Mt=rt?.42*(1-2*at):.42*(2*at*at*(3-2*at)-1),q=rt?0:Qn(Pf*at);Ve.hip.rotation.x=-Mt*we-(Ve.back?-.1:.55)*q*we+(Ve.back?0:.05*O),Ve.knee.rotation.x=(Ve.back?.55:.95)*q*we;let ln=Ve.back?be:Ne,wt=-Qn(C.rotation.x)*(Ve.back?-.29:.27);Ve.hip.position.y=.76+Yr(-.12,Ws(.12,(ln-T.y)/c-wt))}m.rotation.set(1.5*O+.1*we+.035*_e+.25*W,L*.55,0,"YXZ"),m.position.z=.33+.04*O,y.rotation.set(.28-.75*O+(O>.8?.1*Qn(ae*5):0)+.5*W,L*.5,.05*Qn(ae*.5)),D.forEach((Ve,Fe)=>{Ve.rotation.z=(Fe?1:-1)*(.12*Qn(ae*.7+Fe)+.6*(Fe===(V&1)?Qn(k*Pf):0))})},T.draw=(X,ae)=>{if(S.updateMatrixWorld(!0),s.value.copy(S.matrixWorld).invert(),!w)return;let ne=1+.12*Qn(X*2.1);y.localToWorld(w.position.set(0,-.012,.28)),w.scale.setScalar((.62+.5*ae)*ne)},T}var Pf,Ws,Yr,Qn,Ar,cm,za,qr,um,hm,Ox,Lf,Xr,zx,sn,fm=vn(()=>{si();Oa();({PI:Pf,min:Ws,max:Yr,sin:Qn,cos:Ar,abs:cm,hypot:za,atan2:qr,exp:um,random:hm}=Math),Ox=(i,e,t)=>(t=Ws(1,Yr(0,(t-i)/(e-i))),t*t*(3-2*t)),Lf=i=>qr(Qn(i),Ar(i)),Xr=(i,e)=>i+(e-i)*hm(),zx=(...i)=>new H(...i),sn=(i,e,t,n,s,r,o=0)=>new St(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function xb(i,e,t){i(e,t,[sn(.135,.14,.2,0,.165,-.02,-.18),sn(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[sn(.06,.1,.115,s*.1,.115,-.1),sn(.042,.03,.1,s*.1,.03,-.03),sn(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[sn(.066,.066,.06,0,.2,-.235),sn(.07,.075,.05,0,.17,.215)]);let n=Ec(e,0,.3,.2);return i(n,t,[sn(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new St(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new St(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),sn(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>sn(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function vb(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[sn(.13,.145,.29,0,.43,-.02),sn(.125,.15,.15,0,.45,.18,.3),hs([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[sn(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([l,c],u)=>{let h=Ec(e,l*.075,.4,c);return i(h,(u<2,s),[hs([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(h,t,[hs([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:h,off:[0,.5,.5,0][u]}}),o=Ec(e,0,.66,.38);i(o,t,[sn(.115,.1,.115,0,.01,0),new ws(.066,.19,14).rotateX(wc/2).translate(0,-.022,.15),...[-1,1].map(l=>new ws(.052,.14,10).scale(1,1,.55).rotateZ(-l*.18).translate(l*.07,.12,-.02))]),i(o,n,[...[-1,1].map(l=>sn(.05,.05,.07,l*.06,-.035,.06)),sn(.04,.024,.08,0,-.055,.14)]),i(o,s,[sn(.022,.02,.02,0,-.018,.245),...[-1,1].map(l=>sn(.012,.019,.014,l*.062,.03,.1)),...[-1,1].map(l=>new ws(.026,.065,8).scale(1,1,.6).rotateZ(-l*.18).translate(l*.077,.162,-.02))]);let a=Ec(e,0,.46,-.27);return i(a,t,[hs([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[hs([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function Qx({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:l,at:c,scale:u=1}){let h=new yt,f=Ec(h,0,0,0),d=a==="rabbit",p=(L,W,G)=>i(L,Ft(G),e(W,{own:s,vary:.5}));h.scale.setScalar(u),t.add(h);let{head:v,legs:A,tail:g}=(d?xb:vb)(p,f,l),x={x:c[0],z:c[1],y:o(c[0],c[1]),a:c[2],v:0,busy:!0,root:h,size:d?.3:.6},E=null,S=!1,C=Bo(.5,4),_=0,m=0,y=0,D=0,w=0,T=0,M=0,R=null,N=0,O=(L,W)=>{for(let G=1;G<=6;G++)if(!r(x.x+(L-x.x)*G/6,x.z+(W-x.z)*G/6,.22))return!1;return!0},F=(L,W,G,Z)=>{for(let k=0;k<12;k++){let V=L+Bo(-W,W),$=Bo(G,Z),Y=x.x+ji(V)*$,ie=x.z+Ha(V)*$;if(r(Y,ie,.3)&&O(Y,ie))return E=[Y,ie],T=0,!0}return!1};return x.notice=(L,W)=>{!E&&pm(L-x.x,W-x.z)<6&&(R={x:L,z:W},N=Bo(3,6),D=0)},x.step=(L,W,G,Z)=>{let k=pm(G.x-x.x,G.z-x.z);if(N=ka(0,N-L),N||(R=null),M=ka(0,M-L),!M&&k<(d?1.25:.8)&&(M=1.5,F(Ga(x.x-G.x,x.z-G.z),1.3,1.6,3)&&(S=!0)),E){let ce=E[0]-x.x,Qe=E[1]-x.z,le=pm(ce,Qe),we=mm(Ga(ce,Qe)-x.a);T+=L,x.a+=ka(-4*L,Xs(4*L,we)),x.v+=((S?d?2.4:2:d?1.1:.85)*Gx(1.6,.4,dm(we))*Gx(0,.4,le+.1)-x.v)*Xs(1,L*5),(le<.15||T>9)&&(E=null,S=!1,C=d?Bo(1,5):Bo(2,6),D=Vx()<.6?1:0)}else x.v+=(0-x.v)*Xs(1,L*6),C-=L,R&&(x.a+=ka(-1.5*L,Xs(1.5*L,mm(Ga(R.x-x.x,R.z-x.z)-x.a)*.8))),C<0&&!R&&(C=Bo(1,3),D=0,F(x.a,2.2,d?.7:1.4,d?2:4));let V=ji(x.a)*x.v*L,$=Ha(x.a)*x.v*L;r(x.x+V,x.z+$,.16)?(x.x+=V,x.z+=$):E&&(E=null,C=.6),x.y=o(x.x,x.z),_+=L*x.v/(d?.5:.62)/u;let Y=Hx(d?_:_*2);Y!==w&&(w=Y,Z(x.x,x.z,x.a,.42*u));let ie=Xs(1,x.v/.4),X=_-Hx(_),ae=d?ji(wc*Xs(1,X/.7))*ie:0;y+=((E||k<3?0:D)-y)*Xs(1,L*3);let ne=k<3.2?G:R,ee=ne?ka(-1,Xs(1,mm(Ga(ne.x-x.x,ne.z-x.z)-x.a))):.5*ji(W*.6+c[0])*ji(W*.37);m+=(ee*(1-y)-m)*Xs(1,L*4),x.busy=x.v>.03||y>.02&&y<.97||dm(ee-m)>.1,h.position.set(x.x,x.y,x.z),h.rotation.y=x.a;let ve=.16,fe=o(x.x+ji(x.a)*ve,x.z+Ha(x.a)*ve)-o(x.x-ji(x.a)*ve,x.z-Ha(x.a)*ve);f.position.y=d?.15*ae:.012*dm(ji(_*wc*2))*ie,f.rotation.x=-Ga(fe,ve*2)*.7+(d?.32*ie*(X<.7?Ha(wc*X/.7)*-1:1-(X-.7)/.15)*(X>.85?0:1):0),v.rotation.set((d?.3:.95)*y+(y>.8?.06*ji(W*9):0),m*.8,.1*ji(W*.7+c[1])*(1-ie)),d||(v.position.y=.66-.2*y,v.position.z=.38+.07*y);for(let ce of A)ce.g.rotation.x=.55*ji((_+ce.off)*wc*2)*ie;g&&g.rotation.set(.12*ie-.25*(1-ie),.28*ji(W*1.5+_*5),0)},x.draw=()=>{h.updateMatrixWorld(!0),n.value.copy(h.matrixWorld).invert()},x}var wc,Xs,ka,ji,Ha,dm,pm,Ga,_C,Vx,Hx,mm,Bo,Gx,Ec,Wx=vn(()=>{si();Oa();fm();({PI:wc,min:Xs,max:ka,sin:ji,cos:Ha,abs:dm,hypot:pm,atan2:Ga,exp:_C,random:Vx,floor:Hx}=Math),mm=i=>Ga(ji(i),Ha(i)),Bo=(i,e)=>i+(e-i)*Vx(),Gx=(i,e,t)=>(t=Xs(1,ka(0,(t-i)/(e-i))),t*t*(3-2*t)),Ec=(i,e,t,n)=>{let s=new yt;return s.position.set(e,t,n),i.add(s),s}});function Xx(){let i=[],e=[],t=[],n=[],s=new Am,r=new Am,o=new Am;return{leaf(a,l,c,u,h,f,d,p,v=.3){let A=Eb[a],g=a!=="plain",x=i.length/3,E=a==="petal"?-.25:.28;s.crossVectors(u,c).normalize(),r.crossVectors(c,s).normalize();let S=(C,_,m)=>{let y=(Math.abs(_)*E-C*C*.16)*f;o.copy(h).addScaledVector(r,v).addScaledVector(s,-_*v).normalize(),i.push(l.x+c.x*C*f+s.x*_*d+r.x*y,l.y+c.y*C*f+s.y*_*d+r.y*y,l.z+c.z*C*f+s.z*_*d+r.z*y),e.push(o.x,o.y,o.z),t.push(p[0]*m,p[1]*m,p[2]*m)};if(g){S(.5,0,.8),A.forEach(([_,m])=>S(_,m,1.05));let C=A.length;for(let _=0;_<C;_++)n.push(x,x+1+_,x+1+(_+1)%C)}else A.forEach(([C,_])=>S(C,_,1)),n.push(x,x+1,x+2,x,x+2,x+3)},done(){let a=new qt;a.setIndex(n);for(let[l,c]of[["position",i],["normal",e],["color",t]])a.setAttribute(l,new _t(c,3));return a}}}var yb,_b,wb,Am,Eb,gm,Yx=vn(()=>{si();pc();({sin:yb,cos:_b,PI:wb}=Math),Am=H,Eb={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*wb,n=e%2?.3:.56;return[.5-_b(t)*n,yb(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};gm=new vs({colorWrite:!1,depthWrite:!1,side:Gn})});function Kx({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:l,screen:c,SNOW:u}){let h=(D,w,T,M)=>o(D,w,T,M,D*w>4?5:3),f=new yt,d=[],p=(D,w,T,M=0,R=1,N=.02)=>(D.position.set(w,n(w,T)-N,T),D.rotation.y=M,D.scale.setScalar(R),f.add(D),D.updateMatrixWorld(!0),D),v=(D,w,T,M=.03)=>new Ro(D,w,T,2,M),A=t(u,{vary:.25});function g(D){let w=new yt,T=3.3,M=2.9,R=1.95,N=1.6,O=.125,F=[],L=[];for(let X=0;X<8;X++){let ae=O+X*.245;for(let ne of[-1,1])F.push(new Gt(O,O,T+.34,9).rotateZ(Fi/2).translate(0,ae,ne*(M/2-O)),new Gt(O,O,M+.3,9).rotateX(Fi/2).translate(ne*(T/2-O),ae+.12,0)),L.push(new Gt(.085,.085,.02,9).rotateX(Fi/2).translate(ne*(T/2-O),ae+.12,M/2+.16))}for(let X=0;X<6;X++){let ae=R+.1+X*.245,ne=T*(1-(ae-R)/N)+.1;if(ne>.3)for(let ee of[-1,1])F.push(new Gt(O,O,ne,9).rotateZ(Fi/2).translate(0,ae,ee*(M/2-O)))}e(w,Ft(F),t(Tb)),e(w,Ft(L),t("#d8a583"));let W=Mb(N,T/2),G=bb(N,T/2)+.5;for(let X of[-1,1]){let ae=new yt;ae.position.set(0,R+N+.06,0),ae.rotation.z=-X*W,w.add(ae),e(ae,v(G,.1,M+.7),t(Va),[X*G/2,0,0]),e(ae,h(G+.1,M+.86,.3,3+X),A,[X*G/2,.17,0])}e(w,new qi(.17,M+.5,6,12).rotateX(Fi/2),A,[0,R+N+.26,0]);let Z=[];for(let X=0;X<7;X++)Z.push(v(.5+.05*xm(X*5),.21,.5+.05*Sb(X*3),.05).rotateY(.12*xm(X*7)).translate(.95,2.45+X*.2,-.55));e(w,Ft(Z),t("#8c7aa8")),e(w,v(.62,.16,.62,.07),A,[.95,3.9,-.55]);let k=M/2+.02,V=t("#ffc56a",{glow:"#e08a26"}),$=t(Io);e(w,v(.98,1.68,.1),$,[-.55,.86,k]),e(w,v(.8,1.54,.1),t(D),[-.55,.82,k+.05]),e(w,new St(.04,8,6),t(Ys),[-.27,.8,k+.13]);let Y=r();Y.position.set(-.55,1.2,k+.11),Y.scale.setScalar(1.05),w.add(Y);let ie=(X,ae,ne,ee,ve=.74,fe=.66)=>{let ce=new yt;ce.position.set(X,ae,ne),ce.rotation.y=ee,w.add(ce),e(ce,v(ve+.16,fe+.16,.08),$),e(ce,new Zn(ve,fe,.06),V,[0,0,.03]),e(ce,new Zn(.045,fe,.05),$,[0,0,.05]),e(ce,new Zn(ve,.045,.05),$,[0,0,.05]),e(ce,h(ve+.3,.24,.13,X),A,[0,-fe/2-.08,.1])};ie(.78,1.1,k,0);for(let X of[-1,1])ie(X*(T/2+.02),1.1,.1,X*Fi/2);return e(w,new Gt(.3,.3,.1,18).rotateX(Fi/2),$,[0,2.62,k]),e(w,new Gt(.21,.21,.1,18).rotateX(Fi/2),V,[0,2.62,k+.03]),e(w,v(1.3,.14,.6),t(Va),[-.55,.04,k+.3]),e(w,h(1.36,.3,.12,5),A,[-.55,.13,k+.5]),e(w,v(.13,.2,.13,.02),V,[.14,1.45,k+.14]),{g:w,eaves:[-1,1].map(X=>[Po(X*(T/2+.3),R+N-x(T/2+.3,N,T),M/2+.42),Po(0,R+N-.02,M/2+.42)]),W:T,D:M}}let x=(D,w,T)=>D*w/(T/2)+.02;function E(D){let w=new yt,T=60,M=10,R=Sc([[0,0,0],[0,D*.4,0],[0,D*.76,0],[.05*D,D*.93,0],[.17*D,D,0],[.3*D,D*.92,0],[.33*D,D*.78,0]],.075,T,M).toNonIndexed(),N=R.attributes.position,O=R.attributes.normal,F=[[[],[]],[[],[]]];for(let L=0;L<N.count;L+=6){let W=L/6,G=qx(W/M),Z=W%M,k=qx((G/5+Z/M)*1)%2;for(let V=L;V<L+6;V++)F[k][0].push(N.getX(V),N.getY(V),N.getZ(V)),F[k][1].push(O.getX(V),O.getY(V),O.getZ(V))}F.forEach(([L,W],G)=>{let Z=new qt;Z.setAttribute("position",new _t(L,3)),Z.setAttribute("normal",new _t(W,3)),e(w,Z,t(G?bi:Io,{vary:.3}))});for(let L of[-1,1])e(w,new St(1,10,8).scale(.13,.075,.05),t(Mc),[L*.1,D*.6,.07],[0,0,L*.45]);return e(w,new St(.055,10,8),t(Ys),[0,D*.6,.1]),e(w,new St(1,14,8).scale(.26,.1,.24),A),w}function S(){let D=new yt,w=new Fs;w.moveTo(-.95,.4),w.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),w.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),w.bezierCurveTo(-.45,.78,.3,.72,.55,.86),w.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),w.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),w.closePath();let T=(R,N)=>new hr(w,{depth:R,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,N);e(D,Ft([T(.05,.42),T(.05,-.47)]),t(bi)),e(D,v(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(D,v(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(D,v(.1,.6,.88),t(bi),[.9,.85,0],[0,0,-.25]);let M=[];for(let R of[-1,1]){M.push(Sc([[-1.35,.1,R*.4],[-.6,.05,R*.4],[.7,.05,R*.4],[1.3,.16,R*.4],[1.58,.5,R*.4],[1.45,.78,R*.4],[1.28,.66,R*.4]],.038,40),Sc([[-1.17,1.5,R*.46],[-.95,1.5,R*.46],[-.7,1.08,R*.46],[-.1,.8,R*.46],[.5,.88,R*.46],[.78,1.2,R*.46],[1.02,1.33,R*.46]],.034,40));for(let N of[-.65,.55])M.push(new Gt(.03,.03,.38,8).translate(N,.24,R*.4))}e(D,Ft(M),t("#e8b45a",{glow:"#4a2c08"})),e(D,new St(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(D,new Gt(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(D,new Dn(.12,.03,8,16).rotateX(Fi/2),t(bi),[-.5,1.47,0]);for(let[R,N,O,F,L,W,G,Z]of[[.4,.32,Mc,Ys,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",bi,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",Io,.16,.82,-.12,-.2]]){let k=s(R,N,O,F);k.position.set(L,W,G),k.rotation.y=Z,D.add(k)}return e(D,h(.3,.96,.12,2),A,[-1.08,1.5,0]),D}function C(D){let w=new yt,T=(R,N,O,F,L,W=0)=>new Gt(R,N,O,14).translate(F,L,W),M="#2f2748";return e(w,new Gt(.36,.4,.14,20),t(Va),[0,.1,0]),e(w,Ft([T(.09,.1,.36,-.12,.34),T(.09,.1,.36,.12,.34),T(.29,.21,.36,0,1.92),T(.3,.3,.05,0,1.74)]),t(M)),e(w,Ft([T(.09,.09,.24,-.12,.62),T(.09,.09,.24,.12,.62)]),t(Io)),e(w,Ft([T(.25,.29,.66,0,1.03),T(.075,.085,.56,-.34,1.08),T(.075,.085,.56,.34,1.08)]),t(D)),e(w,Ft([T(.295,.295,.07,0,.86),...[-1,1].map(R=>new St(1,12,8).scale(.14,.07,.13).translate(R*.33,1.38,0)),T(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(R=>new St(.034,8,6).translate(0,R,.27)),new St(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(w,T(.2,.2,.36,0,1.55),t("#f0b08c")),e(w,Ft([new St(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(R=>new St(1,10,8).scale(.07,.16,.1).translate(R*.2,1.56,-.02))]),t(u)),e(w,Ft([...[-1,1].map(R=>new St(.028,8,6).translate(R*.075,1.63,.19)),...[-1,1].map(R=>new St(1,8,6).scale(.08,.025,.03).rotateZ(-R*.3).translate(R*.065,1.52,.2))]),t(M)),e(w,new St(1,16,8).scale(.28,.09,.28),A,[0,2.11,0]),w}let _=(D,w)=>{let T=new yt;return e(T,new St(D,24,18),t(w,{vary:.3}),[0,D*.82,0]),e(T,new Dn(D*.985,D*.06,8,28).rotateX(Fi/2+.25),t(Io),[0,D*.82,0]),e(T,new Gt(D*.22,D*.22,D*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,D*1.86,0]),e(T,new Dn(D*.13,D*.035,6,14),t(Ys),[0,D*2.08,0]),T},m=Po();for(let[D,w,T,M,R]of bc){let{g:N,eaves:O}=g(R);p(N,D,w,T,M,.06),l.push([D,w,2.15*M]),c.push([D,w,2.1*M,-.5,5.2*M]);for(let[F,L]of O)for(let W=0;W<=9;W++)N.localToWorld(m.copy(F).lerp(L,W/9)),(W<9||F.x<0)&&a(m.x,m.y-.05*xm(W/9*Fi*3)**2,m.z,1.5);d.push({x:D,z:w,lamp:N.localToWorld(Po(.3,1.35,2.3)),smoke:N.localToWorld(Po(.95,4.05,-.55))})}{let[D,w,T]=ci.sleigh;p(S(),D,w,T,1.12),l.push([D,w,1.15]),c.push([D,w,1.4,0,1.6])}ci.nut.forEach(([D,w],T)=>{p(C(T?"#3f6f8f":bi),D,w,.5,.92,.05),l.push([D,w,.34])}),ci.cane.forEach(([D,w,T],M)=>{p(E(1.35+.15*(M%3)),D,w,T,1,.05),l.push([D,w,.16])});for(let[D,w,T,M]of ci.ball)p(_(T,M),D,w,D*3).rotateZ(.16),l.push([D,w,T]);ci.gifts.forEach(([D,w],T)=>{for(let[M,R,N,O,F,L,W,G]of[[.52,.4,bi,Io,0,0,0,.3],[.4,.5,Mc,Ys,.5,.14,0,-.4],[.34,.28,"#8a6cb0",Ys,.04,0,.4,.8],[.3,.24,"#f1e4dc",bi,.3,.5,0,.2]]){let Z=p(s(M,R,N,O),D+F,w+L,G+T);Z.position.y=n(D,w)+W-.01}l.push([D+.22,w+.15,.6])});{let[D,w,T]=ci.sled,M=new yt;for(let N of[-1,0,1])e(M,v(.15,.035,1.15),t("#c98a5e"),[N*.17,.24,0]);for(let N of[-1,1])e(M,Sc([[N*.2,.04,-.6],[N*.2,.03,.4],[N*.2,.12,.72],[N*.2,.3,.72]],.026,20),t(bi));for(let N of[-.35,.3])e(M,v(.5,.05,.07),t(Va),[0,.2,N]);e(M,Sc([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(Io));let R=s(.36,.28,Ys,bi);R.position.set(0,.25,-.2),M.add(R),p(M,D,w,T,1.1),l.push([D,w,.5])}{let[D,w,T]=ci.wood,M=new yt,R=[],N=[];for(let O=0;O<4;O++)for(let F=0;F<6-O;F++){let L=(F-(5-O)/2)*.24,W=.13+O*.2;R.push(new Gt(.115,.115,.8,10).rotateX(Fi/2).translate(L,W,0)),N.push(new Gt(.09,.09,.02,10).rotateX(Fi/2).translate(L,W,.4))}e(M,Ft(R),t("#7a4a4a")),e(M,Ft(N),t("#d8a583")),e(M,h(1.1,.86,.18,4),A,[0,.86,0],[0,0,0]),p(M,D,w,T,1.1),l.push([D,w,.75])}for(let D of ci.posts){let w=D.map(([T,M])=>{let R=new yt;return e(R,new Gt(.045,.06,1.75,9),t(Va),[0,.85,0]),e(R,new St(1,12,8).scale(.11,.075,.11),A,[0,1.75,0]),e(R,new Dn(.065,.024,6,14).rotateX(Fi/2),t(bi),[0,1.4,0]),p(R,T,M,0,1,.04),l.push([T,M,.12]),Po(T,n(T,M)+1.62,M)});for(let T=1;T<w.length;T++){let M=w[T-1],R=w[T],N=Math.round(M.distanceTo(R)/.27),O=F=>M.clone().lerp(R,F).setY(M.y+(R.y-M.y)*F-.42*4*F*(1-F));e(f,new rs(new Ei(Array.from({length:9},(F,L)=>O(L/8))),24,.011,5),t(Va));for(let F=1;F<N;F++){let L=O(F/N);a(L.x,L.y-.05,L.z,1.35)}}}f.updateMatrixWorld(!0);let y=new Map;f.traverse(D=>{if(!D.isMesh)return;let w=D.geometry.index?D.geometry.toNonIndexed():D.geometry.clone();for(let T of Object.keys(w.attributes))T!=="position"&&T!=="normal"&&w.deleteAttribute(T);w.applyMatrix4(D.matrixWorld),y.has(D.material)?y.get(D.material).push(w):y.set(D.material,[w])});for(let[D,w]of y)e(i,Ft(w),D);return d}var Fi,xm,Sb,Mb,bb,qx,Po,Sc,Tb,Va,bi,Ys,Io,Mc,Qa,Ti,bc,Db,ci,Jx=vn(()=>{si();lm();Oa();({PI:Fi,sin:xm,cos:Sb,atan2:Mb,hypot:bb,floor:qx}=Math),Po=(...i)=>new H(...i),Sc=(i,e,t=20,n=8)=>new rs(new Ei(i.map(s=>Po(...s))),t,e,n),Tb="#8f5550",Va="#5a3440",bi="#c4433c",Ys="#f0c070",Io="#f6ead8",Mc="#4f8572",Qa=1.304,Ti=([i,e,...t])=>[i*Qa,e*Qa,...t],bc=[[-10.2,-2.5,.6,1,bi],[2.5,-9.3,-.12,1.08,Mc],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,bi]].map(Ti),Db={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,bi],[.75,-5.25,.22,Ys],[.3,-5.5,.3,Mc],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,Ys],[-9.9,2.9,.3,Ys],[6.8,7.3,.28,bi]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},ci=Object.fromEntries(Object.entries(Db).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(Ti)):typeof e[0]=="number"?Ti(e):e.map(Ti)]))});function Zx(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,l=(h,f)=>Pb(_m(f.x-h.x,f.z-h.z)-h.a),c=(h,f)=>Rb(f.x-h.x,f.z-h.z),u=(h,f)=>c(h,f)+vm(l(h,f));return e.step=(h,f,d,p,v)=>{s+=((p?0:v)-s)*Tc(1,h*(p?.22:.5)),n+=h*(1.55+2.6*s),e.breath=Dc(n)*(.75+.5*s),e.calm+=((p?1:0)-e.calm)*(1-Bb(-h*(p?1.6:6))),e.sway=Dc(f*.43)*e.calm;let A=0,g=0;if(!p)e.what=null,t=1;else{if(t-=h,e.what&&(a=vm(l(d,e.what))>1.75||c(d,e.what)>(e.what.big||6.5)?a+h:0,a>.5&&(e.what=null,t=Tc(t,.4))),t<0){let S=i().filter(C=>C!==e.what&&c(d,C)<(C.big||5.5)&&c(d,C)>.5&&vm(l(d,C))<1.5).sort((C,_)=>u(d,C)-u(d,_));e.what=Ff()<.16?null:S[Ib(Ff()**1.8*Tc(4,S.length))]||null,t=e.what?3+Ff()*3.5:1.4+Ff()*1.6,a=0}e.what?(A=ym(-1.05,Tc(1.05,l(d,e.what))),g=ym(-.32,Tc(.3,.7*_m(1.4+(d.y||0)-e.what.y,c(d,e.what))))):(A=.3*Dc(f*.31),g=-.08*ym(0,Dc(f*.23)))}let x=p?13:40,E=p?7:12;r+=((A-e.yaw)*x-r*E)*h,e.yaw+=r*h,o+=((g-e.pitch)*x-o*E)*h,e.pitch+=o*h},e}var Dc,Cb,vm,Tc,ym,Rb,_m,Bb,Ff,Ib,Pb,jx=vn(()=>{({sin:Dc,cos:Cb,abs:vm,min:Tc,max:ym,hypot:Rb,atan2:_m,exp:Bb,random:Ff,floor:Ib}=Math),Pb=i=>_m(Dc(i),Cb(i))});function tv({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:l,far:c}){let[u,h]=Lo,f=n(u,h),d=t(l,{vary:.25}),p=(M,R,N,O=0)=>M.translate(u+R,n(u+R,h+N)+O,h+N);a.push(...wm),e(i,p(new Gt(.5,.56,.05,24),0,0,.01),t("#4a3550"));let v=[],A=[];for(let M=0;M<10;M++){let R=M/10*2*Cc+.1*gr(M*5),N=.125+.025*gr(M*7),O=.6*$x(R),F=.6*gr(R);v.push(p(new Ur(N,1).scale(1.15,.85,.95).rotateY(M*1.7),O,F,.06)),M%3!==1&&A.push(p(new St(N*.82,10,7).scale(1.1,.4,.95),O*1.05,F*1.05,.06+N*.68))}e(i,Ft(v),t("#7d6f9c")),e(i,Ft(A),d);let g=[],x=[];for(let M=0;M<6;M++){let R=M/6*2*Cc+.3,N=.62+.06*gr(M*3),O=F=>F.rotateX(-N).translate(0,.3,.25).rotateY(R).translate(u,f+.02,h);g.push(O(new Gt(.052,.072,.86,9))),x.push(O(new Gt(.044,.044,.02,9).translate(0,.435,0)))}e(i,Ft(g),t("#6d3f3c",{glow:"#2a0a04"})),e(i,Ft(x),t("#d8a583")),e(i,new St(1,16,8).scale(.3,.1,.3).translate(u,f+.05,h),t("#ff7a2a",{glow:"#e0561a"}));let E=[],S=[],C=[];for(let[M,R,N]of ev){let O=F=>p(F.rotateY(N),M,R,.15);E.push(O(new Gt(.18,.19,1.15,12).rotateZ(Cc/2)));for(let F of[-1,1])S.push(O(new Gt(.145,.145,.02,12).rotateZ(Cc/2).translate(F*.578,0,0)));C.push(O(s(1.02,.3,.1,3+M).translate(0,.18,0)))}e(i,Ft(E),t("#7a4a4a")),e(i,Ft(S),t("#d8a583")),e(i,Ft(C),d);let _={depthWrite:!1,transparent:!0,blending:os,blendSrcAlpha:as,blendDstAlpha:Cn},m={t:{value:0},at:{value:new H(u,f+.06,h)},size:{value:1}},y=new Ht(new Tn(2,1).translate(0,.5,0),new $t({..._,uniforms:m,blendSrc:Gr,blendDst:fr,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));y.frustumCulled=!1,y.renderOrder=3,i.add(y);let D=r(3),w=new Ht(new Tn(2,2).rotateX(-Cc/2).scale(2.7,1,2.7).translate(u,f+.05,h),new $t({..._,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:Cn,blendDst:Cn,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));w.renderOrder=2,w.layers.set(c),i.add(w),D.position.set(u,f+.55,h);let T=0;return{x:u,z:h,lamp:new H(u,f+.8,h+.15),power:1,draw(M,R){let N=this.power=1+.09*gr(M*7.1)+.06*gr(M*11.7+1)+.05*gr(M*17.3);m.t.value=M,m.size.value=.97+.06*gr(M*2.3),D.scale.setScalar(2.5*N*(1+.4*R)),D.material.opacity=.55+.4*R,w.material.uniforms.k.value=N*(.16+.34*R)},sparks(M,R){Math.random()<M*9&&R(1,[u,f+.55,h],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(T-=M)<0&&(T=.7,R(1,[u,f+1.35,h],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var Cc,gr,$x,Lo,ev,wm,nv=vn(()=>{si();Oa();({PI:Cc,sin:gr,cos:$x}=Math),Lo=[-1.3,-.75],ev=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],wm=[[...Lo,.62],...ev.flatMap(([i,e,t])=>[-.32,.32].map(n=>[Lo[0]+i+n*$x(t),Lo[1]+e-n*gr(t),.24]))]});function iv(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new H(1,1,1)},lp:n,rch:Hs},a=new $t({uniforms:o,vertexShader:Nb(e),fragmentShader:Ob,transparent:!0,depthWrite:!1,blending:os,blendSrc:Cn,blendDst:fr,blendSrcAlpha:as,blendDstAlpha:Cn}),l=new ct,c=(v,A)=>{let g=new Ea,x=new Tn(2,2);g.index=x.index,g.setAttribute("position",x.attributes.position),g.instanceCount=v.length;let E={};for(let[_,m]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let y=E[_]=new ys(new Float32Array(v.length*m),m);A&&(y.usage=$h),g.setAttribute(_,y)}let S=(_,{at:m,color:y,light:D=1,move:w,shape:T,size:M,vel:R,when:N=0,seed:O=[Kr(),Kr(),Kr(),Kr()]})=>{l.set(y),E.base.set(m,_*3),E.tint.set([l.r*D,l.g*D,l.b*D],_*3),E.vel.set(R,_*4),E.look.set([Ub[T],M,Fb[w],N],_*4),E.seed.set(O,_*4)};v.forEach((_,m)=>S(m,_));let C=new Ht(g,a);return C.frustumCulled=!1,C.renderOrder=4,i.add(C),{put:S,at:E}},u=[];for(let{n:v,at:A,color:g,size:x,vel:E,...S}of s)for(let C=0;C<v;C++)u.push({...S,at:A?A():[Rn(-13,13),Rn(0,9),Rn(-7.5,5)],color:[].concat(g)[C%[].concat(g).length],size:Rn(...x),vel:E()});for(let v=0;v<t;v++)for(let A=0;A<r;A++)u.push({at:[0,0,0],color:A%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:Rn(.09,.15),vel:[v,0,0,0]});c(u);let h=96,f=c(Array.from({length:h},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),d=0,p=!1;return{toss(v,[A,g,x],[E,S,C],{color:_,shape:m="flake",size:y=[.03,.05],wide:D=.6,life:w=[.8,1.5],fall:T=1.2,light:M=1,spot:R=.16}){for(let N=0;N<v;N++)f.put(d,{at:[A+Rn(-R,R),g,x+Rn(-R,R)],color:[].concat(_)[Lb(Kr()*[].concat(_).length)],light:M,move:"toss",shape:m,size:Rn(...y),vel:[E+Rn(-D,D),S*Rn(.6,1.3),C+Rn(-D,D),o.t.value],seed:[Rn(...w),Kr(),Kr(),T]}),d=(d+1)%h;p=!0},draw(v,A){o.t.value=v,o.cx.value=A;let g=o.dark.value=En.n,x=En.red*.35;if(o.day.value.set(1-.8*g,1-.74*g-.12*x,1-.56*g-.3*x),p){p=!1;for(let E of Object.values(f.at))E.needsUpdate=!0}}}}var Kr,Lb,Rn,Fb,Ub,Nb,Ob,sv=vn(()=>{si();La();({random:Kr,floor:Lb}=Math),Rn=(i,e)=>i+(e-i)*Kr(),Fb={drift:0,hover:1,ember:2,toss:3},Ub={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},Nb=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,Ob=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var xv={};Wo(xv,{make:()=>tT});function Qb(i){let e=new An(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ls,wrapS:Qi,wrapT:Qi,anisotropy:4}),t=new $t({depthTest:!1,vertexShader:Tm,fragmentShader:"varying vec2 v;"+Xa+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new Tn(2,2),t);n.frustumCulled=!1;let s=new Bi;s.add(n),i.setRenderTarget(e),i.render(s,new Zi),i.setRenderTarget(null),Im.value=e.texture}function Ut(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(Sm[r])return Sm[r];let o=new Nr({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=Jr,a.uniforms.wv=bm,a.uniforms.wk=Nf,a.uniforms.edge=hc,a.uniforms.rch=Hs,a.uniforms.wm=df,a.uniforms.bk=mv,a.uniforms.dabs=Im,a.uniforms.own=s===!0||!s?Av:Of[s-2],a.uniforms.fbt=Ss,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Xa+Bm+gv+pv).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),Sm[r]=o}function Qt(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function av(i,e,t,n=0,s=6){let r=new Ro(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a),u=o.getZ(a),h=st(un(l)/i,un(u)/e)*2;o.setY(a,c+(c>0?.12*t*Rm(l*2+n,u*2):-.55*t*st(0,h-.72)*(1.1+Ge(l*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function Dm(i,e){Ks=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?jt(.25,.62):0,l=jt(-.2,.45)+(r?0:.3),c=jt(.42,.62),u=new Ur(c,e),h=u.attributes.position;for(let f=0;f<h.count;f++){let d=h.getX(f),p=h.getY(f),v=h.getZ(f),A=1+.09*Rm(d*6+r,v*6+p*5);h.setXYZ(f,d*A,p*A,v*A)}t.push(u.translate(Zt(o)*a,1.25+l,Ge(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+l)*.38+c*.47,0))}let s=r=>{let o=Nx(Ft(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function Xb(i,e){let t=new yt,[n,s]=Dm(e,4);return Qt(t,new Gt(.08,.12,.9,8),Ut("#6a3a3c"),[0,.4,0]),Qt(t,n,Ut("#5f68b8")),Qt(t,s,Ut(Zr,{vary:.3})),t.scale.setScalar(i),t}function Yb(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let l=a/(e-1),c=i*.345*(1-l*.7),u=i*(e>5?.25:.28),h=i*(.075+.665*l),f=jt(0,6.28),d=A=>new Us(A.map(g=>new xe(...g)),t);n.push(r(d([[c*.5,.035*u],[c*.93,-.035*u],[c,.015*u],[c*.965,.075*u],[c*.5,.52*u],[.001,u]]).translate(0,h,0)));let p=d([[c*.72,.27*u],[c*.83,.215*u],[c*.82,.265*u],[c*.47,.62*u],[.001,1.05*u]]),v=p.attributes.position;for(let A=0;A<v.count;A++){let g=v.getX(A),x=v.getZ(A),E=Lc(x,g),S=kt(.45,.8,it(g,x)/c),C=1+.055*S*(Ge(E*5+f)+.7*Ge(E*8+f*2));v.setX(A,g*C),v.setZ(A,x*C),v.setY(A,v.getY(A)-S*.05*u*Ge(E*5+f))}p.computeVertexNormals(),s.push(r(p.translate(0,h,0))),o.push([c,h,u])}return o}function qb(i,e){Ks=e;let t=new yt,n=[],s=[],r=[],o=i>3;Yb(i,o?6:5,o?64:36,n,s).forEach(([c,u,h],f)=>{let d=(o?17:10)-f*(o?2:1);for(let p=0;p<d;p++){let v=p*6.283/d+f+jt(-.07,.07),A=c*jt(.74,.97);r.push([Zt(v)*A,u+(c-A)/c*h+.075*h+.02,Ge(v)*A])}}),Qt(t,new Gt(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Ut("#6a3a3c")),Qt(t,Ft(n),Ut(lv.green)),Qt(t,Ft(s),Ut(lv.snow,{vary:1})).castShadow=!1;let l=new Fs(Array.from({length:10},(c,u)=>{let h=u*en/5+en/2,f=(u%2?.42:1)*.085*i**.6;return new xe(Zt(h)*f,Ge(h)*f)}));return Qt(t,new hr(l,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function Kb(i,e){Ks=e;let t=Xx(),n=[],s=[],r=new _n,o=new _n,a=new _n,l=new _n,c=new _n,u=new _n,h=new yt,f=[],d=[],p=[],v=st(5,Math.round(i*1.9)),A=i*.33;for(let C=0;C<v;C++){let _=C/v,m=A*(1-_)**.85+.05,y=i*(.12+.8*_),D=i*.9/v*1.75,w=jt(0,6.28),T=22;{let N=new ws(m*.72,D,18,2,!0).translate(0,y+D*.5,0);f.push(N),d.push(new ws(m*.95,D*.7,14,1,!0).translate(0,y+D*.2,0))}let M=Math.round(4+m*9);for(let[N,O]of[[0,0],[1,.5]])for(let F=0;F<M;F++){let L=w+(F+.35*C+O)/M*6.283,W=m*(N?.8:1+.1*Ge(L*7+w)),G=y+D*(N?.52:.36),Z=.16*i/3*(.6+m*.5),k=i>3?1:.6,V=ie=>r.set(Zt(L)*W*ie,G-(Z+D*.3)*ie+Z*.75*ie*ie*ie,Ge(L)*W*ie),$=Math.round((5+W*9)*k),Y=(.09+.055*m)*(i>3?1:.8);if(!(Ge(L)<-.45)){l.set(Zt(L),.75,Ge(L)).normalize(),c.set(Zt(L),-.25,Ge(L)).normalize(),u.set(-Ge(L),0,Zt(L));for(let ie=0;ie<=$;ie++)for(let X of ie===$?[0]:[-1,1,.25]){let ae=.22+.78*ie/$,ne=(.55+.6*ae)*jt(.82,1.2);V(ae),o.copy(c).multiplyScalar(X===.25?.8:.75).addScaledVector(u,X===.25?jt(-.4,.4):X).add(a.set(0,X===.25?.55:jt(-.28,.08),0)).normalize();let ee=Y*jt(.85,1.3)*(1.25-.45*ae);t.leaf("plain",r,o,a.set(0,1,0),l,ee*1.25,ee*.36,[ne*.95,ne,ne*jt(.85,1.02)],.45)}if(qs()<.85){let ie=jt(.3,.5),X=jt(.82,1),ae=4,ne=Y*jt(.75,1.1),ee=n.length/3;for(let ve=0;ve<=ae;ve++){let fe=ie+(X-ie)*ve/ae,ce=Ge(en*(.12+.82*ve/ae))*ne*jt(.85,1.15);V(fe);for(let[Qe,le]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Qe*ce,r.y+.02+le*ce*.55,r.z+u.z*Qe*ce)}for(let ve=0;ve<ae;ve++)for(let fe=0;fe<3;fe++){let ce=ee+ve*4+fe;s.push(ce,ce+1,ce+4,ce+1,ce+5,ce+4)}}}}let R=Math.round(4+m*9);for(let N=0;N<R;N++){let O=w+(N+.35*C)/R*6.283,F=1+.1*Ge(O*7+w);p.push([Zt(O)*m*F*.97,y+D*.36-(.16*i/3*(.6+m*.5)*.25+D*.3)+.05*Ge(N*2.4)-.02,Ge(O)*m*F*.97])}}Qt(h,new Gt(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Ut("#5a3440"));let g=new qt().setAttribute("position",new _t(n,3));g.setIndex(s),g.computeVertexNormals(),Qt(h,Ft(f),Ut("#23483f",{vary:.8}));let x=Ut("#478270",{vary:.8});x.side=Gn,x.vertexColors=!0,Qt(h,t.done(),x).castShadow=!1,Qt(h,Ft(d),gm);let E=Qt(h,g,Ut(Zr,{vary:.31}));E.material.side=Gn,E.castShadow=!1;let S=new Fs(Array.from({length:10},(C,_)=>{let m=_*en/5+en/2,y=(_%2?.42:1)*.085*i**.6;return new xe(Zt(m)*y,Ge(m)*y)}));return Qt(h,new hr(S,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:h,bulbs:p}}function Cm(i,e,t,n){let s=new yt;Qt(s,new Ro(i,e,i,2,.02),Ut(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])Qt(s,new Zn(r,e*1.03,o),Ut(n),[0,e/2,0]);for(let r of[-1,1])Qt(s,new Dn(i*.15,i*.045,6,14),Ut(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function Jb(){let i=new yt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new xe(...n));Qt(i,new Us(new fo(e).getPoints(18),20),Ut("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Gt(.092,.104,.042,18).translate(0,.021,0),new Gt(.062,.086,.036,18).translate(0,.358,0),new Dn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new rs(new Ei(e.map(s=>new _n(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*en/3+.3));return Qt(i,Ft(t.map(n=>n.toNonIndexed())),Ut("#5a3440")),i}function Zb(){let i=Cm(.3,.23,"#c97fae","#ffd9a0");return Qt(i,new St(.045,12,8),Ut("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function cv(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Yi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function jb(){let i=new yt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+jt(-.03,.03);e.push(new St(1,6,5).scale(.055,.026,.03).rotateZ(s+jt(.4,1.6)).translate(Zt(s)*r,Ge(s)*r,jt(-.02,.035))),n%7===0&&t.push(new St(.022,8,6).translate(Zt(s)*.17,Ge(s)*.17,.05))}Qt(i,Ft(e),Ut("#3f7564")),Qt(i,Ft(t),Ut("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])Qt(i,new St(1,10,8).scale(.07,.04,.025),Ut("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function uv(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=fv(r),a=dv(r)+i;for(let l of[o-a,o+a])e.push(gn.x+r*gn.c+l*gn.s,-(gn.z-r*gn.s+l*gn.c),0);if(n){let l=(n-1)*2;t.push(l+1,l+3,l+2,l+1,l+2,l)}}let s=new qt;return s.setAttribute("position",new _t(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function eT(i,e,t=12,n=6e3){let s=new Map,r=new _n,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let l=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(l.isMeshLambertMaterial||l===gm)||l.transparent||a.matrixWorld.determinant()<=0)return;let c=[l.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(c);u||s.set(c,u=[]),u.push(a)});for(let a of s.values()){await e();let[l]=a,c=l.material.vertexColors,u=a.reduce((E,S)=>E+S.geometry.attributes.position.count,0),h=new Float32Array(u*3),f=new Float32Array(u*3),d=c&&new Float32Array(u*3).fill(1),p=new Map,v=0,A=a.reduce((E,S)=>E+(S.geometry.index||S.geometry.attributes.position).count,0),g=A>n*3;for(let E of a){let{position:S,normal:C,color:_}=E.geometry.attributes,m=E.geometry.index;o.getNormalMatrix(E.matrixWorld);for(let y=0;y<S.count;y++)r.fromBufferAttribute(S,y).applyMatrix4(E.matrixWorld).toArray(h,(v+y)*3),r.fromBufferAttribute(C,y).applyMatrix3(o).normalize().toArray(f,(v+y)*3),d&&_&&(d[(v+y)*3]=_.getX(y),d[(v+y)*3+1]=_.getY(y),d[(v+y)*3+2]=_.getZ(y));for(let y=0,D=(m||S).count;y<D;y+=3){let w=v+(m?m.getX(y):y),T=v+(m?m.getX(y+1):y+1),M=v+(m?m.getX(y+2):y+2),R=g?fn((h[w*3]+h[T*3]+h[M*3])/3/t)*1e3+fn((h[w*3+2]+h[T*3+2]+h[M*3+2])/3/t):0,N=p.get(R);N||p.set(R,N=[]),N.push(w,T,M)}v+=S.count,E.removeFromParent()}let x={position:new mn(h,3),normal:new mn(f,3),...d&&{color:new mn(d,3)}};for(let E of p.values()){let S=new qt,C=new Xi;for(let m in x)S.setAttribute(m,x[m]);S.setIndex(u>65535?new ur(E,1):new cr(E,1));for(let m of E)C.expandByPoint(r.fromArray(h,m*3));S.boundingBox=C,S.boundingSphere=C.getBoundingSphere(new ss);let _=new Ht(S,l.material);_.castShadow=l.castShadow,_.receiveShadow=l.receiveShadow,_.renderOrder=l.renderOrder,_.layers.mask=l.layers.mask,_.matrixAutoUpdate=!1,i.add(_)}}}async function tT(i,e,t,n={}){let s=n.rest||(()=>{});Qb(i);let r=new Bi;r.background=new ct("#b48bb4"),r.fog=new Rl("#a585bd",35,56);let o=new Kl("#fff",en*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new Tn(2,2,260,194).rotateX(-en/2),l=a.attributes.position;await s();for(let P=0;P<l.count;P++){let U=l.getX(P),j=l.getZ(P),J=44*U*(.4+.6*U*U),re=34*j*(.33+.67*j*j);l.setX(P,J),l.setZ(P,re),l.setY(P,Xn(J,re))}await s(),a.computeVertexNormals();{let P=Qt(r,a,Ut(Zr,{freq:.6,vary:.35}));P.castShadow=!1,P.renderOrder=1}let c=[[hn[0],hn[1]-1,2.9,0,7]],u=[],h=(P,U,j,J=0,re=1)=>(P.position.set(U,Xn(U,j)-.02,j),P.rotation.y=J,P.scale.setScalar(re),r.add(P),P),f=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([P,U,j,J])=>[P,U,j*Qa,J*Qa]),d=(P,U,j)=>fs(P,U)>.9&&!wm.some(([J,re])=>it(P-J,U-re)<1)&&it(P-Lo[0],U-Lo[1])>2&&it(P-Wn[0],U-Wn[1])>j&&it(P-hn[0],U-hn[1])>4.6&&it(P-Em[0],U-Em[1])>1.8&&!bc.some(([J,re])=>it(P-J,U-re)<3.1||U>re&&U-re<6&&un(P-J)<2.4)&&!f.some(([,,J,re])=>it(P-J,U-re)<1.7)&&![ci.sleigh,ci.sled,ci.wood,...ci.nut,...ci.cane,...ci.gifts,...ci.ball,...ci.posts.flat()].some(([J,re])=>it(P-J,U-re)<1.5),p=0;for(let[P,U,j]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let J=P*Qa,re=U*1.15,Te=gn.x+J*gn.c+re*gn.s,Le=gn.z-J*gn.s+re*gn.c;d(Te,Le,1.8)&&(await s(),h(Xb(j,16+p*3),Te,Le,p*1.7),u.push([Te,Le,.42*j]),c.push([Te,Le,1.05*j,.5*j,2.6*j]),p++)}{let P=[[],[],[]],U=[[],[],[]],j=[],J=[];for(let re=0;re<5;re++)await s(),J.push([Dm(301+re*7,3),Dm(301+re*7,2)]);Ks=2718;for(let re=0,Te=0;re<104&&Te<9e3;Te++){let Le=jt(-31,31),he=jt(-29,6),pe=1.5+2.9*qs()**1.5,He=pe*1.1,Je=jt(.55,.98);if(!(he<-14.5||un(Le)>17.4)||fs(Le,he)<.9+He||!d(Le,he,3)||bc.some(([Mn,Nn])=>it(Le-Mn,he-Nn)<3.6+He)||u.some(([Mn,Nn,Ot])=>it(Le-Mn,he-Nn)<Ot+He*.6)||j.some(([Mn,Nn,Ot])=>it(Le-Mn,he-Nn)<(Ot+He)*Je))continue;let Ye=he<-19||un(Le)>23,ot=Xn(Le,he)-.16*pe,It=jt(0,6.28),Rt=jt(.92,1.2),Bt=J[fn(qs()*5)][Ye?1:0],Jt=Mn=>Mn.scale(pe,pe*Rt,pe).rotateY(It).translate(Le,ot,he),[xn,ts,fi]=Ye?U:P;fi.push(Jt(new Gt(.08,.12,.9,7).translate(0,.4,0))),xn.push(Jt(Bt[0].clone())),ts.push(Jt(Bt[1].clone())),j.push([Le,he,He]),u.push([Le,he,.3+pe*.2]),re++,re%8===0&&await s()}for(let[re,Te,Le]of[P,U])for(let he of[Qt(r,Ft(Le),Ut("#6a3a3c")),Qt(r,Ft(re),Ut("#525aa8")),Qt(r,Ft(Te),Ut(Zr,{vary:.3}))])he.castShadow=re===P[0]&&he.material!==Ut("#6a3a3c"),re===U[0]&&he.layers.set(Fo)}Ks=99,await s();{let P=[],U=new St(1,14,9);for(let j=0;j<300;j++){let J=jt(-21,21),re=jt(-13,14),Te=jt(.08,.3),Le=qs()*3;fs(J,re)>.75&&!bc.some(([he,pe])=>it(J-he,re-pe)<2.2)&&P.push(U.clone().scale(Te*1.4,Te*.7,Te).rotateY(Le).translate(J,Xn(J,re)+Te*.1,re))}Qt(r,Ft(P),Ut(Zr)).layers.set(Fo)}{let[P,U]=Em,j=Xn(P,U),J=new yt;J.position.set(P,j-.05,U),J.rotation.y=.35,r.add(J);for(let[re,Te]of[[.46,.4],[.33,1.03],[.23,1.5]])Qt(J,Uf,Ut(Zr,{vary:.25}),[0,Te,0],[0,0,0],re);for(let re of[-1,1])Qt(J,Uf,Ut("#2a2346"),[re*.075,1.56,.2],[0,0,0],.028);for(let re of[.95,1.1])Qt(J,Uf,Ut("#2a2346"),[0,re,.325],[0,0,0],.03);Qt(J,new ws(.04,.2,10).rotateX(en/2),Ut("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),Qt(J,new Dn(.25,.055,8,20).rotateX(en/2),Ut("#c4433c"),[0,1.3,0]),u.push([P,U,.5])}let v=Mm.map(()=>[]),A=[],g=(P,U,j,J=1)=>v[fn(qs()*10)%7%4].push([P,U,j,J]),x=new yt,E=Mm.map(()=>[]),S=[];r.add(x),x.position.set(hn[0],Xn(...hn)-.04,hn[1]),x.scale.setScalar(Bc),await s();for(let[P,U,j,J]of[[5.9,7,...hn],...f]){await s();let{g:re,bulbs:Te}=P>3?Kb(P,U):qb(P,U),Le=Xn(j,J)-.04;if(u.push([j,J,P>3?3.1:P*.2]),P>3){x.add(re);for(let he of Te)E[fn(qs()*10)%7%4].push([...he,1.55]);S.push([0,P*1.03,0,P]);continue}re.position.set(j,Le,J),r.add(re),c.push([j,J,P*.36,0,P*1.1]);for(let he of Te)g(he[0]+j,he[1]+Le,he[2]+J,1);A.push([j,Le+P*1.03,J,P])}await s();let C=Kx({scene:r,add:Qt,paint:Ut,height:Xn,present:Cm,wreath:jb,snowSlab:av,hang:g,block:u,screen:c,SNOW:Zr}),_={value:0};await s();for(let[P,U,j]of[[r,v,A],[x,E,S]]){let J=U.flatMap((Ye,ot)=>Ye.map(It=>[...It,...Mm[ot]])),re=J.length,Te=new Float32Array(re+j.length).map(()=>qs()),Le="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",he=new Yi(new St(1,8,6),new $t({uniforms:{t:_},vertexShader:Le+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),re),pe=new Yi(new Tn(2,2),new $t({uniforms:{t:_},transparent:!0,depthWrite:!1,blending:os,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,vertexShader:Le+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),re+j.length),He=new ht,Je=new ct;J.forEach(([Ye,ot,It,Rt,Bt,Jt],xn)=>{he.setMatrixAt(xn,He.makeScale(.042*Rt,.048*Rt,.042*Rt).setPosition(Ye,ot,It)),he.setColorAt(xn,Je.set(Jt).lerp(new ct(Bt),.35)),pe.setMatrixAt(xn,He.makeScale(.2*Rt,.2*Rt,.2*Rt).setPosition(Ye,ot,It)),pe.setColorAt(xn,Je.set(Jt))}),j.forEach(([Ye,ot,It,Rt],Bt)=>{let Jt=.19*Rt;pe.setMatrixAt(re+Bt,He.makeScale(Jt,Jt,Jt).setPosition(Ye,ot,It)),pe.setColorAt(re+Bt,Je.set("#ffb848"))});for(let Ye of[he,pe])Ye.geometry.setAttribute("ph",new ys(Te,1)),Ye.frustumCulled=!1,P.add(Ye);pe.renderOrder=3}await s();for(let[P,U,j,J,re,Te,Le]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let he=Cm(P,U,j,J);he.position.set(re,Xn(hn[0]+re,hn[1]+Te)-Xn(...hn)+.02,Te),he.rotation.y=Le,x.add(he),u.push([hn[0]+re*Bc,hn[1]+Te*Bc,P*Bc*.75])}let m=320,y=new Yi(new St(1,10,5).scale(.058,.01,.115),Ut("#b3a6dc"),m),D=new ht,w=new Wi,T=new ii,M=new _n(1,1,1),R=new _n,N=new _n(0,0,0),O=new _n;for(let P=0;P<m;P++)y.setMatrixAt(P,D.compose(O.set(0,-9,0),T.identity(),N));y.frustumCulled=!1,y.layers.set(Fo),r.add(y);let F=0,L=new ii,W=new _n(0,1,0),G=new _n,Z=(P,U,j,J=1)=>{if(fs(P,U)<.26)return;let re=Xn(P,U);G.set(re-Xn(P+.1,U),.1,re-Xn(P,U+.1)).normalize(),L.setFromUnitVectors(W,G),y.setMatrixAt(F++%m,D.compose(O.set(P,re+.001,U),T.setFromEuler(w.set(0,j,0)).premultiply(L),R.setScalar(J))),y.instanceMatrix.needsUpdate=!0};await s();let k=new yc(uv(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new _n(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:$b}});k.rotation.x=-en/2,k.material.side=Gn,k.frustumCulled=!1,r.add(k);let V=k.material.uniforms;V.lp.value=Jr.value,V.bk.value=mv.value,V.dabs.value=Im.value,V.fbt.value=Ss.value,V.moon.value=pf.value,V.edge.value=hc.value,V.wv.value=bm.value;let $=new Ht(uv(.25),new Xl({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));$.rotation.x=-en/2,$.position.y=.005,$.receiveShadow=!0,$.frustumCulled=!1,r.add($),await s();let Y=(()=>{let P=document.createElement("canvas");P.width=P.height=128;let U=P.getContext("2d"),j=U.createRadialGradient(64,64,0,64,64,64);j.addColorStop(0,"rgba(255,214,140,1)"),j.addColorStop(.12,"rgba(255,170,80,.55)"),j.addColorStop(.4,"rgba(255,120,60,.14)"),j.addColorStop(1,"rgba(255,100,60,0)"),U.fillStyle=j,U.fillRect(0,0,128,128);let J=new Fl(P);return J.colorSpace=vi,J})(),ie=P=>{let U=new Pl(new va({map:Y,blending:os,blendSrc:Gr,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,depthWrite:!1,transparent:!0,fog:!1}));return U.scale.setScalar(P),r.add(U),U};await s();let X=tv({scene:r,add:Qt,paint:Ut,height:Xn,snowSlab:av,glow:ie,glowTex:Y,block:u,SNOW:Zr,far:Fo}),ae=[...C,X];await s(),await eT(r,s),await s();let ne=60,ee=8,ve={lamp:cv(r,Jb(),ne),gift:cv(r,Zb(),ne)},fe=new Yi(new Tn(2,2),new $t({uniforms:{map:{value:Y}},transparent:!0,depthWrite:!1,blending:os,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ne);fe.frustumCulled=!1,fe.renderOrder=3,fe.count=0,r.add(fe);let ce=new Yi(new Tn(2,2).rotateX(-en/2),new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:os,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,uniforms:{map:{value:Y}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ne);ce.frustumCulled=!1,ce.renderOrder=2,ce.count=0,ce.layers.set(Fo),r.add(ce);let Qe=new Ht(new Tn(1,1).rotateX(-en/2),new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:os,blendSrc:Gr,blendDst:fr,blendSrcAlpha:as,blendDstAlpha:Cn}));Qe.renderOrder=2,r.add(Qe),await s();let le=Mf({add:Qt,ball:Uf,capsule:Wb,paint:Ut},!1,bf());le.root.scale.setScalar(1.06),r.add(le.root);let we=ie(1.25),_e=[],Ne=P=>(U,j,J)=>fs(U,j)>.35&&un(U)<Yn.x&&un(j)<Yn.z&&!u.some(([re,Te,Le])=>it(U-re,j-Te)<Le+J)&&![...Jn,..._e].some(re=>{if(re===P())return!1;let Te=it(U-re.x,j-re.z);return Te<(re.size?.95:.55)&&Te<it(P().x-re.x,P().z-re.z)});for(let[P,U]of[{at:Ti([-.4,-2.3,.9]),red:!0,horn:1},{at:Ti([-3.1,.9,1.7]),size:.9},{at:Ti([-4.2,1.3,2.4]),size:.62,lead:1},{at:Ti([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:Ti([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:Ti([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let j=kx({add:Qt,paint:Ut,scene:r,glow:ie,tag:P+2,own:Of[P],height:$i,free:Ne(()=>j),...U,lead:U.lead&&_e[U.lead]});_e.push(j)}for(let P of[{kind:"rabbit",fur:"#a9785f",at:Ti([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:Ti([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:Ti([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:Ti([-.6,-6.3,.4]),scale:1.1}]){await s();let U=_e.length,j=Qx({add:Qt,paint:Ut,scene:r,tag:U+2,own:Of[U],height:$i,free:Ne(()=>j),...P});_e.push(j)}let be=_e[0],Ve=9,Fe=40,rt=Array.from({length:Ve},(P,U)=>new _n(Wn[0],Xn(...Wn)+1.4-U*.07,Wn[1])),at=new Yi(new St(1,12,8),Ut("#f6ead8",{own:!0}),Fe);at.castShadow=!0,at.frustumCulled=!1,r.add(at),Ks=5;let Mt=new vs({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let q=Array.from({length:600},()=>[jt(-11,11),jt(0,11),jt(-11,11),.014+.034*qs()**2.2,jt(.45,.95),jt(0,6)]),ln=new Yi(new Ur(1,0),Mt,q.length);ln.frustumCulled=!1,ln.layers.set(Fo),r.add(ln);let wt=Array.from({length:60},()=>({p:new _n(0,-9,0),v:new _n,life:0})),on=0,Re=new Yi(new St(1,6,4),new vs({color:"#e9e2ff",fog:!1}),wt.length);Re.frustumCulled=!1,r.add(Re);let bt=new yi(27,1,1,90);bt.layers.enable(Fo),k.getReflectionCamera(bt).layers.set(0);let Ke=new $t({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new xe},f:{value:33},size:{value:new xe},fbt:Ss},vertexShader:Tm,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Xa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),xt=new Bi,z=new Zi,B=new Ht(new Tn(2,2),Ke);B.frustumCulled=!1,xt.add(B);let te=P=>new An(1,1,{type:Vn,depthBuffer:!1,...P}),Se=te(),ye=te(),Be=te(),Ue=te(),me=te(),Ae=te(),Ie=te({type:li}),Ze=te({minFilter:nn,magFilter:nn}),Q=te({minFilter:nn,magFilter:nn}),de=te({type:li,minFilter:nn,magFilter:nn});Ke.uniforms.bl.value=Ue.texture;let Me=me,De=Ae,Ce=(P,U,j={})=>new $t({depthTest:!1,depthWrite:!1,defines:j,uniforms:U,vertexShader:Tm,fragmentShader:P}),Pe=(P,U)=>{B.material=P,i.setRenderTarget(U),i.render(xt,z)},pt={value:Pc.look},Ee=Ce(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:Ke.uniforms.a,d:Ke.uniforms.d,px:Ke.uniforms.px,f:Ke.uniforms.f,bs:Ke.uniforms.bs},{BLUR:18}),ut={a:{value:Se.texture},d:Ke.uniforms.d,px:Ke.uniforms.px,size:Ke.uniforms.size,f:Ke.uniforms.f,bs:Ke.uniforms.bs,m:{value:null},look:pt,fbt:Ss},$e="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Xa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `,We=Ce($e+`float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,ut),Et=Ce($e+"uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}",{...ut,dir:{value:new xe}}),wn=Ce("uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}",{m:ut.m,old:{value:null},shift:{value:new xe},k:{value:1}}),Ci=`vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`,el=Ce($e+"void main(){"+Ci+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,ut,{TAPS:2}),Oo=Ce($e+"void main(){"+Ci+" gl_FragColor=vec4(e,R,1.);}",ut),Gc=new Uint8Array(65536);Ks=19;for(let P=0;P<65536;P++)Gc[P]=qs()*256;let $s=new Pr(Gc,256,256,Da);$s.wrapS=$s.wrapT=Qi,$s.magFilter=$s.minFilter=ai,$s.needsUpdate=!0;let Pn={c0:{value:Ie.texture},f0:{value:Ze.texture},b:{value:3},k:{value:Pc.power},gr:{value:Pc.stroke},ice:{value:new xe},body:{value:new xe},size:ut.size,px:ut.px,tx:{value:new xe},grit:{value:$s},look:pt,fbt:Ss,st:{value:Q.texture},fr:{value:de.texture},ice0:{value:new xe},body0:{value:new xe},ice1:{value:new xe},body1:{value:new xe}},ps="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Xa+`
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`,zo=Ce(ps+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,Pn),tl=Ce(ps+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,Pn),nl=Ce(ps+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,Pn);function ko(P,U,j){let J=st(1,fn(P*Ic.pic)),re=st(1,fn(U*Ic.pic));for(let Te of[Se,Ie,Ze])Te.setSize(J,re);Ue.setSize(st(1,J>>1),st(1,re>>1));for(let Te of[ye,Be,me,Ae])Te.setSize(st(1,J>>2),st(1,re>>2));Ee.defines.BLUR!==j.blur&&(Ee.defines.BLUR=j.blur,Ee.needsUpdate=!0),Pn.tx.value.set(1/J,1/re),de.setSize(P,U),Q.setSize(st(1,fn(Dt*j.marks)),st(1,fn(Fn*j.marks)))}let Ho=(P,U)=>(P.project(bt),U.set((P.x*.5+.5)*Dt,(P.y*.5+.5)*Fn)),Go=new _n,er=new xe,to=new _n(Wn[0],0,Wn[1]-3),_r=new xe,il=new xe,Vc=new xe,sl=0,rl=0,Qc=0,I=!1,K=null;function ue(P,U){let j=U||!P,J=Qc++%3;if(sl+=P,rl+=P,Ho(Go.copy(to),_r),it(to.x-Vt.x,to.z-Vt.z)>7&&(Vc.copy(_r),to.set(Vt.x,0,Vt.z-1.5),Ho(Go.copy(to),_r),il.add(Vc).sub(_r)),Pn.ice.value.copy(_r).add(il),Ho(Go.set(b.x,b.y+.8,b.z),Pn.body.value),Pe(Ee,Ue),Pe(Ke,Se),j||J===0){Pe(We,ye),ut.m.value=ye.texture,Et.uniforms.dir.value.set(1,0),Pe(Et,Be),ut.m.value=Be.texture,Et.uniforms.dir.value.set(0,1),Pe(Et,ye),ut.m.value=ye.texture;let re=wn.uniforms;re.old.value=De.texture,re.k.value=U?1:1-Rc(-rl*5),re.shift.value.set((Pn.ice.value.x-er.x)/Dt,(Pn.ice.value.y-er.y)/Fn),Pe(wn,Me),[Me,De]=[De,Me],er.copy(Pn.ice.value),rl=0,ut.m.value=De.texture,Pe(Oo,Ze)}ut.m.value=De.texture,Pe(el,Ie),ut.m.value=null,(j||J===1)&&(Pn.b.value+=sl/Pc.period,sl=0,Pn.ice0.value.copy(Pn.ice.value),Pn.body0.value.copy(Pn.body.value),Pe(zo,Q)),(j||J===2)&&(Pn.ice1.value.copy(Pn.ice.value),Pn.body1.value.copy(Pn.body.value),Pe(tl,de)),Pe(nl,K)}let se=new An(8,2,{depthBuffer:!1}),oe=Ce("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Ie.texture},r:{value:new Ct}}),ze=new Uint8Array(64),je=async(P,U,j,J)=>(oe.uniforms.r.value.set(P,U,j,J),Pe(oe,se),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(se,0,0,8,2,ze),ze),ke=(P,U)=>{let j=Zt(Ln),J=Ge(Ln),re=(Je,Ye)=>{let ot=Je*j-Ye*J,It=33-(Je*J+Ye*j);return[ot,It]},Te=[Xn(...hn)+6.35*Bc,hn[1]],Le=[b.y,st(b.z,1.5)],he=0,pe=22;for(let Je=0;Je<12;Je++){let Ye=([Rt,Bt])=>{let[Jt,xn]=re(Rt-.4,Bt-he);return Jt/xn*66/pe},ot=Ye(Te),It=Ye(Le);pe*=(ot-It)/(P-U),pe=st(16,gt(40,pe)),he-=((Ye(Te)+Ye(Le))/2-(P+U)/2)*pe/2/J}let He=Wa(hn[0],b.x,.5);return{x:He,z:he+1.4,size:st(pe,(st(un(b.x-He),un(hn[0]-He)+1.6)+1.9+.45*st(0,un(hn[0]-He)-6))*2/bt.aspect)}},Xe=t()?0:1,nt=null,lt=null,Tt=!1,tt=!1,ft,cn=18,an=null,Yt=!1,Ln=.66,et=.1,zn=0,Dt=0,Fn=0,Kn=()=>{let P=getComputedStyle(document.documentElement);return[P.scrollPaddingTop,P.scrollPaddingRight,P.scrollPaddingBottom,P.scrollPaddingLeft].map(U=>parseFloat(U)||0)},no=[0,0,0,0];function Ni(P=zn){zn=P,no=Kn(),Dt=lt?540:st(1,e.clientWidth),Fn=lt?960:st(1,e.clientHeight);let U=ov[zn],j=lt?2:n.dpr||gt(Ic.dpr,st(1,devicePixelRatio||1)),J=gt(j,hv(26e5/(Dt*Fn))),re=st(1,fn(Dt*J)),Te=st(1,fn(Fn*J));(e.width!==re||e.height!==Te)&&i.setDrawingBufferSize(Dt,Fn,J);let Le=st(1,fn(re*Ic.pic)),he=st(1,fn(Te*Ic.pic)),pe=!I&&ft&&ft.width===Le&&ft.height===he&&ft.samples===U.edge;I=!1,pe||(ft&&(ft.depthTexture.dispose(),ft.dispose()),ft=new An(Le,he,{type:Vn,samples:U.edge,depthTexture:new _s(Le,he)})),k.getRenderTarget().setSize(st(1,fn(re*U.mirror)),st(1,fn(Te*U.mirror))),Ke.uniforms.a.value=ft.texture,Ke.uniforms.d.value=ft.depthTexture,Ke.uniforms.px.value.set(1/Dt,1/Fn),Ke.uniforms.size.value.set(Dt,Fn),ko(re,Te,U),bt.aspect=Dt/Fn,Yt=bt.aspect>1.15;let He=Yt?10:12*st(1,.6/bt.aspect);Ln=Yt?.6:.66,an=null,bt.clearViewOffset(),cn=He,Ke.uniforms.bs.value=st(.55,gt(1,Fn/He/85)),pe||(Ri=!0),zi=!0}let hi=iv(r,{LAMP:Bm,LAMPS:Fc,lamps:Jr,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[Rn(-14,14),Rn(.3,3.4),Rn(-10,8)],vel:()=>[Rn(.2,.5),Rn(.2,.5),Rn(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[Rn(1,2),Rn(-.06,.04),0,Rn(.7,1.3)]}]}),Nt=0,Un=!1,Oi=Op(r),Kt=Zx(()=>[{x:X.x,z:X.z,y:X.lamp.y,big:7},{x:hn[0],z:hn[1],y:5.5,big:12},...Jn.map(P=>({x:P.x,z:P.z,y:P.y+.2+P.up})),..._e.map(P=>({x:P.x,z:P.z,y:P.y+1.1*P.size,big:7})),...u.filter(([P,U])=>it(P-b.x,U-b.z)<9).map(([P,U])=>({x:P,z:U,y:Xn(P,U)+1,big:9}))]),b={x:Wn[0],z:Wn[1],y:Xn(...Wn),vx:0,vz:0,a:en,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},dt=2,Ri=!0,sA=1,zi=!0,Wc=!1,Xc=null,n1=new _n(0,1,0),Jn=[],Yc=Array.from({length:ee},()=>({w:null,k:0})),rA=(P,U,j,J,re)=>{let Te=j-hn[0],Le=J-hn[1],he=it(Te,Le);he<3.8&&he>.01&&(j=hn[0]+Te/he*3.8,J=hn[1]+Le/he*3.8);for(let[He,Je,Ye,ot,It]of c){let Rt=Je-J,Bt=j-He;Rt>ot&&Rt<It&&un(Bt)<Ye&&(j=He+(Bt<0?-Ye:Ye))}[j,J]=qc(j,J,.15);let pe={id:P,kind:U,x:j,z:J,y:$i(j,J),turn:(j*7.3+J*3.1)%.9,born:re,mark:-9,lit:re<0,up:0};if(U!=="gift"){let He=un(Ge(j*12.9+J*78.2)*437.5)%1,Je=.3;pe.tall=1.5+.45*He,pe.beat=He*6.283,pe.lean=new ii().setFromUnitVectors(n1,new _n($i(j-Je,J)-$i(j+Je,J),2*Je,$i(j,J-Je)-$i(j,J+Je)).normalize())}return Jn.push(pe),zi=!0,pe},i1=P=>{for(let U=Jn.length-1;U>=0;U--)Jn[U].id!=null&&!P.some(j=>j.id===Jn[U].id)&&Jn.splice(U,1);for(let U of P.slice(-ne+1)){if(Jn.some(J=>J.id===U.id))continue;let j=Jn.find(J=>J.id==null&&it(J.x-U.x,J.z-U.z)<.02);j?j.id=U.id:rA(U.id,U.kind,U.x,U.z,U.fresh?dt:-9)}for(let U of Yc)U.w&&!Jn.includes(U.w)&&(U.w=null,U.k=0);zi=!0,t()&&(dt+=2,Sr(.03))},qc=(P,U,j=.25)=>{[P,U]=Vb(P,U);for(let[J,re,Te]of u){let Le=P-J,he=U-re,pe=it(Le,he),He=Te+j;if(pe<He){let Je=pe>1e-4?He/pe:1;P=J+(pe>1e-4?Le:He)*Je,U=re+(pe>1e-4?he:0)*Je}}return[P,U]},Vo=.24,es=fn(Yn.x*2/Vo)+1,oA=fn(Yn.z*2/Vo)+1,Yf=P=>[P%es*Vo-Yn.x,fn(P/es)*Vo-Yn.z],io=(P,U,j=.27)=>un(P)<=Yn.x&&un(U)<=Yn.z&&!u.some(([J,re,Te])=>it(P-J,U-re)<Te+j),wr=Array.from({length:es*oA},(P,U)=>io(...Yf(U)));{let P=new Uint8Array(wr.length),U=[fn((Wn[1]+Yn.z)/Vo)*es+fn((Wn[0]+Yn.x)/Vo)];for(P[U[0]]=1;U.length;){let j=U.pop(),J=j%es;for(let re of[J&&j-1,J<es-1&&j+1,j-es,j+es])re!==!1&&wr[re]&&!P[re]&&(P[re]=1,U.push(re))}P.forEach((j,J)=>{wr[J]=!!j})}let ol=(P,U)=>!u.some(([j,J,re])=>{let Te=U[0]-P[0],Le=U[1]-P[1],he=st(0,gt(1,((j-P[0])*Te+(J-P[1])*Le)/(Te*Te+Le*Le||1)));return it(P[0]+Te*he-j,P[1]+Le*he-J)<re+.27}),aA=(P,U,j)=>{let J=-1,re=1e9;for(let Te=0;Te<wr.length;Te++)if(j(Te)){let[Le,he]=Yf(Te),pe=it(Le-P,he-U);pe<re&&(re=pe,J=Te)}return J},qf=(P,U,j=[b.x,b.z])=>{if(io(P,U,.27)&&ol(j,[P,U]))return[[P,U]];let J=aA(...j,Ye=>wr[Ye]),re=new Float32Array(wr.length).fill(1e9),Te=new Int32Array(wr.length).fill(-1),Le=[[J]];re[J]=0;for(let Ye=0;Ye<Le.length;Ye++)for(let ot of Le[Ye]||[]){if(fn(re[ot]*2)!==Ye)continue;let It=ot%es,Rt=fn(ot/es);for(let Bt=-1;Bt<=1;Bt++)for(let Jt=-1;Jt<=1;Jt++){let xn=It+Bt,ts=Rt+Jt,fi=ts*es+xn;if(xn<0||ts<0||xn>=es||ts>=oA||!wr[fi])continue;let Mn=re[ot]+(Bt&&Jt?1.414:1);Mn<re[fi]-.001&&(re[fi]=Mn,Te[fi]=ot,(Le[fn(Mn*2)]||=[]).push(fi))}}let he=aA(P,U,Ye=>re[Ye]<1e9),pe=[];for(let Ye=he;Ye>=0;Ye=Te[Ye])pe.unshift(Yf(Ye));io(P,U,.27)&&ol(pe.at(-1),[P,U])&&pe.push([P,U]);let He=[],Je=j;for(let Ye=0;Ye<pe.length;){let ot=pe.length-1;for(;ot>Ye&&!ol(Je,pe[ot]);)ot--;He.push(Je=pe[ot]),Ye=ot+1}return He},Kf=(P,U,j=!0)=>{[P,U]=qc(P,U,.45),b.a=xr(b.a+b.spin),b.spin=b.spinV=0,b.run=it(P-b.x,U-b.z)>ti.far,b.path=qf(P,U),b.best=99,b.stuck=b.tries=0,b.drop=Wc,Wc=!1,j&&fs(P,U)<0&&V.rp.value.set(P,U,dt)},lA="lamp",Er=(P,U,j,J,re)=>{for(let Te=0;Te<P;Te++){let Le=wt[on++%wt.length];Le.p.set(U,b.y+.03,j),Le.v.set(J+(Math.random()-.5)*.7,.35+Math.random()*.7,re+(Math.random()-.5)*.7),Le.life=.5+Math.random()*.3}},cA=()=>{let P=Ge(b.a),U=Zt(b.a),j=P>=-.2?1:-1,J=rA(null,lA,b.x+P*.28-U*j*.46,b.z+U*.28+P*j*.46,dt);Xc={x:J.x,z:J.z},be.visit(J.x,J.z,b);for(let re of _e)re!==be&&re.notice(J.x,J.z)},uA=()=>{b.drop&&(lA=b.drop,b.drop=!1,fs(b.x,b.z)<-.1?(b.spinV=b.yaw>=0?1:-1,b.spinT=0,b.spin=0,Er(8,b.x,b.z,b.vx*.6,b.vz*.6)):(b.give=Na,cA()))};function hA(P){let U=fs(b.x,b.z)<-.1;b.ice+=((U?1:0)-b.ice)*gt(1,P*5);let j=0,J=0;if(b.path.length&&!b.spinV&&!b.give&&!b.fall){let[he,pe]=b.path[0],He=he-b.x,Je=pe-b.z,Ye=it(He,Je),ot=b.path.length===1,It=it(b.vx,b.vz);if(Ye<(ot?U?.4:.12:ol([b.x,b.z],b.path[1])?st(U?.8:.3,It*.34):.3)&&(!ot||!U||It<.4))b.path.shift(),b.best=99,b.stuck=0,ot&&uA();else{let Rt=U?b.glide?st(ti.top,It):b.hurry?ti.rush:ti.careful:b.cap+=((b.run?ti.run:ti.walk)-b.cap)*gt(1,P*3.2),Bt=ot?gt(Rt,U?.15+Ye*.5:.16+Ye*1.55):Rt;j=He/Ye*Bt,J=Je/Ye*Bt}if(b.path.length){let Rt=it(b.path[0][0]-b.x,b.path[0][1]-b.z);Rt<b.best-.05?(b.best=Rt,b.stuck=0):(b.stuck+=P)>1.2&&(b.stuck=0,b.best=99,++b.tries>6?(b.path=[],uA()):b.path=qf(...b.path.at(-1)))}oi.all.length&&([j,J]=o1(j,J))}else b.stuck=0;if((!b.path.length||U)&&(b.cap=gt(ti.run,it(b.vx,b.vz))),b.hurry=b.fall?0:st(0,b.hurry-P),b.hurryK+=((U&&b.hurry?1:0)-b.hurryK)*gt(1,P*6),b.glide=U&&(!b.hurry||b.fall>0)&&(b.run||it(b.vx,b.vz)>ti.glide||b.fall>0),U&&!b.fall&&!b.spinV&&!b.give){let he=it(b.vx,b.vz),pe=(!b.wasIce&&he>4?40:0)+st(0,he-2.4)*.1;Math.random()<pe*P&&(b.fall=1e-4,b.glide=!0,Er(14,b.x,b.z,b.vx*.5,b.vz*.5))}if(U&&!b.wasIce&&(b.next=.8+Math.random()*.9),b.skid){let he=b.skid;b.skid+=P,b.skid>ti.skid?b.skid=0:he<.42&&b.skid>=.42&&U&&!b.spinV&&!b.fall&&(b.doom||Math.random()<1/8)&&(b.fall=1e-4,b.glide=!0,b.doom=!1,Er(12,b.x,b.z,b.vx*.5,b.vz*.5));let pe=1+.5*kt(.3,0,b.skid)-.75*kt(.3,.6,b.skid)*kt(1.25,.85,b.skid);b.skid&&!b.glide&&(j*=pe,J*=pe)}else if(U&&!b.fall&&!b.spinV&&!b.give&&b.path.length&&!b.hurry){let he=it(b.vx,b.vz),pe=b.path.at(-1),He=fn(b.ph/en);if(b.next-=he*P,b.next<0&&he>.55&&it(pe[0]-b.x,pe[1]-b.z)>1.4&&(b.glide||He!==Nt)){b.skid=1e-4,b.next=2.8+Math.random()*2.4,b.foot=He%2?1:0,b.glide||(b.vx*=1.4,b.vz*=1.4);let Je=b.foot?1:-1;Er(9,b.x+Ge(b.a)*.3+Zt(b.a)*.09*Je,b.z+Zt(b.a)*.3-Ge(b.a)*.09*Je,b.vx*.9,b.vz*.9)}}if(b.dash=U&&b.hurry&&!b.fall&&it(b.vx,b.vz)>1.3?b.dash+P:0,b.dash>b.nerve&&!b.skid&&!b.spinV&&!b.give&&(b.skid=1e-4,b.doom=!0,b.dash=0,b.nerve=.8+Math.random()*.8,b.foot=fn(b.ph/en)%2?1:0,Er(10,b.x,b.z,b.vx*.8,b.vz*.8)),b.skid||(b.doom=!1),b.skidK=kt(0,.15,b.skid)*kt(.84,.42,b.skid),U&&!b.glide){let he=1-Rc(-P*2.6);b.vx+=(j-b.vx)*he,b.vz+=(J-b.vz)*he}else if(U){let he=j-b.vx,pe=J-b.vz,He=it(he,pe),Je=b.path.length&&!b.spinV&&!b.fall?gt(He,ti.push*P):0;He>1e-4&&(b.vx+=he/He*Je,b.vz+=pe/He*Je);let Ye=Rc(-P*(b.fall?.9:ti.slip));b.vx*=Ye,b.vz*=Ye}else{let he=b.fall?3:5,pe=gt(1,P*15);b.ax+=((j-b.vx)*he-b.ax)*pe,b.az+=((J-b.vz)*he-b.az)*pe,b.vx+=b.ax*P,b.vz+=b.az*P}if(U&&(b.ax=b.az=0),b.wasIce=U,b.dir!=null&&!b.thud&&b.fall>.4){b.thud=!0;let he=b.x+Ge(b.dir)*.3,pe=b.z+Zt(b.dir)*.3;U?Er(18,he,pe,b.vx*.5,b.vz*.5):hi.toss(18,[he,b.y+.1,pe],[0,1,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.075],life:[.5,1.1],fall:2.6,wide:1.5})}if(b.fall&&(b.fall+=P,b.fall>ti.fall&&(b.fall=0,b.dir=null)),b.spinV){b.spinT+=P/1.4;let he=gt(1,b.spinT),pe=1-(1-he)**2.4;b.spin=b.spinV*pe*en*2,he>=1&&(b.a=xr(b.a+b.spin),b.spin=b.spinV=0,b.give=Na,cA())}let re=it(b.vx,b.vz),Te=b.a;{let he=re>.08&&!b.spinV&&!b.fall?xr(Lc(b.vx,b.vz)-b.a)*(U?1.7:6.5):0;b.turn+=(he-b.turn)*gt(1,P*14),b.a+=b.turn*P}b.yaw+=(xr(b.a-Te)/st(P,1e-4)-b.yaw)*gt(1,P*4),b.x+=b.vx*P,b.z+=b.vz*P;{let[he,pe]=qc(b.x,b.z);if(b.tries<2)for(let He of _e){let Je=he-He.x,Ye=pe-He.z,ot=it(Je,Ye),It=.2+.42*He.size;ot<It&&ot>.01&&(he=He.x+Je/ot*It,pe=He.z+Ye/ot*It)}if(oi.all.length&&!(b.fall&&b.fall<.3)){let He=r1(he,pe,P);He?[he,pe]=He:(he=b.x,pe=b.z)}{let He=he-b.x,Je=pe-b.z,Ye=it(He,Je);if(Ye>1e-6){let ot=gt(0,(b.vx*He+b.vz*Je)/Ye);b.vx-=ot*He/Ye,b.vz-=ot*Je/Ye}}b.x=he,b.z=pe}b.y+=($i(b.x,b.z)-b.y)*gt(1,P*14),b.runK+=((b.ice<.5&&!b.fall?kt(2.7,4.2,re):0)-b.runK)*gt(1,P*4);let Le=(1-b.ice)*gt(1,re/.5)*(b.fall?0:1);b.careK+=((b.ice>.5&&!b.glide&&re>.06?1:0)-b.careK)*gt(1,P*5),b.ph+=P*en*2*re*(b.fall?0:b.ice<.5?1/(1.4+1.2*b.runK):b.careK/(.62+.5*b.hurryK))*(1-b.skidK),b.give=st(0,b.give-P);{Kt.step(P,dt,b,re<.08&&!b.spinV&&!b.give&&!b.fall&&!b.skid,gt(1,re/ti.walk));let he=fn(b.ph/en),pe=b.a+b.spin;if(he!==Nt&&b.careK>.5&&(Nt=he,Er(2,b.x,b.z,0,0)),he!==Nt&&(Nt=he,Le>.3)){let Je=he%2?1:-1,Ye=b.x+Zt(pe)*.1*Je,ot=b.z-Ge(pe)*.1*Je;Z(Ye,ot,pe),hi.toss(3,[Ye,b.y+.04,ot],[-b.vx*.2,.5,-b.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let He=Kt.breath<-.2;if(He!==Un&&(Un=He,He&&Kt.calm>.5)){let Je=pe+Kt.yaw;hi.toss(3,[b.x+Ge(Je)*.24,b.y+1.5,b.z+Zt(Je)*.24],[Ge(Je)*.32,.1,Zt(Je)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}b.ice>.5&&re>.7&&Math.random()<P*6*re&&Er(1,b.x,b.z,b.vx*.5,b.vz*.5);for(let he of _e)he.step(P,dt,b,Z);it(X.x-Vt.x,X.z-Vt.z)<14&&X.sparks(P,hi.toss);for(let he of C)it(he.x-Vt.x,he.z-Vt.z)<13&&Math.random()<P*2.2&&hi.toss(1,he.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});tt||(Xe=st(0,Xe-P/(Tt?1.6:8))),pA(),le.top.updateWorldMatrix(!0,!1),fA.copy(le.top.matrixWorld).invert(),le.top.localToWorld(rt[0].copy(s1));for(let he=1;he<Ve;he++){let pe=rt[he],He=he/8;pe.x+=P*(.4+.3*Ge(dt*1.7+he*.5))*He,pe.y+=P*(-2.3+.5*Ge(dt*2.6-he*.9)+gt(.6,re*.45))*He,pe.z+=P*.25*Ge(dt*2.1-he*.7)*He;for(let Je=0;Je<2;Je++){pe.applyMatrix4(fA);let Ye=it(pe.x,pe.z)||1,ot=pe.y>1.2?.15:.21+.1*kt(1.1,.5,pe.y);Ye<ot&&(pe.x*=ot/Ye,pe.z*=ot/Ye),pe.applyMatrix4(le.top.matrixWorld),O.copy(pe).sub(rt[he-1]),pe.copy(rt[he-1]).addScaledVector(O,.085/(O.length()||1)),b.dir!=null&&(pe.y=st(pe.y,b.y+.05))}}for(let he of wt)he.life>0&&(he.life-=P,he.v.y-=3.2*P,he.p.addScaledVector(he.v,P),he.p.y<b.y+.01&&(he.life=0))}let s1=new _n(0,1.29,-.115),fA=new ht,ri={x:Wn[0],z:Wn[1]},Vt={x:Wn[0],z:Wn[1]},Xt={px:0,pz:0,zoom:1},Jf=Rx(.34,1.2);function dA(P,U,j){let J=U.fall&&U.dir!=null?U.fall:0,re=J?xr(U.dir-U.a):0,Te=J?gt(1,J/.42)**2*(1-.058*Ge(gt(1,st(0,J-.42)/.3)*en))*(1-kt(1.5,2.35,J)):0,Le=-Zt(re),he=Ge(re),pe=st(0,Le),He=st(0,-Le),Je=J?kt(1.35,2.1,J)*(1-kt(2.45,3.3,J)):0,Ye=Te*Ge(J*13)*kt(1.5,.5,J),ot=it(U.vx,U.vz),It=J?0:U.fall,Rt=U.ice*(1-Te),Bt=U.runK,Jt=gt(1,ot/.5)*(1-Rt)*(U.fall?0:1),xn=Ge(U.ph)*Jt,ts=U.spinV?Ge(gt(1,U.spinT)*en)**.5:0,fi=P.root,Mn=lx(U.give),Nn=j.breath*j.calm,Ot=It?kt(.08,.5,It)*(1-kt(ti.fall-1.1,ti.fall-.15,It)):0,so=It?Ge(gt(1,It/.55)*en):0,ge=It?Ge(kt(ti.fall-1.4,ti.fall-.1,It)*en):0,Pt=Rt*(1-Ot)*(Ge(dt*3.1)*.55+Ge(dt*5.3)*.3)*gt(1,.25+ot/1.6+.5*U.careK),dn=Bt*Jt*(.035*un(Zt(U.ph))-.045)+U.careK*(.012*un(Zt(U.ph))-.05),kn=U.skid,tr=U.skidK*(1-Ot),Mr=U.foot?1:-1,br=1-Ot,Tr=kt(0,.18,kn)*kt(.7,.36,kn)*br,ro=kt(.56,.84,kn)*kt(1.28,.92,kn)*br,ki=kt(0,.12,kn)*kt(ti.skid,.9,kn)*br,Qo=ki*Ge(kn*8.5)*Mr,Ts=U.hurryK*U.careK*(1-U.skidK)*br;P.slide.k=tr,P.slide.at[U.foot]=[.44,.035+.09*kt(0,.2,kn)*kt(.62,.3,kn),-.42,.1*Mr],P.slide.at[1-U.foot]=[-.15,0,.3,-.08*Mr],fi.position.set(U.x,U.y,U.z),fi.rotation.set((.06+.14*Bt)*Jt*gt(1,ot/1.5)-.04*Rt*gt(1,ot)*(1-Ot)-.35*so-.1*Tr+.05*ro,U.a+U.spin,.05*Pt+.12*so*Ge(It*9)+.13*Qo),P.pelvis(-.06*Rt*(1-Ot)-.015*Jt+dn+Nn*.004-(rv-.14)*Ot-.085*tr-.03*ro,.1*Ot-.05*tr,.02*Jt+.03*Bt*Jt+.04*Rt*(1-Ot)+.01*Mn-Nn*.008-.58*Ot+.75*ge-.26*Tr+.16*ro+.04*Ts,j.yaw*.2*j.calm-.3*Mr*tr,.018*j.sway+.03*Pt+.1*Qo);let id=U.careK*(1-Ot),EA=Ge(U.ph),Jc=Jt*(.13+.13*Bt+(.05+.03*Bt)*Zt(U.ph*2-.5))+Rt*(1-Ot)*(.17+.045*Ge(dt*1.9))+.045*id*Zt(U.ph*2)+.26*Mn+.025*Nn+.045*j.calm*Ge(dt*.37)+.22*Ot-.12*ge-.24*Tr+.22*ro+.1*Ts,u1=-(.14+.08*Bt)*xn-.1*id*EA+j.yaw*.16*j.calm+.16*Mr*tr,SA=.055*xn-.08*j.sway-.06*Pt-.14*Qo;if(P.bend(Jc,u1,SA),P.body.scale.set(1+.012*Nn,1+.009*Nn,1+.026*Nn),Ot>.02||ge>.02){let pn=.52*Ot*(1-.6*ge);P.foot(0,Wa(.12,pn-.03,st(Ot,ge)),0,-.35*Ot,-.12*Ot),P.foot(1,Wa(-.12,pn+.06,st(Ot,ge)),0,-.35*Ot,.12*Ot)}else if(Rt<.5)P.gait(U.ph,1.4+1.2*Bt,.15+.85*Bt,Jt/st(.5,1-Rt));else if(U.careK>.05&&!U.spinV)P.gait(U.ph,.62+.5*U.hurryK,.3*U.hurryK,U.careK);else{let pn=U.spinV?0:.25+.75*gt(1,ot/.9);P.foot(0,.13*pn,0,0,-.09),P.foot(1,-.13*pn,0,0,.09)}if(Te>.01||Je>.01){let pn=Te,nr=pn*pe,cl=.14*pn*(1-pe);P.pelvis(-.34*Je*(1-pn)-(rv-.15)*nr-.2*pn*(1-pe),-.06*Je,.5*Je-.42*nr),P.foot(0,.1*Je+pn*(.5*pe-.16*He+.06*Ye),cl*.55+.05*pn*un(Ye),-.35*nr,-.1-.14*pn),P.foot(1,-.12*Je+pn*(.56*pe-.05*He-.06*Ye),cl*.3,-.35*nr,.1+.14*pn)}let h1=.38+.55*Bt,ll=so*(1-Ot);if(P.arm[0].rotation.set(-.7*Jc+h1*xn-2*ll+.85*Ot-1.1*ge-ki*(1.25+1.05*Ge(kn*12.5))+.7*Ts*Ge(U.ph),0,-.09-.7*Rt*(1-Ot)-.75*ts-.022*Nn+.12*Pt-.5*ll-.25*Ot-.75*ki),P.elbow[0].rotation.x=-.25-.2*un(xn)-.25*Rt*(1-Ot)-.9*Bt*Jt+.2*Ot+.3*ki,P.arm[1].rotation.set(-.04-.85*Jc-.12*xn-.38*Mn-1.4*ll+.7*Ot-.6*ge-ki*(.95-.8*Ge(kn*12.5))-.35*Ts*Ge(U.ph),0,.13+.35*Rt*(1-Ot)+.6*ts+.022*Nn-.08*Pt+.45*ll+.3*Ot+.8*ki),P.elbow[1].rotation.x=-.96+.4*Mn+.45*ts+.5*ll+.3*Ot+.6*ki,P.hang(.12*xn+.1*gt(1,ot/2)+Ge(dt*2)*.05+.4*so*Ge(It*11)+.45*ki*Ge(kn*11),-.22*ts+.1*Pt+.25*Qo),P.head.rotation.x=.04-.6*Jc+.14*Mn+j.pitch-.02*Nn+.25*Ot-.2*so+.16*Tr-.2*ro,P.head.rotation.y=j.yaw*(1-.36*j.calm)*(1-Ot)+(.12+.07*Bt)*xn+.08*id*EA,P.head.rotation.z=-.6*SA,J){let pn=Te,nr=st(pn,.8*Ge(gt(1,J/.4)*en));P.bend(.55*Je+(.16*pe-.12*He)*pn,0,-.22*he*pn),P.arm[0].rotation.set(-nr*(2.3*He+.5*pe+.9*un(he))-.8*Je,0,-.1-nr*(.35+1.05*pe+.5*un(he))+.15*Ye),P.elbow[0].rotation.x=-.25-.3*He*pn-.3*Je,P.arm[1].rotation.set(-nr*(2.2*He+.7*pe+.9*un(he))-.6*Je,0,.13+nr*(.35+.95*pe+.5*un(he))-.15*Ye),P.elbow[1].rotation.x=-.6+.3*pn,P.head.rotation.set(.1+(.3*pe-.45*He)*pn+.1*Je,0,-.2*he*pn),fi.quaternion.premultiply(T.setFromAxisAngle(O.set(Zt(U.dir),0,-Ge(U.dir)),pn*(1.52-1.36*pe)));let cl=.38*pn*(1-pe);fi.position.x-=Ge(U.dir)*cl,fi.position.z-=Zt(U.dir)*cl,fi.position.y+=(.06*un(he)+.05*He)*pn*(1-pe),P.hang(.3*Ye,0)}}let pA=()=>dA(le,b,Kt),oi=Ax({scene:r,paint:Ut,glow:ie,owns:Of.slice(10),tag:12,pose:dA,surface:$i,field:Yn,icy:(P,U)=>fs(P,U)<-.1,MOVE:ti}),mA=-1;function Sr(P){hi.draw(dt,Vt.x),Oi(),r.background.copy(En.sky),r.fog.color.copy(En.fog),V.rch.value=Hs.value,pA(),un(En.hour-mA)>.03&&(mA=En.hour,zi=!0);let U=En.n,j=le.root,J=it(b.vx,b.vz),re=new Ei(rt);for(let ge=0;ge<Fe;ge++){let Pt=ge/(Fe-1);re.getPoint(Pt,O),at.setMatrixAt(ge,D.makeScale(.04+.012*Pt,.045,.04+.012*Pt).setPosition(O))}at.instanceMatrix.needsUpdate=!0,j.updateMatrixWorld(!0),le.lantern.localToWorld(O.set(0,-.212,0));let Te=1+.07*Ge(dt*7.3)+.05*Ge(dt*11.9);we.position.copy(O),we.scale.setScalar(1.3*Te*(1+.55*U)),Jr.value[0].set(O.x,O.y,O.z,.5*Te*(1+.5*U));let Le=gt(1,J/.6);Qe.visible=!b.fall,Qe.position.set(b.x,b.y+.012,b.z),Qe.rotation.y=b.a+b.spin,Qe.scale.set(.62,1,.5+.3*Le),Qe.material.uniforms.k.value=(.3+.3*b.ice)*(1-.4*U);let he={lamp:0,gift:0},pe=0,He=t();Jn.forEach((ge,Pt)=>{ge.lit||(ge.lit=!0,zi=!0,hi.toss(ge.kind==="gift"?14:26,[ge.x,ge.y+.3,ge.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let dn=dt-ge.born,kn=dn>1.6?1:kt(0,.55,dn)*(1+.16*Ge(gt(1,dn/1.6)*en)),tr=dt-ge.mark,Mr=tr<3.2?Ge(tr/3.2*en)*(.75+.25*Zt(tr*7)):0;dn<4.4&&(zi=!0);let br=0,Tr=0;if(ge.tall){let Ts=He?1:kt(.5,4.2,dn);ge.up=Ts*(ge.tall+(He?0:.07*Ge(dt*.9+ge.beat))),He||(br=Ts*.05*Ge(dt*.55+ge.beat*2),Tr=Ts*.06*Ge(dt*.8+ge.beat*3))}let ro=ge.kind==="gift"?.55:1,ki=dn>=0&&dn<3?ro*kt(.12,.5,dn)*kt(2.8,.6,dn):0;if(ki>pe){pe=ki;let Ts=gt(1,st(0,dn-.12)/2.4);bm.value.set(ge.x,ge.y+.3,ge.z,5.2*(1-(1-Ts)**2.2)),Nf.value=1.15*ki}ge.glow=kn*(1+1.1*ki)*(1+.9*Mr)*(1+.06*Ge(dt*2.7+ge.z*3)),ve[ge.kind].set(he[ge.kind]++,D.compose(O.set(ge.x+br,ge.y-.012+ge.up,ge.z),T.setFromEuler(w.set(Tr,ge.turn,-Tr*.7)),R.setScalar(1.18*kn+.001)));let Qo=(ge.kind==="gift"?.52:.62)*(1+.75*U)*gt(ge.glow,2);D.makeScale(Qo,1,1).setPosition(ge.x+br,ge.y+.25+ge.up,ge.z),D.elements[5]=(ge.kind==="gift"?.6:.8)+.5*Mr,fe.setMatrixAt(Pt,D),ge.tall&&ce.setMatrixAt(he.lamp-1,D.compose(O.set(ge.x,ge.y+.02,ge.z),ge.lean,R.set(1.15,st(.001,.34*(.45+.75*U)*gt(ge.glow,1.8)*gt(1,ge.up)),1.15)))}),ce.count=he.lamp,ce.visible=he.lamp>0,ce.instanceMatrix.needsUpdate=!0,pe||(Nf.value=0),V.wk.value=Nf.value;for(let ge in ve)ve[ge].done(he[ge]);fe.count=Jn.length,fe.visible=Jn.length>0,fe.instanceMatrix.needsUpdate=!0;for(let ge of _e)ge.root.visible=it(ge.x-Vt.x,ge.z-Vt.z)<9+cn/Xt.zoom*(.6+.5*bt.aspect)||lt||Xe>0,ge.draw(dt,U);oi.all.length&&oi.draw(dt,U,ge=>it(ge.x-Vt.x,ge.z-Vt.z)<9+cn/Xt.zoom*(.6+.5*bt.aspect)||lt||Xe>0);for(let ge=1;ge<Fc;ge++)Jr.value[ge].w=0;let Je=ge=>it(ge.x-Vt.x,ge.z-Vt.z)-(Yc.some(Pt=>Pt.w===ge)?1:0),Ye=[...Jn].sort((ge,Pt)=>Je(ge)-Je(Pt)).slice(0,ee),ot=Ye.filter(ge=>!Yc.some(Pt=>Pt.w===ge)),It=P?gt(1,P*1.6):1;Yc.forEach((ge,Pt)=>{ge.w&&!Ye.includes(ge.w)?(ge.k=st(0,ge.k-It),ge.k||(ge.w=null)):ge.w&&(ge.k=gt(1,ge.k+It)),!ge.w&&ot.length&&(ge.w=ot.shift(),ge.k=ge.w.born<0&&!Ri&&P?0:1);let dn=Jr.value[Pt+1];ge.w?dn.set(ge.w.x,ge.w.y+.3+ge.w.up*.5,ge.w.z,st(1e-4,(ge.w.kind==="gift"?.3:.4)*(1+.9*U)*ge.k*ge.w.glow)):dn.set(0,-9,0,1e-4)}),q.forEach((ge,Pt)=>{let dn=((ge[1]-dt*ge[4]*.7)%11+11)%11;ln.setMatrixAt(Pt,D.makeScale(ge[3],ge[3],ge[3]).setPosition(Vt.x+ge[0]+Ge(dt*.5+ge[5])*.4,b.y+dn,Vt.z+ge[2]+Ge(dt*.37+ge[5]*2)*.3))}),ln.instanceMatrix.needsUpdate=!0,wt.forEach((ge,Pt)=>{let dn=ge.life>0?.02*gt(1,ge.life*3):0;Re.setMatrixAt(Pt,D.makeScale(dn,dn,dn).setPosition(ge.p))}),Re.instanceMatrix.needsUpdate=!0;let Rt=Ri?1:1-Rc(-P*1.5),Bt=b.path.at(-1),Jt=0,xn=0;if(Bt){Jt=Bt[0]-b.x,xn=Bt[1]-b.z;let ge=it(Jt,xn),Pt=gt(1,3/st(ge,1e-4))*.35;Jt*=Pt,xn*=Pt}ri.x+=(b.x+Jt-ri.x)*Rt,ri.z+=(b.z+xn-ri.z)*Rt;let ts=-.06+Ge(dt*.17)*.06,fi=Ln+Ge(dt*.13)*.02;if(nt){let ge=Ri||!P?1:1-Rc(-P*2.6);Xt.px+=(nt.x-ri.x-Xt.px)*ge,Xt.pz+=(nt.z-ri.z-Xt.pz)*ge}Vt.x=ri.x+Xt.px,Vt.z=ri.z+Xt.pz;let Mn=cn/Xt.zoom,Nn=lt?1:kt(0,1,Xe);if(Nn>0){let ge=lt?ke(.5,-.5):ke(Yt?.62:.66,Yt?-.55:-.42);Vt.x=Wa(Vt.x,ge.x,Nn),Vt.z=Wa(Vt.z,ge.z,Nn),Mn=Mn*(ge.size/Mn)**Nn}Ke.uniforms.bs.value=st(.55,gt(1,Fn/Mn/85)),Jf(bt,{me:b,x:Vt.x,y:$i(Vt.x,Vt.z)+.4,z:Vt.z-1.4,yaw:ts,pitch:fi,high:Mn,shift:an,dt:P,fresh:Ri,pan:[Xt.px,Xt.pz],free:1-Nn}),o.target.position.set(Vt.x,0,Vt.z),o.position.set(Vt.x,0,Vt.z).add(En.sun),o.target.updateMatrixWorld(),Ke.uniforms.f.value=Wa(bt.position.distanceTo(j.position),33,kt(1,4,it(Xt.px,Xt.pz))),V.t.value=dt,_.value=dt,Jr.value[ee+1].set(hn[0],Xn(...hn)+2.4,hn[1]+3.2,2.2+.2*Ge(dt*2.1)+.14*Ge(dt*3.7)),X.draw(dt,U);{let ge=ae.map(Pt=>[it(Pt.x-Vt.x,Pt.z-Vt.z),Pt]).sort((Pt,dn)=>Pt[0]-dn[0]);for(let Pt=0;Pt<2;Pt++){let[dn,kn]=ge[Pt];Jr.value[ee+2+Pt].set(kn.lamp.x,kn.lamp.y,kn.lamp.z,(kn===X?1.5*X.power:1.5)*(1+.5*U)*kt(15,9,dn)*(Pt?kt(0,2.5,ge[2][0]-dn):1)*(1+.04*Ge(dt*3.3+Pt*2))+1e-4)}}Kc=!Kc,k.onBeforeRender=Ri||Kc||!P?l1:()=>{},sA=J>.015||b.spinV||b.give||b.fall||b.skid||oi.busy||_e.some(ge=>ge.busy&&it(ge.x-Vt.x,ge.z-Vt.z)<14),zi||=sA;let Ot=Ri||!P||zi&&(ov[zn].shade<2||!Kc);i.shadowMap.needsUpdate=Ot,Ot&&(zi=!1);let so=Ri;Ri=!1,Av.value.copy(j.matrixWorld).invert(),i.setRenderTarget(ft),i.render(r,bt),ue(P,so)}let AA=null,gA=performance.now()+2500;function xA(P,U,j){let J=Ge(U),re=Zt(U);b.fall=1e-4,b.dir=U,b.skid=0,b.doom=!1,b.vx=J*1.035,b.vz=re*1.035,b.ax=b.az=0,b.cap=0,b.thud=!1,gA=performance.now()+oi.CALM*1e3,zi=!0,oi.knock(P,xr(U+en),j),hi.toss(12,[(b.x+P.x)/2,b.y+.9,(b.z+P.z)/2],[0,.6,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.06],life:[.4,.8],fall:2.4,wide:1.1})}let Zf=()=>!self.writing?.()&&!b.fall&&!b.spinV&&!b.give&&performance.now()>gA;function r1(P,U,j){for(let J of oi.all)for(let[re,Te]of oi.body(J)){let Le=P-re,he=U-Te,pe=it(Le,he);if(!(pe>Mi+.06)){if(pe<.01&&(Le=.01,he=0,pe=.01),Le/=pe,he/=pe,(J.vx-b.vx)*Le+(J.vz-b.vz)*he>.4&&oi.ready(J)&&Zf())return b.x=P,b.z=U,xA(J,Lc(Le,he)),AA?.(J.id),null;if(pe<Mi){let He=gt(Mi-pe,(it(b.vx,b.vz)+.9)*j);P+=Le*He,U+=he*He}}}return qc(P,U)}function o1(P,U){let j=it(P,U);if(j<.01)return[P,U];let J=P/j,re=U/j;for(let Te of oi.all)for(let[Le,he]of oi.body(Te)){let pe=Le-b.x,He=he-b.z,Je=it(pe,He),Ye=pe*J+He*re,ot=pe*re-He*J;if(Je>1.5||Ye<0||un(ot)>Mi+.1||oi.ready(Te)&&Zf())continue;let It=b.path.at(-1);if(Je<Mi+.12&&b.path.length===1&&it(It[0]-Le,It[1]-he)<Mi)return b.path=[[b.x,b.z]],[0,0];let Rt=ot>.2?-1:1,Bt=kt(1.5,.75,Je);return[(J*(1-Bt)+re*Rt*Bt)*j,(re*(1-Bt)-J*Rt*Bt)*j]}return[P,U]}function a1(P){let U=st(1,Math.round(P/.0167));for(let j=0;j<U;j++)dt+=P/U,hA(P/U);oi.all.length&&oi.step(P,b),Sr(P)}let Kc=!1,l1=k.onBeforeRender;Ni(),Kf(5.1,6.5,!1),b.path.push([2.7,2.3]);let jf=new mo,$f=new xe,ed=()=>{for(let P=0;P<1200&&(b.path.length||b.spinV||b.give||b.fall||b.skid);P++)dt+=.0167,hA(.0167);dt+=2,Ri=!0,Sr(.03)},al=[],c1=P=>{let U=e.getBoundingClientRect();$f.set((P.clientX-U.left)/U.width*2-1,1-(P.clientY-U.top)/U.height*2);let j=vA(P.clientX-U.left,P.clientY-U.top,U);if(j){if(b.fall)al.length=0;else{for(al.push(dt);al[0]<dt-2.2;)al.shift();al.length>2&&(b.hurry=2)}yA(),Kf(...j),t()&&ed()}},vA=(P,U,j=e.getBoundingClientRect())=>{$f.set(P/j.width*2-1,1-U/j.height*2),jf.setFromCamera($f,bt);let J=jf.ray.origin,re=jf.ray.direction;if(re.y>-.001)return null;let Te=-J.y/re.y;for(let Le=0;Le<4;Le++)Te=($i(J.x+re.x*Te,J.z+re.z*Te)-J.y)/re.y;return Te>0?[J.x+re.x*Te,J.z+re.z*Te]:null},yA=()=>{nt=null,Tt=!0,ri.x+=Xt.px,ri.z+=Xt.pz,Jf.move(Xt.px,Xt.pz),Xt.px=Xt.pz=0},_A=()=>{let P=ri.x+Xt.px,U=ri.z+Xt.pz,j=Yn.x+2,J=Yn.z+3;Xt.px+=st(-j,gt(j,P))-P,Xt.pz+=st(-J,gt(J,U))-U,zi=!0,t()&&Sr(.03)},td=new _n,nd=new _n,wA={show(P,U){Tt=!0,nt={x:P,z:U+.6},t()&&(zi=!0,Sr(.03))},pan(P,U){nt=null,Tt=!0,td.setFromMatrixColumn(bt.matrixWorld,0).setY(0).normalize(),nd.setFromMatrixColumn(bt.matrixWorld,1).setY(0).normalize();let j=cn/Xt.zoom/st(1,Fn),J=1/st(.34,bt.matrixWorld.elements[9]);Xt.px+=-td.x*P*j+nd.x*U*j*J,Xt.pz+=-td.z*P*j+nd.z*U*j*J,_A()},zoom(P,U,j){nt=null,Tt=!0;let J=e.getBoundingClientRect(),re=U==null?null:vA(U-J.left,j-J.top,J),Te=Xt.zoom;Xt.zoom=st(.55,gt(2.6,Te*P));let Le=Xt.zoom/Te;if(Le!==1){if(re){let he=ri.x+Xt.px,pe=ri.z+Xt.pz;Xt.px+=re[0]+(he-re[0])/Le-he,Xt.pz+=re[1]+(pe-re[1])/Le-pe}_A()}},get zoomed(){return Xt.zoom}};return{ear:{get kind(){return b.ice>.5?"ice":"dry"},get x(){return(b.x-ri.x)/4},get speed(){return it(b.vx,b.vz)},get push(){return b.careK},get spin(){return!!b.spinV||b.skidK>.5},step:()=>fn(b.ph/en),river:0,wind:.75,get fire(){let P=it(b.x-X.x,b.z-X.z);return kt(9,1.2,P)**1.6},get fireX(){return(X.x-b.x)/5}},gaze:Kt,prepare:async()=>{let P=new Bi;for(let re of[Ee,Ke,tl,We,Et,wn,el,Oo,zo])P.add(new Ht(B.geometry,re));i.setRenderTarget(ft);let U=i.compileAsync(r,bt),j=i.compileAsync(P,z);i.setRenderTarget(null);let J=i.compileAsync(new Bi().add(new Ht(B.geometry,nl)),z);await Promise.all([U,j,J]).catch(()=>{})},colorAt:je,deer:be,herd:_e,get picture(){return ft},advance:a1,draw:Sr,settle:ed,resize:Ni,sleep:()=>{I=!0;for(let P of[Se,ye,Be,Ue,de,me,Ae,Ie,Ze,Q])P.setSize(1,1);ft.dispose(),ft.depthTexture.dispose(),k.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:c1,key:P=>{let U={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[P.key];U&&(P.preventDefault(),[U[0],U[1]]=Bx(U),yA(),Kf(b.x+U[0]*3,b.z+U[1]*3),t()&&ed())},cam:wA,scene:r,camera:bt,me:b,wishes:Jn,show:i1,mark(P){let U=Jn.find(j=>j.id===P);U&&(U.mark=dt,wA.show(U.x,U.z))},take(){let P=Xc;return Xc=null,P},cancel(){b.drop=Wc=!1,Xc=null},undo(){for(let P=Jn.length-1;P>=0;P--)Jn[P].id==null&&Jn.splice(P,1);zi=!0},photo(P){lt=!0;try{Ni(),Sr(0),P(e)}finally{lt=null,Ni(),Sr(0)}},free:(P,U)=>io(...U)&&ol(P,U),way:(P,U)=>{if(!io(...U)||fs(...U)<.5)return null;let j=qf(...U,P),J=P;for(let re of j){let Te=Math.ceil(it(re[0]-J[0],re[1]-J[1])/.3);for(let Le=1;Le<=Te;Le++)if(fs(J[0]+(re[0]-J[0])*Le/Te,J[1]+(re[1]-J[1])*Le/Te)<.3)return null;J=re}return j.length&&it(J[0]-U[0],J[1]-U[1])<.3?j:null},crown:P=>(le.head.getWorldPosition(P),P.y+=.39,P),guests:oi,here:()=>({x:b.x,z:b.z,a:xr(b.a+b.spin),vx:b.vx,vz:b.vz,f:b.fall?3:b.spinV?4:b.skid?1+b.foot:b.give?5:0,d:b.fall?b.dir:null}),set onBump(P){AA=P},bumped(P,U,j){let J=oi.all.find(re=>re.id===P);if(J){if(b.dir!=null&&b.fall&&b.fall<.5){j&&U!=null&&J.fall&&(b.dir=xr(U+en),J.dir=U);return}Zf()&&it(J.x-b.x,J.z-b.z)<3.5&&xA(J,U!=null?xr(U+en):Lc(b.x-J.x,b.z-J.z),!0)}},scatter(){for(let U=0;U<40;U++){let j=Wn[0]+(Math.random()*2-1)*2.4,J=Wn[1]+(Math.random()*2-1)*1;if(io(j,J)){ri.x=Vt.x=b.x=j,ri.z=Vt.z=b.z=J,b.y=$i(j,J),Jf.move(j-Wn[0],J-Wn[1]),Ri=!0;break}}let P=b.path.at(-1);if(P)for(let U=0;U<20;U++){let j=P[0]+(Math.random()*2-1)*1.6,J=P[1]+(Math.random()*2-1)*.9;if(io(j,J)){b.path[b.path.length-1]=[j,J];break}}},height:$i,field:Yn,set drop(P){Wc=P},set shut(P){tt=P},stale:()=>Kn().join()!==no.join(),set out(P){K=P}}}var Ge,Zt,un,gt,st,en,it,Rc,fn,hv,Lc,_n,Yn,ti,rv,Wa,Wn,hn,Bc,Em,zb,Zr,Fo,Pc,Ic,ov,Ks,qs,jt,kt,xr,gn,kb,fv,Hb,dv,fs,Gb,Rm,Xn,$i,Vb,Xa,Fc,Bm,bm,Nf,pv,Jr,Tm,mv,Im,Av,Of,gv,Sm,Uf,Wb,lv,Mm,$b,vv=vn(()=>{si();Ix();lm();Oa();pc();Jp();Ac();fm();Wx();Yx();Jx();La();jx();nv();sv();am();Df();({sin:Ge,cos:Zt,abs:un,min:gt,max:st,PI:en,hypot:it,exp:Rc,floor:fn,sqrt:hv,atan2:Lc}=Math),_n=H,Yn={x:15.6,z:10.2},ti={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},rv=.7577,Wa=(i,e,t)=>i+(e-i)*t,Wn=[5.7,9.2],hn=[-6,-4.7],Bc=1.7,Em=[-8.7,3.3],zb=9,Zr="#ece6f4",Fo=1,Pc={look:.4,power:.165,period:4,stroke:.1},Ic={dpr:2,pic:.72},ov=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],Ks=7,qs=()=>(Ks=Ks*16807%2147483647,Ks/2147483647),jt=(i,e)=>i+(e-i)*qs(),kt=(i,e,t)=>(t=gt(1,st(0,(t-i)/(e-i))),t*t*(3-2*t)),xr=i=>Lc(Ge(i),Zt(i)),gn={x:3.82,z:2.74,c:Zt(.94),s:Ge(.94)},kb=(i,e)=>[(i-gn.x)*gn.c-(e-gn.z)*gn.s,(i-gn.x)*gn.s+(e-gn.z)*gn.c],fv=i=>-.2+.75*Ge(i*.32+.6)+.3*Ge(i*.8+1.3),Hb=i=>.75*.32*Zt(i*.32+.6)+.3*.8*Zt(i*.8+1.3),dv=i=>2.6+.3*Ge(i*.5+2),fs=(i,e)=>{let[t,n]=kb(i,e);return(un(n-fv(t))-dv(t))/hv(1+Hb(t)**2)},Gb=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${gn.x},${gn.z});vec2 p=vec2(w.x*${gn.c.toFixed(5)}-w.y*${gn.s.toFixed(5)},w.x*${gn.s.toFixed(5)}+w.y*${gn.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,Rm=(i,e)=>Ge(i*1.1+e*.7)*.5+Ge(i*.43-e*1.3+2)*.6+Ge(i*2.3+e*2.1)*.18,Xn=(i,e)=>{let t=fs(i,e),n=kt(.3,1.6,t),s=st(un(i)/Yn.x,un(e)/Yn.z),r=kt(-13,-23,e);return-.5+kt(0,.22,t)*.6+n*(.14+.1*Rm(i*1.6,e*1.6))+kt(1.5,5,t)*(.12+.1*Ge(i*.5+e*.4))+kt(1,1.8,s)*(1.6+1.4*r)*kt(.2,4.5,t)},$i=(i,e)=>st(0,Xn(i,e)),Vb=(i,e)=>[st(-Yn.x,gt(Yn.x,i)),st(-Yn.z,gt(Yn.z,e))],Xa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Fc=zb+3,Bm=`uniform vec4 lp[${Fc}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${Fc};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,bm={value:new Ct(0,-9,0,0)},Nf={value:0},pv=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,Jr={value:Array.from({length:Fc},()=>new Ct(0,-9,0,0))},Tm="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",mv={value:1.3*Pc.look},Im={value:null},Av={value:new ht},Of=Array.from({length:10+em},()=>({value:new ht})),gv=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;Sm={};Uf=new St(1,32,22),Wb=(i,e)=>new qi(i,e,8,20);lv={green:"#4a4f98",snow:"#a9a3dc"};Mm=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];$b="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Xa+Bm+gv+Gb+pv+`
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
 gl_FragColor=vec4(col,1.);}`});var _v={};Wo(_v,{start:()=>rT});function rT(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:l}={}){let c=new cf({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});c.shadowMap.enabled=!0,c.shadowMap.type=Ao,c.shadowMap.autoUpdate=!1,Wp(c);let u=matchMedia("(prefers-reduced-motion: reduce)"),h=()=>u.matches&&!n,f={},d={},p=t,v=null,A=!n&&matchMedia("(pointer: coarse)").matches?sm.coarse:sm.fine,g=i.clientWidth,x=i.clientHeight,E=0,S=0,C=0,_=t,m=wx(A),y=new $t({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new xe},fbt:Ss},vertexShader:dc,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+Mo+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),D=new Ht(new Tn(2,2),y),w=new Bi().add(D),T=new Zi;D.frustumCulled=!1;let M=()=>{let ee=c.getDrawingBufferSize(new xe);return new An(ee.x,ee.y,{depthBuffer:!1})},R=()=>new Promise(ee=>setTimeout(ee,60)),N=()=>{let ee=performance.now();return async()=>{let ve=_!==p;performance.now()-ee<(ve?30:5)||(await new Promise(fe=>setTimeout(fe,ve?0:24)),ee=performance.now())}};async function O(ee){let ve=[],fe=new An(16,16,{type:Vn,samples:4});ee.scene.traverse(ce=>{(ce.isMesh||ce.isSprite)&&ce.visible&&ve.push([ce,ce.frustumCulled])});for(let[ce]of ve)ce.visible=!1;for(let ce=0;ce<ve.length;){let Qe=performance.now(),le=[];for(;ce<ve.length&&le.length<(_!==p?20:5);)le.push(ve[ce++]);for(let[we]of le)we.visible=!0,we.frustumCulled=!1;c.shadowMap.needsUpdate=!1,c.setRenderTarget(fe),c.render(ee.scene,ee.camera),c.setRenderTarget(null);for(let[we,_e]of le)we.visible=!1,we.frustumCulled=_e;await new Promise(we=>setTimeout(we,_!==p?0:24))}for(let[ce]of ve)ce.visible=!0;fe.dispose()}let F=Promise.resolve();function L(ee){return d[ee]||=F=F.catch(()=>{}).then(async()=>{C++;let ve=await nT[ee](),fe=ee!==t;fe&&await R();let ce=await ve(c,i,h,{dpr:s,rest:fe&&!n?N():null});if(fe&&await R(),ce.resize(A),await ce.prepare(),fe){if(n||await O(ce),!v){let Qe=M();ce.out=Qe,ce.draw(0),ce.out=null,Qe.dispose()}ce.sleep()}return f[ee]=ce}).catch(ve=>{throw delete d[ee],ve}).finally(()=>{C--})}let W=0,G=()=>{clearTimeout(W),n||(W=setTimeout(()=>{if(v)return G();L(e[(e.indexOf(p)+1)%e.length]).catch(ee=>console.error(ee))},1500))};function Z(){v&&(f[v.from].sleep(),f[p].out=null,v.a.dispose(),v.b.dispose(),v=null,m.hold(),G())}async function k(ee,ve=1){if(_=ee,r?.(ee),!f[ee])try{await L(ee)}catch(we){console.error(we),_===ee&&(_=p,r?.(p));return}if(_!==ee||(Z(),ee===p))return;let fe=p,ce=f[ee];if(h()){f[fe].sleep(),p=ee,ce.resize(A),ce.settle(),G();return}let Qe=M(),le=M();f[fe].out=Qe,f[fe].draw(0),f[fe].out=null,p=ee,ce.resize(A),ce.out=le,v={from:fe,a:Qe,b:le,t:0},y.uniforms.a.value=Qe.texture,y.uniforms.b.value=le.texture,y.uniforms.way.value=ve,y.uniforms.size.value.set(g,x),S=performance.now(),n||(cancelAnimationFrame(E),E=requestAnimationFrame(ie))}function V(ee){if(n||mf(ee),om(ee*yv),f[p].advance(ee*yv),a?.(ee,f[p],p,En),v){if(v.t+=ee/sT,v.t>=1){Z(),f[p].draw(0);return}let ve=v.t;y.uniforms.turn.value=ve*ve*(3-2*ve),c.setRenderTarget(null),c.render(w,T)}}function $(){f[p]&&(g=i.clientWidth,x=i.clientHeight,Z(),f[p].resize(A),h()&&f[p].draw(.03))}let Y=0;function ie(ee){E=requestAnimationFrame(ie);let ve=ee-S;if(ve<30)return;if(S=ee,ee-Y>1e3&&(Y=ee,f[p].stale()&&$()),v||C||ve>1500)m.hold();else{let ce=m.note(ve,!f[p].me.path.length&&!ei.busy);ce!=null&&(A=ce,$())}let fe=l&&performance.now();V(iT(.09,ve/1e3)),l?.({gap:ve,work:performance.now()-fe,season:p,level:A,busy:!!(v||C)})}let X=()=>{h()&&f[p]&&!v&&(om(0,!0),f[p].draw(.03))},ae={orbit:ei,look(ee,ve,fe){Dx(ee,ve,fe),X()},front(){Cx(),X()},go:k,step:ee=>k(e[(e.indexOf(_)+ee+e.length)%e.length],ee),get season(){return p},world:()=>f[p],tap:ee=>{v||f[p].tap(ee)},key:ee=>{v||f[p].key(ee)}};if(n)return Object.assign(ae,{evening:En,setHour:So,passEvening:mf,worlds:f,renderer:c,frame:V,load:L,ready:L(t).then(()=>{f[t].draw(0)}),run(ee,ve=.033){for(let fe=0;fe<ee;fe+=ve)V(ve)},quality(ee){A=ee,$()}});l&&Object.assign(ae,{renderer:c,frame:V,me:()=>f[p].me,hold:()=>cancelAnimationFrame(E),resume:()=>{S=performance.now(),m.hold(),E=requestAnimationFrame(ie)}});let ne=()=>{cancelAnimationFrame(E),S=performance.now(),m.hold(45),h()?(Z(),f[p].settle()):E=requestAnimationFrame(ie)};return new ResizeObserver(()=>{(i.clientWidth!==g||i.clientHeight!==x)&&$()}).observe(i),u.addEventListener("change",ne),L(t).then(()=>{f[t].draw(0),o?.(),ne(),G()}).catch(ee=>{console.error(ee),o?.(ee)}),ae}var nT,iT,$C,yv,sT,wv=vn(()=>{si();pc();Ex();La();am();nT={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(vv(),xv))).make},{min:iT,max:$C}=Math,yv=1.2,sT=1.5});var Ev={};Wo(Ev,{makeSound:()=>lT});function lT(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,l,c,u,h,f,d,p,v,A=null,g=0,x=1,E,S=0,C="",_=-1e9,m=0,y=-1,D=0,w=0,T=(V,$)=>{let Y=t.createGain();return Y.gain.value=V,Y.connect($),Y},M=(V,$,Y,ie)=>{let X=t.createBiquadFilter();return X.type=V,X.frequency.value=$,X.Q.value=Y,X.connect(ie),X},R=(V,$,Y=1)=>{let ie=t.createBufferSource();return ie.buffer=V,ie.loop=!0,ie.playbackRate.value=Y,ie.connect($),ie.start(0,Js()*3),ie},N=(V,$,Y=.3)=>V.setTargetAtTime($,t.currentTime,Y);function O(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=T(0,r);let V=$=>{let Y=t.sampleRate*5,ie=t.sampleRate*.5|0,X=new Float32Array(Y+ie),ae=0,ne=0,ee=0;for(let ce=0;ce<Y+ie;ce++){let Qe=Js()*2-1;$?(ae=.997*ae+.03*Qe,ne=.97*ne+.06*Qe,ee=.8*ee+.09*Qe,X[ce]=(ae+ne+ee)*1.3):X[ce]=Qe*.5}let ve=t.createBuffer(1,Y,t.sampleRate),fe=ve.getChannelData(0);fe.set(X.subarray(0,Y));for(let ce=0;ce<ie;ce++){let Qe=ce/ie;fe[ce]=X[ce]*Math.sqrt(Qe)+X[Y+ce]*Math.sqrt(1-Qe)}return ve};l=[V(!1),V(!0)],c=T(0,o),u=M("bandpass",320,.7,c),R(l[1],u),h=T(0,o),v=M("bandpass",2400,.5,h),R(l[0],v,.8),f=T(0,o),R(l[1],M("bandpass",620,.6,T(1.5,f)),1.1),d=T(.2,f),R(l[0],M("bandpass",1900,.8,d),.7),E=T(0,o),R(l[1],M("lowpass",260,.5,E),.9),n=i?.(t,o),a=T(0,o),p=M("bandpass",2600,1.1,a),R(l[0],p)}function F({soft:V=0,type:$="bandpass",f:Y,q:ie=.8,to:X=Y,v:ae,up:ne=.006,len:ee,at:ve=0,pan:fe=0}){let ce=t.currentTime+ve,Qe=t.createBufferSource(),le=t.createGain(),we=t.createBiquadFilter();Qe.buffer=l[V],we.type=$,we.Q.value=ie,we.frequency.setValueAtTime(Y,ce),we.frequency.exponentialRampToValueAtTime(X,ce+ee),le.gain.setValueAtTime(0,ce),le.gain.linearRampToValueAtTime(ae,ce+ne),le.gain.exponentialRampToValueAtTime(4e-4,ce+ne+ee),Qe.connect(we),we.connect(le),L(le,fe),Qe.start(ce,Js()*4),Qe.stop(ce+ne+ee+.03)}function L(V,$){if(t.createStereoPanner){let Y=t.createStereoPanner();Y.pan.value=oT(-.7,zf(.7,$)),V.connect(Y),Y.connect(o)}else V.connect(o)}function W({f:V,to:$,v:Y,len:ie,at:X=0,pan:ae=0}){let ne=t.currentTime+X,ee=t.createOscillator(),ve=t.createGain();ee.frequency.setValueAtTime(V,ne),ee.frequency.exponentialRampToValueAtTime($,ne+ie),ve.gain.setValueAtTime(0,ne),ve.gain.linearRampToValueAtTime(Y,ne+.008),ve.gain.exponentialRampToValueAtTime(4e-4,ne+ie),ee.connect(ve),L(ve,ae),ee.start(ne),ee.stop(ne+ie+.02)}let G=(V,$,Y,ie,X,ae)=>{for(let ne=0;ne<V;ne++)F({f:ds(ie,X),q:2.2,v:Y*ds(.35,1),up:.002,len:ds(.012,.035),at:Js()**1.4*$,pan:ae})},Z={grass(V,$){W({f:105,to:52,v:.16*V,len:.09,pan:$}),F({soft:1,type:"lowpass",f:700,to:240,v:.34*V,len:.11,pan:$}),F({f:ds(2100,3e3),to:1500,q:.6,v:.1*V,up:.03,len:.13,at:.02,pan:$})},dry(V,$){Z.grass(V*.85,$),G(7,.11,.17*V,2600,5600,$)},water(V,$){F({f:900,to:420,q:.7,v:.34*V,up:.015,len:.24,pan:$}),F({f:3200,to:1800,q:.6,v:.1*V,up:.03,len:.2,pan:$});for(let Y=0;Y<3;Y++){let ie=ds(420,900);W({f:ie,to:ie*1.7,v:.05*V,len:.07,at:.06+Js()*.18,pan:$})}},ice(V,$){F({soft:1,f:480,to:300,q:1,v:.7*V,up:.03,len:.17,pan:$}),G(16,.24,.36*V,1300,3400,$),F({f:3400,to:5200,q:1.4,v:.07*V,up:.06,len:.26,at:.04,pan:$})}},k={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-D>1500&&++w>2&&(t.close().catch(()=>{}),t=null),t||(O(),_=performance.now(),w=0),t.state==="running"&&(w=0),D=performance.now();let V=performance.now(),$=t.state==="running"&&V-m>800&&t.currentTime===y;V-m>800&&(m=V,y=t.currentTime),$&&t.suspend().catch(()=>{}),($||t.state!=="running")&&t.resume().catch(()=>{}),N(o.gain,aT,.8)},get fresh(){return performance.now()-_<1500},set(V){if(s=V,V)return k.wake();t&&(N(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(V){t&&(V?t.suspend().catch(()=>{}):k.wake())},frame(V,$,Y){if(!t||!s||t.state!=="running")return;n?.step(),g+=V;let ie=$.x*.6,X=$.speed,ae=.5+.3*jr(g*.37)+.2*jr(g*.83+1.3),ne=.5+.5*jr(g*.61+2)*jr(g*.23);if(N(c.gain,$.wind*(.12+.3*ae*ae)),N(u.frequency,210+260*ae),N(h.gain,(Y==="winter"?.012:.03)*$.wind*(.25+ne)),N(v.frequency,1700+1500*ne),N(f.gain,$.river*.25,.5),$.river&&(N(d.gain,.13+.07*jr(g*1.9)*jr(g*.7)),(x-=V)<0)){x=Js()**2*.5;let ce=ds(380,1150);W({f:ce,to:ce*ds(1.3,1.9),v:ds(.006,.026),len:ds(.04,.11),pan:ds(-.6,.6)})}let ee=$.fire||0;if(N(E.gain,ee*(.2+.06*jr(g*5.3)*jr(g*1.7)),.25),ee>.02&&(S-=V)<0){S=Js()**2*.55+.04;let ce=Js()**3,Qe=$.fireX*.6;F({f:ds(1100,3600),q:1.6,v:ee*(.1+.4*ce),up:.001,len:ds(.012,.04),pan:Qe}),ce>.35&&G(4,.12,ee*.22,1800,5200,Qe)}let ve=$.kind==="ice";N(a.gain,ve?zf(.075,X*.035)+($.spin?.05:0):0,.08),ve&&N(p.frequency,1900+620*X,.1);let fe=$.step();C!==Y&&(C=Y,A=fe),fe!==A&&(A=fe,(ve?$.push>.12:X>.2)&&Z[$.kind](1.5*(ve?.5+.6*zf(1,$.push):.5+.5*zf(1,X/2.4)+Js()*.12),ie))}};return k}var zf,oT,Js,jr,eR,tR,ds,aT,Sv=vn(()=>{({min:zf,max:oT,random:Js,sin:jr,exp:eR,PI:tR}=Math),ds=(i,e)=>i+(e-i)*Js(),aT=.95});var Pv={};Wo(Pv,{makeCarol:()=>_T,notes:()=>wT});function vT({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],l=r.split("|").map(Cv),c=o.split(" ").map(f=>f.split("+").map(d=>gT[d])),u=0,h=s?Cv(s):[];for(let[f,d]of h)a.push([u,e+f,d,.74]),u+=d;return l.forEach((f,d)=>{let p=u+d*n,v=c[d],A=d===l.length-1,g=0;for(let[x,E]of f)a.push([p+g,e+x,E+(A&&g+E>=n-.5?1:0),g===0?.9:.74]),g+=E;for(let x=0;x<n;x++){let E=v[x]||v[0],S=x===0||v[x]&&v[x]!==v[x-1];A&&x&&!S||a.push(S?[p+x,e-24+E[0],n-x,.46]:[p+x,e-12+E[x%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:l,chords:c,meter:n,list:a.sort((f,d)=>f[0]-d[0]),beats:u+l.length*n+1}}function yT(){let i=[],e=0;for(let[t,n,s]of[[Mv,bv,0],[Mv,bv,1],[dT,AT,1]]){let r=e;t.forEach(([o,a],l)=>{let c=l===t.length-1;i.push([r,$r+o,a+(c?1:0),l&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let l=e+1+a*3,c=h=>Array.isArray(o[0])?o[h]:o,u=a===n.length-1;i.push([l,$r-24+c(0)[0],3,.5]),u?i.push([l+.5,$r-12+7,2,.2],[l+1,$r-12+12,2,.2]):(i.push([l+1,$r-12+c(1)[1],2,.24],[l+2,$r-12+c(2)[2],1.5,.24]),s&&i.push([l+.5,$r-12+c(0)[2],2,.15],[l+1.5,$r-12+c(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function _T(i,e){let t=Iv(),n=i.createGain();n.gain.value=hT,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let f=0;f<2;f++){let d=o.getChannelData(f),p=0;for(let v=0;v<r;v++)p+=(Pm()*2-1-p)*.35,d[v]=p*Rv(1-v/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let l=(f,d,p,v)=>{let A=fT(d),g=cT(1,(d-50)/36),x=1.1+1.5*(1-g)+.35*p,E=i.createGain();E.connect(n),E.connect(a);for(let[S,C,_]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-g),.34],[5.42,.05,.09]]){if(A*S>9e3)continue;let m=i.createOscillator(),y=i.createGain();m.frequency.value=A*S,y.gain.setValueAtTime(0,f),y.gain.linearRampToValueAtTime(v*C*.2,f+.004),y.gain.exponentialRampToValueAtTime(8e-5,f+x*_),m.connect(y),y.connect(E),m.start(f),m.stop(f+x*_+.02),S===1&&(m.onended=()=>E.disconnect())}},c=null,u=0,h=0;return{step(){let f=i.currentTime;for(c==null&&(c=f+1.6);;){let{list:d,beats:p,beat:v}=t[u];if(h>=d.length){h=0,c+=p*v+uT,u=(u+1)%t.length;continue}let[A,g,x,E]=d[h],S=A>p-7?(A-p+7)**2*.012:0,C=c+(A+S)*v;if(C>f+.35)return;h++,C>f-.25&&l(Math.max(f,C)+Pm()*.008,g,x,E*(.93+.1*Pm()))}}}}var cT,Pm,Rv,uT,hT,fT,$r,Mv,dT,Ui,pT,mT,Ya,Uc,Bv,bv,AT,gT,Lm,Tv,Dv,xT,Cv,Iv,wT,Lv=vn(()=>{({min:cT,random:Pm,pow:Rv}=Math),uT=5,hT=.9,fT=i=>440*Rv(2,(i-69)/12),$r=74,Mv=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],dT=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Ui=[0,4,7],pT=[2,5,9],mT=[4,7,11],Ya=[5,9,12],Uc=[7,11,14],Bv=[9,12,16],bv=[Ui,Ui,Ya,Ui,Ya,[Ui,Ya,Uc],[Ui,Ui,Uc],Ui],AT=[Ui,mT,Ya,Ui,Bv,[Ui,Ya,Uc],[Ui,Ui,Uc],Ui],gT={I:Ui,ii:pT,II:[2,6,9],IV:Ya,V:Uc,vi:Bv},Lm="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",Tv="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",Dv="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",xT=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${Dv} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${Dv} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${Lm} -5:.5 | ${Lm} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${Lm}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${Tv} | ${Tv} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],Cv=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));Iv=()=>[yT(),...xT.map(vT)];wT=Iv});si();var ac="https://vgkmoxogtehhzrncoaej.supabase.co",lc="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var Pp=3e4,gM=6e4,wo=!!(ac&&lc),_o=null,cc=()=>{if(_o)return _o;try{_o=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(_o||"")){_o=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",_o)}catch{}}return _o};async function Ia(i,e){let t=await fetch(`${ac}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:lc,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var xM=i=>Ia("winter_read",{p_path:i}),N0=i=>Ia("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:cc()}),O0=i=>Ia("winter_remove",{p_id:i,p_device:cc()}),Lp=(i=null,e=null)=>Ia("winter_admin",{p_pass:i,p_ticket:e,p_device:cc()}),z0=()=>Ia("winter_visit",{p_device:cc()}),Fp=()=>Ia("winter_visits",{p_device:cc()});function k0(i,e,t){let n=!0,s=0,r=!1,o="",a=Pp,l=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await xM(i),h=JSON.stringify(u);a=h===o?Math.min(gM,a*1.4):Pp,n&&h!==o&&(e(u),o=h)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(l,a))}},c=()=>{document.hidden||(a=Pp,l())};return document.addEventListener("visibilitychange",c),l(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",c)}}function H0(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}Df();var{PI:jM,abs:$M,cos:tm,exp:gx,floor:eb,hypot:To,max:tb,min:Cf,random:gc,sin:nm,sqrt:nb,atan2:im}=Math,Rf=i=>im(nm(i),tm(i)),ib=2.85,sb=220;function xx({id:i,look:e,home:t,spots:n,walk:s,world:r}){let{guests:o,free:a,way:l,here:c}=r,{hear:u}=o,h={x:t[0],z:t[1],a:0,vx:0,vz:0,f:0,d:void 0},f=null,d=[],p=-1,v=1,A=null,g=0,x=0,E=0;function S(C){for(let _=0;_<12;_++){let m=eb(gc()*n.length);if(m===p)continue;let y=gc()*jM*2,D=nb(gc())*n[m][2],w=[n[m][0]+nm(y)*D,n[m][1]+tm(y)*D];if(To(w[0]-h.x,w[1]-h.z)<2.8||To(w[0]-C.x,w[1]-C.z)<1.3)continue;let T=l([h.x,h.z],w);if(T){d=T,f=d.shift(),p=m;return}}}return{id:i,bump(){g=ib,f=null,v=1.5+gc()*1.5;let C=o.all.find(_=>_.id===i)?.dir??0;h.d=C,h.f=3,h.vx=nm(C)*1.24,h.vz=tm(C)*1.24,E=0},greet(C){g>0||(f=null,v=6,A=im(C.x-h.x,C.z-h.z),h.f=5,setTimeout(()=>{h.f===5&&(h.f=0)},700),E=0)},tick(){let C=performance.now(),_=Cf(.1,(C-x)/1e3),m=c();x||(x=C),x=C;let y=0,D=0;if(g>0){g-=_;let F=gx(-_*3.4);y=h.vx*F,D=h.vz*F,g<=0&&(h.f=0,h.d=void 0)}else{if(!f&&(v-=_)<0&&(A=null,S(m),v=1.5+gc()*2.5),f){let L=f[0]-h.x,W=f[1]-h.z,G=To(L,W);if(G<.12||d.length&&G<.5&&a([h.x,h.z],d[0]))f=d.shift()||null;else{let Z=d.length?s:Cf(s,.25+G*1.6),k=L/G,V=W/G,$=m.x-h.x,Y=m.z-h.z,ie=$*k+Y*V,X=$*V-Y*k;if(ie>0&&ie<1.8&&$M(X)<.85){let ae=(X>0?-1:1)*.9,ne=To(1,ae),ee=k;k=(k+V*ae)/ne,V=(V-ee*ae)/ne}y=k*Z,D=V*Z}}let F=1-gx(-_*6);y=h.vx+(y-h.vx)*F,D=h.vz+(D-h.vz)*F}let w=h.x+y*_,T=h.z+D*_,M=w-m.x,R=T-m.z,N=To(M,R);if(N<Mi){let F=o.all.find(L=>L.id===i);if(m.f||!F||!o.ready(F)){let L=Mi/tb(N,.01);w=m.x+M*L,T=m.z+R*L,f&&To(w-h.x,T-h.z)<.3*_&&(f=null)}}!a([h.x,h.z],[w,T])&&a([h.x,h.z],[h.x,h.z])&&(w=h.x,T=h.z,y=D=0,f=null),h.x=w,h.z=T,h.vx=y,h.vz=D;let O=To(y,D);g<=0&&O>.1?h.a=Rf(h.a+Rf(im(y,D)-h.a)*Cf(1,_*7)):g<=0&&A!=null&&(h.a=Rf(h.a+Rf(A-h.a)*Cf(1,_*5))),C-E>(O>.05||h.f||A!=null||!E?sb:1500)&&(E=C,u({id:i,look:e,t:C/1e3,x:h.x,z:h.z,a:h.a,vx:O>.05?y:0,vz:O>.05?D:0,f:h.f,d:h.d}))}}}Df();Ac();var aC=Tf+1,rb=2,vx=3e4,ob=7e4,ab=6e5,yx=3e5,lb=(i,e)=>e<5?Math.max(220,i*i*25):Math.max(400,i*i*30)*(e>16?3:1),cb=new Set(Wr.map(i=>i[0])),Do=(i,e)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=e,Co=(i,e)=>+i.toFixed(e);function _x({look:i,state:e,hear:t,leave:n,clear:s,bumped:r,field:o,nearest:a}){let l=[...crypto.getRandomValues(new Uint8Array(4))].map(k=>k.toString(16).padStart(2,"0")).join(""),c=new Map,u="everyone",h=0,f=null,d=!1,p=0,v=0,A=0,g=0,x=0,E=0,S=0,C=null,_=performance.now(),m=!1,y=!0,D=0,w=!1,T=!1,M=()=>`realtime:winter-walk-${u}-${h}`,R=(k,V,$=M())=>{f?.readyState===1&&f.send(JSON.stringify({topic:$,event:k,payload:V,ref:String(++p),join_ref:"1"}))};function N(k){let V=e();!V||!d||(C=V,S=performance.now(),R("broadcast",{type:"broadcast",event:"p",payload:{i:l,l:i,t:Co(S/1e3,2),x:Co(V.x,2),z:Co(V.z,2),a:Co(V.a,2),u:Co(V.vx,2),w:Co(V.vz,2),f:V.f,...V.f===3&&V.d!=null&&{d:Co(V.d,2)},...k}}))}function O(k){if(!k||typeof k!="object"||typeof k.i!="string"||!/^[a-f0-9]{8}$/.test(k.i)||k.i===l)return;if(k.q===1){w&&(T=!0);return}if(k.b===1){c.delete(k.i)&&n(k.i);return}if(!cb.has(k.l)||!Do(k.t,1e8)||!Do(k.x,o.x+.5)||!Do(k.z,o.z+.5)||!Do(k.a,7)||!Do(k.u,12)||!Do(k.w,12)||![0,1,2,3,4,5].includes(k.f)||k.d!==void 0&&!Do(k.d,3.2))return;let V=performance.now(),$=c.get(k.i);if(!$&&c.size>=Tf){k.h===1&&l<[...c.keys()].sort()[0]&&V-D>1e3&&(D=V,R("broadcast",{type:"broadcast",event:"p",payload:{i:l,q:1}}));return}if($){if($.room=Math.min(6,$.room+(V-$.at)/180)-1,$.room<0){$.room=0;return}$.at=V}else c.set(k.i,{at:V,room:5});t({id:k.i,look:k.l,t:k.t,x:k.x,z:k.z,a:k.a,vx:k.u,vz:k.w,f:k.f,d:k.d}),k.f===3&&k.o===l&&r(k.i,k.d,k.i<l),k.h===1&&!E&&(E=setTimeout(()=>{E=0,N()},100+Math.random()*500))}function F(){for(let k of c.keys())n(k);c.clear(),s()}function L(k){clearTimeout(A),clearInterval(g),clearTimeout(x),clearTimeout(E),E=0;let V=f;if(f=null,V){if(V.onclose=V.onmessage=V.onerror=V.onopen=null,d&&!k&&V.readyState===1)try{V.send(JSON.stringify({topic:M(),event:"broadcast",payload:{type:"broadcast",event:"p",payload:{i:l,b:1}},ref:String(++p),join_ref:"1"}))}catch{}try{V.close()}catch{}}d=!1,F()}function W(k){L(!0),!(m||!y)&&(A=setTimeout(G,k??Math.min(yx,2e3*2**v++)*(.7+Math.random()*.6)))}function G(){if(f||m||!y||document.hidden)return;try{f=new WebSocket(`${ac.replace("http","ws")}/realtime/v1/websocket?apikey=${lc}&vsn=1.0.0`)}catch{return W()}x=setTimeout(W,12e3);let k=!0;f.onopen=()=>R("phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}}),f.onclose=f.onerror=()=>W(),f.onmessage=V=>{if(k=!0,typeof V.data!="string"||V.data.length>1e3)return;let $;try{$=JSON.parse(V.data)}catch{return}if($?.topic===M())if($.event==="broadcast")d&&$.payload?.event==="p"&&O($.payload.payload);else if($.event==="phx_reply"&&!d&&$.ref==="1"){if($.payload?.status!=="ok")return W();clearTimeout(x),d=w=!0,T=!1,N({h:1}),x=setTimeout(()=>{v=0,w=!1,T&&(h+1<rb?(h++,W(100)):(h=0,W(yx)))},1800)}else($.event==="phx_error"||$.event==="phx_close")&&W()},p=0,g=setInterval(()=>{if(!k)return W();k=!1,R("heartbeat",{},"phoenix")},25e3)}let Z=()=>{_=performance.now(),y||(y=!0,G())};for(let k of["pointerdown","keydown"])addEventListener(k,Z,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?L():(v=0,G())}),addEventListener("pagehide",()=>L()),addEventListener("pageshow",k=>{k.persisted&&G()}),G(),{id:l,move(k){k!==u&&(L(),u=k,h=0,v=0,G())},bump(k){c.has(k)&&N({o:k})},stop(){m=!0,L()},tick(){if(!d)return;let k=performance.now();for(let[ae,ne]of c)k-ne.at>ob&&(c.delete(ae),n(ae));if(k-_>ab){y=!1,L();return}let V=e();if(!V||!C||!c.size&&k-S<vx)return;let $=Math.hypot(V.vx,V.vz)>.12,Y=Math.hypot(C.vx,C.vz)>.12,ie=lb(c.size+1,a?.()??9),X=$&&Y&&Math.abs(Math.atan2(V.vx*C.vz-V.vz*C.vx,V.vx*C.vx+V.vz*C.vz))>.5;(k-S>($?ie:vx)||k-S>ie*.45&&($!==Y||X||V.f!==C.f))&&N()}}}Ac();var ST=location.origin+location.pathname,zv="hello",Zs="everyone",kv=40,Hf=200,Oe=i=>document.getElementById(i),Bn=Oe("view"),Km=Oe("lamps"),yr={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Hv=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},Gv={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},Wf=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,Hf),Fv=0,gi=i=>{let e=Oe("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Fv),Fv=setTimeout(()=>e.classList.remove("show"),2600)},Vv=i=>kc.has(i.id)?"익명 (나)":"익명",Qv={lamp:"등불",gift:"선물 상자"},MT=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,ja=i=>{$a();let e=Oe(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},$a=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&$a()}));addEventListener("keydown",i=>{i.key==="Escape"&&($a(),js(),nA())});var qn=null,Fm=!0,Sn={id:Zs,name:""},Gf=!1,ui=[],kc=new Set(yr.get("mine",[])),km=()=>yr.get("myPath",null),Jm=()=>yr.get("local",[]),Uo=null,In=null,No=new Map;function Xf(){let i=Sn.id!==Zs;Oe("title").hidden=!i,document.body.classList.toggle("named",i),Oe("name").textContent=i?Sn.name+"의 겨울 길":"";let e=ui.length;Oe("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=Oe("ask"),n=Sn.id===Zs?Gf:km()?.id!==Sn.id;t.classList.toggle("show",n&&!ui.some(s=>kc.has(s.id))),Oe("askText").textContent=Sn.id===Zs?"친구가 소원을 남겨 달래요.":(Sn.name==="친구"?"친구가":Sn.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function Zm(){let i=new Set(ui.slice(-kv).map(e=>e.id));for(let[e,t]of No)i.has(e)||(t.remove(),No.delete(e));for(let e of ui){if(!i.has(e.id)||No.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(Qv[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),Wv(e)}),Km.append(t),No.set(e.id,t)}Xf(),jm(),Vf()}function jm(){qn?.world?.()?.show(ui.slice(-kv))}var rn=new H;function Vf(){let i=qn?.world?.();if(!i)return;QT(i),VT(i);let e=i.camera,t=Bn.clientWidth,n=Bn.clientHeight;for(let s of i.wishes){let r=No.get(s.id);if(!r)continue;rn.set(s.x,s.y+.24+s.up,s.z).project(e);let o=rn.z>1||Math.abs(rn.x)>1.05||Math.abs(rn.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(rn.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));rn.set(s.x,s.y+.24+s.up,s.z).project(e);let l=`translate(${((rn.x+1)/2*t).toFixed(1)}px,${((1-rn.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==l&&(r.style.transform=r.at=l)}}function Wv(i){Oe("cardWho").textContent=Vv(i),Oe("cardText").textContent=i.text,Oe("cardWhen").textContent=Hv(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),Qf=i,Hc=0,Jv(),Oe("card").classList.add("show"),qn?.world?.()?.mark(i.id)}var js=()=>Oe("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||js()},!0);var Xv,bT=new Promise(i=>{Xv=i}),Um=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),TT=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function Nm(i){i&&(i.shut=!0,await Promise.all([Um(bT,2500),Um(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),Um(TT(12),3e3)]),i.shut=!1),self.lift?.()}var Om=null,Ja=[];function DT(){Om?.(),Om=null,ui=[];for(let n of No.values())n.remove();No.clear();let i=n=>{Ja=Ja.filter(r=>performance.now()-r.since<15e3);let s=[...Jm(),...Ja].filter(r=>r.path===Sn.id);ui=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),Zm(),Xv()};if(!wo){i([]);return}Oe("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:Sn.id,text:Wf(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;Om=k0(Sn.id,n=>{t=!0,n.name&&(Sn.name=n.name),i(e(n.wishes))},()=>{t||(i([]),Oe("tally").textContent="불빛을 아직 불러오지 못했어요")})}function Yv(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:Zs;if(Gf=i===zv,Sn={id:e,name:""},e!==Zs){let t=km()?.id===e?km().name:null;Sn.name=t||"친구"}Xf(),DT(),Ka?.move(Sn.id)}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?jv(i):Yv(i)});var ni=Oe("wishText");ni.maxLength=Hf;var $m=()=>{Oe("wishCount").textContent=ni.value.length+" / "+Hf,Oe("wishCount").classList.toggle("near",ni.value.length>=Hf-20),Oe("send").setAttribute("aria-disabled",!Wf(ni.value))};ni.addEventListener("input",$m);var qa=window.visualViewport,eA=()=>{if(!qa||qa.scale>1.01)return;let i=Oe("write").style;i.setProperty("--top",qa.offsetTop+"px"),i.setProperty("--tall",qa.height+"px"),i.setProperty("--full",innerHeight+"px")};qa?.addEventListener("resize",eA);qa?.addEventListener("scroll",eA);Oe("leave").addEventListener("click",()=>{js(),Oe("writeSub").textContent=wo?Sn.id===Zs?"이름 없이 남아요.":(Sn.name==="친구"?"친구의":Sn.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",Oe("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",$m(),eA(),ja("write"),wo||gi("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>ni.focus({preventScroll:!0}),300)});Oe("askGo").addEventListener("click",()=>Oe("leave").click());var qv=()=>{Gf&&(Gf=!1,Xf())};Oe("leave").addEventListener("click",qv);Bn.addEventListener("pointerdown",qv);var Di=null;function Za(){let i=Wf(ni.value);!i||!Oe("write").classList.contains("show")||(qn?.world?.()?.take(),Di={text:i,kind:Math.random()<.5?"lamp":"gift"},$a(),ni.blur(),Oe("hint").classList.add("show"),Oe("bar").style.visibility="hidden")}var CT=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),Hm=!1,Kv=0,tA="";ni.addEventListener("keydown",i=>{tA=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),Za()):CT(ni.value.slice(0,ni.selectionEnd))&&(i.isComposing?Hm=!0:setTimeout(Za)))});ni.addEventListener("compositionend",()=>{Hm&&setTimeout(Za),Hm=!1});ni.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(Za))});addEventListener("pointerdown",()=>{Kv=performance.now(),tA=""},!0);ni.addEventListener("blur",()=>{performance.now()-Kv>600&&tA!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&Za()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,l=e()*6,c=0;return Array.from({length:r},(u,h)=>(c=e()<.05?1.6+e()*1.8:c*.45,[h/r*100,1.7+.8*Math.sin(h*o+a)+.5*Math.sin(h*o*2.7+l)+e()*1.1+c,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([l,c,u])=>{let h=(c+u*r).toFixed(2)+"px",f=`calc(100% - ${h})`,d=l.toFixed(2)+"%",p=(100-l).toFixed(2)+"%";return[`${d} ${h}`,`${f} ${d}`,`${p} ${f}`,`${h} ${p}`][a]}).join()).join()+")";Oe("paper").style.setProperty("--torn",s(0)),Oe("paper").style.setProperty("--face",s(1))}Oe("send").addEventListener("mousedown",i=>i.preventDefault());Oe("send").addEventListener("click",()=>Wf(ni.value)?Za():ni.focus({preventScroll:!0}));Oe("write").firstElementChild.addEventListener("click",i=>{i.target!==ni&&i.target!==Oe("send")&&ni.focus({preventScroll:!0})});function nA(){Di&&qn?.world?.()?.cancel(),Di=null,Oe("hint").classList.remove("show"),Oe("bar").style.visibility=""}Oe("unhint").addEventListener("click",nA);function RT(i){if(!Di)return;let e=qn?.world?.();if(!e)return;Di.at=performance.now(),Oe("hint").classList.remove("show");let t=Bn.getBoundingClientRect(),n=new mo;n.setFromCamera(new xe((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Di.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function BT(){if(!Di?.at)return;let i=qn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Di.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Di.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Di.tapped[1]))],r={path:Sn.id,text:Di.text,kind:Di.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};nA(),IT(r)}async function IT(i){let e=null,t="";if(wo)try{e=await N0(i)}catch(s){t=Gv[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){qn?.world?.()?.undo(),jm(),gi(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};kc.add(n.id),yr.set("mine",[...kc].slice(-200)),ni.value="",$m(),e||yr.set("local",[...Jm(),n].slice(-60)),e&&Ja.push({...n,since:performance.now()}),n.path===Sn.id&&!ui.some(s=>s.id===n.id)&&(ui.push(n),Zm()),gi(e?(Qv[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),Xf()}var Qf=null,Hc=0,Gm=!1;function Jv(){Oe("cardDo").hidden=!Gm&&(Qf.local||kc.has(Qf.id)),Oe("cardDo").textContent=Gm?Hc?"정말 지우기":"지우기":Hc?"신고 보내기":"신고"}Oe("cardDo").addEventListener("click",async()=>{let i=Qf;if(!i)return;if(!Hc){Hc=1,Jv();return}js();let e="removed";if(!i.local)try{e=await O0(i.id)}catch(t){gi(Gv[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){gi("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&yr.set("local",Jm().filter(t=>t.id!==i.id)),Ja=Ja.filter(t=>t.id!==i.id),ui=ui.filter(t=>t.id!==i.id),Zm(),gi("지웠어요")});var eo=null,Zv=i=>{Gm=i,yr.set("admin",i)};yr.get("admin",!1)&&wo&&Lp().then(i=>Zv(i==="ok")).catch(()=>{});function jv(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(eo=e[1]||null,history.replaceState(null,"",location.pathname+location.search),Oe("adminSub").textContent=eo?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",Oe("adminPass").autocomplete=eo?"new-password":"current-password",Oe("adminPass").value="",Vm(null),ja("admin"),!eo&&yr.get("admin",!1)&&Fp().then(t=>{t&&!eo&&Vm(t)}).catch(()=>{}))}function Vm(i){Oe("adminForm").hidden=!!i,Oe("visits").hidden=!i,i&&(Oe("adminSub").textContent="이 기기에서 소원을 지울 수 있어요.",Oe("visitToday").textContent=i.today.toLocaleString("ko-KR")+"명",Oe("visitAll").textContent=i.all.toLocaleString("ko-KR")+"명")}if(wo&&!navigator.webdriver&&new URLSearchParams(location.search).get("count")!=="0"){let i=()=>{document.hidden||(document.removeEventListener("visibilitychange",i),setTimeout(()=>z0().catch(()=>{}),3e3))};document.addEventListener("visibilitychange",i),i()}Oe("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=Oe("adminPass").value,t=Oe("adminGo");if(e.length<8){gi("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{if(await Lp(e,eo)==="ok"){Zv(!0),eo=null,Oe("adminPass").value="",Oe("adminPass").blur();let s=await Fp().catch(()=>null);s?Vm(s):($a(),gi("이제 이 기기에서 소원을 지울 수 있어요"))}else gi(eo?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){gi(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var Qm=null,vr=null,Uv=parseFloat(new URLSearchParams(location.search).get("hour")),zm=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function iA(i,e=!1){if(i===vr&&i==null)return;vr=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;Qm?.holdHour(i,e||t),t&&qn?.world?.()?.draw(.03),$v()}function $v(){let i=new Date,e=vr??i.getHours()+i.getMinutes()/60;Oe("timeNow").textContent=vr==null?`실제 시간 ${zm(e)}`:zm(e),Oe("timeBar").value=e,Oe("timeBar").setAttribute("aria-valuetext",zm(e)),Oe("timeBtn").classList.toggle("set",vr!=null);for(let t of Oe("times").children)t.setAttribute("aria-pressed",String(t.value===""?vr==null:vr===+t.value))}Oe("timeBtn").addEventListener("click",()=>{js(),ja("time"),$v()});Oe("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&iA(e.value===""?null:+e.value)});Oe("timeBar").addEventListener("input",i=>iA(+i.target.value,!0));isFinite(Uv)&&iA(Uv,!0);Oe("seeBtn").addEventListener("click",()=>{js();let i=Oe("seeList");if(i.textContent="",Oe("seeH").textContent=Sn.id===Zs?"남겨진 소원":Sn.name+"님의 길에 남겨진 소원",Oe("seeSub").textContent=(ui.length?`불빛 ${ui.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!ui.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(Oe("tally").textContent)?Oe("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...ui].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=MT(e.kind),s.textContent=e.text,r.textContent=Vv(e)+" · "+Hv(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{$a(),Wv(e)})}ja("see")});var Wm=ST+"#"+zv,e1="겨울 들판에 소원 하나 남겨 줘";Oe("askBtn").addEventListener("click",async()=>{if(js(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:e1,url:Wm});return}catch(i){if(i?.name==="AbortError")return}Oe("linkText").value=Wm,ja("share")});Oe("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e1+`
`+Wm),gi("메시지와 링크를 복사했어요")}catch{let i=Oe("linkText");i.focus(),i.select(),gi("링크를 길게 눌러 복사해 주세요")}});var zc=null,Oc="";async function PT(){let i=qn?.world?.();if(!i){gi("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(s=>t.drawImage(s,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(Sn.id===Zs?"두고 가는 저녁":Oe("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(ui.length?`불빛 ${ui.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",Sn.id!==Zs&&t.fillText("두고 가는 저녁",540,1830),zc=await new Promise(s=>e.toBlob(s,"image/png")),Oc&&URL.revokeObjectURL(Oc),Oc=zc?URL.createObjectURL(zc):e.toDataURL("image/png"),Oe("shotImg").src=Oc,Oe("shotSub").textContent="1080 × 1920 크기예요. 미리보기를 길게 눌러도 저장할 수 있어요.",ja("shot")}Oe("shotBtn").addEventListener("click",()=>{js(),PT().catch(i=>{console.error(i),gi("장면을 담지 못했어요")})});Oe("saveShot").addEventListener("click",async()=>{if(!zc)return;let i="두고가는저녁_겨울길.png",e=new File([zc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=Oc,t.download=i,t.click()});var Nv="",LT=i=>{let e=i.glass.toFixed(2);e!==Nv&&document.documentElement.style.setProperty("--glass",Nv=e)},FT=H0(),UT=!1,Ka=null,NT=[.7,.8],OT="explorer",zT=[[.2,.7,1],[-5.4,.2,1],[2.2,-4.6,1],[3,-2.2,.8],[-9.4,1,.8],[-5.4,4.2,1.4],[-2.2,2.7,.9]];function kT(i){let e=matchMedia("(prefers-reduced-motion: reduce)").matches;if(i&&!Uo){Uo=xx({id:"dailywook",look:OT,home:NT,spots:zT,walk:1.15,world:i}),Uo.tick();let n=i.guests.all.find(s=>s.npc);e&&n&&(n.show=1),In=document.createElement("button"),In.id="plate",In.type="button",In.innerHTML='<b aria-live="polite">dailywook</b>',In.addEventListener("click",t1),Km.append(In),i.onBump=s=>{s===Uo.id?Uo.bump():Ka?.bump(s)}}if(!UT||Ka||!i||e)return;i.scatter();let t=i.guests;Ka=_x({look:bf()[0],field:i.field,hear:t.hear,leave:t.leave,clear:t.clear,bumped:i.bumped,state:()=>{let n=i.here();return n.vx*=1.2,n.vz*=1.2,n},nearest:()=>t.nearest(i.here())}),Ka.move(Sn.id)}var HT=["Merry Christmas!","Happy New Year!","You did great this year.","Thank you for this year.","Be happy, always.","May your new year be warm.","Good things are coming.","See you next year!"],Nc=[],Ov="",Xm=0;function t1(){In&&(js(),Nc.length||(Nc=HT.map(i=>[Math.random(),i]).sort((i,e)=>i[0]-e[0]).map(i=>i[1]),Nc.at(-1)===Ov&&Nc.reverse()),!In.sore&&(Ym(Ov=Nc.pop()),clearTimeout(Xm),Xm=setTimeout(()=>Ym("dailywook"),5500),Uo.greet(qn.world().camera.position)))}function Ym(i){let e=In.firstChild;e.textContent=i,In.classList.toggle("says",i!=="dailywook"),e.style.animation="none",e.offsetWidth,e.style.animation="",In.wide=In.offsetWidth,Vf()}function GT(i,e){let t=e?.guests.all.find(d=>d.npc);if(!t)return!1;let n=Bn.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top,o=()=>(rn.project(e.camera),[(rn.x+1)/2*n.width,(1-rn.y)/2*n.height]);rn.set(t.x,t.y,t.z);let a=o();e.guests.above(t,rn);let l=o(),c=l[0]-a[0],u=l[1]-a[1],h=c*c+u*u||1,f=Math.max(0,Math.min(1,((s-a[0])*c+(r-a[1])*u)/h));return Math.hypot(a[0]+c*f-s,a[1]+u*f-r)<Math.max(20,Math.sqrt(h)*.24)}var qm=i=>i.fall>.3&&i.fall<2.3,kf=new Map;function VT(i){for(let e of[i.me,...i.guests.all])if(!e.npc&&qm(e)&&!kf.has(e)){let t=document.createElement("p");t.className="ouch",t.setAttribute("aria-hidden","true"),t.innerHTML="<b>아야!</b>",Km.append(t),kf.set(e,t)}for(let[e,t]of kf){if(!qm(e)||e.leaving){t.remove(),kf.delete(e);continue}e===i.me?i.crown(rn):i.guests.above(e,rn),rn.project(i.camera),t.hidden=rn.z>1||Math.abs(rn.x)>1.1||Math.abs(rn.y)>1.1,t.style.transform=`translate(${((rn.x+1)/2*Bn.clientWidth).toFixed(1)}px,${((1-rn.y)/2*Bn.clientHeight).toFixed(1)}px) translate(-50%,-100%) rotate(${e===i.me?3:-3}deg)`}}function QT(i){let e=i.guests.all.find(f=>f.npc);if(!In||!e)return;let t=qm(e);t!==In.sore&&(In.sore=t,clearTimeout(Xm),Ym(t?"아야!":"dailywook"));let n=i.camera,s=Bn.clientWidth,r=Bn.clientHeight;i.guests.above(e,rn);let o=n.position.distanceTo(rn);rn.project(n);let a=rn.z>1||Math.abs(rn.x)>1.2||Math.abs(rn.y)>1.2;if(In.hidden!==a&&(In.hidden=a),a)return;let l=Math.min(1.4,.85+r/(2*o*Math.tan(n.fov*Math.PI/360))/250),c=(In.wide||0)*l/2+8,u=(rn.x+1)/2*s;In.classList.contains("says")&&Math.abs(rn.x)<1.05&&(u=Math.max(c,Math.min(s-c,u)));let h=`translate(${u.toFixed(1)}px,${((1-rn.y)/2*r).toFixed(1)}px) translate(-50%,-100%) rotate(-2deg) scale(${l.toFixed(2)})`;In.at!==h&&(In.style.transform=In.at=h)}var WT=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=Oe("leave").getBoundingClientRect(),o=Bn.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),l=document.documentElement,c=l.classList.contains("band")?.6:0,u=c?l.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],h=0;for(let f=0;f<64;f+=4){let d=p=>i((a[f+p]*(1-c)+(u[p]||0)*c)*.7+76.5);h+=(.2126*d(0)+.7152*d(1)+.0722*d(2))/16}Oe("leave").classList.toggle("day",h>(Oe("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(wv(),_v)),Promise.resolve().then(()=>(Sv(),Ev)),Promise.resolve().then(()=>(Lv(),Pv)),Promise.resolve().then(()=>(La(),W0))]),s=e(t);Qm=n,vr!=null&&Qm.holdHour(vr,!0),qn=i(Bn,{seasons:["winter"],first:"winter",onFrame:(x,E,S,C)=>{Fm=!0,s?.frame(x,E.ear,S),LT(C),FT.frame(C.hour),Ka?.tick(),Uo?.tick(),WT(qn?.world?.())},onReady:x=>{if(x){Bn.remove(),Nm();return}Bn.classList.add("on"),kT(qn.world()),jm(),Vf(),Nm(qn.world())}});let r=Oe("sound");if(!s)r.remove();else{let x=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}x();for(let E of["touchend","pointerup","click","keydown"])addEventListener(E,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),x();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}gi(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&gi(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,l=0,c=null,u=0,h=0,f=()=>qn.world?.()?.cam,d=(x,E,S=0)=>qn.look(S-x*.0062,E*.005,1);for(let x of[Bn,Oe("lamps")])x.addEventListener("pointerdown",E=>{if(o.set(E.pointerId,[E.clientX,E.clientY]),x===Bn)try{Bn.setPointerCapture(E.pointerId)}catch{}o.size===1?(a=[E.clientX,E.clientY],l=0,u=performance.now()):(l=2,c=null)});addEventListener("pointermove",x=>{let E=o.get(x.pointerId);if(!E)return;let S=[x.clientX,x.clientY],C=f();if(o.set(x.pointerId,S),!C)return;if(o.size>=2){let[D,w]=[...o.values()],T=(D[0]+w[0])/2,M=(D[1]+w[1])/2,R=Math.max(1,Math.hypot(D[0]-w[0],D[1]-w[1])),N=Math.atan2(w[1]-D[1],w[0]-D[0]);if(!c){c={x:T,y:M,gap:R,lean:N,x0:T,y0:M,gap0:R,spun:0,turning:!1,pinching:!1};return}let O=Math.atan2(Math.sin(N-c.lean),Math.cos(N-c.lean));c.spun+=O,!c.turning&&(Math.hypot(T-c.x0,M-c.y0)>12||Math.abs(c.spun)>.14)?c.turning=!0:c.turning&&d(T-c.x,M-c.y,O),!c.pinching&&Math.abs(Math.log(R/c.gap0))>.09?c.pinching=!0:c.pinching&&C.zoom(R/c.gap,T,M),Object.assign(c,{x:T,y:M,gap:R,lean:N});return}if(l===2)return;let _=!l;if(_&&Math.hypot(S[0]-a[0],S[1]-a[1])<=6)return;l=1;let[m,y]=_?[S[0]-a[0],S[1]-a[1]]:[S[0]-E[0],S[1]-E[1]];x.buttons&2?d(m,y):C.pan(m,y)});let p=x=>{o.has(x.pointerId)&&(h=performance.now(),o.delete(x.pointerId),o.size<2&&(c=null),!o.size&&l&&(l=performance.now()))};addEventListener("pointerup",p),addEventListener("pointercancel",p),Bn.addEventListener("contextmenu",x=>x.preventDefault()),Bn.addEventListener("wheel",x=>{x.preventDefault(),f()?.zoom(Math.exp(-x.deltaY*(x.ctrlKey?.01:.0015)),x.clientX,x.clientY)},{passive:!1});let v=()=>l>2&&performance.now()-l<400;Oe("lamps").addEventListener("click",x=>{v()&&(x.stopPropagation(),x.preventDefault())},!0),Bn.addEventListener("click",x=>{if(v()||h-u>450&&x.pointerType!=="mouse")return;js();let E=qn.world?.();if(!Di&&GT(x,E)){t1();return}E&&(E.drop=Di?Di.kind:!1),RT(x),qn.tap(x)}),Bn.addEventListener("keydown",x=>qn.key(x)),Bn.addEventListener("webglcontextlost",()=>{let x=()=>{if(!(document.hidden||self.writing())){clearInterval(E);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},E=setInterval(x,1e3)});let A=matchMedia("(prefers-reduced-motion: reduce)"),g=()=>{requestAnimationFrame(g),!(!Fm&&!A.matches)&&(Fm=!1,Vf(),BT())};requestAnimationFrame(g)}catch(i){console.error(i),Bn.remove(),Nm()}})();Yv(location.hash.slice(1));jv(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
