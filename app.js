var p1=Object.defineProperty;var vn=(i,e)=>()=>(i&&(e=i(i=0)),e);var Vo=(i,e)=>{for(var t in e)p1(i,t,{get:e[t],enumerable:!0})};function m1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function g1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wg(){let i=Dl("canvas");return i.style.display="block",i}function Cl(...i){let e="THREE."+i.shift();ha?ha("log",e,...i):console.log(e,...i)}function Xg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function At(...i){i=Xg(i);let e="THREE."+i.shift();if(ha)ha("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Xg(i);let e="THREE."+i.shift();if(ha)ha("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bs(...i){let e=i.join(" ");e in MA||(MA[e]=!0,At(...i))}function Yg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function x1(i,e){return(i%e+e)%e}function od(i,e,t){return(1-t)*i+t*e}function ef(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function v1(){let i={enabled:!0,workingColorSpace:bl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mr?Tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bl]:{primaries:e,whitePoint:n,transfer:Tl,toXYZ:TA,fromXYZ:DA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:TA,fromXYZ:DA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),i}function cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function cd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}function pd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function wd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){oo.fromArray(i,r);let a=s.x*Math.abs(oo.x)+s.y*Math.abs(oo.y)+s.z*Math.abs(oo.z),c=e.dot(oo),l=t.dot(oo),u=n.dot(oo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function NA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ar()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function au(i,e,t,n,s,r){ia.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Al.x=r*ia.x-s*ia.y,Al.y=s*ia.x+r*ia.y):Al.copy(ia),i.copy(e),i.x+=Al.x,i.y+=Al.y,i.applyMatrix4(jg)}function U1(i,e,t,n,s,r,o,a){let c;if(e.side===Si?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hr,a),c===null)return null;xu.copy(a),xu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xu);return l<t.near||l>t.far?null:{distance:l,point:xu.clone(),object:i}}function vu(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,hu),i.getVertexAttribute("position",c,fu),i.getVertexAttribute("position",l,du);let u=U1(i,e,t,n,hu,fu,du,WA);if(u){let f=new H;ma.getBarycoord(WA,hu,fu,du,f),s&&(i.getVertexAttribute("uv",a,pu),i.getVertexAttribute("uv",c,mu),i.getVertexAttribute("uv",l,Au),u.uv=new xe().addScaledVector(pu,f.x).addScaledVector(mu,f.y).addScaledVector(Au,f.z)),r&&(i.getVertexAttribute("uv1",a,pu),i.getVertexAttribute("uv1",c,mu),i.getVertexAttribute("uv1",l,Au),u.uv1=new xe().addScaledVector(pu,f.x).addScaledVector(mu,f.y).addScaledVector(Au,f.z)),o&&(i.getVertexAttribute("normal",a,GA),i.getVertexAttribute("normal",c,VA),i.getVertexAttribute("normal",l,QA),u.normal=new H().addScaledVector(GA,f.x).addScaledVector(VA,f.y).addScaledVector(QA,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new H,materialIndex:0};ma.getNormal(hu,fu,du,h.normal),u.face=h,u.barycoord=f}return u}function gp(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function ng(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function k1(i,e){let t=1-i;return t*t*e}function H1(i,e){return 2*(1-i)*i*e}function G1(i,e){return i*i*e}function El(i,e,t,n){return k1(i,e)+H1(i,t)+G1(i,n)}function V1(i,e){let t=1-i;return t*t*t*e}function Q1(i,e){let t=1-i;return 3*t*t*i*e}function W1(i,e){return 3*(1-i)*i*i*e}function X1(i,e){return i*i*i*e}function Sl(i,e,t,n,s){return V1(i,e)+Q1(i,t)+W1(i,n)+X1(i,s)}function Y1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$g(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=j1(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,f=c;for(let h=t;h<s;h+=t){let d=i[h],m=i[h+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>f&&(f=m)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ql(r,o,t,a,c,l,0),o}function $g(i,e,t,n,s){let r;if(s===cy(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ig(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ig(o/n|0,i[o],i[o+1],r);return r&&ya(r,r.next)&&(Xl(r),r=r.next),r}function ho(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ya(t,t.next)||bn(t.prev,t,t.next)===0)){if(Xl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ql(i,e,t,n,s,r,o){if(!i)return;!o&&r&&iy(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?K1(i,n,s,r):q1(i)){e.push(c.i,i.i,l.i),Xl(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=J1(ho(i),e),Ql(i,e,t,n,s,r,2)):o===2&&Z1(i,e,t,n,s,r):Ql(ho(i),e,t,n,s,r,1);break}}}function q1(i){let e=i.prev,t=i,n=i.next;if(bn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&wl(s,a,r,c,o,l,m.x,m.y)&&bn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function K1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,c,l),m=Math.min(u,f,h),v=Math.max(a,c,l),A=Math.max(u,f,h),g=kd(d,m,e,t,n),x=kd(v,A,e,t,n),S=i.prevZ,w=i.nextZ;for(;S&&S.z>=g&&w&&w.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=A&&S!==s&&S!==o&&wl(a,u,c,f,l,h,S.x,S.y)&&bn(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=d&&w.x<=v&&w.y>=m&&w.y<=A&&w!==s&&w!==o&&wl(a,u,c,f,l,h,w.x,w.y)&&bn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=A&&S!==s&&S!==o&&wl(a,u,c,f,l,h,S.x,S.y)&&bn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=x;){if(w.x>=d&&w.x<=v&&w.y>=m&&w.y<=A&&w!==s&&w!==o&&wl(a,u,c,f,l,h,w.x,w.y)&&bn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function J1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ya(n,s)&&t0(n,t,t.next,s)&&Wl(n,s)&&Wl(s,n)&&(e.push(n.i,t.i,s.i),Xl(t),Xl(t.next),t=i=s),t=t.next}while(t!==i);return ho(t)}function Z1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&oy(o,a)){let c=n0(o,a);o=ho(o,o.next),c=ho(c,c.next),Ql(o,e,t,n,s,r,0),Ql(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function j1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=$g(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ry(l))}s.sort($1);for(let r=0;r<s.length;r++)t=ey(s[r],t);return t}function $1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ey(i,e){let t=ty(i,e);if(!t)return e;let n=n0(t,i);return ho(n,n.next),ho(t,t.next)}function ty(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ya(i,t))return t;do{if(ya(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&e0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Wl(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&ny(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function ny(i,e){return bn(i.prev,i,e.prev)<0&&bn(e.next,i,i.next)<0}function iy(i,e,t,n){let s=i;do s.z===0&&(s.z=kd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sy(s)}function sy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function kd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ry(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function e0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function wl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&e0(i,e,t,n,s,r,o,a)}function oy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ay(i,e)&&(Wl(i,e)&&Wl(e,i)&&ly(i,e)&&(bn(i.prev,i,e.prev)||bn(i,e.prev,e))||ya(i,e)&&bn(i.prev,i,i.next)>0&&bn(e.prev,e,e.next)>0)}function bn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ya(i,e){return i.x===e.x&&i.y===e.y}function t0(i,e,t,n){let s=Su(bn(i,e,t)),r=Su(bn(i,e,n)),o=Su(bn(t,n,i)),a=Su(bn(t,n,e));return!!(s!==r&&o!==a||s===0&&Eu(i,t,e)||r===0&&Eu(i,n,e)||o===0&&Eu(t,i,n)||a===0&&Eu(t,e,n))}function Eu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Su(i){return i>0?1:i<0?-1:0}function ay(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&t0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wl(i,e){return bn(i.prev,i,i.next)<0?bn(i,e,i.next)>=0&&bn(i,i.prev,e)>=0:bn(i,e,i.prev)<0||bn(i,i.next,e)<0}function ly(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function n0(i,e){let t=Hd(i.i,i.x,i.y),n=Hd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ig(i,e,t,n){let s=Hd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function sg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function hy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function xo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(og(s))s.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(og(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ai(i){let e={};for(let t=0;t<i.length;t++){let n=xo(i[t]);for(let s in n)e[s]=n[s]}return e}function og(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function i0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function my(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ay(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=i0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=my(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function ag(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function pg(i,e){return i.distance-e.distance}function Wd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wd(r[o],e,t,!0)}}function _p(i,e,t,n){let s=My(n);switch(t){case up:return i*e;case ba:return i*e/s.components*s.byteLength;case vh:return i*e/s.components*s.byteLength;case Qr:return i*e*2/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case hp:return i*e*3/s.components*s.byteLength;case cs:return i*e*4/s.components*s.byteLength;case _h:return i*e*4/s.components*s.byteLength;case $l:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Mh:return Math.max(i,16)*Math.max(e,8)/4;case wh:case Sh:return Math.max(i,8)*Math.max(e,8)/2;case bh:case Th:case Ch:case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dh:case ic:case Bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xh:case Yh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case Jh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sc:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function My(i){switch(i){case li:case op:return{byteLength:1,components:1};case Ma:case ap:case Vn:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case ws:case Ah:case mi:return{byteLength:4,components:1};case lp:case cp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var mg,Yd,Ag,po,gg,Ea,Hr,Si,Gn,mo,Sa,qd,Kd,Jd,os,Ao,xg,vg,yg,_g,as,Cn,wg,Eg,Gr,dr,Sg,Mg,bg,Tg,Dg,Cg,Rg,Bg,Ig,Bu,Iu,Pu,ca,Lu,Fu,Uu,Nu,ph,Pg,Lg,Ns,Zd,jd,$d,ep,tp,np,ip,Fd,Fg,sp,pr,Vr,Zl,jl,Qi,Rs,Ou,nn,mh,rp,ai,Ug,ls,li,op,ap,Ma,Ah,ws,mi,Vn,gh,xh,go,lp,cp,up,hp,cs,Is,Os,ba,vh,Qr,yh,_h,$l,ec,tc,nc,wh,Eh,Sh,Mh,bh,Th,Dh,Ch,Rh,ic,Bh,Ih,Ph,Lh,Fh,Uh,Nh,Oh,zh,kh,Hh,Gh,Vh,Qh,Wh,Xh,Yh,qh,Kh,Jh,sc,Zh,Ml,zu,Cu,Ud,Nd,Od,zd,Ng,jh,Og,mr,vi,bl,Tl,tn,Ru,zg,kg,Hg,Gg,fp,Vg,Qg,dp,pp,mp,$h,Ap,is,ua,A1,MA,ha,qg,Ps,di,rd,ku,xe,ii,H,ad,bA,vt,ld,TA,DA,Wt,Qo,Hu,y1,fa,_1,ud,_i,Ct,Gu,An,Rl,Vu,ht,Wo,ps,w1,E1,Dr,Zc,Hi,CA,RA,Wi,da,S1,BA,Xo,sr,jc,hl,M1,b1,IA,PA,LA,FA,T1,Yo,hd,fd,dd,wi,yt,D1,pa,Zg,ms,so,ct,pi,Bl,Bi,As,rr,md,or,qo,Ko,UA,Ad,gd,xd,vd,yd,_d,ma,Xi,ar,gs,$c,Jo,Zo,jo,Cr,Rr,ro,fl,eu,tu,oo,C1,Hn,nu,R1,mn,Il,ur,hr,_t,B1,dl,Ed,ss,I1,ns,Sd,$o,Gi,pl,Ds,iu,su,qt,Pl,xi,Aa,Md,P1,L1,Vi,F1,Ls,ga,ea,ml,ta,na,ia,Al,jg,ru,gl,ou,OA,bd,zA,Ll,lr,Td,lu,cu,xa,xs,kA,ao,uu,HA,hu,fu,du,GA,VA,QA,pu,mu,Au,Dd,gu,WA,xu,Ht,xl,XA,YA,qA,vl,yu,Cd,KA,Rd,Ir,Qu,Pr,JA,N1,Lr,vs,sa,ZA,_u,jA,O1,yl,_l,Yi,lo,z1,wu,Fr,$A,Wu,Fl,Ul,ys,Nl,Ol,Zn,qi,Gt,_s,Xu,Ki,va,Yu,eg,tg,Bd,Id,Pd,Ei,zl,qu,kl,Ku,Hl,Gl,uo,Ju,Zu,Vl,Fs,Gd,co,fr,uy,Ur,Us,Tn,St,Dn,rs,Yl,nf,dy,py,$t,ju,Nr,$u,eh,Or,th,nh,ih,sh,Ji,zr,rh,oh,ah,ql,kr,lh,ch,s0,uh,hh,Ld,cg,ug,fh,bu,Tu,Cs,Zi,Br,hg,fg,yi,Kl,Vd,Jl,_a,oa,aa,wa,dh,vp,gy,yp,xy,vy,yy,_y,wy,Ey,Sy,Du,Qd,yn,KT,dg,fo,Xd,wp=vn(()=>{mg=0,Yd=1,Ag=2,po=1,gg=2,Ea=3,Hr=0,Si=1,Gn=2,mo=0,Sa=1,qd=2,Kd=3,Jd=4,os=5,Ao=100,xg=101,vg=102,yg=103,_g=104,as=200,Cn=201,wg=202,Eg=203,Gr=204,dr=205,Sg=206,Mg=207,bg=208,Tg=209,Dg=210,Cg=211,Rg=212,Bg=213,Ig=214,Bu=0,Iu=1,Pu=2,ca=3,Lu=4,Fu=5,Uu=6,Nu=7,ph=0,Pg=1,Lg=2,Ns=0,Zd=1,jd=2,$d=3,ep=4,tp=5,np=6,ip=7,Fd="attached",Fg="detached",sp=300,pr=301,Vr=302,Zl=303,jl=304,Qi=1e3,Rs=1001,Ou=1002,nn=1003,mh=1004,rp=1005,ai=1006,Ug=1007,ls=1008,li=1009,op=1010,ap=1011,Ma=1012,Ah=1013,ws=1014,mi=1015,Vn=1016,gh=1017,xh=1018,go=1020,lp=35902,cp=35899,up=1021,hp=1022,cs=1023,Is=1026,Os=1027,ba=1028,vh=1029,Qr=1030,yh=1031,_h=1033,$l=33776,ec=33777,tc=33778,nc=33779,wh=35840,Eh=35841,Sh=35842,Mh=35843,bh=36196,Th=37492,Dh=37496,Ch=37488,Rh=37489,ic=37490,Bh=37491,Ih=37808,Ph=37809,Lh=37810,Fh=37811,Uh=37812,Nh=37813,Oh=37814,zh=37815,kh=37816,Hh=37817,Gh=37818,Vh=37819,Qh=37820,Wh=37821,Xh=36492,Yh=36494,qh=36495,Kh=36283,Jh=36284,sc=36285,Zh=36286,Ml=2300,zu=2301,Cu=2302,Ud=2303,Nd=2400,Od=2401,zd=2402,Ng=3200,jh=0,Og=1,mr="",vi="srgb",bl="srgb-linear",Tl="linear",tn="srgb",Ru=7680,zg=519,kg=512,Hg=513,Gg=514,fp=515,Vg=516,Qg=517,dp=518,pp=519,mp=35044,$h=35048,Ap="300 es",is=2e3,ua=2001;A1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(A1.Float16Array=Float16Array);MA={},ha=null;qg={[Bu]:Bu,[Pu]:Uu,[Lu]:Lu,[ca]:Fu,[Iu]:Iu,[Uu]:Pu,[Nu]:Nu,[Fu]:ca},Ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=Math.PI/180,ku=180/Math.PI;xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||c!==h||l!==d||u!==m){let A=c*h+l*d+u*m+f*v;A<0&&(h=-h,d=-d,m=-m,v=-v,A=-A);let g=1-a;if(A<.9995){let x=Math.acos(A),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,c=c*g+h*a,l=l*g+d*a,u=u*g+m*a,f=f*g+v*a}else{c=c*g+h*a,l=l*g+d*a,u=u*g+m*a,f=f*g+v*a;let x=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=x,l*=x,u*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+c*d-l*h,e[t+1]=c*m+u*h+l*f-a*d,e[t+2]=l*m+u*d+a*h-c*f,e[t+3]=u*m-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"YZX":this._x=h*u*f+l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f-h*d*m;break;case"XZY":this._x=h*u*f-l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f+h*d*m;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ad.copy(this).projectOnVector(e),this.sub(ad)}reflect(e){return this.sub(ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ad=new H,bA=new ii,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],v=s[0],A=s[3],g=s[6],x=s[1],S=s[4],w=s[7],D=s[2],_=s[5],p=s[8];return r[0]=o*v+a*x+c*D,r[3]=o*A+a*S+c*_,r[6]=o*g+a*w+c*p,r[1]=l*v+u*x+f*D,r[4]=l*A+u*S+f*_,r[7]=l*g+u*w+f*p,r[2]=h*v+d*x+m*D,r[5]=h*A+d*S+m*_,r[8]=h*g+d*w+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ld.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ld.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ld.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ld=new vt,TA=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),DA=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=v1();Hu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qo===void 0&&(Qo=Dl("canvas")),Qo.width=e.width,Qo.height=e.height;let s=Qo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cr(t[n]/255)*255):t[n]=cr(t[n]);return{data:t,width:e.width,height:e.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y1=0,fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cd(s[o].image)):r.push(cd(s[o]))}else r=cd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};_1=0,ud=new H,_i=class i extends Ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=ai,o=ls,a=cs,c=li,l=i.DEFAULT_ANISOTROPY,u=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Ar(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ud).x}get height(){return this.source.getSize(ud).y}get depth(){return this.source.getSize(ud).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){At(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case Ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case Ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=sp;_i.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=zt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],m=c[9],v=c[2],A=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-A)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+A)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,w=(d+1)/2,D=(g+1)/2,_=(u+h)/4,p=(f+v)/4,y=(m+A)/4;return S>w&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=p/n):w>D?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=y/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=p/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((A-m)*(A-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(A-m)/x,this.y=(f-v)/x,this.z=(h-u)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gu=class extends Ps{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Gu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rl=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vu=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,m,v,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,m,v,A)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,m,v,A){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=v,g[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wo.setFromMatrixColumn(e,0).length(),r=1/Wo.setFromMatrixColumn(e,1).length(),o=1/Wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,m=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,m=l*u,v=l*f;t[0]=h+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,m=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=a*u,v=a*f;t[0]=c*u,t[4]=m*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w1,e,E1)}lookAt(e,t,n){let s=this.elements;return Hi.subVectors(e,t),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),Dr.crossVectors(n,Hi),Dr.lengthSq()===0&&(Math.abs(n.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),Dr.crossVectors(n,Hi)),Dr.normalize(),Zc.crossVectors(Hi,Dr),s[0]=Dr.x,s[4]=Zc.x,s[8]=Hi.x,s[1]=Dr.y,s[5]=Zc.y,s[9]=Hi.y,s[2]=Dr.z,s[6]=Zc.z,s[10]=Hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],v=n[6],A=n[10],g=n[14],x=n[3],S=n[7],w=n[11],D=n[15],_=s[0],p=s[4],y=s[8],T=s[12],E=s[1],C=s[5],M=s[9],R=s[13],U=s[2],O=s[6],F=s[10],L=s[14],Q=s[3],G=s[7],J=s[11],k=s[15];return r[0]=o*_+a*E+c*U+l*Q,r[4]=o*p+a*C+c*O+l*G,r[8]=o*y+a*M+c*F+l*J,r[12]=o*T+a*R+c*L+l*k,r[1]=u*_+f*E+h*U+d*Q,r[5]=u*p+f*C+h*O+d*G,r[9]=u*y+f*M+h*F+d*J,r[13]=u*T+f*R+h*L+d*k,r[2]=m*_+v*E+A*U+g*Q,r[6]=m*p+v*C+A*O+g*G,r[10]=m*y+v*M+A*F+g*J,r[14]=m*T+v*R+A*L+g*k,r[3]=x*_+S*E+w*U+D*Q,r[7]=x*p+S*C+w*O+D*G,r[11]=x*y+S*M+w*F+D*J,r[15]=x*T+S*R+w*L+D*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],A=e[11],g=e[15],x=c*d-l*h,S=a*d-l*f,w=a*h-c*f,D=o*d-l*u,_=o*h-c*u,p=o*f-a*u;return t*(v*x-A*S+g*w)-n*(m*x-A*D+g*_)+s*(m*S-v*D+g*p)-r*(m*w-v*_+A*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],A=e[14],g=e[15],x=t*a-n*o,S=t*c-s*o,w=t*l-r*o,D=n*c-s*a,_=n*l-r*a,p=s*l-r*c,y=u*v-f*m,T=u*A-h*m,E=u*g-d*m,C=f*A-h*v,M=f*g-d*v,R=h*g-d*A,U=x*R-S*M+w*C+D*E-_*T+p*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(a*R-c*M+l*C)*O,e[1]=(s*M-n*R-r*C)*O,e[2]=(v*p-A*_+g*D)*O,e[3]=(h*_-f*p-d*D)*O,e[4]=(c*E-o*R-l*T)*O,e[5]=(t*R-s*E+r*T)*O,e[6]=(A*w-m*p-g*S)*O,e[7]=(u*p-h*w+d*S)*O,e[8]=(o*M-a*E+l*y)*O,e[9]=(n*E-t*M-r*y)*O,e[10]=(m*_-v*w+g*x)*O,e[11]=(f*w-u*_-d*x)*O,e[12]=(a*T-o*C-c*y)*O,e[13]=(t*C-n*T+s*y)*O,e[14]=(v*S-m*D-A*x)*O,e[15]=(u*D-f*S+h*x)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,m=r*f,v=o*u,A=o*f,g=a*f,x=c*l,S=c*u,w=c*f,D=n.x,_=n.y,p=n.z;return s[0]=(1-(v+g))*D,s[1]=(d+w)*D,s[2]=(m-S)*D,s[3]=0,s[4]=(d-w)*_,s[5]=(1-(h+g))*_,s[6]=(A+x)*_,s[7]=0,s[8]=(m+S)*p,s[9]=(A-x)*p,s[10]=(1-(h+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wo.set(s[0],s[1],s[2]).length(),a=Wo.set(s[4],s[5],s[6]).length(),c=Wo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ps.copy(this);let l=1/o,u=1/a,f=1/c;return ps.elements[0]*=l,ps.elements[1]*=l,ps.elements[2]*=l,ps.elements[4]*=u,ps.elements[5]*=u,ps.elements[6]*=u,ps.elements[8]*=f,ps.elements[9]*=f,ps.elements[10]*=f,t.setFromRotationMatrix(ps),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=is,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===is)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ua)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=is,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===is)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ua)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wo=new H,ps=new ht,w1=new H(0,0,0),E1=new H(1,1,1),Dr=new H,Zc=new H,Hi=new H,CA=new ht,RA=new ii,Wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return CA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(CA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return RA.setFromEuler(this),this.setFromQuaternion(RA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S1=0,BA=new H,Xo=new ii,sr=new ht,jc=new H,hl=new H,M1=new H,b1=new ii,IA=new H(1,0,0),PA=new H(0,1,0),LA=new H(0,0,1),FA={type:"added"},T1={type:"removed"},Yo={type:"childadded",child:null},hd={type:"childremoved",child:null},fd=!0,dd=!0,wi=class i extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Wi,n=new ii,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new vt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=fd,this.matrixWorldAutoUpdate=dd,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.premultiply(Xo),this}rotateX(e){return this.rotateOnAxis(IA,e)}rotateY(e){return this.rotateOnAxis(PA,e)}rotateZ(e){return this.rotateOnAxis(LA,e)}translateOnAxis(e,t){return BA.copy(e).applyQuaternion(this.quaternion),this.position.add(BA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(IA,e)}translateY(e){return this.translateOnAxis(PA,e)}translateZ(e){return this.translateOnAxis(LA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jc.copy(e):jc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(hl,jc,this.up):sr.lookAt(jc,hl,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(sr),this.quaternion.premultiply(Xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(FA),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(FA),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dd=e}};wi.DEFAULT_UP=new H(0,1,0);yt=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},D1={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let A=t.getJointPose(v,n),g=this._getHandJoint(l,v);A!==null&&(g.matrix.fromArray(A.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=A.radius),g.visible=A!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},so={h:0,s:0,l:0};ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=x1(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pd(o,r,e+1/3),this.g=pd(o,r,e),this.b=pd(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function n(r){r!==void 0&&parseFloat(r)<1&&At("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:At("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);At("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let n=Zg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):At("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Wt.workingToColorSpace(pi.copy(this),e),Math.round(zt(pi.r*255,0,255))*65536+Math.round(zt(pi.g*255,0,255))*256+Math.round(zt(pi.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(pi.copy(this),t);let n=pi.r,s=pi.g,r=pi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=vi){Wt.workingToColorSpace(pi.copy(this),e);let t=pi.r,n=pi.g,s=pi.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(so),ms.s===0&&(ms.h=so.h),so.s===0&&(so.h=ms.h);let n=od(ms.h,so.h,t),s=od(ms.s,so.s,t),r=od(ms.l,so.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new ct;ct.NAMES=Zg;Bl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},As=new H,rr=new H,md=new H,or=new H,qo=new H,Ko=new H,UA=new H,Ad=new H,gd=new H,xd=new H,vd=new Ct,yd=new Ct,_d=new Ct,ma=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),As.subVectors(e,t),s.cross(As);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){As.subVectors(s,t),rr.subVectors(n,t),md.subVectors(e,t);let o=As.dot(As),a=As.dot(rr),c=As.dot(md),l=rr.dot(rr),u=rr.dot(md),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,m=(o*u-a*c)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,or)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,or.x),c.addScaledVector(o,or.y),c.addScaledVector(a,or.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vd.setScalar(0),yd.setScalar(0),_d.setScalar(0),vd.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,n),_d.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vd,r.x),o.addScaledVector(yd,r.y),o.addScaledVector(_d,r.z),o}static isFrontFacing(e,t,n,s){return As.subVectors(n,t),rr.subVectors(e,t),As.cross(rr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return As.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),As.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qo.subVectors(s,n),Ko.subVectors(r,n),Ad.subVectors(e,n);let c=qo.dot(Ad),l=Ko.dot(Ad);if(c<=0&&l<=0)return t.copy(n);gd.subVectors(e,s);let u=qo.dot(gd),f=Ko.dot(gd);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(qo,o);xd.subVectors(e,r);let d=qo.dot(xd),m=Ko.dot(xd);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ko,a);let A=u*m-d*f;if(A<=0&&f-u>=0&&d-m>=0)return UA.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(UA,a);let g=1/(A+v+h);return o=v*g,a=h*g,t.copy(n).addScaledVector(qo,o).addScaledVector(Ko,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gs):gs.fromBufferAttribute(r,o),gs.applyMatrix4(e.matrixWorld),this.expandByPoint(gs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$c.copy(n.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gs),gs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fl),eu.subVectors(this.max,fl),Jo.subVectors(e.a,fl),Zo.subVectors(e.b,fl),jo.subVectors(e.c,fl),!wd(C1,Jo,Zo,jo,eu)))return!1;Cr.subVectors(Zo,Jo),Rr.subVectors(jo,Zo),ro.subVectors(Jo,jo);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-ro.z,ro.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,ro.z,0,-ro.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-ro.y,ro.x,0];return wd(t,Jo,Zo,jo,eu)?(tu.crossVectors(Cr,Rr),t=[tu.x,tu.y,tu.z],wd(t,Jo,Zo,jo,eu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new H,new H,new H,new H,new H,new H,new H,new H],gs=new H,$c=new Xi,Jo=new H,Zo=new H,jo=new H,Cr=new H,Rr=new H,ro=new H,fl=new H,eu=new H,tu=new H,oo=new H,C1=[1,0,0,0,1,0,0,0,1];Hn=new H,nu=new xe,R1=0,mn=class extends Ps{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mp,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXY(t,nu.x,nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix3(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jg(e,this.array)}},Il=class extends mn{constructor(e,t,n){super(new Uint8Array(e),t,n)}},ur=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hr=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_t=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},B1=new Xi,dl=new H,Ed=new H,ss=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);let t=dl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(Ed)),this.expandByPoint(dl.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I1=0,ns=new ht,Sd=new wi,$o=new H,Gi=new Xi,pl=new Xi,Ds=new H,iu=new H,su=new H,qt=class i extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m1(e)?hr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,t,n){return ns.makeTranslation(e,t,n),this.applyMatrix4(ns),this}scale(e,t,n){return ns.makeScale(e,t,n),this.applyMatrix4(ns),this}lookAt(e){return Sd.lookAt(e),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(iu.addVectors(this.boundingBox.min,Gi.min),su.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(iu),this.boundingBox.expandByPoint(su)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];pl.setFromBufferAttribute(a),this.morphTargetsRelative?(iu.addVectors(Gi.min,pl.min),su.addVectors(Gi.max,pl.max),Gi.expandByPoint(iu),Gi.expandByPoint(su)):(Gi.expandByPoint(pl.min),Gi.expandByPoint(pl.max))}Gi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ds.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ds));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ds.fromBufferAttribute(a,l),c&&($o.fromBufferAttribute(e,l),Ds.add($o)),s=Math.max(s,n.distanceToSquared(Ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new H,c[T]=new H;let u=new H,f=new H,h=new H,d=new xe,m=new xe,v=new xe,A=new H,g=new H;function x(T,E,C){l[T]=l[E]=l[C]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,C),f.sub(u),h.sub(u),m.sub(d),v.sub(d);let M=1/(m.x*v.y-v.x*m.y);isFinite(M)&&(A.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(M),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(M),a[T].add(A),a[E].add(A),a[C].add(A),c[T].add(g),c[E].add(g),c[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,E=S.length;T<E;++T){let C=S[T],M=C.start,R=C.count;for(let U=M,O=Math.min(e.count,M+R);U<O;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let w=new H,D=new H,_=new H,p=new H;function y(T){_.fromBufferAttribute(s,T),p.copy(_);let E=a[T];w.copy(E),w.sub(_.multiplyScalar(_.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),D.crossVectors(p,E);let M=D.dot(c[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,M)}for(let T=0,E=n.count;T<E;++T)l[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),v=e.getX(h+1),A=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,A),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,A),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(A,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ds.fromBufferAttribute(e,t),Ds.normalize(),e.setXYZ(t,Ds.x,Ds.y,Ds.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,m=0;for(let v=0,A=c.length;v<A;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let g=0;g<u;g++)h[m++]=l[d++]}return new mn(h,u,f)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mp,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=NA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=NA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};xi=new H,Aa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jg(e,this.data.array)}},Md=new H,P1=new H,L1=new vt,Vi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Md.subVectors(n,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L1.getNormalMatrix(e),s=this.coplanarPoint(Md).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F1=0,Ls=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Sa,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=dr,this.blendEquation=Ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ru,this.stencilZFail=Ru,this.stencilZPass=Ru,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){At(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ga=class extends Ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ml=new H,ta=new H,na=new H,ia=new xe,Al=new xe,jg=new ht,ru=new H,gl=new H,ou=new H,OA=new xe,bd=new xe,zA=new xe,Ll=class extends wi{constructor(e=new ga){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pl(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new Aa(n,3,0,!1)),ea.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=ea,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),jg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;au(ru.set(-.5,-.5,0),na,o,ta,s,r),au(gl.set(.5,-.5,0),na,o,ta,s,r),au(ou.set(.5,.5,0),na,o,ta,s,r),OA.set(0,0),bd.set(1,0),zA.set(1,1);let a=e.ray.intersectTriangle(ru,gl,ou,!1,ml);if(a===null&&(au(gl.set(-.5,.5,0),na,o,ta,s,r),bd.set(0,1),a=e.ray.intersectTriangle(ru,ou,gl,!1,ml),a===null))return;let c=e.ray.origin.distanceTo(ml);c<e.near||c>e.far||t.push({distance:c,point:ml.clone(),uv:ma.getInterpolation(ml,ru,gl,ou,OA,bd,zA,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};lr=new H,Td=new H,lu=new H,cu=new H,xa=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Td.copy(e).add(t).multiplyScalar(.5),lu.copy(t).sub(e).normalize(),cu.copy(this.origin).sub(Td);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lu),a=cu.dot(this.direction),c=-cu.dot(lu),l=cu.lengthSq(),u=Math.abs(1-o*o),f,h,d,m;if(u>0)if(f=o*c-a,h=o*a-c,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Td).addScaledVector(lu,h),d}intersectSphere(e,t){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);let n=lr.dot(this.direction),s=lr.dot(lr)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,A=t.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,w=Math.abs(c),D=Math.abs(l),_=Math.abs(u),p,y,T,E,C,M,R,U,O,F,L,Q;if(w>=D&&w>=_?(T=c,M=f,O=m,Q=g,c>=0?(p=l,y=u,E=h,C=d,R=v,U=A,F=x,L=S):(p=u,y=l,E=d,C=h,R=A,U=v,F=S,L=x)):D>=_?(T=l,M=h,O=v,Q=x,l>=0?(p=u,y=c,E=d,C=f,R=A,U=m,F=S,L=g):(p=c,y=u,E=f,C=d,R=m,U=A,F=g,L=S)):(T=u,M=d,O=A,Q=S,u>=0?(p=c,y=l,E=f,C=h,R=m,U=v,F=g,L=x):(p=l,y=c,E=h,C=f,R=v,U=m,F=x,L=g)),T===0)return null;let G=p/T,J=y/T,k=1/T,W=E-G*M,$=C-J*M,q=R-G*O,ie=U-J*O,X=F-G*Q,le=L-J*Q,ne=X*ie-le*q,te=W*le-$*X,ve=q*$-ie*W;if(s){if(ne<0||te<0||ve<0)return null}else if((ne<0||te<0||ve<0)&&(ne>0||te>0||ve>0))return null;let fe=ne+te+ve;if(fe===0)return null;let ce=k*(ne*M+te*O+ve*Q);return(fe>0?ce<0:ce>0)?null:this.at(ce/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kA=new ht,ao=new xa,uu=new ss,HA=new H,hu=new H,fu=new H,du=new H,GA=new H,VA=new H,QA=new H,pu=new xe,mu=new xe,Au=new xe,Dd=new Ct,gu=new Ct,WA=new H,xu=new H,Ht=class extends wi{constructor(e=new qt,t=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){gu.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=c[l];f!==0&&(Dd.fromBufferAttribute(o[l],t),a?gu.addScaledVector(Dd,f):gu.addScaledVector(Dd.sub(n),f))}n.add(gu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(r),ao.copy(e.ray).recast(e.near),!(uu.containsPoint(ao.origin)===!1&&(ao.intersectSphere(uu,HA)===null||ao.origin.distanceToSquared(HA)>(e.far-e.near)**2))&&(kA.copy(r).invert(),ao.copy(e.ray).applyMatrix4(kA),!(n.boundingBox!==null&&ao.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ao)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let A=h[m],g=o[A.materialIndex],x=Math.max(A.start,d.start),S=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let w=x,D=S;w<D;w+=3){let _=a.getX(w),p=a.getX(w+1),y=a.getX(w+2);s=vu(this,g,e,n,l,u,f,_,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let A=m,g=v;A<g;A+=3){let x=a.getX(A),S=a.getX(A+1),w=a.getX(A+2);s=vu(this,o,e,n,l,u,f,x,S,w),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let A=h[m],g=o[A.materialIndex],x=Math.max(A.start,d.start),S=Math.min(c.count,Math.min(A.start+A.count,d.start+d.count));for(let w=x,D=S;w<D;w+=3){let _=w,p=w+1,y=w+2;s=vu(this,g,e,n,l,u,f,_,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let A=m,g=v;A<g;A+=3){let x=A,S=A+1,w=A+2;s=vu(this,o,e,n,l,u,f,x,S,w),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};xl=new Ct,XA=new Ct,YA=new Ct,qA=new Ct,vl=new Ct,yu=new H,Cd=new ss,KA=new ht,Rd=new xa,Ir=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fd,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yu),this.boundingBox.expandByPoint(yu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ss),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yu),this.boundingSphere.expandByPoint(yu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cd.copy(this.boundingSphere),Cd.applyMatrix4(s),e.ray.intersectsSphere(Cd)!==!1&&(KA.copy(s).invert(),Rd.copy(e.ray).applyMatrix4(KA),!(this.boundingBox!==null&&Rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(vl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,vl),n.x=vl.x,n.y=vl.y,n.z=vl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fg?this.bindMatrixInverse.copy(this.bindMatrix).invert():At("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;XA.fromBufferAttribute(s.attributes.skinIndex,e),YA.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xl.copy(t),t.set(0,0,0,0)):(xl.set(t.x,t.y,t.z,1),t.set(0,0,0)),xl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=YA.getComponent(r);if(o!==0){let a=XA.getComponent(r);qA.copy(xl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(qA,o)}}return t.isVector4&&(t.w=xl.w),t.applyMatrix4(this.bindMatrixInverse)}},Qu=class extends wi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends _i{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,u=nn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},JA=new ht,N1=new ht,Lr=class i{constructor(e=[],t=[]){this.uuid=Ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){At("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:N1;JA.multiplyMatrices(a,t[r]),JA.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pr(t,e,e,cs,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(At("Skeleton: No bone found with UUID:",r),o=new Qu),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},vs=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new ht,ZA=new ht,_u=[],jA=new Xi,O1=new ht,yl=new Ht,_l=new ss,Yi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,O1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),jA.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(jA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),_l.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(_l)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(n),e.ray.intersectsSphere(_l)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),ZA.multiplyMatrices(n,sa),yl.matrixWorld=ZA,yl.raycast(e,_u);for(let o=0,a=_u.length;o<a;o++){let c=_u[o];c.instanceId=r,c.object=this,t.push(c)}_u.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,ba,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lo=new ss,z1=new xe(.5,.5),wu=new H,Fr=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=is,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],A=r[10],g=r[11],x=r[12],S=r[13],w=r[14],D=r[15];if(s[0].setComponents(l-o,d-u,g-m,D-x).normalize(),s[1].setComponents(l+o,d+u,g+m,D+x).normalize(),s[2].setComponents(l+a,d+f,g+v,D+S).normalize(),s[3].setComponents(l-a,d-f,g-v,D-S).normalize(),n)s[4].setComponents(c,h,A,w).normalize(),s[5].setComponents(l-c,d-h,g-A,D-w).normalize();else if(s[4].setComponents(l-c,d-h,g-A,D-w).normalize(),t===is)s[5].setComponents(l+c,d+h,g+A,D+w).normalize();else if(t===ua)s[5].setComponents(c,h,A,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lo)}intersectsSprite(e){lo.center.set(0,0,0);let t=z1.distanceTo(e.center);return lo.radius=.7071067811865476+t,lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(lo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wu.x=s.normal.x>0?e.max.x:e.min.x,wu.y=s.normal.y>0?e.max.y:e.min.y,wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$A=new ht,Wu=class i{constructor(){this.coordinateSystem=is,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$A.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix($A,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Fl=class extends _i{constructor(e=[],t=pr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ul=class extends _i{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends _i{constructor(e,t,n=ws,s,r,o,a=nn,c=nn,l,u=Is,f=1){if(u!==Is&&u!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nl=class extends ys{constructor(e,t=ws,n=pr,s,r,o=nn,a=nn,c,l=Is){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ol=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function m(v,A,g,x,S,w,D,_,p,y,T){let E=w/p,C=D/y,M=w/2,R=D/2,U=_/2,O=p+1,F=y+1,L=0,Q=0,G=new H;for(let J=0;J<F;J++){let k=J*C-R;for(let W=0;W<O;W++){let $=W*E-M;G[v]=$*x,G[A]=k*S,G[g]=U,l.push(G.x,G.y,G.z),G[v]=0,G[A]=0,G[g]=_>0?1:-1,u.push(G.x,G.y,G.z),f.push(W/p),f.push(1-J/y),L+=1}}for(let J=0;J<y;J++)for(let k=0;k<p;k++){let W=h+k+O*J,$=h+k+O*(J+1),q=h+(k+1)+O*(J+1),ie=h+(k+1)+O*J;c.push(W,$,ie),c.push($,q,ie),Q+=6}a.addGroup(d,Q,T),d+=Q,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qi=class i extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,m=n*2+r,v=s+1,A=new H,g=new H;for(let x=0;x<=m;x++){let S=0,w=0,D=0,_=0;if(x<=n){let T=x/n,E=T*Math.PI/2;w=-u-e*Math.cos(E),D=e*Math.sin(E),_=-e*Math.cos(E),S=T*f}else if(x<=n+r){let T=(x-n)/r;w=-u+T*t,D=e,_=0,S=f+T*h}else{let T=(x-n-r)/n,E=T*Math.PI/2;w=u+e*Math.sin(E),D=e*Math.cos(E),_=e*Math.sin(E),S=f+h+T*f}let p=Math.max(0,Math.min(1,S/d)),y=0;x===0?y=-.5/s:x===m&&(y=.5/s);for(let T=0;T<=s;T++){let E=T/s,C=E*Math.PI*2,M=Math.sin(C),R=Math.cos(C);g.x=-D*R,g.y=w,g.z=D*M,a.push(g.x,g.y,g.z),A.set(-D*R,_,D*M),A.normalize(),c.push(A.x,A.y,A.z),l.push(E+y,p)}if(x>0){let T=(x-1)*v;for(let E=0;E<s;E++){let C=T+E,M=T+E+1,R=x*v+E,U=x*v+E+1;o.push(C,M,R),o.push(M,U,R)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gt=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,v=[],A=n/2,g=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function x(){let w=new H,D=new H,_=0,p=(t-e)/n;for(let y=0;y<=r;y++){let T=[],E=y/r,C=E*(t-e)+e;for(let M=0;M<=s;M++){let R=M/s,U=R*c+a,O=Math.sin(U),F=Math.cos(U);D.x=C*O,D.y=-E*n+A,D.z=C*F,f.push(D.x,D.y,D.z),w.set(O,p,F).normalize(),h.push(w.x,w.y,w.z),d.push(R,1-E),T.push(m++)}v.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let E=v[T][y],C=v[T+1][y],M=v[T+1][y+1],R=v[T][y+1];(e>0||T!==0)&&(u.push(E,C,R),_+=3),(t>0||T!==r-1)&&(u.push(C,M,R),_+=3)}l.addGroup(g,_,0),g+=_}function S(w){let D=m,_=new xe,p=new H,y=0,T=w===!0?e:t,E=w===!0?1:-1;for(let M=1;M<=s;M++)f.push(0,A*E,0),h.push(0,E,0),d.push(.5,.5),m++;let C=m;for(let M=0;M<=s;M++){let U=M/s*c+a,O=Math.cos(U),F=Math.sin(U);p.x=T*F,p.y=A*E,p.z=T*O,f.push(p.x,p.y,p.z),h.push(0,E,0),_.x=O*.5+.5,_.y=F*.5*E+.5,d.push(_.x,_.y),m++}for(let M=0;M<s;M++){let R=D+M,U=C+M;w===!0?u.push(U,U+1,R):u.push(U+1,U,R),y+=3}l.addGroup(g,y,w===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xu=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new H,w=new H,D=new H;for(let _=0;_<t.length;_+=3)d(t[_+0],S),d(t[_+1],w),d(t[_+2],D),c(S,w,D,x)}function c(x,S,w,D){let _=D+1,p=[];for(let y=0;y<=_;y++){p[y]=[];let T=x.clone().lerp(w,y/_),E=S.clone().lerp(w,y/_),C=_-y;for(let M=0;M<=C;M++)M===0&&y===_?p[y][M]=T:p[y][M]=T.clone().lerp(E,M/C)}for(let y=0;y<_;y++)for(let T=0;T<2*(_-y)-1;T++){let E=Math.floor(T/2);T%2===0?(h(p[y][E+1]),h(p[y+1][E]),h(p[y][E])):(h(p[y][E+1]),h(p[y+1][E+1]),h(p[y+1][E]))}}function l(x){let S=new H;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(x),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function u(){let x=new H;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let w=A(x)/2/Math.PI+.5,D=g(x)/Math.PI+.5;o.push(w,1-D)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let S=o[x+0],w=o[x+2],D=o[x+4],_=Math.max(S,w,D),p=Math.min(S,w,D);_>.9&&p<.1&&(S<.2&&(o[x+0]+=1),w<.2&&(o[x+2]+=1),D<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,S){let w=x*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function m(){let x=new H,S=new H,w=new H,D=new H,_=new xe,p=new xe,y=new xe;for(let T=0,E=0;T<r.length;T+=9,E+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),_.set(o[E+0],o[E+1]),p.set(o[E+2],o[E+3]),y.set(o[E+4],o[E+5]),D.copy(x).add(S).add(w).divideScalar(3);let C=A(D);v(_,E+0,x,C),v(p,E+2,S,C),v(y,E+4,w,C)}}function v(x,S,w,D){D<0&&x.x===1&&(o[S]=x.x-1),w.x===0&&w.z===0&&(o[S]=D/2/Math.PI+.5)}function A(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new ht;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends Ki{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yu=class extends va{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};eg=new H,tg=new H,Bd=new gp,Id=new gp,Pd=new gp,Ei=class extends Ki{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(tg.subVectors(s[0],s[1]).add(s[0]),l=tg);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(eg.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=eg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),A=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),A<1e-4&&(A=v),Bd.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,m,v,A),Id.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,m,v,A),Pd.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,m,v,A)}else this.curveType==="catmullrom"&&(Bd.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Id.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Pd.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Bd.calc(c),Id.calc(c),Pd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};zl=class extends Ki{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sl(e,s.x,r.x,o.x,a.x),Sl(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qu=class extends Ki{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sl(e,s.x,r.x,o.x,a.x),Sl(e,s.y,r.y,o.y,a.y),Sl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends Ki{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ku=class extends Ki{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Ki{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(El(e,s.x,r.x,o.x),El(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends Ki{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(El(e,s.x,r.x,o.x),El(e,s.y,r.y,o.y),El(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ng(a,c.x,l.x,u.x,f.x),ng(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Yu,CatmullRomCurve3:Ei,CubicBezierCurve:zl,CubicBezierCurve3:qu,EllipseCurve:va,LineCurve:kl,LineCurve3:Ku,QuadraticBezierCurve:Hl,QuadraticBezierCurve3:Gl,SplineCurve:uo}),Zu=class extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vl=class extends Zu{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kl(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Hl(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new zl(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new va(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends Vl{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vl().fromJSON(s))}return this}};Gd=class{static triangulate(e,t,n=2){return Y1(e,t,n)}},co=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sg(e),rg(n,e);let o=e.length;t.forEach(sg);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,rg(n,t[c]);let a=Gd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};fr=class i extends qt{constructor(e=new Fs([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:uy,S,w=!1,D,_,p,y;if(g){S=g.getSpacedPoints(u),w=!0,h=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(u,ae),_=new H,p=new H,y=new H}h||(A=0,d=0,m=0,v=0);let T=a.extractPoints(l),E=T.shape,C=T.holes;!co.isClockWise(E)&&(E=E.reverse());for(let ae=0,we=C.length;ae<we;ae++){let _e=C[ae];co.isClockWise(_e)&&(C[ae]=_e.reverse())}function R(ae){let _e=10000000000000001e-36,Ue=ae[0];for(let be=1;be<=ae.length;be++){let Ge=be%ae.length,Le=ae[Ge],st=Le.x-Ue.x,ot=Le.y-Ue.y,Mt=st*st+ot*ot,Y=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Ue.x),Math.abs(Ue.y)),ln=_e*Y*Y;if(Mt<=ln){ae.splice(Ge,1),be--;continue}Ue=Le}}R(E),C.forEach(R);let U=C.length,O=E;for(let ae=0;ae<U;ae++){let we=C[ae];E=E.concat(we)}function F(ae,we,_e){return we||mt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(we,_e)}let L=E.length;function Q(ae,we,_e){let Ue,be,Ge,Le=ae.x-we.x,st=ae.y-we.y,ot=_e.x-ae.x,Mt=_e.y-ae.y,Y=Le*Le+st*st,ln=Le*Mt-st*ot;if(Math.abs(ln)>Number.EPSILON){let wt=Math.sqrt(Y),on=Math.sqrt(ot*ot+Mt*Mt),Re=we.x-st/wt,bt=we.y+Le/wt,Ke=_e.x-Mt/on,xt=_e.y+ot/on,z=((Ke-Re)*Mt-(xt-bt)*ot)/(Le*Mt-st*ot);Ue=Re+Le*z-ae.x,be=bt+st*z-ae.y;let B=Ue*Ue+be*be;if(B<=2)return new xe(Ue,be);Ge=Math.sqrt(B/2)}else{let wt=!1;Le>Number.EPSILON?ot>Number.EPSILON&&(wt=!0):Le<-Number.EPSILON?ot<-Number.EPSILON&&(wt=!0):Math.sign(st)===Math.sign(Mt)&&(wt=!0),wt?(Ue=-st,be=Le,Ge=Math.sqrt(Y)):(Ue=Le,be=st,Ge=Math.sqrt(Y/2))}return new xe(Ue/Ge,be/Ge)}let G=[];for(let ae=0,we=O.length,_e=we-1,Ue=ae+1;ae<we;ae++,_e++,Ue++)_e===we&&(_e=0),Ue===we&&(Ue=0),G[ae]=Q(O[ae],O[_e],O[Ue]);let J=[],k,W=G.concat();for(let ae=0,we=U;ae<we;ae++){let _e=C[ae];k=[];for(let Ue=0,be=_e.length,Ge=be-1,Le=Ue+1;Ue<be;Ue++,Ge++,Le++)Ge===be&&(Ge=0),Le===be&&(Le=0),k[Ue]=Q(_e[Ue],_e[Ge],_e[Le]);J.push(k),W=W.concat(k)}let $;if(A===0)$=co.triangulateShape(O,C);else{let ae=[],we=[];for(let _e=0;_e<A;_e++){let Ue=_e/A,be=d*Math.cos(Ue*Math.PI/2),Ge=m*Math.sin(Ue*Math.PI/2)+v;for(let Le=0,st=O.length;Le<st;Le++){let ot=F(O[Le],G[Le],Ge);te(ot.x,ot.y,-be),Ue===0&&ae.push(ot)}for(let Le=0,st=U;Le<st;Le++){let ot=C[Le];k=J[Le];let Mt=[];for(let Y=0,ln=ot.length;Y<ln;Y++){let wt=F(ot[Y],k[Y],Ge);te(wt.x,wt.y,-be),Ue===0&&Mt.push(wt)}Ue===0&&we.push(Mt)}}$=co.triangulateShape(ae,we)}let q=$.length,ie=m+v;for(let ae=0;ae<L;ae++){let we=h?F(E[ae],W[ae],ie):E[ae];w?(p.copy(D.normals[0]).multiplyScalar(we.x),_.copy(D.binormals[0]).multiplyScalar(we.y),y.copy(S[0]).add(p).add(_),te(y.x,y.y,y.z)):te(we.x,we.y,0)}for(let ae=1;ae<=u;ae++)for(let we=0;we<L;we++){let _e=h?F(E[we],W[we],ie):E[we];w?(p.copy(D.normals[ae]).multiplyScalar(_e.x),_.copy(D.binormals[ae]).multiplyScalar(_e.y),y.copy(S[ae]).add(p).add(_),te(y.x,y.y,y.z)):te(_e.x,_e.y,f/u*ae)}for(let ae=A-1;ae>=0;ae--){let we=ae/A,_e=d*Math.cos(we*Math.PI/2),Ue=m*Math.sin(we*Math.PI/2)+v;for(let be=0,Ge=O.length;be<Ge;be++){let Le=F(O[be],G[be],Ue);te(Le.x,Le.y,f+_e)}for(let be=0,Ge=C.length;be<Ge;be++){let Le=C[be];k=J[be];for(let st=0,ot=Le.length;st<ot;st++){let Mt=F(Le[st],k[st],Ue);w?te(Mt.x,Mt.y+S[u-1].y,S[u-1].x+_e):te(Mt.x,Mt.y,f+_e)}}}X(),le();function X(){let ae=s.length/3;if(h){let we=0,_e=L*we;for(let Ue=0;Ue<q;Ue++){let be=$[Ue];ve(be[2]+_e,be[1]+_e,be[0]+_e)}we=u+A*2,_e=L*we;for(let Ue=0;Ue<q;Ue++){let be=$[Ue];ve(be[0]+_e,be[1]+_e,be[2]+_e)}}else{for(let we=0;we<q;we++){let _e=$[we];ve(_e[2],_e[1],_e[0])}for(let we=0;we<q;we++){let _e=$[we];ve(_e[0]+L*u,_e[1]+L*u,_e[2]+L*u)}}n.addGroup(ae,s.length/3-ae,0)}function le(){let ae=s.length/3,we=0;ne(O,we),we+=O.length;for(let _e=0,Ue=C.length;_e<Ue;_e++){let be=C[_e];ne(be,we),we+=be.length}n.addGroup(ae,s.length/3-ae,1)}function ne(ae,we){let _e=ae.length;for(;--_e>=0;){let Ue=_e,be=_e-1;be<0&&(be=ae.length-1);for(let Ge=0,Le=u+A*2;Ge<Le;Ge++){let st=L*Ge,ot=L*(Ge+1),Mt=we+Ue+st,Y=we+be+st,ln=we+be+ot,wt=we+Ue+ot;fe(Mt,Y,ln,wt)}}}function te(ae,we,_e){c.push(ae),c.push(we),c.push(_e)}function ve(ae,we,_e){ce(ae),ce(we),ce(_e);let Ue=s.length/3,be=x.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);Qe(be[0]),Qe(be[1]),Qe(be[2])}function fe(ae,we,_e,Ue){ce(ae),ce(we),ce(Ue),ce(we),ce(_e),ce(Ue);let be=s.length/3,Ge=x.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);Qe(Ge[0]),Qe(Ge[1]),Qe(Ge[3]),Qe(Ge[1]),Qe(Ge[2]),Qe(Ge[3])}function ce(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function Qe(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ju[s.type]().fromJSON(s)),new i(n,e.options)}},uy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],A=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-f),new xe(h,1-m),new xe(v,1-g)]:[new xe(a,1-c),new xe(u,1-f),new xe(d,1-m),new xe(A,1-g)]}};Ur=class i extends Xu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Us=class i extends qt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new H,h=new xe,d=new H,m=new H,v=new H,A=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:A=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-A,d.z=g*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:A=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-A,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let S=n+x*u*s,w=Math.sin(S),D=Math.cos(S);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*w,f.y=e[_].y,f.z=e[_].x*D,o.push(f.x,f.y,f.z),h.x=x/t,h.y=_/(e.length-1),a.push(h.x,h.y);let p=c[3*_+0]*w,y=c[3*_+1],T=c[3*_+0]*D;l.push(p,y,T)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let w=S+x*e.length,D=w,_=w+e.length,p=w+e.length+1,y=w+1;r.push(D,_,y),r.push(p,y,_)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Tn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],m=[],v=[],A=[];for(let g=0;g<u;g++){let x=g*h-o;for(let S=0;S<l;S++){let w=S*f-r;m.push(w,-x,0),v.push(0,0,1),A.push(S/a),A.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let S=x+l*g,w=x+l*(g+1),D=x+1+l*(g+1),_=x+1+l*g;d.push(S,w,_),d.push(w,D,_)}this.setIndex(d),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},St=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new H,h=new H,d=[],m=[],v=[],A=[];for(let g=0;g<=n;g++){let x=[],S=g/n,w=o+S*a,D=e*Math.cos(w),_=Math.sqrt(e*e-D*D),p=0;g===0&&o===0?p=.5/t:g===n&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let T=y/t,E=s+T*r;f.x=-_*Math.cos(E),f.y=D,f.z=_*Math.sin(E),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),A.push(T+p,1-S),x.push(l++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let S=u[g][x+1],w=u[g][x],D=u[g+1][x],_=u[g+1][x+1];(g!==0||o>0)&&d.push(S,w,_),(g!==n-1||c<Math.PI)&&d.push(w,D,_)}this.setIndex(d),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new H,d=new H,m=new H;for(let v=0;v<=n;v++){let A=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(A))*Math.cos(x),d.y=(e+t*Math.cos(A))*Math.sin(x),d.z=t*Math.sin(A),l.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),m.subVectors(d,h).normalize(),u.push(m.x,m.y,m.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let A=1;A<=s;A++){let g=(s+1)*v+A-1,x=(s+1)*(v-1)+A-1,S=(s+1)*(v-1)+A,w=(s+1)*v+A;c.push(g,x,w),c.push(x,S,w)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},rs=class i extends qt{constructor(e=new Gl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new xe,u=new H,f=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function v(){for(let S=0;S<t;S++)A(S);A(r===!1?t:0),x(),g()}function A(S){u=e.getPointAt(S/t,u);let w=o.normals[S],D=o.binormals[S];for(let _=0;_<=s;_++){let p=_/s*Math.PI*2,y=Math.sin(p),T=-Math.cos(p);c.x=T*w.x+y*D.x,c.y=T*w.y+y*D.y,c.z=T*w.z+y*D.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let w=1;w<=s;w++){let D=(s+1)*(S-1)+(w-1),_=(s+1)*S+(w-1),p=(s+1)*S+w,y=(s+1)*(S-1)+w;m.push(D,_,y),m.push(_,p,y)}}function x(){for(let S=0;S<=t;S++)for(let w=0;w<=s;w++)l.x=S/t,l.y=w/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ju[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Yl=class extends Ls{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ct(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};nf={clone:xo,merge:Ai},dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dy,this.fragmentShader=py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=fy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ju=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nr=class extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$u=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Or=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},th=class extends Or{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Od:r=e,a=2*t-n;break;case zd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Od:o=e,c=2*n-t;break;case zd:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,A=v*m,g=-h*A+2*h*v-h*m,x=(1+h)*A+(-1.5-2*h)*v+(-.5+h)*m+1,S=(-1-d)*A+(1.5+d)*v+.5*m,w=d*A-d*v;for(let D=0;D!==a;++D)r[D]=g*o[u+D]+x*o[l+D]+S*o[c+D]+w*o[f+D];return r}},nh=class extends Or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},ih=class extends Or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sh=class extends Or{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),v=1-m;for(let A=0;A!==a;++A)r[A]=o[l+A]*v+o[c+A]*m;return r}let h=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[l+m],A=o[c+m],g=d*h+m*2,x=f[g],S=f[g+1],w=e*h+m*2,D=u[w],_=u[w+1],p=Ay(n,t,x,D,s);r[m]=i0(p,v,S,_,A)}return r}};Ji=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Mu(e.settings)&&(n.settings={inTangents:ra(e.settings.inTangents,Array),outTangents:ra(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ml:t=this.InterpolantFactoryMethodDiscrete;break;case zu:t=this.InterpolantFactoryMethodLinear;break;case Cu:t=this.InterpolantFactoryMethodSmooth;break;case Ud:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return At("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ml;case this.InterpolantFactoryMethodLinear:return zu;case this.InterpolantFactoryMethodSmooth:return Cu;case this.InterpolantFactoryMethodBezier:return Ud}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Mu(this.settings)&&(ag(this.settings.inTangents,e),ag(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Mu(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){mt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){mt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&g1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){mt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[h+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ji.prototype.ValueTypeName="";Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=zu;zr=class extends Ji{constructor(e,t,n){super(e,t,n)}};zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Ml;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;rh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}};rh.prototype.ValueTypeName="color";oh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}};oh.prototype.ValueTypeName="number";ah=class extends Or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},ql=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};ql.prototype.ValueTypeName="quaternion";ql.prototype.InterpolantFactoryMethodSmooth=void 0;kr=class extends Ji{constructor(e,t,n){super(e,t,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Ml;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;lh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}};lh.prototype.ValueTypeName="vector";ch=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s0=new ch,uh=class{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";hh=class extends wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ld=new ht,cg=new H,ug=new H,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(cg),ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ug),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ld,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bu=new H,Tu=new ii,Cs=new H,Zi=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bu,Tu,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Tu,Cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bu,Tu,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Tu,Cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Br=new H,hg=new xe,fg=new xe,yi=class extends Zi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ku*2*Math.atan(Math.tan(rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,hg,fg),t.subVectors(fg,hg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kl=class extends Zi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vd=class extends fh{constructor(){super(new Kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jl=class extends hh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new Vd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_a=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},oa=-90,aa=1,wa=class extends wi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yi(oa,aa,e,t);s.layers=this.layers,this.add(s);let r=new yi(oa,aa,e,t);r.layers=this.layers,this.add(r);let o=new yi(oa,aa,e,t);o.layers=this.layers,this.add(o);let a=new yi(oa,aa,e,t);a.layers=this.layers,this.add(a);let c=new yi(oa,aa,e,t);c.layers=this.layers,this.add(c);let l=new yi(oa,aa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dh=class extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vp="\\[\\]\\.:\\/",gy=new RegExp("["+vp+"]","g"),yp="[^"+vp+"]",xy="[^"+vp.replace("\\.","")+"]",vy=/((?:WC+[\/:])*)/.source.replace("WC",yp),yy=/(WCOD+)?/.source.replace("WCOD",xy),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yp),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yp),Ey=new RegExp("^"+vy+yy+_y+wy+"$"),Sy=["material","materials","bones","map"],Du=["__proto__","constructor","prototype"],Qd=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(e){let t=Ey.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){At("PropertyBinding: No target node found for track: "+this.path+".");return}if(Du.includes(n)||Du.includes(t.objectIndex)||Du.includes(s)||Du.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=Qd;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];KT=new Float32Array(1),dg=new ht,fo=class{constructor(e,t,n=0,s=1/0){this.ray=new xa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dg),this}intersectObject(e,t=!0,n=[]){return Wd(e,this,n,t),n.sort(pg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Wd(e[s],this,n,t);return n.sort(pg),n}};Xd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function b0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function By(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let v=h[d],A=h[m];A.start<=v.start+v.count+1?v.count=Math.max(v.count,A.start+A.count-v.start):(++d,h[d]=A)}h.length=d+1;for(let m=0,v=h.length;m<v;m++){let A=h[m];i.bufferSubData(u,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}function af(i,e,t){return new ac(i,{minFilter:ls,generateMipmaps:e,type:Vn,colorSpace:bl,depthBuffer:t})}function Da(i,e,t){return new $t({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Si,blending:mo,depthTest:!1,depthWrite:!1})}function r0(i){return Da(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function o0(i){return Da(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function dE(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function mE(i,e,t,n,s,r){let o=new ct(0),a=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,m=null;function v(D){let _=D.isScene===!0?D.background:null;if(_&&_.isTexture){let p=_.mapping;(p===pr||p===Vr||p===Zl||p===jl)&&D.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=A(D):_=e.get(_)}return _}function A(D){let _=D.background,p=d.get(D);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(D,p));let y=D.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==y){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new Mp(i)),p.renderTarget=m.fromTexture(_,y,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(D){let _=!1,p=v(D);p===null?S(o,a):p&&p.isColor&&(S(p,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(D,_){let p=v(_);p&&p.isCubeTexture?(l===void 0&&(l=new Ht(new Zn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:xo(ks.backgroundCube.uniforms),vertexShader:ks.backgroundCube.vertexShader,fragmentShader:ks.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pE.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(T0),l.material.toneMapped=Wt.getTransfer(p.colorSpace)!==tn,(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Ht(new Tn(2,2),new $t({name:"BackgroundMaterial",uniforms:xo(ks.background.uniforms),vertexShader:ks.background.vertexShader,fragmentShader:ks.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(p.colorSpace)!==tn,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function S(D,_){D.getRGB(sf,xp(i)),t.buffers.color.setClear(sf.r,sf.g,sf.b,_,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(D,_=1){o.set(D),a=_,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,S(o,a)},render:g,addToRenderList:x,dispose:w}}function AE(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(C,M,R,U,O){let F=!1,L=f(C,U,R,M);r!==L&&(r=L,l(r.object)),F=d(C,U,R,O),F&&m(C,U,R,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,w(C,M,R,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,M,R,U){let O=U.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let L=C.isInstancedMesh===!0?C.id:0,Q=F[L];Q===void 0&&(Q={},F[L]=Q);let G=Q[R.id];G===void 0&&(G={},Q[R.id]=G);let J=G[O];return J===void 0&&(J=h(c()),G[O]=J),J}function h(C){let M=[],R=[],U=[];for(let O=0;O<t;O++)M[O]=0,R[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:R,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,M,R,U){let O=r.attributes,F=M.attributes,L=0,Q=R.getAttributes();for(let G in Q)if(Q[G].location>=0){let k=O[G],W=F[G];if(W===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function m(C,M,R,U){let O={},F=M.attributes,L=0,Q=R.getAttributes();for(let G in Q)if(Q[G].location>=0){let k=F[G];k===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),O[G]=W,L++}r.attributes=O,r.attributesNum=L,r.index=U}function v(){let C=r.newAttributes;for(let M=0,R=C.length;M<R;M++)C[M]=0}function A(C){g(C,0)}function g(C,M){let R=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;R[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),O[C]!==M&&(i.vertexAttribDivisor(C,M),O[C]=M)}function x(){let C=r.newAttributes,M=r.enabledAttributes;for(let R=0,U=M.length;R<U;R++)M[R]!==C[R]&&(i.disableVertexAttribArray(R),M[R]=0)}function S(C,M,R,U,O,F,L){L===!0?i.vertexAttribIPointer(C,M,R,O,F):i.vertexAttribPointer(C,M,R,U,O,F)}function w(C,M,R,U){v();let O=U.attributes,F=R.getAttributes(),L=M.defaultAttributeValues;for(let Q in F){let G=F[Q];if(G.location>=0){let J=O[Q];if(J===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let k=J.normalized,W=J.itemSize,$=e.get(J);if($===void 0)continue;let q=$.buffer,ie=$.type,X=$.bytesPerElement,le=ie===i.INT||ie===i.UNSIGNED_INT||J.gpuType===Ah;if(J.isInterleavedBufferAttribute){let ne=J.data,te=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ve=J.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe,ne.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let fe=0;fe<G.locationSize;fe++)A(G.location+fe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let fe=0;fe<G.locationSize;fe++)S(G.location+fe,W/G.locationSize,ie,k,te*X,(ve+W/G.locationSize*fe)*X,le)}else{if(J.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)g(G.location+ne,J.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ne=0;ne<G.locationSize;ne++)A(G.location+ne);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ne=0;ne<G.locationSize;ne++)S(G.location+ne,W/G.locationSize,ie,k,W*X,W/G.locationSize*ne*X,le)}}else if(L!==void 0){let k=L[Q];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(G.location,k);break;case 3:i.vertexAttrib3fv(G.location,k);break;case 4:i.vertexAttrib4fv(G.location,k);break;default:i.vertexAttrib1fv(G.location,k)}}}}x()}function D(){T();for(let C in n){let M=n[C];for(let R in M){let U=M[R];for(let O in U){let F=U[O];for(let L in F)u(F[L].object),delete F[L];delete U[O]}}delete n[C]}}function _(C){if(n[C.id]===void 0)return;let M=n[C.id];for(let R in M){let U=M[R];for(let O in U){let F=U[O];for(let L in F)u(F[L].object),delete F[L];delete U[O]}}delete n[C.id]}function p(C){for(let M in n){let R=n[M];for(let U in R){let O=R[U];if(O[C.id]===void 0)continue;let F=O[C.id];for(let L in F)u(F[L].object),delete F[L];delete O[C.id]}}}function y(C){for(let M in n){let R=n[M],U=C.isInstancedMesh===!0?C.id:0,O=R[U];if(O!==void 0){for(let F in O){let L=O[F];for(let Q in L)u(L[Q].object),delete L[Q];delete O[F]}delete R[U],Object.keys(R).length===0&&delete n[M]}}}function T(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:A,disableUnusedAttributes:x}}function gE(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xE(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==cs&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==li&&p!==mi&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(At("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:A,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:w,maxSamples:D,samples:_}}function vE(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vi,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,v=f.clipIntersection,A=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!A)r?u(null):l();else{let x=r?0:n,S=x*4,w=g.clippingState||null;c.value=w,w=u(m,h,S,d);for(let D=0;D!==S;++D)w[D]=t[D];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let v=f!==null?f.length:0,A=null;if(v!==0){if(A=c.value,m!==!0||A===null){let g=d+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(A===null||A.length<g)&&(A=new Float32Array(g));for(let S=0,w=d;S!==v;++S,w+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(A,w),A[w+3]=o.constant}c.value=A,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,A}}function ME(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function bE(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function TE(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_E}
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
	`)}function DE(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Zl||d===jl)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new ac(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Zl||d===jl,v=d===pr||d===Vr;if(m||v){let A=t.get(h),g=A!==void 0?A.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new lf(i)),A=m?n.fromEquirectangular(h,A):n.fromCubemap(h,A),A.texture.pmremVersion=h.pmremVersion,t.set(h,A),A.texture;if(A!==void 0)return A.texture;{let x=h.image;return m&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new lf(i)),A=m?n.fromEquirectangular(h):n.fromCubemap(h),A.texture.pmremVersion=h.pmremVersion,t.set(h,A),h.addEventListener("dispose",u),A.texture):null}}}return h}function a(h,d){return d===Zl?h.mapping=pr:d===jl&&(h.mapping=Vr),h}function c(h){let d=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&d++;return d===m}function l(h){let d=h.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function CE(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function RE(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let A in m.attributes)e.remove(m.attributes[A]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let A in v)e.update(v[A],i.ARRAY_BUFFER)}function f(m){let v=m.index,A=m.attributes.position,g=0;if(A===void 0)return;let x=v!==null?v.count:A.count-1,S=A.count>=65535?hr:ur,w=new S(Math.ceil(x/3)*6,1),D=w.array;if(v!==null){let p=v.array;g=v.version;for(let y=0,T=0;y<x;y+=3){let E=p[y+0],C=p[y+1],M=p[y+2];D[T++]=E,D[T++]=C,D[T++]=C,D[T++]=M,D[T++]=M,D[T++]=E}}else{g=A.version;for(let p=0,y=0;p<x;p+=3){let T=p+0,E=p+1,C=p+2;D[y++]=T,D[y++]=E,D[y++]=E,D[y++]=C,D[y++]=C,D[y++]=T}}w.version=g;let _=r.get(m);_&&e.remove(_),r.set(m,w)}function h(m){let v=r.get(m);if(v){let A=m.index;A!==null&&v.version<A.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function BE(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let A=0;A<d;A++)v+=h[A];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function IE(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function PE(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let T=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let w=a.attributes.position.count*S,D=1;w>e.maxTextureSize&&(D=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let _=new Float32Array(w*D*4*f),p=new Rl(_,w,D,f);p.type=mi,p.needsUpdate=!0;let y=S*4;for(let E=0;E<f;E++){let C=A[E],M=g[E],R=x[E],U=w*D*4*E;for(let O=0;O<C.count;O++){let F=O*y;d===!0&&(s.fromBufferAttribute(C,O),_[U+F+0]=s.x,_[U+F+1]=s.y,_[U+F+2]=s.z,_[U+F+3]=0),m===!0&&(s.fromBufferAttribute(M,O),_[U+F+4]=s.x,_[U+F+5]=s.y,_[U+F+6]=s.z,_[U+F+7]=0),v===!0&&(s.fromBufferAttribute(R,O),_[U+F+8]=s.x,_[U+F+9]=s.y,_[U+F+10]=s.z,_[U+F+11]=R.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new xe(w,D)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function LE(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function UE(i,e,t,n,s,r){let o=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new qt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new ju({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ht(u,f),d=new Kl(-1,1,1,-1,0,1),m=null,v=null,A=!1,g,x=null,S=[],w=!1,D=performance.now();this.setSize=function(_,p){o.setSize(_,p),a!==null&&a.setSize(_,p),c!==null&&c.setSize(_,p);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(_,p)}},this.setEffects=function(_){S=_,w=S.length>0&&S[0].isRenderPass===!0;let p=o.width,y=o.height;S.length>0&&a===null&&(a=new An(p,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new An(p,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new ys(p,y),r===!0&&(l.format=Os,l.type=go)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<S.length;E++){let C=S[E];C.setSize&&C.setSize(p,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(_,p){if(A||_.toneMapping===Ns&&S.length===0)return!1;if(x=p,p!==null){let y=p.width,T=p.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return w===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Ns,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=g,A=!0;let p=performance.now(),y=(p-D)/1e3;D=p;let T=o,E=a;for(let C=0;C<S.length;C++){let M=S[C];M.enabled!==!1&&(M.render(_,E,T,y),M.needsSwap!==!1&&(T=E,E=E===a?c:a))}if(m!==_.outputColorSpace||v!==_.toneMapping){m=_.outputColorSpace,v=_.toneMapping,f.defines={},Wt.getTransfer(m)===tn&&(f.defines.SRGB_TRANSFER="");let C=FE[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(x),_.render(h,d),x=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}function Ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=c0[s];if(r===void 0&&(r=new Float32Array(s),c0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uf(i,e){let t=u0[e];t===void 0&&(t=new Int32Array(e),u0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function NE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function OE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2fv(this.addr,e),$n(t,e)}}function zE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jn(t,e))return;i.uniform3fv(this.addr,e),$n(t,e)}}function kE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4fv(this.addr,e),$n(t,e)}}function HE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$n(t,e)}else{if(jn(t,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),$n(t,n)}}function GE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$n(t,e)}else{if(jn(t,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),$n(t,n)}}function VE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$n(t,e)}else{if(jn(t,n))return;h0.set(n),i.uniformMatrix4fv(this.addr,!1,h0),$n(t,n)}}function QE(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function WE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2iv(this.addr,e),$n(t,e)}}function XE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3iv(this.addr,e),$n(t,e)}}function YE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4iv(this.addr,e),$n(t,e)}}function qE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function KE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2uiv(this.addr,e),$n(t,e)}}function JE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3uiv(this.addr,e),$n(t,e)}}function ZE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4uiv(this.addr,e),$n(t,e)}}function hf(i){return i.version===0&&(i.compareFunction=pp,i.needsUpdate=!0),i}function jE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hf(B0):r=R0,t.setTexture2D(e||r,s)}function $E(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||L0,s)}function eS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hf(I0):r=F0,t.setTextureCube(e||r,s)}function tS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||P0,s)}function nS(i){switch(i){case 5126:return NE;case 35664:return OE;case 35665:return zE;case 35666:return kE;case 35674:return HE;case 35675:return GE;case 35676:return VE;case 5124:case 35670:return QE;case 35667:case 35671:return WE;case 35668:case 35672:return XE;case 35669:case 35673:return YE;case 5125:return qE;case 36294:return KE;case 36295:return JE;case 36296:return ZE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}function iS(i,e){i.uniform1fv(this.addr,e)}function sS(i,e){let t=Ca(e,this.size,2);i.uniform2fv(this.addr,t)}function rS(i,e){let t=Ca(e,this.size,3);i.uniform3fv(this.addr,t)}function oS(i,e){let t=Ca(e,this.size,4);i.uniform4fv(this.addr,t)}function aS(i,e){let t=Ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lS(i,e){let t=Ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cS(i,e){let t=Ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uS(i,e){i.uniform1iv(this.addr,e)}function hS(i,e){i.uniform2iv(this.addr,e)}function fS(i,e){i.uniform3iv(this.addr,e)}function dS(i,e){i.uniform4iv(this.addr,e)}function pS(i,e){i.uniform1uiv(this.addr,e)}function mS(i,e){i.uniform2uiv(this.addr,e)}function AS(i,e){i.uniform3uiv(this.addr,e)}function gS(i,e){i.uniform4uiv(this.addr,e)}function xS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hf(B0):o=R0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function vS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||L0,r[o])}function yS(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hf(I0):o=F0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function _S(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||P0,r[o])}function wS(i){switch(i){case 5126:return iS;case 35664:return sS;case 35665:return rS;case 35666:return oS;case 35674:return aS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return uS;case 35667:case 35671:return hS;case 35668:case 35672:return fS;case 35669:case 35673:return dS;case 5125:return pS;case 36294:return mS;case 36295:return AS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return _S}}function p0(i,e){i.seq.push(e),i.map[e.id]=e}function ES(i,e,t){let n=i.name,s=n.length;for(Ep.lastIndex=0;;){let r=Ep.exec(n),o=Ep.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){p0(t,l===void 0?new bp(a,i,e):new Tp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Dp(a),p0(t,f)),t=f}}}function m0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function bS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function TS(i){Wt._getMatrix(A0,Wt.workingColorSpace,i);let e=`mat3( ${A0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Tl:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function g0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bS(i.getShaderSource(e),a)}else return r}function DS(i,e){let t=TS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function RS(i,e){let t=CS[e];return t===void 0?(At("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function BS(){Wt.getLuminanceCoefficients(rf);let i=rf.x.toFixed(4),e=rf.y.toFixed(4),t=rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function PS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function LS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oc(i){return i!==""}function x0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Cp(i){return i.replace(FS,US)}function US(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cp(t)}function y0(i){return i.replace(NS,OS)}function OS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function kS(i){return zS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function GS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function QS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VS[i.combine]||"ENVMAP_BLENDING_NONE"}function WS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=GS(t),f=QS(t),h=IS(t),d=PS(r),m=s.createProgram(),v,A,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oc).join(`
`),v.length>0&&(v+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oc).join(`
`),A.length>0&&(A+=`
`)):(v=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),A=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ns?"#define TONE_MAPPING":"",t.toneMapping!==Ns?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ns?RS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,DS("linearToOutputTexel",t.outputColorSpace),BS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),o=Cp(o),o=x0(o,t),o=v0(o,t),a=Cp(a),a=x0(a,t),a=v0(a,t),o=y0(o),a=y0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,A=["#define varying in",t.glslVersion===Ap?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ap?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let x=g+v+o,S=g+A+a,w=m0(s,s.VERTEX_SHADER,x),D=m0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,w),s.attachShader(m,D),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",M=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(D)||"",U=C.trim(),O=M.trim(),F=R.trim(),L=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,D);else{let G=g0(s,w,"vertex"),J=g0(s,D,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+G+`
`+J)}else U!==""?At("WebGLProgram: Program Info Log:",U):(O===""||F==="")&&(Q=!1);Q&&(E.diagnostics={runnable:L,programLog:U,vertexShader:{log:O,prefix:v},fragmentShader:{log:F,prefix:A}})}s.deleteShader(w),s.deleteShader(D),p=new Ta(s,m),y=LS(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,SS)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=D,this}function YS(i){return i===Qr||i===ic||i===sc}function qS(i,e,t,n,s,r){let o=new da,a=new Rp,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,y,T,E,C,M){let R=E.fog,U=C.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,L=e.get(p.envMap||O,F),Q=h[p.type],G=n.precision;p.precision!==null&&(G=n.getMaxPrecision(p.precision),G!==p.precision&&At("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,k=J!==void 0?J.length:0,W=0;U.morphAttributes.position!==void 0&&(W=1),U.morphAttributes.normal!==void 0&&(W=2),U.morphAttributes.color!==void 0&&(W=3);let $,q,ie,X;if(Q){let We=ks[Q];$=We.vertexShader,q=We.fragmentShader}else{$=p.vertexShader,q=p.fragmentShader;let We=a.getVertexShaderStage(p),Et=a.getFragmentShaderStage(p);a.update(p,We,Et),ie=We.id,X=Et.id}let le=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),te=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,fe=!!p.map,ce=!!p.matcap,Qe=!!L,ae=Qe&&L.isPMREMTexture===!0,we=!!p.aoMap,_e=!!p.lightMap,Ue=!!p.bumpMap&&p.wireframe===!1,be=!!p.normalMap,Ge=!!p.displacementMap,Le=!!p.emissiveMap,st=!!p.metalnessMap,ot=!!p.roughnessMap,Mt=p.anisotropy>0,Y=p.clearcoat>0,ln=p.diffuseRoughness>0,wt=p.dispersion>0,on=p.retroreflectivity>0,Re=p.iridescence>0,bt=p.sheen>0,Ke=p.transmission>0,xt=Mt&&!!p.anisotropyMap,z=Y&&!!p.clearcoatMap,B=Y&&!!p.clearcoatNormalMap,ee=Y&&!!p.clearcoatRoughnessMap,Se=ln&&!!p.diffuseRoughnessMap,ye=Re&&!!p.iridescenceMap,Be=Re&&!!p.iridescenceThicknessMap,Fe=bt&&!!p.sheenColorMap,me=bt&&!!p.sheenRoughnessMap,Ae=!!p.specularMap,Ie=!!p.specularColorMap,Ze=!!p.specularIntensityMap,V=Ke&&!!p.transmissionMap,de=Ke&&!!p.thicknessMap,Me=!!p.gradientMap,Te=!!p.alphaMap,Ce=p.alphaTest>0,Pe=!!p.alphaHash,pt=!!p.extensions,Ee=Ns;p.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ut=ae?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,$e={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:$,fragmentShader:q,defines:p.defines,customVertexShaderID:ie,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:te,instancingColor:te&&C.instanceColor!==null,instancingMorph:te&&C.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:fe,matcap:ce,envMap:Qe,envMapMode:Qe&&L.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:we,lightMap:_e,bumpMap:Ue,normalMap:be,displacementMap:Ge,emissiveMap:Le,normalMapObjectSpace:be&&p.normalMapType===Og,normalMapTangentSpace:be&&p.normalMapType===jh,packedNormalMap:be&&p.normalMapType===jh&&YS(p.normalMap.format),metalnessMap:st,roughnessMap:ot,anisotropy:Mt,anisotropyMap:xt,clearcoat:Y,clearcoatMap:z,clearcoatNormalMap:B,clearcoatRoughnessMap:ee,diffuseRoughness:ln,diffuseRoughnessMap:Se,dispersion:wt,retroreflection:on,iridescence:Re,iridescenceMap:ye,iridescenceThicknessMap:Be,sheen:bt,sheenColorMap:Fe,sheenRoughnessMap:me,specularMap:Ae,specularColorMap:Ie,specularIntensityMap:Ze,transmission:Ke,transmissionMap:V,thicknessMap:de,gradientMap:Me,opaque:p.transparent===!1&&p.blending===Sa&&p.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Pe,combine:p.combine,mapUv:fe&&d(p.map.channel),aoMapUv:we&&d(p.aoMap.channel),lightMapUv:_e&&d(p.lightMap.channel),bumpMapUv:Ue&&d(p.bumpMap.channel),normalMapUv:be&&d(p.normalMap.channel),displacementMapUv:Ge&&d(p.displacementMap.channel),emissiveMapUv:Le&&d(p.emissiveMap.channel),metalnessMapUv:st&&d(p.metalnessMap.channel),roughnessMapUv:ot&&d(p.roughnessMap.channel),anisotropyMapUv:xt&&d(p.anisotropyMap.channel),clearcoatMapUv:z&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:B&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(p.sheenRoughnessMap.channel),specularMapUv:Ae&&d(p.specularMap.channel),specularColorMapUv:Ie&&d(p.specularColorMap.channel),specularIntensityMapUv:Ze&&d(p.specularIntensityMap.channel),transmissionMapUv:V&&d(p.transmissionMap.channel),thicknessMapUv:de&&d(p.thicknessMap.channel),alphaMapUv:Te&&d(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||Mt),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(fe||Te),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:W,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(We=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:fe&&p.map.isVideoTexture===!0&&Wt.getTransfer(p.map.colorSpace)===tn,decodeVideoTextureEmissive:Le&&p.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(p.emissiveMap.colorSpace)===tn,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Gn,flipSided:p.side===Si,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:pt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&p.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function v(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)y.push(T),y.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(A(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function A(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){let y=h[p.type],T;if(y){let E=ks[y];T=nf.clone(E.uniforms)}else T=p.uniforms;return T}function S(p,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new WS(i,y,p,s),l.push(T),u.set(y,T)),T}function w(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function D(p){a.remove(p)}function _(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:w,releaseShaderCache:D,programs:l,dispose:_}}function KS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function w0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function E0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,v,A,g){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:A,group:g},i[e]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=m,x.materialVariant=o(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=A,x.group=g),e++,x}function c(h,d,m,v,A,g,x){x.reversedDepth===!0&&(A=-A);let S=a(h,d,m,v,A,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(h,d,m,v,A,g){let x=a(h,d,m,v,A,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,d){t.length>1&&t.sort(h||JS),n.length>1&&n.sort(d||w0),s.length>1&&s.sort(d||w0)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function ZS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new E0,i.set(n,[o])):s>=r.length?(o=new E0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ct};break;case"SpotLight":t={position:new H,direction:new H,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function $S(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function tM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nM(i){let e=new jS,t=$S(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ht,o=new ht;function a(l){let u=0,f=0,h=0,d=0,m=0,v=0,A=0,g=0,x=0,S=0,w=0,D=0,_=0,p=0,y=0,T=0;l.sort(tM);for(let C=0,M=l.length;C<M;C++){let R=l[C],U=R.color,O=R.intensity,F=R.distance,L=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Qr?L=R.shadow.map.texture:L=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=U.r*O,f+=U.g*O,h+=U.b*O;else if(R.isSunLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,J=t.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=L;let k=G.getViewportCount();for(let W=0;W<k;W++)n.sunShadowMatrix[v+W]=G.getMatrix(W),n.sunShadowCascade[v+W]=G._cascadeData[W];v+=k,m++}n.sun[d]=Q,d++}else if(R.isDirectionalLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,J=t.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.directionalShadow[A]=J,n.directionalShadowMap[A]=L,n.directionalShadowMatrix[A]=R.shadow.matrix,D++}n.directional[A]=Q,A++}else if(R.isSpotLight){let Q=e.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(U).multiplyScalar(O),Q.distance=F,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,n.spot[x]=Q;let G=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,G.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let J=t.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=L,p++}x++}else if(R.isRectAreaLight){let Q=e.get(R);Q.color.copy(U).multiplyScalar(O),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=Q,S++}else if(R.isPointLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let G=R.shadow,J=t.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=Q,g++}else if(R.isHemisphereLight){let Q=e.get(R);Q.skyColor.copy(R.color).multiplyScalar(O),Q.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[w]=Q,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.sunLength!==d||E.directionalLength!==A||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==S||E.hemiLength!==w||E.numSunShadows!==m||E.numDirectionalShadows!==D||E.numPointShadows!==_||E.numSpotShadows!==p||E.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=A,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,E.sunLength=d,E.directionalLength=A,E.pointLength=g,E.spotLength=x,E.rectAreaLength=S,E.hemiLength=w,E.numSunShadows=m,E.numDirectionalShadows=D,E.numPointShadows=_,E.numSpotShadows=p,E.numSpotMaps=y,n.version=eM++)}function c(l,u){let f=0,h=0,d=0,m=0,v=0,A=0,g=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let w=l[x];if(w.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),h++}else if(w.isSpotLight){let D=n.spot[m];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let D=n.rectArea[v];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let D=n.hemi[A];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(g),A++}}}return{setup:a,setupView:c,state:n}}function S0(i){let e=new nM(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function iM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new S0(i),e.set(s,[a])):r>=o.length?(a=new S0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function lM(i,e,t){let n=new Fr,s=new xe,r=new xe,o=new Ct,a=new $u,c=new eh,l={},u=t.maxTextureSize,f={[Hr]:Si,[Si]:Hr,[Gn]:Gn},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:sM,fragmentShader:rM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new qt;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(m,h),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let g=this.type;this.render=function(_,p,y){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||_.length===0)return;this.type===gg&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),M=i.state;M.setBlending(mo),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let R=g!==this.type;R&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=_.length;U<O;U++){let F=_[U],L=F.shadow;if(L===void 0){At("WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Q=L.getFrameExtents();s.multiply(Q),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,L.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||R===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ea){if(F.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new An(s.x,s.y,{format:Qr,type:Vn,minFilter:ai,magFilter:ai,generateMipmaps:!1}),L.map.texture.name=F.name+".shadowMap",L.map.depthTexture=new ys(s.x,s.y,mi),L.map.depthTexture.name=F.name+".shadowMapDepth",L.map.depthTexture.format=Is,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=nn,L.map.depthTexture.magFilter=nn}else F.isPointLight?(L.map=new ac(s.x),L.map.depthTexture=new Nl(s.x,ws)):(L.map=new An(s.x,s.y),L.map.depthTexture=new ys(s.x,s.y,ws)),L.map.depthTexture.name=F.name+".shadowMap",L.map.depthTexture.format=Is,this.type===po?(L.map.depthTexture.compareFunction=G?dp:fp,L.map.depthTexture.minFilter=ai,L.map.depthTexture.magFilter=ai):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=nn,L.map.depthTexture.magFilter=nn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let J=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();F.isPointLight!==!0&&L.updateMatrices(F,y);let k=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let W=0;W<J;W++){let $=L.getCamera(W);if(F.isPointLight){let q=L.camera,ie=L.matrix,X=F.distance||q.far;X!==q.far&&(q.far=X,q.updateProjectionMatrix()),rc.setFromMatrixPosition(F.matrixWorld),q.position.copy(rc),Sp.copy(q.position),Sp.add(oM[W]),q.up.copy(aM[W]),q.lookAt(Sp),q.updateMatrixWorld(),ie.makeTranslation(-rc.x,-rc.y,-rc.z),M0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(M0,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,W),i.clear();else{W===0&&(i.setRenderTarget(L.map),i.clear());let q=L.getViewport(W);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),M.viewport(o)}n=L.getFrustum(W),w(p,y,$,F,k,this.type)}L.isPointLightShadow!==!0&&this.type===Ea&&x(L,y),L.needsUpdate=!1}g=this.type,A.needsUpdate=!1,i.setRenderTarget(T,E,C)};function x(_,p){let y=e.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new An(s.x,s.y,{format:Qr,type:Vn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,y,h,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,y,d,v,null)}function S(_,p,y,T){let E=null,C=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)E=C;else if(E=y.isPointLight===!0?c:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let M=E.uuid,R=p.uuid,U=l[M];U===void 0&&(U={},l[M]=U);let O=U[R];O===void 0&&(O=E.clone(),U[R]=O,p.addEventListener("dispose",D)),E=O}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Ea?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let M=i.properties.get(E);M.light=y}return E}function w(_,p,y,T,E,C){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&C===Ea)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let U=e.update(_),O=_.material;if(Array.isArray(O)){let F=U.groups;for(let L=0,Q=F.length;L<Q;L++){let G=F[L],J=O[G.materialIndex];if(J&&J.visible){let k=S(_,J,T,C);_.onBeforeShadow(i,_,p,y,U,k,G),i.renderBufferDirect(y,null,U,k,_,G),_.onAfterShadow(i,_,p,y,U,k,G)}}}else if(O.visible){let F=S(_,O,T,C);_.onBeforeShadow(i,_,p,y,U,F,null),i.renderBufferDirect(y,null,U,F,_,null),_.onAfterShadow(i,_,p,y,U,F,null)}}let R=_.children;for(let U=0,O=R.length;U<O;U++)w(R[U],p,y,T,E,C)}function D(_){_.target.removeEventListener("dispose",D);for(let y in l){let T=l[y],E=_.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function cM(i,e){function t(){let V=!1,de=new Ct,Me=null,Te=new Ct(0,0,0,0);return{setMask:function(Ce){Me!==Ce&&!V&&(i.colorMask(Ce,Ce,Ce,Ce),Me=Ce)},setLocked:function(Ce){V=Ce},setClear:function(Ce,Pe,pt,Ee,ut){ut===!0&&(Ce*=Ee,Pe*=Ee,pt*=Ee),de.set(Ce,Pe,pt,Ee),Te.equals(de)===!1&&(i.clearColor(Ce,Pe,pt,Ee),Te.copy(de))},reset:function(){V=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let V=!1,de=!1,Me=null,Te=null,Ce=null;return{setReversed:function(Pe){if(de!==Pe){let pt=e.get("EXT_clip_control");Pe?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),de=Pe;let Ee=Ce;Ce=null,this.setClear(Ee)}},getReversed:function(){return de},setTest:function(Pe){Pe?ne(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Pe){Me!==Pe&&!V&&(i.depthMask(Pe),Me=Pe)},setFunc:function(Pe){if(de&&(Pe=qg[Pe]),Te!==Pe){switch(Pe){case Bu:i.depthFunc(i.NEVER);break;case Iu:i.depthFunc(i.ALWAYS);break;case Pu:i.depthFunc(i.LESS);break;case ca:i.depthFunc(i.LEQUAL);break;case Lu:i.depthFunc(i.EQUAL);break;case Fu:i.depthFunc(i.GEQUAL);break;case Uu:i.depthFunc(i.GREATER);break;case Nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Pe}},setLocked:function(Pe){V=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,de&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){V=!1,Me=null,Te=null,Ce=null,de=!1}}}function s(){let V=!1,de=null,Me=null,Te=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null;return{setTest:function($e){V||($e?ne(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!V&&(i.stencilMask($e),de=$e)},setFunc:function($e,We,Et){(Me!==$e||Te!==We||Ce!==Et)&&(i.stencilFunc($e,We,Et),Me=$e,Te=We,Ce=Et)},setOp:function($e,We,Et){(Pe!==$e||pt!==We||Ee!==Et)&&(i.stencilOp($e,We,Et),Pe=$e,pt=We,Ee=Et)},setLocked:function($e){V=$e},setClear:function($e){ut!==$e&&(i.clearStencil($e),ut=$e)},reset:function(){V=!1,de=null,Me=null,Te=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],v=null,A=!1,g=null,x=null,S=null,w=null,D=null,_=null,p=null,y=new ct(0,0,0),T=0,E=!1,C=null,M=null,R=null,U=null,O=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=Q>=2);let J=null,k={},W=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),q=new Ct().fromArray(W),ie=new Ct().fromArray($);function X(V,de,Me,Te){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(V,Pe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Me;pt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(de+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let le={};le[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(ca),be(!1),Ge(Yd),ne(i.CULL_FACE),_e(mo);function ne(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function te(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ve(V,de){return V===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===de&&h[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),h[i.DRAW_FRAMEBUFFER]=de,h[i.READ_FRAMEBUFFER]=de,!0):h[V]===de?!1:(i.bindFramebuffer(V,de),h[V]=de,!0)}function fe(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),h[V]||null}function ce(V,de){let Me=m,Te=!1;if(V){Me=d.get(de),Me===void 0&&(Me=[],d.set(de,Me));let Ce=V.textures;if(Me.length!==Ce.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,pt=Ce.length;Pe<pt;Pe++)Me[Pe]=i.COLOR_ATTACHMENT0+Pe;Me.length=Ce.length,Te=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Me)}function Qe(V){return v!==V?(i.useProgram(V),v=V,!0):!1}let ae={[Ao]:i.FUNC_ADD,[xg]:i.FUNC_SUBTRACT,[vg]:i.FUNC_REVERSE_SUBTRACT};ae[yg]=i.MIN,ae[_g]=i.MAX;let we={[as]:i.ZERO,[Cn]:i.ONE,[wg]:i.SRC_COLOR,[Gr]:i.SRC_ALPHA,[Dg]:i.SRC_ALPHA_SATURATE,[bg]:i.DST_COLOR,[Sg]:i.DST_ALPHA,[Eg]:i.ONE_MINUS_SRC_COLOR,[dr]:i.ONE_MINUS_SRC_ALPHA,[Tg]:i.ONE_MINUS_DST_COLOR,[Mg]:i.ONE_MINUS_DST_ALPHA,[Cg]:i.CONSTANT_COLOR,[Rg]:i.ONE_MINUS_CONSTANT_COLOR,[Bg]:i.CONSTANT_ALPHA,[Ig]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(V,de,Me,Te,Ce,Pe,pt,Ee,ut,$e){if(V===mo){A===!0&&(te(i.BLEND),A=!1);return}if(A===!1&&(ne(i.BLEND),A=!0),V!==os){if(V!==g||$e!==E){if((x!==Ao||D!==Ao)&&(i.blendEquation(i.FUNC_ADD),x=Ao,D=Ao),$e)switch(V){case Sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qd:i.blendFunc(i.ONE,i.ONE);break;case Kd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",V);break}else switch(V){case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",V);break}S=null,w=null,_=null,p=null,y.set(0,0,0),T=0,g=V,E=$e}return}Ce=Ce||de,Pe=Pe||Me,pt=pt||Te,(de!==x||Ce!==D)&&(i.blendEquationSeparate(ae[de],ae[Ce]),x=de,D=Ce),(Me!==S||Te!==w||Pe!==_||pt!==p)&&(i.blendFuncSeparate(we[Me],we[Te],we[Pe],we[pt]),S=Me,w=Te,_=Pe,p=pt),(Ee.equals(y)===!1||ut!==T)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ut),y.copy(Ee),T=ut),g=V,E=!1}function Ue(V,de){V.side===Gn?te(i.CULL_FACE):ne(i.CULL_FACE);let Me=V.side===Si;de&&(Me=!Me),be(Me),V.blending===Sa&&V.transparent===!1?_e(mo):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Te=V.stencilWrite;a.setTest(Te),Te&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),st(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(V){C!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),C=V)}function Ge(V){V!==mg?(ne(i.CULL_FACE),V!==M&&(V===Yd?i.cullFace(i.BACK):V===Ag?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),M=V}function Le(V){V!==R&&(L&&i.lineWidth(V),R=V)}function st(V,de,Me){V?(ne(i.POLYGON_OFFSET_FILL),(U!==de||O!==Me)&&(U=de,O=Me,o.getReversed()&&(de=-de,Me=-Me),i.polygonOffset(de,Me))):te(i.POLYGON_OFFSET_FILL)}function ot(V){V?ne(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Mt(V){V===void 0&&(V=i.TEXTURE0+F-1),J!==V&&(i.activeTexture(V),J=V)}function Y(V,de,Me){Me===void 0&&(J===null?Me=i.TEXTURE0+F-1:Me=J);let Te=k[Me];Te===void 0&&(Te={type:void 0,texture:void 0},k[Me]=Te),(Te.type!==V||Te.texture!==de)&&(J!==Me&&(i.activeTexture(Me),J=Me),i.bindTexture(V,de||le[V]),Te.type=V,Te.texture=de)}function ln(){let V=k[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function on(){try{i.compressedTexImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function Re(){try{i.texSubImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function bt(){try{i.texSubImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function z(){try{i.texStorage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function B(){try{i.texStorage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function ee(){try{i.texImage2D(...arguments)}catch(V){mt("WebGLState:",V)}}function Se(){try{i.texImage3D(...arguments)}catch(V){mt("WebGLState:",V)}}function ye(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function Be(V,de){f[V]!==de&&(i.pixelStorei(V,de),f[V]=de)}function Fe(V){q.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function me(V){ie.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ie.copy(V))}function Ae(V,de){let Me=l.get(de);Me===void 0&&(Me=new WeakMap,l.set(de,Me));let Te=Me.get(V);Te===void 0&&(Te=i.getUniformBlockIndex(de,V.name),i.uniformBlockBinding(de,Te,Te),Me.set(V,Te))}function Ie(V,de,Me){let Ce=l.get(de).get(V);c[Ce]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Me),c[Ce]=Me)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,k={},h={},c={},d=new WeakMap,m=[],v=null,A=!1,g=null,x=null,S=null,w=null,D=null,_=null,p=null,y=new ct(0,0,0),T=0,E=!1,C=null,M=null,R=null,U=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:te,bindFramebuffer:ve,getBoundFramebuffer:fe,drawBuffers:ce,useProgram:Qe,setBlending:_e,setMaterial:Ue,setFlipSided:be,setCullFace:Ge,setLineWidth:Le,setPolygonOffset:st,setScissorTest:ot,activeTexture:Mt,bindTexture:Y,unbindTexture:ln,compressedTexImage2D:wt,compressedTexImage3D:on,texImage2D:ee,texImage3D:Se,pixelStorei:Be,getParameter:ye,updateUBOMapping:Ae,uniformBlockBinding:Ie,texStorage2D:z,texStorage3D:B,texSubImage2D:Re,texSubImage3D:bt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:xt,scissor:Fe,viewport:me,reset:Ze}}function uM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,v=new FinalizationRegistry(z=>m.delete(z)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,B){return A?new OffscreenCanvas(z,B):Dl("canvas")}function x(z,B,ee){let Se=1,ye=xt(z);if((ye.width>ee||ye.height>ee)&&(Se=ee/Math.max(ye.width,ye.height)),Se<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Be=Math.floor(Se*ye.width),Fe=Math.floor(Se*ye.height);h===void 0&&(h=g(Be,Fe));let me=B?g(Be,Fe):h;return me.width=Be,me.height=Fe,me.getContext("2d").drawImage(z,0,0,Be,Fe),At("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Be+"x"+Fe+")."),me}else return"data"in z&&At("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),z;return z}function S(z){return z.type===mi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function w(z){i.generateMipmap(z)}function D(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(z,B,ee,Se,ye,Be=!1){if(z!==null){if(i[z]!==void 0)return i[z];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Fe;Se&&(Fe=e.get("EXT_texture_norm16"),Fe||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=B;if(B===i.RED&&(ee===i.FLOAT&&(me=i.R32F),ee===i.HALF_FLOAT&&(me=i.R16F),ee===i.UNSIGNED_BYTE&&(me=i.R8),ee===i.UNSIGNED_SHORT&&Fe&&(me=Fe.R16_EXT),ee===i.SHORT&&Fe&&(me=Fe.R16_SNORM_EXT)),B===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.R8UI),ee===i.UNSIGNED_SHORT&&(me=i.R16UI),ee===i.UNSIGNED_INT&&(me=i.R32UI),ee===i.BYTE&&(me=i.R8I),ee===i.SHORT&&(me=i.R16I),ee===i.INT&&(me=i.R32I)),B===i.RG&&(ee===i.FLOAT&&(me=i.RG32F),ee===i.HALF_FLOAT&&(me=i.RG16F),ee===i.UNSIGNED_BYTE&&(me=i.RG8),ee===i.UNSIGNED_SHORT&&Fe&&(me=Fe.RG16_EXT),ee===i.SHORT&&Fe&&(me=Fe.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RG8UI),ee===i.UNSIGNED_SHORT&&(me=i.RG16UI),ee===i.UNSIGNED_INT&&(me=i.RG32UI),ee===i.BYTE&&(me=i.RG8I),ee===i.SHORT&&(me=i.RG16I),ee===i.INT&&(me=i.RG32I)),B===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ee===i.UNSIGNED_INT&&(me=i.RGB32UI),ee===i.BYTE&&(me=i.RGB8I),ee===i.SHORT&&(me=i.RGB16I),ee===i.INT&&(me=i.RGB32I)),B===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ee===i.UNSIGNED_INT&&(me=i.RGBA32UI),ee===i.BYTE&&(me=i.RGBA8I),ee===i.SHORT&&(me=i.RGBA16I),ee===i.INT&&(me=i.RGBA32I)),B===i.RGB&&(ee===i.UNSIGNED_SHORT&&Fe&&(me=Fe.RGB16_EXT),ee===i.SHORT&&Fe&&(me=Fe.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),B===i.RGBA){let Ae=Be?Tl:Wt.getTransfer(ye);ee===i.FLOAT&&(me=i.RGBA32F),ee===i.HALF_FLOAT&&(me=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(me=Ae===tn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Fe&&(me=Fe.RGBA16_EXT),ee===i.SHORT&&Fe&&(me=Fe.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function p(z,B){let ee;return z?B===null||B===ws||B===go?ee=i.DEPTH24_STENCIL8:B===mi?ee=i.DEPTH32F_STENCIL8:B===Ma&&(ee=i.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===ws||B===go?ee=i.DEPTH_COMPONENT24:B===mi?ee=i.DEPTH_COMPONENT32F:B===Ma&&(ee=i.DEPTH_COMPONENT16),ee}function y(z,B){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==nn&&z.minFilter!==ai?Math.log2(Math.max(B.width,B.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?B.mipmaps.length:1}function T(z){let B=new WeakRef(z);n.get(z).__ref=B,m.add(B),v.register(z,B,B)}function E(z){let B=n.get(z).__ref;B!==void 0&&(m.delete(B),v.unregister(B))}function C(z){R(z.target)}function M(z){U(z.target)}function R(z){z.removeEventListener("dispose",C),E(z),F(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&f.delete(z)}function U(z){z.removeEventListener("dispose",M),E(z),Q(z)}function O(){for(let z of m){let B=z.deref();B!==void 0&&(B.isRenderTarget===!0?U(B):R(B))}m.clear(),f.clear()}function F(z){let B=n.get(z);if(B.__webglInit===void 0)return;let ee=z.source,Se=d.get(ee);if(Se){let ye=Se[B.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&L(z),Object.keys(Se).length===0&&d.delete(ee)}n.remove(z)}function L(z){let B=n.get(z);i.deleteTexture(B.__webglTexture);let ee=z.source,Se=d.get(ee);delete Se[B.__cacheKey],o.memory.textures--}function Q(z){let B=n.get(z);B.__depthDisposeCallback&&B.__depthDisposeCallback();let ee=z.depthTexture;if(ee&&ee.renderTarget===z&&R(ee),z.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(B.__webglFramebuffer[ye]))for(let Be=0;Be<B.__webglFramebuffer[ye].length;Be++)i.deleteFramebuffer(B.__webglFramebuffer[ye][Be]);else i.deleteFramebuffer(B.__webglFramebuffer[ye]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[ye])}else{if(Array.isArray(B.__webglFramebuffer))for(let ye=0;ye<B.__webglFramebuffer.length;ye++)i.deleteFramebuffer(B.__webglFramebuffer[ye]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ye=0;ye<B.__webglColorRenderbuffer.length;ye++)B.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[ye]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let Se=z.textures;for(let ye=0,Be=Se.length;ye<Be;ye++){let Fe=n.get(Se[ye]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),o.memory.textures--),n.remove(Se[ye])}n.remove(z)}let G=0;function J(){G=0}function k(){return G}function W(z){G=z}function $(){let z=G;return z>=s.maxTextures&&At("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,z}function q(z){let B=[];return B.push(z.wrapS),B.push(z.wrapT),B.push(z.wrapR||0),B.push(z.magFilter),B.push(z.minFilter),B.push(z.anisotropy),B.push(z.internalFormat),B.push(z.format),B.push(z.type),B.push(z.generateMipmaps),B.push(z.mipmapsAutoUpdate),B.push(z.premultiplyAlpha),B.push(z.flipY),B.push(z.unpackAlignment),B.push(z.colorSpace),B.join()}function ie(z,B){let ee=n.get(z);if(z.isVideoTexture&&bt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ee.__version!==z.version){let Se=z.image;if(Se===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(ee,z,B);return}}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+B)}function X(z,B){let ee=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){_e(ee,z,B);return}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+B)}function le(z,B){let ee=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){_e(ee,z,B);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+B)}function ne(z,B){let ee=n.get(z);if(z.version>0&&ee.__version!==z.version){Ue(ee,z,B);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+B)}let te={[Qi]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[Ou]:i.MIRRORED_REPEAT},ve={[nn]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[rp]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Ug]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},fe={[kg]:i.NEVER,[pp]:i.ALWAYS,[Hg]:i.LESS,[fp]:i.LEQUAL,[Gg]:i.EQUAL,[dp]:i.GEQUAL,[Vg]:i.GREATER,[Qg]:i.NOTEQUAL};function ce(z,B){let ee=B.magFilter,Se=B.minFilter;if(B.type===mi&&B.format!==Is&&B.format!==Os&&e.has("OES_texture_float_linear")===!1&&((ee!==nn||Se!==nn&&Se!==mh)&&Bs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=nn,Se=Se!==nn&&Se!==ai&&B.mipmaps.length>0?mh:nn),i.texParameteri(z,i.TEXTURE_WRAP_S,te[B.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,te[B.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,te[B.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ve[ee]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ve[Se]),B.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,fe[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===nn||B.minFilter!==rp&&B.minFilter!==ls||B.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function Qe(z,B){let ee=!1;z.__webglInit===void 0&&(z.__webglInit=!0,B.addEventListener("dispose",C),T(B));let Se=B.source,ye=d.get(Se);ye===void 0&&(ye={},d.set(Se,ye));let Be=q(B);if(Be!==z.__cacheKey){ye[Be]===void 0&&(ye[Be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ye[Be].usedTimes++;let Fe=ye[z.__cacheKey];Fe!==void 0&&(ye[z.__cacheKey].usedTimes--,Fe.usedTimes===0&&L(B)),z.__cacheKey=Be,z.__webglTexture=ye[Be].texture}return ee}function ae(z,B,ee){return Math.floor(Math.floor(z/ee)/B)}function we(z,B,ee,Se){let Be=z.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,ee,Se,B.data);else{Be.sort((Ze,V)=>Ze.start-V.start);let Fe=0;for(let Ze=1;Ze<Be.length;Ze++){let V=Be[Fe],de=Be[Ze],Me=V.start+V.count,Te=ae(de.start,B.width,4),Ce=ae(V.start,B.width,4);de.start<=Me+1&&Te===Ce&&ae(de.start+de.count-1,B.width,4)===Te?V.count=Math.max(V.count,de.start+de.count-V.start):(++Fe,Be[Fe]=de)}Be.length=Fe+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let Ze=0,V=Be.length;Ze<V;Ze++){let de=Be[Ze],Me=Math.floor(de.start/4),Te=Math.ceil(de.count/4),Ce=Me%B.width,Pe=Math.floor(Me/B.width),pt=Te,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,pt,Ee,ee,Se,B.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function _e(z,B,ee){let Se=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(Se=i.TEXTURE_3D);let ye=Qe(z,B),Be=B.source;t.bindTexture(Se,z.__webglTexture,i.TEXTURE0+ee);let Fe=n.get(Be);if(Be.version!==Fe.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let Ee=Wt.getPrimaries(Wt.workingColorSpace),ut=B.colorSpace===mr?null:Wt.getPrimaries(B.colorSpace),$e=B.colorSpace===mr||Ee===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let Ae=x(B.image,!1,s.maxTextureSize);Ae=Ke(B,Ae);let Ie=r.convert(B.format,B.colorSpace),Ze=r.convert(B.type),V=_(B.internalFormat,Ie,Ze,B.normalized,B.colorSpace,B.isVideoTexture);ce(Se,B);let de,Me=B.mipmaps,Te=B.isVideoTexture!==!0,Ce=Fe.__version===void 0||ye===!0,Pe=Be.dataReady,pt=y(B,Ae);if(B.isDepthTexture)V=p(B.format===Os,B.type),Ce&&(Te?t.texStorage2D(i.TEXTURE_2D,1,V,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,V,Ae.width,Ae.height,0,Ie,Ze,null));else if(B.isDataTexture)if(Me.length>0){Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,V,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,V,de.width,de.height,0,Ie,Ze,de.data);B.generateMipmaps=!1}else Te?(Ce&&t.texStorage2D(i.TEXTURE_2D,pt,V,Ae.width,Ae.height),Pe&&we(B,Ae,Ie,Ze)):t.texImage2D(i.TEXTURE_2D,0,V,Ae.width,Ae.height,0,Ie,Ze,Ae.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Te&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,V,Me[0].width,Me[0].height,Ae.depth);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)if(de=Me[Ee],B.format!==cs)if(Ie!==null)if(Te){if(Pe)if(B.layerUpdates.size>0){let $e=_p(de.width,de.height,B.format,B.type);for(let We of B.layerUpdates){let Et=de.data.subarray(We*$e/de.data.BYTES_PER_ELEMENT,(We+1)*$e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,We,de.width,de.height,1,Ie,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,Ae.depth,Ie,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,V,de.width,de.height,Ae.depth,0,de.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,Ae.depth,Ie,Ze,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,V,de.width,de.height,Ae.depth,0,Ie,Ze,de.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,V,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],B.format!==cs?Ie!==null?Te?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,V,de.width,de.height,0,de.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,V,de.width,de.height,0,Ie,Ze,de.data)}else if(B.isDataArrayTexture)if(Te){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,V,Ae.width,Ae.height,Ae.depth),Pe)if(B.layerUpdates.size>0){let Ee=_p(Ae.width,Ae.height,B.format,B.type);for(let ut of B.layerUpdates){let $e=Ae.data.subarray(ut*Ee/Ae.data.BYTES_PER_ELEMENT,(ut+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Ae.width,Ae.height,1,Ie,Ze,$e)}B.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ie,Ze,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,Ae.width,Ae.height,Ae.depth,0,Ie,Ze,Ae.data);else if(B.isData3DTexture)Te?(Ce&&t.texStorage3D(i.TEXTURE_3D,pt,V,Ae.width,Ae.height,Ae.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ie,Ze,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,V,Ae.width,Ae.height,Ae.depth,0,Ie,Ze,Ae.data);else if(B.isFramebufferTexture){if(Ce)if(Te)t.texStorage2D(i.TEXTURE_2D,pt,V,Ae.width,Ae.height);else{let Ee=Ae.width,ut=Ae.height;for(let $e=0;$e<pt;$e++)t.texImage2D(i.TEXTURE_2D,$e,V,Ee,ut,0,Ie,Ze,null),Ee>>=1,ut>>=1}}else if(B.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),Ae.hasAttribute("drawable")||Ae.setAttribute("drawable",""),Ae.parentNode!==Ee){Ee.appendChild(Ae),f.add(B),Ee.onpaint=Et=>{let wn=Et.changedElements;for(let Ci of f)wn.includes(Ci.image)&&(Ci.needsUpdate=!0)},Ee.requestPaint();return}let ut;try{ut=Ee.getElementImageDefaultSize(Ae)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;Ee.requestPaint();return}let $e=Math.ceil(ut.width),We=Math.ceil(ut.height);if($e===0||We===0)return;(Ce||z.__width!==$e||z.__height!==We)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,We,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=$e,z.__height=We),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ae,{width:$e,height:We}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Te&&Ce){let Ee=xt(Me[0]);t.texStorage2D(i.TEXTURE_2D,pt,V,Ee.width,Ee.height)}for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ie,Ze,de):t.texImage2D(i.TEXTURE_2D,Ee,V,Ie,Ze,de);B.generateMipmaps=!1}else if(Te){if(Ce){let Ee=xt(Ae);t.texStorage2D(i.TEXTURE_2D,pt,V,Ee.width,Ee.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ze,Ae)}else t.texImage2D(i.TEXTURE_2D,0,V,Ie,Ze,Ae);S(B)&&B.mipmapsAutoUpdate===!0&&w(Se),Fe.__version=Be.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function Ue(z,B,ee){if(B.image.length!==6)return;let Se=Qe(z,B),ye=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ee);let Be=n.get(ye);if(ye.version!==Be.__version||Se===!0){t.activeTexture(i.TEXTURE0+ee);let Fe=Wt.getPrimaries(Wt.workingColorSpace),me=B.colorSpace===mr?null:Wt.getPrimaries(B.colorSpace),Ae=B.colorSpace===mr||Fe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ie=B.isCompressedTexture||B.image[0].isCompressedTexture,Ze=B.image[0]&&B.image[0].isDataTexture,V=[];for(let We=0;We<6;We++)!Ie&&!Ze?V[We]=x(B.image[We],!0,s.maxCubemapSize):V[We]=Ze?B.image[We].image:B.image[We],V[We]=Ke(B,V[We]);let de=V[0],Me=r.convert(B.format,B.colorSpace),Te=r.convert(B.type),Ce=_(B.internalFormat,Me,Te,B.normalized,B.colorSpace),Pe=B.isVideoTexture!==!0,pt=Be.__version===void 0||Se===!0,Ee=ye.dataReady,ut=y(B,de);ce(i.TEXTURE_CUBE_MAP,B);let $e;if(B.isDepthTexture){if(Ce=p(B.format===Os,B.type),pt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,de.width,de.height);else for(let We=0;We<6;We++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ce,de.width,de.height,0,Me,Te,null)}else if(Ie){Pe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,de.width,de.height);for(let We=0;We<6;We++){$e=V[We].mipmaps;for(let Et=0;Et<$e.length;Et++){let wn=$e[Et];B.format!==cs?Me!==null?Pe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,0,0,wn.width,wn.height,Me,wn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,Ce,wn.width,wn.height,0,wn.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,0,0,wn.width,wn.height,Me,Te,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et,Ce,wn.width,wn.height,0,Me,Te,wn.data)}}}else{if($e=B.mipmaps,Pe&&pt){$e.length>0&&ut++;let We=xt(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,We.width,We.height)}for(let We=0;We<6;We++)if(Ze){Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,V[We].width,V[We].height,Me,Te,V[We].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ce,V[We].width,V[We].height,0,Me,Te,V[We].data);for(let Et=0;Et<$e.length;Et++){let Ci=$e[Et].image[We].image;Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,0,0,Ci.width,Ci.height,Me,Te,Ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,Ce,Ci.width,Ci.height,0,Me,Te,Ci.data)}}else{Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Me,Te,V[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ce,Me,Te,V[We]);for(let Et=0;Et<$e.length;Et++){let wn=$e[Et];Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,0,0,Me,Te,wn.image[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Et+1,Ce,Me,Te,wn.image[We])}}}S(B)&&B.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Be.__version=ye.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function be(z,B,ee,Se,ye,Be){let Fe=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Ae=_(ee.internalFormat,Fe,me,ee.normalized,ee.colorSpace),Ie=n.get(B),Ze=n.get(ee);if(Ze.__renderTarget=B,!Ie.__hasExternalTextures){let V=Math.max(1,B.width>>Be),de=Math.max(1,B.height>>Be);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Be,Ae,V,de,B.depth,0,Fe,me,null):t.texImage2D(ye,Be,Ae,V,de,0,Fe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Re(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ye,Ze.__webglTexture,0,on(B)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,ye,Ze.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(z,B,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,z),B.depthBuffer){let Se=B.depthTexture,ye=Se&&Se.isDepthTexture?Se.type:null,Be=p(B.stencilBuffer,ye),Fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(B),Be,B.width,B.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(B),Be,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Be,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,z)}else{let Se=B.textures;for(let ye=0;ye<Se.length;ye++){let Be=Se[ye],Fe=r.convert(Be.format,Be.colorSpace),me=r.convert(Be.type),Ae=_(Be.internalFormat,Fe,me,Be.normalized,Be.colorSpace);Re(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(B),Ae,B.width,B.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(B),Ae,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(z,B,ee){let Se=B.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=n.get(B.depthTexture);ye.__renderTarget=B;let Be=Se?B.depthTexture.image[0]:B.depthTexture.image;(!ye.__webglTexture||Be.width!==B.width||Be.height!==B.height)&&(Be.width=B.width,Be.height=B.height,B.depthTexture.needsUpdate=!0),Se?ne(B.depthTexture,0):ie(B.depthTexture,0);let Fe=ye.__webglTexture,me=on(B),Ae=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ie=B.depthTexture.format===Os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===Is)Re(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Ae,Fe,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Ae,Fe,0);else if(B.depthTexture.format===Os)Re(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Ae,Fe,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Ae,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(z){let B=n.get(z),ee=z.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==z.depthTexture){let Se=z.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),Se){let ye=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,Se.removeEventListener("dispose",ye)};Se.addEventListener("dispose",ye),B.__depthDisposeCallback=ye}B.__boundDepthTexture=Se}if(z.depthTexture&&!B.__autoAllocateDepthBuffer)if(ee)for(let Se=0;Se<6;Se++)Le(B.__webglFramebuffer[Se],z,Se);else z.texture.mipmaps.length>0?Le(B.__webglFramebuffer[0],z,0):Le(B.__webglFramebuffer,z,0);else if(ee){B.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[Se]),B.__webglDepthbuffer[Se]===void 0)B.__webglDepthbuffer[Se]=i.createRenderbuffer(),Ge(B.__webglDepthbuffer[Se],z,!1);else{let ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=B.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Ge(B.__webglDepthbuffer,z,!1);else{let ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(z,B,ee){let Se=n.get(z);B!==void 0&&be(Se.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&st(z)}function Mt(z){let B=z.texture,ee=n.get(z),Se=n.get(B);z.addEventListener("dispose",M),T(z);let ye=z.textures,Be=z.isWebGLCubeRenderTarget===!0,Fe=ye.length>1;if(Fe||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=B.version,o.memory.textures++),Be){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(B.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Ae=0;Ae<B.mipmaps.length;Ae++)ee.__webglFramebuffer[me][Ae]=i.createFramebuffer()}else ee.__webglFramebuffer[me]=i.createFramebuffer()}else{if(B.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<B.mipmaps.length;me++)ee.__webglFramebuffer[me]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let me=0,Ae=ye.length;me<Ae;me++){let Ie=n.get(ye[me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Re(z)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<ye.length;me++){let Ae=ye[me];ee.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let Ie=r.convert(Ae.format,Ae.colorSpace),Ze=r.convert(Ae.type),V=_(Ae.internalFormat,Ie,Ze,Ae.normalized,Ae.colorSpace,z.isXRRenderTarget===!0),de=on(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,V,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(ee.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),ce(i.TEXTURE_CUBE_MAP,B);for(let me=0;me<6;me++)if(B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)be(ee.__webglFramebuffer[me][Ae],z,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ae);else be(ee.__webglFramebuffer[me],z,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);S(B)?w(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let me=0,Ae=ye.length;me<Ae;me++){let Ie=ye[me],Ze=n.get(Ie),V=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(V=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,Ze.__webglTexture),ce(V,Ie),be(ee.__webglFramebuffer,z,Ie,i.COLOR_ATTACHMENT0+me,V,0),S(Ie)&&w(V)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(me=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Se.__webglTexture),ce(me,B),B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)be(ee.__webglFramebuffer[Ae],z,B,i.COLOR_ATTACHMENT0,me,Ae);else be(ee.__webglFramebuffer,z,B,i.COLOR_ATTACHMENT0,me,0);S(B)?w(me):B.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&st(z)}function Y(z){let B=z.textures;for(let ee=0,Se=B.length;ee<Se;ee++){let ye=B[ee];if(S(ye)&&ye.mipmapsAutoUpdate===!0){let Be=D(z),Fe=n.get(ye).__webglTexture;t.bindTexture(Be,Fe),w(Be),t.unbindTexture()}}}let ln=[];function wt(z){if(z.samples>0){if(Re(z)===!1){let B=z.textures,ee=z.width,Se=z.height,ye=i.COLOR_BUFFER_BIT,Be=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(z),me=B.length>1;if(me)for(let Ie=0;Ie<B.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ie=0;Ie<B.length;Ie++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ie]);let Ze=n.get(B[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,ee,Se,0,0,ee,Se,ye,i.NEAREST),c===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+Ie),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&ln.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ie=0;Ie<B.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ie]);let Ze=n.get(B[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let B=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function on(z){return Math.min(s.maxSamples,z.samples)}function Re(z){let B=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function bt(z){let B=o.render.frame;u.get(z)!==B&&(u.set(z,B),z.update())}function Ke(z,B){let ee=z.colorSpace,Se=z.format,ye=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ee!==bl&&ee!==mr&&(Wt.getTransfer(ee)===tn?(Se!==cs||ye!==li)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",ee)),B}function xt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=k,this.setTextureUnits=W,this.setTexture2D=ie,this.setTexture2DArray=X,this.setTexture3D=le,this.setTextureCube=ne,this.rebindTextures=ot,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re,this.dispose=O}function hM(i,e){function t(n,s=mr){let r,o=Wt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===op)return i.BYTE;if(n===ap)return i.SHORT;if(n===Ma)return i.UNSIGNED_SHORT;if(n===Ah)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===up)return i.ALPHA;if(n===hp)return i.RGB;if(n===cs)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===ba)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===Qr)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===_h)return i.RGBA_INTEGER;if(n===$l||n===ec||n===tc||n===nc)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===Eh||n===Sh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Th||n===Dh||n===Ch||n===Rh||n===ic||n===Bh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bh||n===Th)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ch)return r.COMPRESSED_R11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ic)return r.COMPRESSED_RG11_EAC;if(n===Bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ih||n===Ph||n===Lh||n===Fh||n===Uh||n===Nh||n===Oh||n===zh||n===kh||n===Hh||n===Gh||n===Vh||n===Qh||n===Wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ih)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xh||n===Yh||n===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xh)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Jh||n===sc||n===Zh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===go?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function mM(i,e){function t(A,g){A.matrixAutoUpdate===!0&&A.updateMatrix(),g.value.copy(A.matrix)}function n(A,g){g.color.getRGB(A.fogColor.value,xp(i)),g.isFog?(A.fogNear.value=g.near,A.fogFar.value=g.far):g.isFogExp2&&(A.fogDensity.value=g.density)}function s(A,g,x,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(A,g):g.isMeshLambertMaterial?(r(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(A,g),f(A,g)):g.isMeshPhongMaterial?(r(A,g),u(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(A,g),h(A,g),g.isMeshPhysicalMaterial&&d(A,g,w)):g.isMeshMatcapMaterial?(r(A,g),m(A,g)):g.isMeshDepthMaterial?r(A,g):g.isMeshDistanceMaterial?(r(A,g),v(A,g)):g.isMeshNormalMaterial?r(A,g):g.isLineBasicMaterial?(o(A,g),g.isLineDashedMaterial&&a(A,g)):g.isPointsMaterial?c(A,g,x,S):g.isSpriteMaterial?l(A,g):g.isShadowMaterial?(A.color.value.copy(g.color),A.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(A,g){A.opacity.value=g.opacity,g.color&&A.diffuse.value.copy(g.color),g.emissive&&A.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.bumpMap&&(A.bumpMap.value=g.bumpMap,t(g.bumpMap,A.bumpMapTransform),A.bumpScale.value=g.bumpScale,g.side===Si&&(A.bumpScale.value*=-1)),g.normalMap&&(A.normalMap.value=g.normalMap,t(g.normalMap,A.normalMapTransform),A.normalScale.value.copy(g.normalScale),g.side===Si&&A.normalScale.value.negate()),g.displacementMap&&(A.displacementMap.value=g.displacementMap,t(g.displacementMap,A.displacementMapTransform),A.displacementScale.value=g.displacementScale,A.displacementBias.value=g.displacementBias),g.emissiveMap&&(A.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,A.emissiveMapTransform)),g.specularMap&&(A.specularMap.value=g.specularMap,t(g.specularMap,A.specularMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,w=x.envMapRotation;S&&(A.envMap.value=S,A.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(U0),A.reflectivity.value=g.reflectivity,A.ior.value=g.ior,A.refractionRatio.value=g.refractionRatio),g.lightMap&&(A.lightMap.value=g.lightMap,A.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,A.lightMapTransform)),g.aoMap&&(A.aoMap.value=g.aoMap,A.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,A.aoMapTransform))}function o(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform))}function a(A,g){A.dashSize.value=g.dashSize,A.totalSize.value=g.dashSize+g.gapSize,A.scale.value=g.scale}function c(A,g,x,S){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.size.value=g.size*x,A.scale.value=S*.5,g.map&&(A.map.value=g.map,t(g.map,A.uvTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function l(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.rotation.value=g.rotation,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function u(A,g){A.specular.value.copy(g.specular),A.shininess.value=Math.max(g.shininess,1e-4)}function f(A,g){g.gradientMap&&(A.gradientMap.value=g.gradientMap)}function h(A,g){A.metalness.value=g.metalness,g.metalnessMap&&(A.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,A.metalnessMapTransform)),A.roughness.value=g.roughness,g.roughnessMap&&(A.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,A.roughnessMapTransform)),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)}function d(A,g,x){A.ior.value=g.ior,g.diffuseRoughness>0&&(A.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),g.sheen>0&&(A.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),A.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(A.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,A.sheenColorMapTransform)),g.sheenRoughnessMap&&(A.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,A.sheenRoughnessMapTransform))),g.clearcoat>0&&(A.clearcoat.value=g.clearcoat,A.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(A.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,A.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(A.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Si&&A.clearcoatNormalScale.value.negate())),g.dispersion>0&&(A.dispersion.value=g.dispersion),g.retroreflectivity>0&&(A.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(A.iridescence.value=g.iridescence,A.iridescenceIOR.value=g.iridescenceIOR,A.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(A.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,A.iridescenceMapTransform)),g.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),g.transmission>0&&(A.transmission.value=g.transmission,A.transmissionSamplerMap.value=x.texture,A.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(A.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,A.transmissionMapTransform)),A.thickness.value=g.thickness,g.thicknessMap&&(A.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=g.attenuationDistance,A.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(A.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(A.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=g.specularIntensity,A.specularColor.value.copy(g.specularColor),g.specularColorMap&&(A.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,A.specularColorMapTransform)),g.specularIntensityMap&&(A.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,A.specularIntensityMapTransform))}function m(A,g){g.matcap&&(A.matcap.value=g.matcap)}function v(A,g){let x=e.get(g).light;A.referencePosition.value.setFromMatrixPosition(x.matrixWorld),A.nearDistance.value=x.shadow.camera.near,A.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AM(i,e,t,n){let s={},r={};function o(x,S){let w=S.program;n.uniformBlockBinding(x,w,s[x.id])}function a(x,S){let w=s[x.id];w===void 0&&(m(x),w=c(x),s[x.id]=w,x.addEventListener("dispose",A));let D=S.program;n.updateUBOMapping(x,D);let _=e.render.frame;r[x.id]!==_&&(l(x),r[x.id]=_)}function c(x){let S=i.createBuffer(),w=x.__size,D=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,D),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],w=x.uniforms,D=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,p=w.length;_<p;_++){let y=w[_];if(Array.isArray(y))for(let T=0,E=y.length;T<E;T++)u(y[T],_,T,D);else u(y,_,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,w,D){if(h(x,S,w,D)===!0){let _=x.__offset,p=x.value;if(Array.isArray(p)){let y=0;for(let T=0;T<p.length;T++){let E=p[T],C=v(E,!0);f(E,x.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function f(x,S,w){typeof x=="number"||typeof x=="boolean"?S[w]=x:x.isMatrix3?(S[w]=x.elements[0],S[w+1]=x.elements[1],S[w+2]=x.elements[2],S[w+3]=0,S[w+4]=x.elements[3],S[w+5]=x.elements[4],S[w+6]=x.elements[5],S[w+7]=0,S[w+8]=x.elements[6],S[w+9]=x.elements[7],S[w+10]=x.elements[8],S[w+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-w),w):x.toArray(S,w)}function h(x,S,w,D){let _=x.value,p=S+"_"+w;if(Array.isArray(_)){D[p]===void 0&&(D[p]=[]);let y=D[p],T=!1;for(let E=0;E<_.length;E++)d(_[E],y,E)===!0&&(T=!0);return T}return d(_,D,p)}function d(x,S,w){if(S[w]===void 0)return typeof x=="number"||typeof x=="boolean"?S[w]=x:ArrayBuffer.isView(x)?S[w]=x.slice():S[w]=x.clone(),!0;{let D=S[w];if(typeof x=="number"||typeof x=="boolean"){if(D!==x)return S[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(D.equals(x)===!1)return D.copy(x),!0}}return!1}function m(x){let S=x.uniforms,w=0,D=16;for(let p=0,y=S.length;p<y;p++){let T=Array.isArray(S[p])?S[p]:[S[p]];for(let E=0,C=T.length;E<C;E++){let M=T[E],R=Array.isArray(M.value)?M.value:[M.value],U=Array.isArray(S[p])||Array.isArray(M.value),O=w;for(let L=0,Q=R.length;L<Q;L++){let G=R[L],J=v(G,U),k=w%D,W=k%J.boundary,$=k+W;w+=W,$!==0&&D-$<J.storage&&(w+=D-$),L===0&&(O=w),w+=J.storage}let F=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new F((w-O)/Float32Array.BYTES_PER_ELEMENT),M.__offset=O}}let _=w%D;return _>0&&(w+=D-_),x.__size=w,x.__cache={},this}function v(x,S){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):At("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function A(x){let S=x.target;S.removeEventListener("dispose",A),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}function xM(){return zs===null&&(zs=new Pr(gM,16,16,Qr,Vn),zs.name="DFG_LUT",zs.minFilter=ai,zs.magFilter=ai,zs.wrapS=Rs,zs.wrapT=Rs,zs.generateMipmaps=!1,zs.needsUpdate=!0),zs}var Iy,Py,Ly,Fy,Uy,Ny,Oy,zy,ky,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Ky,Jy,Zy,jy,$y,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,C_,R_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,G_,V_,Q_,W_,X_,Y_,q_,K_,J_,Z_,j_,$_,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,Aw,gw,xw,vw,yw,_w,ww,Ew,Sw,Mw,bw,Tw,Dw,Cw,Rw,Bw,Iw,Pw,Lw,Fw,Uw,Nw,Ow,zw,kw,Hw,Gw,Vw,Qw,Ww,Xw,Yw,qw,Kw,Jw,Zw,jw,$w,eE,tE,nE,iE,sE,rE,oE,aE,lE,cE,uE,Lt,ac,of,hE,a0,fE,Mp,qe,ks,sf,pE,T0,l0,yE,_E,D0,C0,wE,EE,SE,lf,FE,R0,B0,I0,P0,L0,F0,c0,u0,h0,f0,d0,bp,Tp,Dp,Ep,Ta,SS,MS,A0,CS,rf,FS,NS,zS,HS,VS,XS,Rp,Bp,eM,sM,rM,oM,aM,M0,rc,Sp,fM,dM,Ip,Pp,pM,U0,gM,zs,cf,si=vn(()=>{wp();wp();Iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Py=`#ifdef USE_ALPHAHASH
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
#endif`,Ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oy=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ky=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wy=`#ifdef USE_IRIDESCENCE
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
#endif`,Xy=`#ifdef USE_BUMPMAP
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
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t_=`#define PI 3.141592653589793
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
} // validated`,n_=`vec3 transformedNormal = objectNormal;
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
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a_="gl_FragColor = linearToOutputTexel( gl_FragColor );",l_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E_=`#ifdef USE_ANISOTROPY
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D_=`PhysicalMaterial material;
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
#endif`,C_=`uniform sampler2D dfgLUT;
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
}`,R_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W_=`#if defined( USE_MORPHCOLORS )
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
#endif`,X_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ew=`#ifdef USE_NORMALMAP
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
#endif`,tw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ow=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Aw=`float getShadowMask() {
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
}`,gw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xw=`#ifdef USE_SKINNING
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
#endif`,vw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yw=`#ifdef USE_SKINNING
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
#endif`,_w=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ww=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ew=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mw=`#ifdef USE_TRANSMISSION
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
#endif`,bw=`#ifdef USE_TRANSMISSION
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iw=`uniform sampler2D t2D;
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lw=`uniform float backgroundBlurriness;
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
}`,Fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nw=`#include <common>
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
}`,Ow=`#if DEPTH_PACKING == 3200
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
}`,zw=`#define DISTANCE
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
}`,kw=`#define DISTANCE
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
}`,Hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vw=`uniform float scale;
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
}`,Qw=`uniform vec3 diffuse;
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
}`,Ww=`#include <common>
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
}`,Xw=`uniform vec3 diffuse;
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
}`,Yw=`#define LAMBERT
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
}`,qw=`#define LAMBERT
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
}`,Kw=`#define MATCAP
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
}`,Jw=`#define MATCAP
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
}`,Zw=`#define NORMAL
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
}`,jw=`#define NORMAL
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
}`,$w=`#define PHONG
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
}`,eE=`#define PHONG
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
}`,tE=`#define STANDARD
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
}`,nE=`#define STANDARD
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
}`,iE=`#define TOON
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
}`,sE=`#define TOON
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
}`,rE=`uniform float size;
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
}`,oE=`uniform vec3 diffuse;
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
}`,aE=`#include <common>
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
}`,lE=`uniform vec3 color;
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
}`,cE=`uniform float rotation;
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
}`,uE=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Iy,alphahash_pars_fragment:Py,alphamap_fragment:Ly,alphamap_pars_fragment:Fy,alphatest_fragment:Uy,alphatest_pars_fragment:Ny,aomap_fragment:Oy,aomap_pars_fragment:zy,batching_pars_vertex:ky,batching_vertex:Hy,begin_vertex:Gy,beginnormal_vertex:Vy,bsdfs:Qy,iridescence_fragment:Wy,bumpmap_pars_fragment:Xy,clipping_planes_fragment:Yy,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:Jy,color_fragment:Zy,color_pars_fragment:jy,color_pars_vertex:$y,color_vertex:e_,common:t_,defaultnormal_vertex:n_,displacementmap_pars_vertex:i_,displacementmap_vertex:s_,emissivemap_fragment:r_,emissivemap_pars_fragment:o_,colorspace_fragment:a_,colorspace_pars_fragment:l_,envmap_fragment:c_,envmap_common_pars_fragment:u_,envmap_pars_fragment:h_,envmap_pars_vertex:f_,envmap_physical_pars_fragment:E_,envmap_vertex:d_,fog_vertex:p_,fog_pars_vertex:m_,fog_fragment:A_,fog_pars_fragment:g_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:v_,lights_lambert_fragment:y_,lights_lambert_pars_fragment:__,lights_pars_begin:w_,lights_toon_fragment:S_,lights_toon_pars_fragment:M_,lights_phong_fragment:b_,lights_phong_pars_fragment:T_,lights_physical_fragment:D_,lights_physical_pars_fragment:C_,lights_fragment_begin:R_,lights_fragment_maps:B_,lights_fragment_end:I_,lightprobes_pars_fragment:P_,logdepthbuf_fragment:L_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:N_,map_fragment:O_,map_pars_fragment:z_,map_particle_fragment:k_,map_particle_pars_fragment:H_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:V_,morphinstance_vertex:Q_,morphcolor_vertex:W_,morphnormal_vertex:X_,morphtarget_pars_vertex:Y_,morphtarget_vertex:q_,normal_fragment_begin:K_,normal_fragment_maps:J_,normal_pars_fragment:Z_,normal_pars_vertex:j_,normal_vertex:$_,normalmap_pars_fragment:ew,clearcoat_normal_fragment_begin:tw,clearcoat_normal_fragment_maps:nw,clearcoat_pars_fragment:iw,iridescence_pars_fragment:sw,opaque_fragment:rw,packing:ow,premultiplied_alpha_fragment:aw,project_vertex:lw,dithering_fragment:cw,dithering_pars_fragment:uw,roughnessmap_fragment:hw,roughnessmap_pars_fragment:fw,shadowmap_pars_fragment:dw,shadowmap_pars_vertex:pw,shadowmap_vertex:mw,shadowmask_pars_fragment:Aw,skinbase_vertex:gw,skinning_pars_vertex:xw,skinning_vertex:vw,skinnormal_vertex:yw,specularmap_fragment:_w,specularmap_pars_fragment:ww,tonemapping_fragment:Ew,tonemapping_pars_fragment:Sw,transmission_fragment:Mw,transmission_pars_fragment:bw,uv_pars_fragment:Tw,uv_pars_vertex:Dw,uv_vertex:Cw,worldpos_vertex:Rw,background_vert:Bw,background_frag:Iw,backgroundCube_vert:Pw,backgroundCube_frag:Lw,cube_vert:Fw,cube_frag:Uw,depth_vert:Nw,depth_frag:Ow,distance_vert:zw,distance_frag:kw,equirect_vert:Hw,equirect_frag:Gw,linedashed_vert:Vw,linedashed_frag:Qw,meshbasic_vert:Ww,meshbasic_frag:Xw,meshlambert_vert:Yw,meshlambert_frag:qw,meshmatcap_vert:Kw,meshmatcap_frag:Jw,meshnormal_vert:Zw,meshnormal_frag:jw,meshphong_vert:$w,meshphong_frag:eE,meshphysical_vert:tE,meshphysical_frag:nE,meshtoon_vert:iE,meshtoon_frag:sE,points_vert:rE,points_frag:oE,shadow_vert:aE,shadow_frag:lE,sprite_vert:cE,sprite_frag:uE},ac=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Si,blending:mo});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=ai),new wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},of=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new Ht(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pr||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=o0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};hE=256,a0=256,fE=512,Mp=class{constructor(e){this._cubeMapGenerator=new of(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ef(6/r),16),hE),a=Math.min(2*o,a0),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=af(o,!1,!1),n.texture.minFilter=ai);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dE());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pr||e.mapping===Vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ef(s),a0),fE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=af(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};qe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ks={basic:{uniforms:Ai([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Ai([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Ai([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Ai([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Ai([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ct(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Ai([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Ai([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Ai([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Ai([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Ai([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Ai([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Ai([qe.common,qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Ai([qe.lights,qe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};ks.physical={uniforms:Ai([ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};sf={r:0,b:0,g:0},pE=new ht,T0=new vt;T0.set(-1,0,0,0,1,0,0,0,1);l0=256,yE=3,_E=20,D0=256,C0=16,wE=3,EE=new H,SE=new ct,lf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new of(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=EE}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(SE));let A=new wa(n,s,u);return A.position.copy(a),A.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l0,ef(e))}_fromTexture(e,t){e.mapping===pr||e.mapping===Vr?this._setSize(e.image.length===0?l0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),n=Math.log2(e)-yE;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ME(),this._integrationMaterial=bE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/C0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-wE)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(D0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};FE={[Zd]:"LINEAR_TONE_MAPPING",[jd]:"REINHARD_TONE_MAPPING",[$d]:"CINEON_TONE_MAPPING",[ep]:"ACES_FILMIC_TONE_MAPPING",[np]:"AGX_TONE_MAPPING",[ip]:"NEUTRAL_TONE_MAPPING",[tp]:"CUSTOM_TONE_MAPPING"};R0=new _i,B0=new ys(1,1),I0=new Nl(1),P0=new Rl,L0=new Vu,F0=new Fl,c0=[],u0=[],h0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);bp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nS(t.type)}},Tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wS(t.type)}},Dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ep=/(\w+)(\])?(\[|\.)?/g;Ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ES(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};SS=37297,MS=0;A0=new vt;CS={[Zd]:"Linear",[jd]:"Reinhard",[$d]:"Cineon",[ep]:"ACESFilmic",[np]:"AgX",[ip]:"Neutral",[tp]:"Custom"};rf=new H;FS=/^[ \t]*#include +<([\w\d./]+)>/gm;NS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;zS={[po]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};HS={[Vr]:"ENVMAP_MODE_REFRACTION"};VS={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Lg]:"ENVMAP_BLENDING_ADD"};XS=0,Rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bp(e),t.set(e,n)),n}},Bp=class{constructor(e){this.id=XS++,this.code=e,this.usedTimes=0}};eM=0;sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`,oM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],aM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],M0=new ht,rc=new H,Sp=new H;fM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`,Ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:fM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pp=class extends Ps{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",A=new Ip,g={},x=t.getContextAttributes(),S=null,w=null,D=[],_=[],p=new xe,y=null,T=null,E=new yi;E.viewport=new Ct;let C=new yi;C.viewport=new Ct;let M=[E,C],R=new dh,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=D[q];return ie===void 0&&(ie=new pa,D[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=D[q];return ie===void 0&&(ie=new pa,D[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=D[q];return ie===void 0&&(ie=new pa,D[q]=ie),ie.getHandSpace()};function F(q){let ie=_.indexOf(q.inputSource);if(ie===-1)return;let X=D[ie];X!==void 0&&(X.update(q.inputSource,q.frame,l||o),X.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<D.length;q++){let ie=_[q];ie!==null&&(_[q]=null,D[q].disconnect(ie))}U=null,O=null,A.reset();for(let q in g)delete g[q];if(e.setRenderTarget(S),d=null,h=null,f=null,s=null,w=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),T!==null){let q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,le=null,ne=null;x.depth&&(ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?Os:Is,le=x.stencil?go:ws);let te={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new An(h.textureWidth,h.textureHeight,{format:cs,type:li,depthTexture:new ys(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let X={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new An(d.framebufferWidth,d.framebufferHeight,{format:cs,type:li,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Q(q){for(let ie=0;ie<q.removed.length;ie++){let X=q.removed[ie],le=_.indexOf(X);le>=0&&(_[le]=null,D[le].disconnect(X))}for(let ie=0;ie<q.added.length;ie++){let X=q.added[ie],le=_.indexOf(X);if(le===-1){for(let te=0;te<D.length;te++)if(te>=_.length){_.push(X),le=te;break}else if(_[te]===null){_[te]=X,le=te;break}if(le===-1)break}let ne=D[le];ne&&ne.connect(X)}}function G(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,X=q.far;A.texture!==null&&(A.depthNear>0&&(ie=A.depthNear),A.depthFar>0&&(X=A.depthFar)),R.near=C.near=E.near=ie,R.far=C.far=E.far=X,(U!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,O=R.far),R.layers.mask=q.layers.mask|6,E.layers.mask=R.layers.mask&-5,C.layers.mask=R.layers.mask&-3;let le=q.parent,ne=R.cameras;G(R,le);for(let te=0;te<ne.length;te++)G(ne[te],le);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&q.isPerspectiveCamera&&(T={camera:q,fov:q.fov,zoom:q.zoom}),J(q,R,le)};function J(q,ie,X){X===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(X.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ku*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)},this.getCameraTexture=function(q){return g[q]};let k=null;function W(q,ie){if(u=ie.getViewerPose(l||o),m=ie,u!==null){let X=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let le=!1;X.length!==R.cameras.length&&(R.cameras.length=0,le=!0);for(let fe=0;fe<X.length;fe++){let ce=X[fe],Qe=null;if(d!==null)Qe=d.getViewport(ce);else{let we=f.getViewSubImage(h,ce);Qe=we.viewport,fe===0&&(e.setRenderTargetTextures(w,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(w))}let ae=M[fe];ae===void 0&&(ae=new yi,ae.layers.enable(fe),ae.viewport=new Ct,M[fe]=ae),ae.matrix.fromArray(ce.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ce.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),fe===0&&(R.matrix.copy(ae.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),le===!0&&R.cameras.push(ae)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let fe=f.getDepthInformation(X[0]);fe&&fe.isValid&&fe.texture&&A.init(fe,s.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let fe=0;fe<X.length;fe++){let ce=X[fe].camera;if(ce){let Qe=g[ce];Qe||(Qe=new Ol,g[ce]=Qe);let ae=f.getCameraImage(ce);Qe.sourceTexture=ae}}}}for(let X=0;X<D.length;X++){let le=_[X],ne=D[X];le!==null&&ne!==void 0&&ne.update(le,ie,l||o)}k&&k(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}let $=new b0;$.setAnimationLoop(W),this.setAnimationLoop=function(q){k=q},this.dispose=function(){}}},pM=new ht,U0=new vt;U0.set(-1,0,0,0,1,0,0,0,1);gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zs=null;cf=class{constructor(e={}){let{canvas:t=Wg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=li}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,A=new Set([_h,yh,vh]),g=new Set([li,ws,Ma,go,gh,xh]),x=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,_=null,p=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,M=null,R=null,U=null,O=null;this._outputColorSpace=vi;let F=0,L=0,Q=null,G=-1,J=null,k=new Ct,W=new Ct,$=null,q=new ct(0),ie=0,X=t.width,le=t.height,ne=1,te=null,ve=null,fe=new Ct(0,0,X,le),ce=new Ct(0,0,X,le),Qe=!1,ae=new Fr,we=new Wu,_e=!1,Ue=!1,be=new ht,Ge=new H,Le=new Ct,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Mt(){return Q===null?ne:1}let Y=n;function ln(I,K){return t.getContext(I,K)}let wt,on,Re,bt,Ke,xt,z,B,ee,Se,ye,Be,Fe,me,Ae,Ie,Ze,V,de,Me,Te,Ce,Pe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",We,!1),Y===null){let K="webgl2";if(Y=ln(K,I),Y===null)throw ln(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(I){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",We,!1),mt("WebGLRenderer: "+I.message),I}function pt(){wt=new CE(Y),wt.init(),Te=new hM(Y,wt),on=new xE(Y,wt,e,Te),Re=new cM(Y,wt),on.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),R=Y.createFramebuffer(),U=Y.createFramebuffer(),O=Y.createFramebuffer(),bt=new IE(Y),Ke=new KS,xt=new uM(Y,wt,Re,Ke,on,Te,bt),z=new DE(E),B=new By(Y),Ce=new AE(Y,B),ee=new RE(Y,B,bt,Ce),Se=new LE(Y,ee,B,Ce,bt),V=new PE(Y,on,xt),Ae=new vE(Ke),ye=new qS(E,z,wt,on,Ce,Ae),Be=new mM(E,Ke),Fe=new ZS,me=new iM(wt),Ze=new mE(E,z,Re,Se,m,c),Ie=new lM(E,Se,on),Pe=new AM(Y,bt,on,Re),de=new gE(Y,wt,bt),Me=new BE(Y,wt,bt),bt.programs=ye.programs,E.capabilities=on,E.extensions=wt,E.properties=Ke,E.renderLists=Fe,E.shadowMap=Ie,E.state=Re,E.info=bt}v!==li&&(T=new UE(v,t.width,t.height,a,s,r));let Ee=new Pp(E,Y);this.xr=Ee,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let I=wt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=wt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(I){I===void 0||I===ne||(ne=I,this.setSize(X,le,!1))},this.getSize=function(I){return I.set(X,le)},this.setSize=function(I,K,ue=!0){if(Ee.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}X=I,le=K,t.width=Math.floor(I*ne),t.height=Math.floor(K*ne),ue===!0&&(t.style.width=I+"px",t.style.height=K+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(X*ne,le*ne).floor()},this.setDrawingBufferSize=function(I,K,ue){X=I,le=K,ne=ue,t.width=Math.floor(I*ue),t.height=Math.floor(K*ue),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(v===li){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(k)},this.getViewport=function(I){return I.copy(fe)},this.setViewport=function(I,K,ue,se){I.isVector4?fe.set(I.x,I.y,I.z,I.w):fe.set(I,K,ue,se),Re.viewport(k.copy(fe).multiplyScalar(Mt()).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,K,ue,se){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,K,ue,se),Re.scissor(W.copy(ce).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(I){Re.setScissorTest(Qe=I)},this.setOpaqueSort=function(I){te=I},this.setTransparentSort=function(I){ve=I},this.getClearColor=function(I){return I.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ue=!0){let se=0;if(I){let re=!1;if(Q!==null){let Ne=Q.texture.format;re=A.has(Ne)}if(re){let Ne=Q.texture.type,je=g.has(Ne),Oe=Ze.getClearColor(),Xe=Ze.getClearAlpha(),nt=Oe.r,at=Oe.g,Tt=Oe.b;je?(x[0]=nt,x[1]=at,x[2]=Tt,x[3]=Xe,Y.clearBufferuiv(Y.COLOR,0,x)):(S[0]=nt,S[1]=at,S[2]=Tt,S[3]=Xe,Y.clearBufferiv(Y.COLOR,0,S))}else se|=Y.COLOR_BUFFER_BIT}K&&(se|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&Y.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),M=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",We,!1),T!==null&&T.dispose(),Ze.dispose(),Fe.dispose(),me.dispose(),xt.dispose(),Ke.dispose(),z.dispose(),Se.dispose(),ee.dispose(),Ce.dispose(),Pe.dispose(),ye.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",er),Ee.removeEventListener("sessionend",Pn),ds.stop()};function ut(I){I.preventDefault(),Cl("WebGLRenderer: Context Lost."),C=!0}function $e(){Cl("WebGLRenderer: Context Restored."),C=!1;let I=bt.autoReset,K=Ie.enabled,ue=Ie.autoUpdate,se=Ie.needsUpdate,re=Ie.type;pt(),bt.autoReset=I,Ie.enabled=K,Ie.autoUpdate=ue,Ie.needsUpdate=se,Ie.type=re}function We(I){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Et(I){let K=I.target;K.removeEventListener("dispose",Et),wn(K)}function wn(I){Ci(I),Ke.remove(I)}function Ci(I){let K=Ke.get(I).programs;K!==void 0&&(K.forEach(function(ue){ye.releaseProgram(ue)}),(I.isShaderMaterial||I.isNodeMaterial)&&ye.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ue,se,re,Ne){K===null&&(K=st);let je=re.isMesh&&re.matrixWorld.determinantAffine()<0,Oe=Vc(I,K,ue,se,re);Re.setMaterial(se,je);let Xe=ue.index,nt=1;if(se.wireframe===!0){if(Xe=ee.getWireframeAttribute(ue),Xe===void 0)return;nt=2}let at=ue.drawRange,Tt=ue.attributes.position,tt=at.start*nt,ft=(at.start+at.count)*nt;Ne!==null&&(tt=Math.max(tt,Ne.start*nt),ft=Math.min(ft,(Ne.start+Ne.count)*nt)),Xe!==null?(tt=Math.max(tt,0),ft=Math.min(ft,Xe.count)):Tt!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Tt.count));let cn=ft-tt;if(cn<0||cn===1/0)return;Ce.setup(re,se,Oe,ue,Xe);let an,Yt=de;if(Xe!==null&&(an=B.get(Xe),Yt=Me,Yt.setIndex(an)),re.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Mt()),Yt.setMode(Y.LINES)):Yt.setMode(Y.TRIANGLES);else if(re.isLine){let Ln=se.linewidth;Ln===void 0&&(Ln=1),Re.setLineWidth(Ln*Mt()),re.isLineSegments?Yt.setMode(Y.LINES):re.isLineLoop?Yt.setMode(Y.LINE_LOOP):Yt.setMode(Y.LINE_STRIP)}else re.isPoints?Yt.setMode(Y.POINTS):re.isSprite&&Yt.setMode(Y.TRIANGLES);if(re.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Ln=re._multiDrawStarts,et=re._multiDrawCounts,zn=re._multiDrawCount,Dt=Xe?B.get(Xe).bytesPerElement:1,Fn=Ke.get(se).currentProgram.getUniforms();for(let Kn=0;Kn<zn;Kn++)Fn.setValue(Y,"_gl_DrawID",Kn),Yt.render(Ln[Kn]/Dt,et[Kn])}else if(re.isInstancedMesh)Yt.renderInstances(tt,cn,re.count);else if(ue.isInstancedBufferGeometry){let Ln=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,et=Math.min(ue.instanceCount,Ln);Yt.renderInstances(tt,cn,et)}else Yt.render(tt,cn)};function tl(I,K,ue,se){M!==null&&I.isNodeMaterial&&M.setObject(se,I),_e===!0&&Ae.setState(I,ue,!1),I.transparent===!0&&I.side===Gn&&I.forceSinglePass===!1?(I.side=Si,I.needsUpdate=!0,tr(I,K,se),I.side=Hr,I.needsUpdate=!0,tr(I,K,se),I.side=Gn):tr(I,K,se)}this.compile=function(I,K,ue=null){ue===null&&(ue=I),M!==null&&M.renderStart(I,K,ue),_=me.get(ue),_.init(K),y.push(_),ue.traverseVisible(function(re){re.isLight&&re.layers.test(K.layers)&&(_.pushLight(re),re.castShadow&&_.pushShadow(re))}),I!==ue&&I.traverseVisible(function(re){re.isLight&&re.layers.test(K.layers)&&(_.pushLight(re),re.castShadow&&_.pushShadow(re))}),_.setupLights(),M!==null&&M.updateLights(_.state.lightsArray),Ue=this.localClippingEnabled,_e=Ae.init(this.clippingPlanes,Ue),_e===!0&&Ae.setGlobalState(this.clippingPlanes,K),M!==null&&Ie.render(_.state.shadowsArray,ue,K);let se=new Set;return I.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ne=re.material;if(Ne)if(Array.isArray(Ne))for(let je=0;je<Ne.length;je++){let Oe=Ne[je];tl(Oe,ue,K,re),se.add(Oe)}else tl(Ne,ue,K,re),se.add(Ne)}),_=y.pop(),M!==null&&M.renderEnd(),se},this.compileAsync=function(I,K,ue=null){let se=this.compile(I,K,ue);return new Promise(re=>{function Ne(){if(se.forEach(function(je){let Xe=Ke.get(je).currentProgram;(Xe===void 0||Xe.isReady())&&se.delete(je)}),se.size===0){re(I);return}setTimeout(Ne,10)}wt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Fo=null;function Gc(I){Fo&&Fo(I)}function er(){ds.stop()}function Pn(){ds.start()}let ds=new b0;ds.setAnimationLoop(Gc),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(I){Fo=I,Ee.setAnimationLoop(I),I===null?ds.stop():ds.start()},Ee.addEventListener("sessionstart",er),Ee.addEventListener("sessionend",Pn),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;M!==null&&M.renderStart(I,K);let ue=Ee.enabled===!0&&Ee.isPresenting===!0,se=T!==null&&(Q===null||ue)&&T.begin(E,Q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(K),K=Ee.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,K,Q),_=me.get(I,y.length),_.init(K),_.state.textureUnits=xt.getTextureUnits(),y.push(_),be.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?we.setFromArrayCamera(K):ae.setFromProjectionMatrix(be,is,K.reversedDepth),Ue=this.localClippingEnabled,_e=Ae.init(this.clippingPlanes,Ue),D=Fe.get(I,p.length),D.init(),p.push(D),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let je=E.xr.getDepthSensingMesh();je!==null&&Uo(je,K,-1/0,E.sortObjects)}Uo(I,K,0,E.sortObjects),D.finish(),M!==null&&M.updateLights(_.state.lightsArray),E.sortObjects===!0&&D.sort(te,ve),ot=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ot&&Ze.addToRenderList(D,I),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Ae.beginShadows();let re=_.state.shadowsArray;if(Ie.render(re,I,K),_e===!0&&Ae.endShadows(),(se&&T.hasRenderPass())===!1){let je=D.opaque,Oe=D.transmissive;if(_.setupLights(),K.isArrayCamera){let Xe=K.cameras;if(Oe.length>0)for(let nt=0,at=Xe.length;nt<at;nt++){let Tt=Xe[nt];il(je,Oe,I,Tt)}ot&&Ze.render(I);for(let nt=0,at=Xe.length;nt<at;nt++){let Tt=Xe[nt];nl(D,I,Tt,Tt.viewport)}}else Oe.length>0&&il(je,Oe,I,K),ot&&Ze.render(I),nl(D,I,K)}Q!==null&&L===0&&(xt.updateMultisampleRenderTarget(Q),xt.updateRenderTargetMipmap(Q)),se&&T.end(E),I.isScene===!0&&I.onAfterRender(E,I,K),Ce.resetDefaultState(),G=-1,J=null,y.pop(),y.length>0?(_=y[y.length-1],xt.setTextureUnits(_.state.textureUnits),_e===!0&&Ae.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?D=p[p.length-1]:D=null,M!==null&&M.renderEnd()};function Uo(I,K,ue,se){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let je=K.isArrayCamera?we:ae;if(!I.frustumCulled||I.intersectsFrustum(je)){se&&Le.setFromMatrixPosition(I.matrixWorld).applyMatrix4(be);let Oe=Se.update(I),Xe=I.material;Xe.visible&&D.push(I,Oe,Xe,ue,Le.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){let je=K.isArrayCamera?we:ae;if(!I.frustumCulled||I.intersectsFrustum(je)){let Oe=Se.update(I),Xe=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Le.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Le.copy(Oe.boundingSphere.center)),Le.applyMatrix4(I.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){let nt=Oe.groups;for(let at=0,Tt=nt.length;at<Tt;at++){let tt=nt[at],ft=Xe[tt.materialIndex];ft&&ft.visible&&D.push(I,Oe,ft,ue,Le.z,tt,K)}}else Xe.visible&&D.push(I,Oe,Xe,ue,Le.z,null,K)}}}let Ne=I.children;for(let je=0,Oe=Ne.length;je<Oe;je++)Uo(Ne[je],K,ue,se)}function nl(I,K,ue,se){let{opaque:re,transmissive:Ne,transparent:je}=I;_.setupLightsView(ue),_e===!0&&Ae.setGlobalState(E.clippingPlanes,ue),se&&Re.viewport(k.copy(se)),re.length>0&&No(re,K,ue),Ne.length>0&&No(Ne,K,ue),je.length>0&&No(je,K,ue),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function il(I,K,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[se.id]===void 0){let tt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[se.id]=new An(1,1,{generateMipmaps:!0,type:tt?Vn:li,minFilter:ls,samples:Math.max(4,on.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let Ne=_.state.transmissionRenderTarget[se.id],je=se.viewport||k;Ne.setSize(je.z*E.transmissionResolutionScale,je.w*E.transmissionResolutionScale);let Oe=E.getRenderTarget(),Xe=E.getActiveCubeFace(),nt=E.getActiveMipmapLevel();E.setRenderTarget(Ne),E.getClearColor(q),ie=E.getClearAlpha(),ie<1&&E.setClearColor(16777215,.5),E.clear(),ot&&Ze.render(ue);let at=E.toneMapping;E.toneMapping=Ns;let Tt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),_.setupLightsView(se),_e===!0&&Ae.setGlobalState(E.clippingPlanes,se),No(I,ue,se),xt.updateMultisampleRenderTarget(Ne),xt.updateRenderTargetMipmap(Ne),wt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,cn=K.length;ft<cn;ft++){let an=K[ft],{object:Yt,geometry:Ln,material:et,group:zn}=an;if(et.side===Gn&&Yt.layers.test(se.layers)){let Dt=et.side;et.side=Si,et.needsUpdate=!0,Oo(Yt,ue,se,Ln,et,zn),et.side=Dt,et.needsUpdate=!0,tt=!0}}tt===!0&&(xt.updateMultisampleRenderTarget(Ne),xt.updateRenderTargetMipmap(Ne))}E.setRenderTarget(Oe,Xe,nt),E.setClearColor(q,ie),Tt!==void 0&&(se.viewport=Tt),E.toneMapping=at}function No(I,K,ue){let se=K.isScene===!0?K.overrideMaterial:null;for(let re=0,Ne=I.length;re<Ne;re++){let je=I[re],{object:Oe,geometry:Xe,group:nt}=je,at=je.material;at.allowOverride===!0&&se!==null&&(at=se),Oe.layers.test(ue.layers)&&Oo(Oe,K,ue,Xe,at,nt)}}function Oo(I,K,ue,se,re,Ne){M!==null&&re.isNodeMaterial&&M.setObject(I,re),I.onBeforeRender(E,K,ue,se,re,Ne),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(E,K,ue,se,I,Ne),re.transparent===!0&&re.side===Gn&&re.forceSinglePass===!1?(re.side=Si,re.needsUpdate=!0,E.renderBufferDirect(ue,K,se,re,I,Ne),re.side=Hr,re.needsUpdate=!0,E.renderBufferDirect(ue,K,se,re,I,Ne),re.side=Gn):E.renderBufferDirect(ue,K,se,re,I,Ne),I.onAfterRender(E,K,ue,se,re,Ne)}function zo(I){let K=0;for(let ue of I)ue.texture!==null&&K++;return K}function tr(I,K,ue){K.isScene!==!0&&(K=st);let se=Ke.get(I),re=_.state.lights,Ne=_.state.shadowsArray,je=re.state.version,Oe=ye.getParameters(I,re.state,Ne,K,ue,_.state.lightProbeGridArray),Xe=ye.getProgramCacheKey(Oe),nt=se.programs;se.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,se.fog=K.fog;let at=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;se.envMap=z.get(I.envMap||se.environment,at),se.envMapRotation=se.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",Et),nt=new Map,se.programs=nt,se.programVariants=new Map);let Tt=nt.get(Xe);if(Tt!==void 0){if(se.currentProgram===Tt&&se.lightsStateVersion===je)return sl(I,Oe),Tt}else Oe.uniforms=ye.getUniforms(I),M!==null&&I.isNodeMaterial&&M.build(I,ue,Oe),I.onBeforeCompile(Oe,E),Tt=ye.acquireProgram(Oe,Xe),nt.set(Xe,Tt),se.uniforms=Oe.uniforms;let tt=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=Ae.uniform),sl(I,Oe),se.needsLights=ol(I),se.lightsStateVersion=je,se.needsLights&&(tt.ambientLightColor.value=re.state.ambient,tt.sunLights.value=re.state.sun,tt.sunLightShadows.value=re.state.sunShadow,tt.directionalLights.value=re.state.directional,tt.directionalLightShadows.value=re.state.directionalShadow,tt.spotLights.value=re.state.spot,tt.spotLightShadows.value=re.state.spotShadow,tt.rectAreaLights.value=re.state.rectArea,tt.ltc_1.value=re.state.rectAreaLTC1,tt.ltc_2.value=re.state.rectAreaLTC2,tt.pointLights.value=re.state.point,tt.pointLightShadows.value=re.state.pointShadow,tt.hemisphereLights.value=re.state.hemi,tt.sunShadowMatrix.value=re.state.sunShadowMatrix,tt.sunShadowCascade.value=re.state.sunShadowCascade,tt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,tt.spotLightMatrix.value=re.state.spotLightMatrix,tt.spotLightMap.value=re.state.spotLightMap,tt.pointShadowMatrix.value=re.state.pointShadowMatrix),se.numLightProbeGrids=zo(_.state.lightProbeGridArray),se.currentProgram=Tt,se.uniformsList=null,Tt}function eo(I,K,ue,se,re){let Ne=Ke.get(I),je=Ne.currentProgram.id+","+se+","+re,Oe=Ne.programVariants.get(je);return Oe===void 0?(Oe=tr(I,K,ue),Ne.programVariants.set(je,Oe)):(Ne.currentProgram=Oe,Ne.uniformsList=null,Ne.outputColorSpace=se,Ne.toneMapping=re),Oe}function _r(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Ta.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function sl(I,K){let ue=Ke.get(I);ue.outputColorSpace=K.outputColorSpace,ue.batching=K.batching,ue.batchingColor=K.batchingColor,ue.instancing=K.instancing,ue.instancingColor=K.instancingColor,ue.instancingMorph=K.instancingMorph,ue.skinning=K.skinning,ue.morphTargets=K.morphTargets,ue.morphNormals=K.morphNormals,ue.morphColors=K.morphColors,ue.morphTargetsCount=K.morphTargetsCount,ue.numClippingPlanes=K.numClippingPlanes,ue.numIntersection=K.numClipIntersection,ue.vertexAlphas=K.vertexAlphas,ue.vertexTangents=K.vertexTangents,ue.toneMapping=K.toneMapping}function Vc(I,K,ue,se,re){K.isScene!==!0&&(K=st),xt.resetTextureUnits();let Ne=K.fog,je=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?K.environment:null,Oe=Q===null?E.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wt.workingColorSpace,Xe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,nt=z.get(se.envMap||je,Xe),at=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Tt=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ue.morphAttributes.position,ft=!!ue.morphAttributes.normal,cn=!!ue.morphAttributes.color,an=Ns;se.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(an=E.toneMapping);let Yt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ln=Yt!==void 0?Yt.length:0,et=Ke.get(se),zn=_.state.lights;if(_e===!0&&(Ue===!0||I!==J)){let Kt=I===J&&se.id===G;Ae.setState(se,I,Kt)}let Dt=!1,Fn=!1;se.version===et.__version?et.needsLights&&et.lightsStateVersion!==zn.state.version||re.isBatchedMesh&&et.batching===!1||!re.isBatchedMesh&&et.batching===!0||re.isBatchedMesh&&et.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&et.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&et.instancing===!1||!re.isInstancedMesh&&et.instancing===!0||re.isSkinnedMesh&&et.skinning===!1||!re.isSkinnedMesh&&et.skinning===!0||re.isInstancedMesh&&et.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&et.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&et.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&et.instancingMorph===!1&&re.morphTexture!==null||et.envMap!==nt||se.fog===!0&&et.fog!==Ne||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ae.numPlanes||et.numIntersection!==Ae.numIntersection)||et.vertexAlphas!==at||et.vertexTangents!==Tt||et.morphTargets!==tt||et.morphNormals!==ft||et.morphColors!==cn||et.morphTargetsCount!==Ln||et.numLightProbeGrids!==zo(_.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==Oe||et.toneMapping!==an)&&(Fn=!0):(Dt=!0,et.__version=se.version);let Kn=et.currentProgram;(Dt===!0||Fn===!0)&&(Kn=Fn===!0?eo(se,K,re,Oe,an):tr(se,K,re),M&&se.isNodeMaterial&&M.onUpdateProgram(se,Kn,et));let to=!1,Ni=!1,hi=!1,Nt=Kn.getUniforms(),Un=et.uniforms;if(Re.useProgram(Kn.program)&&(to=!0,Ni=!0,hi=!0),se.id!==G&&(G=se.id,Ni=!0),to||J!==I){Re.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Nt.setValue(Y,"projectionMatrix",I.projectionMatrix),Nt.setValue(Y,"viewMatrix",I.matrixWorldInverse);let b=Nt.map.cameraPosition;b!==void 0&&b.setValue(Y,Ge.setFromMatrixPosition(I.matrixWorld)),on.logarithmicDepthBuffer&&Nt.setValue(Y,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Nt.setValue(Y,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,Ni=!0,hi=!0)}if(et.needsLights&&(zn.state.sunShadowMap.length>0&&Nt.setValue(Y,"sunShadowMap",zn.state.sunShadowMap,xt),zn.state.directionalShadowMap.length>0&&Nt.setValue(Y,"directionalShadowMap",zn.state.directionalShadowMap,xt),zn.state.spotShadowMap.length>0&&Nt.setValue(Y,"spotShadowMap",zn.state.spotShadowMap,xt),zn.state.pointShadowMap.length>0&&Nt.setValue(Y,"pointShadowMap",zn.state.pointShadowMap,xt)),re.isSkinnedMesh){Nt.setOptional(Y,re,"bindMatrix"),Nt.setOptional(Y,re,"bindMatrixInverse");let Kt=re.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Nt.setValue(Y,"boneTexture",Kt.boneTexture,xt))}re.isBatchedMesh&&(Nt.setOptional(Y,re,"batchingTexture"),Nt.setValue(Y,"batchingTexture",re._matricesTexture,xt),Nt.setOptional(Y,re,"batchingIdTexture"),Nt.setValue(Y,"batchingIdTexture",re._indirectTexture,xt),Nt.setOptional(Y,re,"batchingColorTexture"),re._colorsTexture!==null&&Nt.setValue(Y,"batchingColorTexture",re._colorsTexture,xt));let Oi=ue.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&V.update(re,ue,Kn),(Ni||et.receiveShadow!==re.receiveShadow)&&(et.receiveShadow=re.receiveShadow,Nt.setValue(Y,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&K.environment!==null&&(Un.envMapIntensity.value=K.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=xM()),Ni){if(Nt.setValue(Y,"toneMappingExposure",E.toneMappingExposure),et.needsLights&&rl(Un,hi),Ne&&se.fog===!0&&Be.refreshFogUniforms(Un,Ne),Be.refreshMaterialUniforms(Un,se,ne,le,_.state.transmissionRenderTarget[I.id]),et.needsLights&&et.numLightProbeGrids>0){let Kt=w,b=0;for(let dt of _.state.lightProbeGridArray)dt.texture!==null&&(Kt.textures[b]=dt.texture,Kt.min[b]=dt.boundingBox.min,Kt.max[b]=dt.boundingBox.max,Kt.resolution[b]=dt.resolution,Kt.intensity[b]=dt.intensity,b++);for(let dt in Kt)Kt[dt].length=b;Un.probesSH.value=Kt.textures,Un.probesMin.value=Kt.min,Un.probesMax.value=Kt.max,Un.probesResolution.value=Kt.resolution,Un.probesIntensity.value=Kt.intensity}Ta.upload(Y,_r(et),Un,xt)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ta.upload(Y,_r(et),Un,xt),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Nt.setValue(Y,"center",re.center),Nt.setValue(Y,"modelViewMatrix",re.modelViewMatrix),Nt.setValue(Y,"normalMatrix",re.normalMatrix),Nt.setValue(Y,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){let Kt=se.uniformsGroups;for(let b=0,dt=Kt.length;b<dt;b++){let Ri=Kt[b];Pe.update(Ri,Kn),Pe.bind(Ri,Kn)}}return Kn}function rl(I,K){I.ambientLightColor.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function ol(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(I,K,ue){let se=Ke.get(I);se.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ke.get(I.texture).__webglTexture=K,Ke.get(I.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ue=Ke.get(I);ue.__webglFramebuffer=K,ue.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ue=0){Q=I,F=K,L=ue;let se=null,re=!1,Ne=!1;if(I){let Oe=Ke.get(I);if(Oe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(Y.FRAMEBUFFER,Oe.__webglFramebuffer),k.copy(I.viewport),W.copy(I.scissor),$=I.scissorTest,Re.viewport(k),Re.scissor(W),Re.setScissorTest($),G=-1;return}else if(Oe.__webglFramebuffer===void 0)xt.setupRenderTarget(I);else if(Oe.__hasExternalTextures)xt.rebindTextures(I,Ke.get(I.texture).__webglTexture,Ke.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let at=I.depthTexture;if(Oe.__boundDepthTexture!==at){if(at!==null&&Ke.has(at)&&(I.width!==at.image.width||I.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(I)}}let Xe=I.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ne=!0);let nt=Ke.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[K])?se=nt[K][ue]:se=nt[K],re=!0):I.samples>0&&xt.useMultisampledRTT(I)===!1?se=Ke.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?se=nt[ue]:se=nt,k.copy(I.viewport),W.copy(I.scissor),$=I.scissorTest}else k.copy(fe).multiplyScalar(ne).round(),W.copy(ce).multiplyScalar(ne).round(),$=Qe;if(ue!==0&&(se=R),Re.bindFramebuffer(Y.FRAMEBUFFER,se)&&Re.drawBuffers(I,se),Re.viewport(k),Re.scissor(W),Re.setScissorTest($),re){let Oe=Ke.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,ue)}else if(Ne){let Oe=K;for(let Xe=0;Xe<I.textures.length;Xe++){let nt=Ke.get(I.textures[Xe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Xe,nt.__webglTexture,ue,Oe)}}else if(I!==null&&ue!==0){let Oe=Ke.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Oe.__webglTexture,ue)}G=-1};function Qc(I){let K=Ke.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=on.textureFormatReadable(I.format),K.__typeReadable=on.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,ue,se,re,Ne,je,Oe=0){if(!(I&&I.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let nt=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Xe);try{let at=I.textures[Oe],Tt=at.format,tt=at.type;I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Oe);let ft=Qc(at);if(ft.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-se&&ue>=0&&ue<=I.height-re&&Y.readPixels(K,ue,se,re,Te.convert(Tt),Te.convert(tt),Ne)}finally{Re.bindFramebuffer(Y.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,K,ue,se,re,Ne,je,Oe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(K>=0&&K<=I.width-se&&ue>=0&&ue<=I.height-re){let nt=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Xe);let at=I.textures[Oe],Tt=at.format,tt=at.type;I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Oe);let ft=Qc(at);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,cn),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ne.byteLength,Y.STREAM_READ),Y.readPixels(K,ue,se,re,Te.convert(Tt),Te.convert(tt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(Y.READ_FRAMEBUFFER,nt);let an=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Yg(Y,an,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,cn),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ne),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(cn),Y.deleteSync(an),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ue=0){let se=Math.pow(2,-ue),re=Math.floor(I.image.width*se),Ne=Math.floor(I.image.height*se),je=K!==null?K.x:0,Oe=K!==null?K.y:0;xt.setTexture2D(I,0),Re.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ue,0,0,je,Oe,re,Ne),Re.unbindTexture()},this.copyTextureToTexture=function(I,K,ue=null,se=null,re=0,Ne=0){let je,Oe,Xe,nt,at,Tt,tt,ft,cn,an=I.isCompressedTexture?I.mipmaps[Ne]:I.image;if(ue!==null)je=ue.max.x-ue.min.x,Oe=ue.max.y-ue.min.y,Xe=ue.isBox3?ue.max.z-ue.min.z:1,nt=ue.min.x,at=ue.min.y,Tt=ue.isBox3?ue.min.z:0;else{let Nt=Math.pow(2,-re);je=Math.floor(I.width*Nt),Oe=Math.floor(I.height*Nt),I.isDataArrayTexture?Xe=an.depth:I.isData3DTexture?Xe=Math.floor(an.depth*Nt):Xe=1,nt=0,at=0,Tt=0}se!==null?(tt=se.x,ft=se.y,cn=se.z):(tt=0,ft=0,cn=0);let Yt=Te.convert(K.format),Ln=Te.convert(K.type),et;K.isData3DTexture?(xt.setTexture3D(K,0),et=Y.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(xt.setTexture2DArray(K,0),et=Y.TEXTURE_2D_ARRAY):(xt.setTexture2D(K,0),et=Y.TEXTURE_2D),Re.activeTexture(Y.TEXTURE0),Re.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,K.flipY),Re.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Re.pixelStorei(Y.UNPACK_ALIGNMENT,K.unpackAlignment);let zn=Re.getParameter(Y.UNPACK_ROW_LENGTH),Dt=Re.getParameter(Y.UNPACK_IMAGE_HEIGHT),Fn=Re.getParameter(Y.UNPACK_SKIP_PIXELS),Kn=Re.getParameter(Y.UNPACK_SKIP_ROWS),to=Re.getParameter(Y.UNPACK_SKIP_IMAGES);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,an.width),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,an.height),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,nt),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,at),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tt);let Ni=I.isDataArrayTexture||I.isData3DTexture,hi=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Nt=Ke.get(I),Un=Ke.get(K),Oi=Ke.get(Nt.__renderTarget),Kt=Ke.get(Un.__renderTarget);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Oi.__webglFramebuffer),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let b=0;b<Xe;b++)Ni&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(I).__webglTexture,re,Tt+b),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(K).__webglTexture,Ne,cn+b)),Y.blitFramebuffer(nt,at,nt+je,at+Oe,tt,ft,tt+je,ft+Oe,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(re!==0||I.isRenderTargetTexture||Ke.has(I)){let Nt=Ke.get(I),Un=Ke.get(K);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,U),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,O);for(let Oi=0;Oi<Xe;Oi++)Ni?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Nt.__webglTexture,re,Tt+Oi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Nt.__webglTexture,re),hi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Un.__webglTexture,Ne,cn+Oi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Un.__webglTexture,Ne),re!==0?Y.blitFramebuffer(nt,at,nt+je,at+Oe,tt,ft,tt+je,ft+Oe,Y.COLOR_BUFFER_BIT,Y.NEAREST):hi?Y.copyTexSubImage3D(et,Ne,tt,ft,cn+Oi,nt,at,je,Oe):Y.copyTexSubImage2D(et,Ne,tt,ft,nt,at,je,Oe);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else hi?I.isDataTexture||I.isData3DTexture?Y.texSubImage3D(et,Ne,tt,ft,cn,je,Oe,Xe,Yt,Ln,an.data):K.isCompressedArrayTexture?Y.compressedTexSubImage3D(et,Ne,tt,ft,cn,an.width,an.height,Xe,Yt,an.data):Y.texSubImage3D(et,Ne,tt,ft,cn,je,Oe,Xe,Yt,Ln,an):I.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ne,tt,ft,je,Oe,Yt,Ln,an.data):I.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ne,tt,ft,an.width,an.height,Yt,an.data):Y.texSubImage2D(Y.TEXTURE_2D,Ne,tt,ft,je,Oe,Yt,Ln,an);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,zn),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,Fn),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,Kn),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,to),Ne===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Y.generateMipmap(et),Re.unbindTexture()},this.initRenderTarget=function(I){Ke.get(I).__webglFramebuffer===void 0&&xt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?xt.setTextureCube(I,0):I.isData3DTexture?xt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?xt.setTexture2DArray(I,0):xt.setTexture2D(I,0),Re.unbindTexture()},this.resetState=function(){F=0,L=0,Q=null,Re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}});var Q0={};Vo(Q0,{EDGE:()=>hc,GLIM:()=>pf,HOURS:()=>yo,MOON:()=>mf,dimmer:()=>zp,evening:()=>En,holdHour:()=>MM,passEvening:()=>Af,reach:()=>Hs,setHour:()=>_o});function _o(i){i=(i%24+24)%24;let e=0;for(;yo[e+1][0]<=i;)e++;let t=Np[yo[e][1]],n=Np[yo[e+1][1]],s=SM((i-yo[e][0])/(yo[e+1][0]-yo[e][0])),r=(o,a,c)=>o.set(Ba(a[0],c[0],s),Ba(a[1],c[1],s),Ba(a[2],c[2],s));pf.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(mf.value,t.ice,n.ice),r(hc.value,t.edge,n.edge),r(En.dim,t.dim,n.dim),r(En.sun,t.sun,n.sun),En.sky.setRGB(...t.sky.map((o,a)=>Ba(o,n.sky[a],s))),En.fog.setRGB(...t.fog.map((o,a)=>Ba(o,n.fog[a],s)));for(let o of["n","red","glass"])En[o]=Ba(t[o],n[o],s);En.hour=i,Hs.value=3.4+4.6*En.n}function MM(i,e){V0=i,df=!e,e&&_o(i??Op())}function Af(i){let e=V0??Op();if(df){let t=((e-En.hour)%24+36)%24-12;df=Math.abs(t)>.01,_o(df?En.hour+t*(1-Math.exp(-i*5)):e);return}(G0+=i)>2&&(G0=0,_o(e))}function zp(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=En.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var wM,EM,SM,Ba,Np,yo,H0,uc,En,Hs,pf,mf,hc,Op,G0,V0,df,Ia=vn(()=>{si();({min:wM,max:EM}=Math),SM=i=>(i=wM(1,EM(0,i)),i*i*(3-2*i)),Ba=(i,e,t)=>i+(e-i)*t,Np={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},yo=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],H0=i=>new ct(i).toArray();for(let i of Object.values(Np))i.sky=H0(i.sky),i.fog=H0(i.fog);uc=()=>new H,En={hour:0,n:0,red:0,glass:.69,sky:new ct,fog:new ct,dim:uc(),sun:uc()},Hs={value:3.4},pf={value:Array.from({length:5},uc)},mf={value:uc()},hc={value:uc()};Op=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},G0=0,V0=null,df=!1;_o(Op())});var Yp={};Vo(Yp,{BK:()=>K0,BRUSH:()=>X0,DABS:()=>Wp,FBT:()=>Es,FIELD:()=>xf,FULL_QUAD:()=>dc,LAMP:()=>Vp,LAMPS:()=>yf,MAX_LIGHTS:()=>W0,NOISE:()=>wo,OWN:()=>J0,SUNBEAM:()=>vf,add:()=>j0,bakeDabs:()=>LM,bakeNoise:()=>Xp,ball:()=>FM,between:()=>q0,capsule:()=>UM,grassPaint:()=>NM,lamps:()=>Qp,mood:()=>Gp,paint:()=>Z0,reseed:()=>Y0,rnd:()=>Hp,smooth:()=>BM,wind:()=>fc,wrap:()=>IM});function Xp(i){let e=new An(1024,1024,{type:Vn,depthBuffer:!1,generateMipmaps:!0,minFilter:ls,wrapS:Qi,wrapT:Qi}),t=new Ht(new Tn(2,2),new $t({depthTest:!1,vertexShader:dc,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new Bi;n.add(t),i.setRenderTarget(e),i.render(n,new Zi),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),Es.value=e.texture}function LM(i){let e=new An(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ls,wrapS:Qi,wrapT:Qi,anisotropy:4}),t=new $t({depthTest:!1,vertexShader:dc,fragmentShader:"varying vec2 v;"+wo+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new Tn(2,2),t);n.frustumCulled=!1;let s=new Bi;s.add(n),i.setRenderTarget(e),i.render(s,new Zi),i.setRenderTarget(null),Wp.value=e.texture}function Z0(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if(kp[a])return kp[a];let c=new Nr({color:i,emissive:e});return c.onBeforeCompile=l=>{l.uniforms.lp=Qp,l.uniforms.rch=Hs,l.uniforms.bk=K0,l.uniforms.dabs=Wp,l.uniforms.own=J0,l.uniforms.wt=fc.time,l.uniforms.fbt=Es,l.uniforms.md=Gp,l.uniforms.fq={value:t},l.uniforms.vy={value:n},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+wo+vf+Vp+PM).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},c.customProgramCacheKey=()=>"paint"+s+r+o,kp[a]=c}function j0(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function NM(i,{tip:e=.4,stiff:t=1}={}){let n=new Nr({color:i,side:Gn});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:Qp,rch:Hs,md:Gp,wt:fc.time,press:fc.press,ring:fc.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${wo}${vf}${Vp}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${xf.x.toFixed(2)},${xf.z.toFixed(2)}))/${xf.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+wo+vf).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var bM,TM,DM,CM,RM,W0,X0,gf,Y0,Hp,q0,BM,IM,wo,Gp,vf,fc,yf,Vp,Qp,dc,K0,Wp,J0,PM,Es,kp,FM,UM,xf,pc=vn(()=>{si();Ia();({sin:bM,cos:TM,min:DM,max:CM,atan2:RM}=Math),W0=9,X0={look:.4,power:.165,period:4,stroke:.1},gf=7,Y0=i=>{gf=i},Hp=()=>(gf=gf*16807%2147483647,gf/2147483647),q0=(i,e)=>i+(e-i)*Hp(),BM=(i,e,t)=>(t=DM(1,CM(0,(t-i)/(e-i))),t*t*(3-2*t)),IM=i=>RM(bM(i),TM(i)),wo=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Gp={value:Array.from({length:9},()=>new H)},vf=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,fc={time:{value:0},press:{value:null},ring:{value:new H(0,0,-9)}},yf=W0+2,Vp=`uniform vec4 lp[${yf}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${yf};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,Qp={value:Array.from({length:yf},()=>new Ct(0,-9,0,0))},dc="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",K0={value:1.3*X0.look},Wp={value:null},J0={value:new ht},PM=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,Es={value:null};kp={};FM=new St(1,32,22),UM=(i,e)=>new qi(i,e,8,20);xf={x:0,z:-.5,size:27,n:128}});var $0,ex,tx,nx=vn(()=>{$0="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",ex="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",tx="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function GM(){let i=new Int16Array(qp($0)),e=new Uint8Array(qp(tx)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,c,l]=[0,1,2].map(m=>i[o*3+m]/2e4),u=Pi(.74,.51,c)*Pi(0,.16,Math.abs(l)),f=Pi(-.12,.12,a),h=l>0?5:7,d=Pi(Mf-.17,Mf+.15,c);for(let m of[0,1])!n[o*4+m]&&d&&(s[o*4+2]+=s[o*4+m]*d,s[o*4+m]*=1-d,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,h,h+1,0],o*4),s.set([1-u,u*(1-f),u*f,0],o*4))}let r=new qt().setIndex(new mn(new Uint16Array(qp(ex)),1));return r.setAttribute("position",new mn(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new mn(n,4)),r.setAttribute("skinWeight",new mn(s,4)),r.computeVertexNormals(),r}function Sf(i,e=26){let t=[],n=[],s=e+1;for(let[a,c,l,u]of i)for(let f=0;f<=e;f++){let h=f/e*2*Qs,d=La(h),m=Eo(h);t.push(Math.sign(m)*Math.abs(m)**.9*u*(1+.1*d*Pi(.08,.12,c)),a,l+d*c)}for(let a=0;a+1<i.length;a++)for(let c=0;c<e;c++){let l=a*s+c,u=l+s;n.push(l,l+1,u,l+1,u+1,u)}let r=new qt().setIndex(n);r.setAttribute("position",new _t(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let c=a*s,l=c+e,u=new H().fromBufferAttribute(o,c).add(new H().fromBufferAttribute(o,l)).normalize();o.setXYZ(c,u.x,u.y,u.z),o.setXYZ(l,u.x,u.y,u.z)}return r}function VM(){let i=[];for(let r=0;r+1<_f.length;r++)for(let o of r<9?[0,.5]:[0])i.push(_f[r].map((a,c)=>Vs(a,_f[r+1][c],o)));i.push(_f.at(-1));let e=Sf(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=Pi(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new mn(n,4)),e.setAttribute("skinWeight",new mn(s,4)),e}function QM(){let i=Sf([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-Ef,.125,.036,.065],[-Ef,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-Ef+.013*Pi(-.035,-.022,n)*(1-Pi(.02,.06,n)))}return i.computeVertexNormals(),i}function bf({add:i,ball:e,capsule:t,paint:n}=Yp,s=!1,r=null){let o=Ef+(s?.034:0),a=Pa-Gs-o,c=new yt,l=new yt,u={root:c,body:l};c.rotation.order="YXZ",c.add(l);let f=(L,Q)=>"#"+new ct(L).multiplyScalar(Q).getHexString(),h=r?r[1]:"#c58a55",d=r?.[3]??"#3a2530",m=r?.[5]??"#f6ead8",v="#f0c4a4",A=(L,Q,G,J=l,k=e,W,$)=>i(J,k,n(G,{...$,own:!0}),L,W,Q);u.knee=[],u.ankle=[];let g=[];u.leg=[-1,1].map((L,Q)=>{let G=new yt,J=u.knee[Q]=new yt,k=u.ankle[Q]=new yt;G.rotation.order="ZYX",G.position.set(L*.085,Pa,0),c.add(G),J.position.y=-Gs,G.add(J),k.position.y=-a,J.add(k),A([0,0,0],1,"#2e2747",G,ox(Gs,.078,.056)),A([0,0,0],1,"#2e2747",J,ox(a*.75,.056,.05));let[W,$,q]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new ct(r[2]).lerp(new ct("#ffffff"),.14).getHexString(),f(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],ie=le=>-a+le,X=new Ir(VM(),n(W,{own:!0}));if(X.castShadow=X.receiveShadow=!0,X.frustumCulled=!1,c.add(X),g.push([X,J,k]),A([0,0,0],1,q,k,QM()),A([0,ie(.171),-.004],1,$,J,Sf([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let le=0;le<5;le++){let ne=.02+le*.028,te=[.088,.074,.064,.06,.06][le];A([0,ie(ne),te],[.026,.006,.008],q,J)}for(let le of[-.05,.1])A([0,-.112,le],1,"#8f93c4",k,new Gt(.011,.011,.03,8));A([0,-.124,.03],1,"#8f93c4",k,new Zn(.014,.03,.29))}else A([0,ie(.068),-.004],1,q,J,Sf([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),A([L*.061,ie(.068),.012],[.006,.014,.014],"#d8b06a",J);return G}),c.updateMatrixWorld(!0);for(let[L,Q,G]of g){let J=G.matrixWorld.clone(),k=J.clone().invert();L.applyMatrix4(J),L.updateMatrixWorld(!0),L.bind(new Lr([Q,G],[Q,G].map(W=>W.matrixWorld.clone().invert())),L.matrixWorld.clone())}l.position.y=Kp;let x=u.waist=new yt,S=u.top=new yt,w=new yt;x.rotation.order="YXZ",x.position.y=w.position.y=Mf,S.position.y=-Mf,x.add(S),l.add(x,w),u.bend=(L,Q=0,G=0)=>{x.rotation.set(L,Q,G),w.quaternion.identity().slerp(x.quaternion,.5)},A([0,0,0],[1,1,.87],r?f(h,.45):"#8a5438",w,new Dn(.17,.017,8,36).rotateX(Qs/2)),u.elbow=[],u.arm=[-1,1].map((L,Q)=>{let G=new yt,J=u.elbow[Q]=new yt;return G.position.set(L*.175,1.17,0),S.add(G),J.position.set(L*.03,-.2,0),J.rotation.order="ZYX",J.rotation.z=L*rx,G.add(J),A([L*.0053,-.2128,0],.045,v,J),G});let D=[0,1,2,3].map(L=>{let Q=new yt;return Q.position.set(L%2?.085:-.085,Pa-Kp,0),l.add(Q),Q}),_=[l,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...D,S];u.arm.forEach((L,Q)=>{L.rotation.z=(Q?1:-1)*(HM-rx)}),c.updateMatrixWorld(!0);let p=l.matrixWorld.clone().invert(),y=_.map(L=>p.clone().multiply(L.matrixWorld).invert()),T=u.coat=new Ir(GM(),n(h,{own:!0}));T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,l.add(T),T.bind(new Lr(_,y),new ht),A([0,1.28,0],1,m,S,new Dn(.105,.058,14,30),[Qs/2,0,0]),A([0,1.33,0],1,m,S,new Dn(.095,.045,14,30),[Qs/2+.12,0,0]);let E=u.head=new yt;E.position.set(0,1.49,0),S.add(E),A([0,0,.012],[.135,.152,.138],v,E);let C=r?.[4];A([0,.035,-.028],C?[.15,.15,.148]:[.162,.16,.158],d,E),C?A([0,-.03,-.055],[.142,.085,.105],d,E):A([0,-.06,-.05],[.166,.115,.128],d,E);for(let L of[-1,1])C?(A([L*.138,-.018,.01],[.02,.036,.027],v,E),A([L*.052,.036,.142],[.027,.0085,.008],d,E,e,[0,0,-L*.1])):A([L*.125,-.045,.03],[.045,.115,.08],d,E),A([L*.05,-.005,.143],[.0115,.017,.008],"#33202a",E),C||A([L*.078,-.045,.125],[.026,.016,.012],"#e88f7d",E);C?(A([0,.005,.148],[.017,.021,.019],v,E),A([.03,.115,.075],[.1,.042,.07],d,E,e,[.35,0,-.22]),A([-.075,.1,.07],[.052,.036,.062],d,E,e,[.3,0,.5])):A([0,.095,.085],[.128,.062,.078],d,E,e,[.35,0,0]);let M=u.lantern=new yt;M.position.set(.0124,-.2341,.02),u.elbow[1].add(M),A([0,-.09,0],1,"#3a2a35",M,new Dn(.05,.006,6,20));for(let L of[-.135,-.29])A([0,L,0],1,"#3a2a35",M,new Gt(.062,.062,.018,20));A([0,-.212,0],[.05,.068,.05],"#ffe0bd",M,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let R=new ii,U=new ii,O=new Wi;u.hang=(L,Q=0)=>{U.setFromEuler(O.set(c.rotation.x,0,c.rotation.z,"YXZ")).multiply(l.quaternion).multiply(x.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),M.quaternion.copy(U.invert()).multiply(R.setFromEuler(O.set(L,0,Q,"XYZ")))};let F=new H;return u.pelvis=(L,Q,G,J=0,k=0)=>{for(let W of u.leg)W.position.y=Pa+L,W.position.z=Q;l.rotation.set(G,J,k),l.position.set(0,Pa+L,Q).sub(F.set(0,Pa-Kp,0).applyEuler(l.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(L,Q,G=0,J=0,k=0)=>{if(u.slide.k){let ve=u.slide.k,fe=u.slide.at[L];Q=Vs(Q,fe[0],ve),G=Vs(G,fe[1],ve),J=Vs(J,fe[2],ve),k=Vs(k,fe[3],ve)}let W=u.leg[L],$=J>0?WM:XM,q=(W.position.y-G-o*La(J)-$*Eo(J))/La(k),ie=Q+$*(1-La(J))+o*Eo(J)-W.position.z,X=wf(Gs+a-.002,Jp(.12,zM(q,ie))),le=-kM(ie,q)-sx((Gs*Gs+X*X-a*a)/(2*Gs*X)),ne=Qs-sx((Gs*Gs+a*a-X*X)/(2*Gs*a));W.rotation.set(le,0,k),u.knee[L].rotation.x=ne,u.ankle[L].rotation.x=J-le-ne;let te=le-l.rotation.x;D[L].rotation.set(wf(0,te+.4),0,k*.6),D[L+2].rotation.set(Jp(0,te)*.8,0,k*.8)},u.gait=(L,Q,G,J)=>{let k=Vs(.6,.37,G),W=k*Q,$=Vs(.01,-.07,G);for(let q=0;q<2;q++){let ie=((L/(2*Qs)+q/2)%1+1)%1,X=Vs(.55,.75,G),le=Vs(.3,.12,G),ne,te=0,ve;if(ie<k){let fe=ie/k;ne=W*(.5-fe),ve=X*Pi(.48,1.05,fe)-le*(1-Pi(0,.22,fe))}else{let fe=(ie-k)/(1-k),ce=-W*(1-k)/k*.7,Qe=fe*fe*(3-2*fe);ne=W*(Qe-.5)+ce*(fe*(1-fe)*(1-fe)-fe*fe*(1-fe)),te=Vs(.06,.2,G)*Eo(Qs*fe**.8),ve=X*.985*(1-Pi(.1,.75,fe))+.5*G*Eo(Qs*wf(1,fe/.75))-le*Pi(.6,1,fe)}u.foot(q,($+ne)*J+(q?.012:-.012)*(1-J),te*J,ve*J)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var Qs,wf,Jp,Eo,La,zM,sx,kM,Pi,Vs,HM,rx,qp,ox,_f,Fa,ax,Pa,Gs,Ef,WM,XM,Mf,Kp,Zp=vn(()=>{si();pc();nx();({PI:Qs,min:wf,max:Jp,sin:Eo,cos:La,hypot:zM,acos:sx,atan2:kM}=Math),Pi=(i,e,t)=>(t=wf(1,Jp(0,(t-i)/(e-i))),t*t*(3-2*t)),Vs=(i,e,t)=>i+(e-i)*t,HM=.62,rx=.14,qp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;ox=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=Qs/2*s/6;n.push(new xe(t*Eo(r),-i-t*La(r)))}for(let s=0;s<=6;s++){let r=Qs/2*s/6;n.push(new xe(e*La(r),e*Eo(r)))}return new Us(n,20)},_f=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];Fa=1.5,ax=i=>i&&Pi(0,.45,Fa-i)*Pi(0,.8,i),Pa=.7577,Gs=.372,Ef=.105,WM=.145,XM=-.08,Mf=.92,Kp=.086});function lx(i,e=22,t=16){let n=new Ei(i.map(u=>mc(u[0],u[1],u[2]))),s=new Ei(i.map((u,f)=>mc(f,u[3],0))),r=new rs(n,e,1,t,!1),o=r.attributes.position,a=mc(),c=mc(),l=mc();for(let u=0;u<=e;u++){n.getPointAt(u/e,a),s.getPoint(n.getUtoTmapping(u/e),c);for(let f=0;f<=t;f++){let h=u*(t+1)+f;l.fromBufferAttribute(o,h).sub(a).multiplyScalar(Math.max(.001,c.y)).add(a),o.setXYZ(h,l.x,l.y,l.z)}}return r.computeVertexNormals(),r}function YM(i,e,t,n=.7,s=1.12){let r=i.coat.geometry,o=r.attributes.position,a=r.attributes.skinIndex,c=r.attributes.skinWeight,l=9;for(let u=0;u<o.count;u++)l=Math.min(l,o.getY(u));for(let u=0;u<o.count;u++){let f=0;for(let g=0;g<4;g++)a.array[u*4+g]>0&&a.array[u*4+g]<5&&(f+=c.array[u*4+g]);let h=o.getX(u),d=o.getY(u),m=o.getZ(u),v=Math.hypot(h,m),A=1-f;if(d<.92){let g=(.92-d)/(.92-l),x=.188+.02*g,S=v>x?x/v:1;h*=1+(S-1)*A,m*=1+(S-1)*A,d+=(.92-g*(.92-n)-d)*A}else{let g=1+(s-1)*Math.min(1,(d-.92)/.16)*A;h*=g,m*=1+(g-1)*.5}o.setXYZ(u,h,d,m)}r.computeVertexNormals(),e(i.body,"ball",t,[0,.7,0],[.165,.115,.135]),i.leg.forEach((u,f)=>{e(u,cx([[.001,-.39],[.082,-.385],[.09,-.2],[.1,-.04],[.085,.03],[.001,.05]]),t),e(i.knee[f],cx([[.07,-.215],[.094,-.205],[.092,-.12],[.086,0],[.001,.02]]),t)})}var mc,jp,cx,qM,ux,hx=vn(()=>{si();mc=(i,e,t)=>new H(i,e,t),jp=Math.PI;cx=i=>new Us(i.map(([e,t])=>new xe(e,t)),30);qM=(i,e,t)=>new Zn(i,e,t),ux={explorer:{look:["explorer","#3f8f8a","#4a3a3a","#2a2024",!0,"#2f5f66"],size:1.09,tall:1.94,dress(i,e){let t="#e8d3b4",n="#8a5636";YM(i,e,"#4b4150",.68,1.16),e(i.head,lx([[0,.04,-.014,.001],[0,.045,-.014,.17],[0,.14,-.02,.168],[0,.215,-.024,.12],[0,.235,-.024,.001]]),n),e(i.head,"ball",t,[0,.125,.105],[.135,.062,.05],[-.15,0,0]);for(let s of[-1,1])e(i.head,"ball",n,[s*.165,-.03,-.015],[.036,.13,.085],[0,0,s*.2]),e(i.head,"ball",t,[s*.152,-.045,.01],[.033,.11,.085],[0,0,s*.2]);e(i.head,"ball",n,[0,-.02,-.12],[.14,.13,.07]),e(i.top,new Dn(.125,.05,12,28).rotateX(jp/2),"#d9573a",[0,1.262,0]),e(i.body,qM(.012,.5,.012),"#f0d9a8",[0,.97,.185]),e(i.top,"ball","#c96a34",[0,1.04,-.27],[.215,.27,.15]),e(i.top,"ball","#a9532a",[0,.95,-.385],[.13,.11,.06]),e(i.top,new qi(.095,.36,6,16).rotateZ(jp/2),"#5f7fb4",[0,1.36,-.27]);for(let s of[-1,1])e(i.top,new Dn(.098,.013,8,22).rotateY(jp/2),"#4a3228",[s*.13,1.36,-.27]),e(i.top,lx([[s*.13,1.24,-.12,.001],[s*.135,1.255,-.08,.026],[s*.135,1.235,.1,.026],[s*.13,1.1,.185,.024],[s*.14,.95,.16,.022],[s*.15,.93,.1,.001]]),"#4a3228")}}}});function Ac(){let i=Ss.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=Ss.find(n=>n[0]===t)}catch{}if(!e){e=Ss[Math.floor(Math.random()*Ss.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var Ss,Ua=vn(()=>{Ss=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function $M(i,e,t){let n=(_,p)=>{let y=new xs({color:_});return p?.glow&&y.color.set(p.glow).multiplyScalar(2.2),y},s=(_,p,y,T=[0,0,0],E=[0,0,0],C=1)=>{let M=new Ht(p,y);return M.position.set(...T),M.rotation.set(...E),typeof C=="number"?M.scale.setScalar(C):M.scale.set(...C),_.add(M),M},r=new St(1,16,12),o=bf({add:s,ball:r,capsule:(_,p)=>new qi(_,p,4,10),paint:n},!1,i);t?.(o,(_,p,y,T,E,C,M)=>s(_,p==="ball"?r:p,n(y,M),T,C,E));let a=[],c=[],l=[],u=[],f=[],h=[],d=[],m=[],v=[],A=new ht,g=new Map,x=new H,S=new vt;o.root.traverse(_=>{_.isMesh&&a.push(_)});for(let _ of a){let p=_.geometry,y=p.attributes,T=u.length/3,E=_.material.color,C,M;_.isSkinnedMesh?(C=_.bindMatrix,M=c.length,c.push(..._.skeleton.bones),l.push(..._.skeleton.boneInverses)):(_.updateMatrix(),C=_.matrix,M=g.get(_.parent),M==null&&(g.set(_.parent,M=c.length),c.push(_.parent),l.push(A))),S.getNormalMatrix(C);for(let R=0;R<y.position.count;R++){x.fromBufferAttribute(y.position,R).applyMatrix4(C),u.push(x.x,x.y,x.z),x.fromBufferAttribute(y.normal,R).applyMatrix3(S).normalize(),f.push(x.x,x.y,x.z),h.push(E.r,E.g,E.b);for(let U=0;U<4;U++){let O=_.isSkinnedMesh?y.skinWeight.array[R*4+U]:U?0:1;m.push(O),d.push(O?M+(_.isSkinnedMesh?y.skinIndex.array[R*4+U]:0):0)}}if(p.index)for(let R of p.index.array)v.push(T+R);else for(let R=0;R<y.position.count;R++)v.push(T+R)}for(let _ of a)_.removeFromParent(),_.geometry.dispose();let w=new qt().setIndex(v);for(let[_,p,y]of[["position",u,3],["normal",f,3],["color",h,3],["skinWeight",m,4]])w.setAttribute(_,new _t(p,y));w.setAttribute("skinIndex",new Il(d,4));let D=new Ir(w,e);return D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1,D.bind(new Lr(c,l),A),{P:o,mesh:D}}function mx({scene:i,paint:e,glow:t,owns:n,tag:s,pose:r,surface:o,field:a,icy:c,MOVE:l}){let u=[],f=Array.from({length:tm},(M,R)=>R),h={breath:0,calm:0,yaw:0,pitch:0,sway:0},d=()=>performance.now()/1e3,m=!1,v=M=>{i.remove(M.P.root,M.mesh),M.light.removeFromParent(),M.light.material.dispose(),M.mesh.geometry.dispose(),M.mesh.skeleton.dispose(),f.push(M.slot),u.splice(u.indexOf(M),1),m=!0};function A(M,R){let U=f.pop(),O=ux[R];if(U==null)return null;let F=e("#ffffff",{own:s+U});F.vertexColors=!0;let{P:L,mesh:Q}=$M(O?O.look:Ss.find(k=>k[0]===R),F,O?.dress),G=t(1.25);L.root.scale.setScalar(1.06),i.add(L.root,Q);let J={id:M,slot:U,npc:!!O,size:1.06*(O?.size??1),tall:O?.tall??1.76,tip:O?.tip??[0,-.212,0],P:L,mesh:Q,light:G,came:d(),calm:0,same:0,fell:-99,dir:null,lag:.5,buf:[],at:0,off:null,wait:.5,show:0,leaving:!1,flag:0,x:0,y:0,z:0,vx:0,vz:0,a:0,spin:0,spinV:0,spinT:0,give:0,ice:0,runK:0,fall:0,ph:0,careK:0,skid:0,skidK:0,foot:0,hurryK:0};return u.push(J),J}function g(M){let R=u.find(Q=>Q.id===M.id);if(R?.leaving&&(v(R),R=null),R||=A(M.id,M.look),!R)return;let U=d(),O=U-M.t;(R.off==null||Math.abs(O-R.off)>4)&&(R.off=O,R.buf.length=0),R.off=On(R.off+.004,O);let F=R.buf.at(-1),L={t:M.t,x:M.x,z:M.z,a:M.a,vx:M.vx,vz:M.vz,f:M.f,d:M.d};if(!(F&&L.t<=F.t)){if(F){let Q=L.t-F.t;Q<3&&Ms(F.vx,F.vz)>.12&&(R.wait+=(On(2,bs(.36,Q*1.05+.1))-R.wait)*.35),Q>3&&R.buf.push({...F,t:L.t-.4,vx:0,vz:0,f:0})}(!F||Ms(L.x-F.x,L.z-F.z)>jM)&&(R.buf.length=0,R.show=0,Object.assign(R,{x:L.x,z:L.z,y:o(L.x,L.z),a:L.a,vx:0,vz:0,ice:c(L.x,L.z)?1:0})),R.buf.push(L),R.buf.length>24&&R.buf.shift()}}let x=M=>{let R=u.find(U=>U.id===M);R&&(R.leaving=!0)};function S(M,R,U){M.flag=R,R===1||R===2?(M.skid=1e-4,M.foot=R-1):R===3?d()-M.fell>2.7&&(M.fall=1e-4,M.dir=U??null,M.skid=0,M.fell=d(),M.calm=M.fell+px):R===4?(M.spinV=1,M.spinT=0):R===5&&(M.give=Fa)}function w(M,R,U=M/1.2){m=u.length>0&&m;let O=m;m=!1;for(let F of[...u]){if(F.show=On(1,bs(0,F.show+(F.leaving?-M:M)/.7)),F.leaving&&!F.show){v(F);continue}let L=F.buf,Q=L.at(-1),G=em(5.5,3,Q?On(Ms(Q.x-R.x,Q.z-R.z),Ms(F.x-R.x,F.z-R.z)):99);F.lag+=On(.9*U,bs(-.9*U,F.wait*(1-G)-.06*G-F.lag));let J=d()-F.off-F.lag;for(;L.length>1&&L[1].t<=J;)L.shift(),L[0].f!==F.flag&&S(F,L[0].f,L[0].d);let k=L[0],W=L[1];if(!k)continue;let $=k.x,q=k.z,ie=k.a;if(W&&J>k.t){let _e=W.t-k.t,Ue=On(1,(J-k.t)/_e),be=Ue*Ue,Ge=be*Ue,Le=[2*Ge-3*be+1,(Ge-2*be+Ue)*_e,3*be-2*Ge,(Ge-be)*_e];$=Le[0]*k.x+Le[1]*k.vx+Le[2]*W.x+Le[3]*W.vx,q=Le[0]*k.z+Le[1]*k.vz+Le[2]*W.z+Le[3]*W.vz,ie=k.a+dx(W.a-k.a)*Ue}else if(!W&&J>k.t){let _e=.45+.35*G,Ue=On(_e,J-k.t),be=Ue-Ue*Ue/(2*_e)*(1-.6*G);$+=k.vx*be,q+=k.vz*be}$=On(a.x,bs(-a.x,$)),q=On(a.z,bs(-a.z,q));let X=Ms($-F.x,q-F.z),le=On(1,M*12),ne=F.x+($-F.x)*le,te=F.z+(q-F.z)*le,ve=Ms(ne-F.x,te-F.z),fe=On(1,8*M/bs(ve,1e-6)),ce=(ne-F.x)*fe/bs(M,1e-4),Qe=(te-F.z)*fe/bs(M,1e-4),ae=On(1,M*10);F.x+=(ne-F.x)*fe,F.z+=(te-F.z)*fe,F.vx+=(ce-F.vx)*ae,F.vz+=(Qe-F.vz)*ae;{let _e=F.x-R.x,Ue=F.z-R.z,be=Ms(_e,Ue);if(be<Mi){let Ge=be>.01?Mi/be:0;F.x=R.x+(Ge?_e*Ge:Mi),F.z=R.z+Ue*Ge}}F.y+=(o(F.x,F.z)-F.y)*On(1,M*14),F.spinV||(F.a+=dx(ie-F.a)*On(1,M*9));let we=Ms(F.vx,F.vz);if(F.ice+=((c(F.x,F.z)?1:0)-F.ice)*On(1,M*5),F.runK+=((F.ice<.5&&!F.fall?em(2.7,4.2,we):0)-F.runK)*On(1,M*4),F.careK+=((F.ice>.5&&we>.06&&we<1.7&&!F.fall?1:0)-F.careK)*On(1,M*5),F.skid&&(F.skid+=M)>l.skid&&(F.skid=0),F.skidK+=((F.skid?1:0)-F.skidK)*On(1,M*9),F.fall&&(F.fall+=M)>l.fall&&(F.fall=0),F.spinV){F.spinT+=M/1.4;let _e=On(1,F.spinT);F.spin=(1-(1-_e)**2.4)*fx*2,_e>=1&&(F.spin=F.spinV=0)}F.give=bs(0,F.give-M),F.ph+=M*fx*2*we*(F.fall?0:F.ice<.5?1/(1.4+1.2*F.runK):F.careK/.62)*(1-F.skidK),(F.show<1||F.mesh.visible)&&(X>.003||we>.015||F.fall||F.skid||F.spinV||F.give||F.show<1)&&(m=!0)}for(let F=0;F<u.length;F++)for(let L=0;L<F;L++){let Q=u[F],G=u[L],J=Q.x-G.x,k=Q.z-G.z,W=Ms(J,k);if(W<Mi&&W>.01){let $=(Mi/W-1)/2;Q.x+=J*$,Q.z+=k*$,G.x-=J*$,G.z-=k*$}}m||=O&&u.some(F=>F.mesh.visible&&Ms(F.vx,F.vz)>.01)}let D=M=>{let R=d();return M.show>=1&&!M.leaving&&R-M.came>ZM&&R>M.calm&&R>M.same&&!M.fall&&!M.spinV&&!M.give},_=M=>M.show<.5||M.leaving?[]:M.dir!=null&&M.fall>.3&&M.fall<2?[0,.35,.7].map(R=>[M.x+$p(M.dir)*R,M.z+Math.cos(M.dir)*R]):[[M.x,M.z]],p=M=>u.reduce((R,U)=>U.npc?R:On(R,Ms(U.x-M.x,U.z-M.z)),99),y=(M,R,U)=>{U&&M.buf.splice(0,M.buf.length-1),M.fell=-99,S(M,3,R),M.flag=3,M.same=d()+JM,m=!0},T=new H;function E(M,R,U){for(let O of u){let F=O.buf.length>0&&U(O);if(O.mesh.visible=O.light.visible=F,!F)continue;let L=em(0,1,O.show);r(O.P,O,{...h,breath:$p(M*1.9+O.slot)}),O.P.root.scale.setScalar(O.size*bs(.001,L)),O.P.root.updateMatrixWorld(!0),n[O.slot].value.copy(O.P.root.matrixWorld).invert(),O.P.lantern.localToWorld(T.set(...O.tip)),O.light.position.copy(T),O.light.scale.setScalar(1.3*L*(1+.07*$p(M*7.3+O.slot*2))*(1+.55*R))}}return{above:(M,R)=>M.P.head.getWorldPosition(R).add(T.set(0,(M.tall-1.49)*M.size+.1,0)),hear:g,leave:x,clear:()=>{for(let M of u)M.npc||(M.leaving=!0)},step:w,draw:E,all:u,ready:D,body:_,nearest:p,knock:y,CALM:px,get busy(){return m}}}var fx,On,bs,Ms,j3,KM,$p,Tf,em,dx,tm,Mi,px,JM,ZM,jM,Df=vn(()=>{si();Zp();hx();Ua();({PI:fx,min:On,max:bs,hypot:Ms,floor:j3,atan2:KM,sin:$p}=Math),Tf=7,em=(i,e,t)=>(t=On(1,bs(0,(t-i)/(e-i))),t*t*(3-2*t)),dx=i=>KM(Math.sin(i),Math.cos(i)),tm=Tf+1,Mi=.6,px=4.4,JM=6.5,ZM=1.2,jM=7});function Ex(i){let s=[],r=45,o=0,a=0,c=0,l=null,u=!1,f=h=>(i=h,s=[],o=a=0,r=10,h);return{get level(){return i},hold(h=10){s=[],o=0,r=Math.max(r,h)},note(h,d){if(r>0)return r--,null;if(s.push(h),s.length<30&&s.reduce((A,g)=>A+g)<2400)return null;let m=s.sort((A,g)=>A-g).slice(0,Math.ceil(s.length*.8)),v=m.reduce((A,g)=>A+g)/m.length;if(s=[],l?.down){let{from:A,was:g}=l;if(l=null,v>37&&v>g*.92)return c=A,u=!0,f(A)}return v>37?(a=0,l?.up?(c=i+1,l=null,f(c)):u||i>=cb||++o<2?null:(l={down:!0,from:i,was:v},f(i+1))):(o=0,l?.up&&a>=2&&(l=null),a=v<35?a+1:0,i>c&&a>=5&&d?(l={up:!0},f(i-1)):null)}}}var sm,cb,Sx=vn(()=>{sm={fine:0,coarse:1},cb=2});function om(i,e){let t=e?1:1-Tx(-i*8);ei.busy=Pf(Li.yaw-ei.yaw)+Pf(Li.pitch-ei.pitch)+Pf(Li.zoom-ei.zoom)>.004;for(let n of["yaw","pitch","zoom"])ei[n]=ei.busy?ei[n]+(Li[n]-ei[n])*t:Li[n]}function Bx(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:c,z:l,yaw:u,pitch:f,high:h,shift:d,dt:m,fresh:v,pan:A=[0,0],free:g=1}){let x=v?1:1-Tx(-m*2.4);t.x+=(o.x-t.x)*x,t.z+=(o.z-t.z)*x,Dx=[i-f,e-f];let S=ei.yaw*g,w=ei.pitch*g,D=xc(0,1,(fb(S,w*.8)+1.2*Pf(hb(ei.zoom)))/.55);D=D*D*(3-2*D);let _=33,p=u*(1-.6*D)+S,y=xc(bx(i,f-.02),e,f+w),T=rm(a,t.x+A[0],D),E=rm(c,(o.y||0)+.85,D),C=rm(l,t.z+A[1]-.4,D),M=h/ei.zoom,R=[M,d?D:0,r.aspect,d].join();return R!==n&&(n=R,d&&r.setViewOffset(d[0],d[1],d[2]*(1-D),d[3]*(1-D),d[0],d[1]),r.fov=2*db(M/66)*180/pb,r.updateProjectionMatrix()),r.position.set(T+Lf(p)*gc(y)*_,E+Lf(y)*_,C+gc(p)*gc(y)*_),r.lookAt(T,E,C),r.updateMatrixWorld(),p},{move(s,r){t.x+=s,t.z+=r}})}var bx,ub,Pf,Lf,gc,Tx,hb,fb,db,pb,xc,rm,Mx,mb,Ab,ei,Li,Dx,Cx,Rx,Ix,am=vn(()=>{({min:bx,max:ub,abs:Pf,sin:Lf,cos:gc,exp:Tx,log:hb,hypot:fb,atan:db,PI:pb}=Math),xc=(i,e,t)=>bx(e,ub(i,t)),rm=(i,e,t)=>i+(e-i)*t,Mx=1.05,mb=2.3,Ab=.85,ei={yaw:0,pitch:0,zoom:1,busy:!1},Li={yaw:0,pitch:0,zoom:1},Dx=[-.3,.5],Cx=(i,e,t=1)=>{Li.yaw=xc(-Mx,Mx,Li.yaw+i),Li.pitch=xc(...Dx,Li.pitch+e),Li.zoom=xc(Ab,mb,Li.zoom*t)},Rx=()=>{Li.yaw=Li.pitch=0,Li.zoom=1};Ix=([i,e])=>[i*gc(ei.yaw)+e*Lf(ei.yaw),e*gc(ei.yaw)-i*Lf(ei.yaw)]});var vc,Px=vn(()=>{si();vc=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ct(t.color):new ct(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Vi,f=new H,h=new H,d=new H,m=new ht,v=new H(0,0,-1),A=new Ct,g=new H,x=new H,S=new Ct,w=new ht,D=new An(r,o,{samples:l,type:Vn}),_=new $t({name:c.name!==void 0?c.name:"unspecified",uniforms:nf.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});_.uniforms.tDiffuse.value=D.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=w,this.material=_,this.onBeforeRender=function(p,y,T){let E=this.getReflectionCamera(T);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),m.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),g.subVectors(h,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(h),m.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),x.subVectors(h,v),x.reflect(f).negate(),x.add(h),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(f),E.lookAt(x),E.far=T.far,E.updateMatrixWorld(),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(E.projectionMatrix),w.multiply(E.matrixWorldInverse),w.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(E.matrixWorldInverse),A.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let M=E.projectionMatrix;E.isOrthographicCamera?(S.x=(Math.sign(A.x)+M.elements[8])/M.elements[0],S.y=(Math.sign(A.y)+M.elements[9])/M.elements[5],S.z=-T.far,S.w=1):(S.x=(Math.sign(A.x)+M.elements[8])/M.elements[0],S.y=(Math.sign(A.y)+M.elements[9])/M.elements[5],S.z=-1,S.w=(1+M.elements[10])/M.elements[14]),A.multiplyScalar(2/A.dot(S)),M.elements[2]=A.x,M.elements[6]=A.y,E.isOrthographicCamera?(M.elements[10]=A.z-a,M.elements[14]=A.w-1):(M.elements[10]=A.z+1-a,M.elements[14]=A.w),n.visible=!1;let R=p.getRenderTarget(),U=p.xr.enabled,O=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(D),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(y,E),p.xr.enabled=U,p.shadowMap.autoUpdate=O,p.setRenderTarget(R);let F=T.viewport;F!==void 0&&p.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=()=>{super.dispose(),D.dispose(),n.material.dispose()},this.getReflectionCamera=function(p){let y=this._reflectionCameras.get(p);return y===void 0&&(y=p.clone(),this._reflectionCameras.set(p,y)),y}}};vc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function us(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;yc.copy(e),yc[n]=0,yc.normalize();let l=.5*o/(o+a),u=1-yc.angleTo(i)/c;return Math.sign(yc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var yc,To,lm=vn(()=>{si();yc=new H;To=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new H,A=.5/o;for(let g=0,x=0;g<f.length;g+=3,x+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*A,l.y-=Math.sign(l.y)*A,l.z-=Math.sign(l.z)*A,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),d[x+0]=us(v,l,"z","y",r,n),d[x+1]=1-us(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-us(v,l,"z","y",r,n),d[x+1]=1-us(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-us(v,l,"x","z",r,e),d[x+1]=us(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-us(v,l,"x","z",r,e),d[x+1]=1-us(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-us(v,l,"x","y",r,e),d[x+1]=1-us(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=us(v,l,"x","y",r,e),d[x+1]=1-us(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ft(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new qt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Lx(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);let m=Lx(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Lx(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?mi:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new mn(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){let v=u.getComponent(h,m);a.setComponent(h+f,m,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Ox(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),f=0;for(let _ of n){let p=_.itemSize;for(let y=0;y<r;y++)for(let T=0;T<p;T++){let E=Math.trunc(_.getComponent(y,T)*c+l)+0;u[y*s+f+T]=E===E?E:.5}f+=p}let h=1;for(;h<r*2;)h<<=1;let d=h-1,m=new Uint32Array(h).fill(4294967295),v=new Uint32Array(r).fill(4294967295),A=new Uint32Array(r),g=new Uint32Array(o),x=0;for(let _=0;_<o;_++){let p=t?t.getX(_):_,y=v[p];if(y===4294967295){let T=p*s,E=-2128831035;for(let M=0;M<s;M++)Nx[0]=u[T+M],E^=Fx[0]^Fx[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let C=E&d;for(;;){let M=m[C];if(M===4294967295){A[x]=p,y=x++,m[C]=p;break}let R=M*s,U=!0;for(let O=0;O<s;O++)if(u[R+O]!==u[T+O]){U=!1;break}if(U){y=v[M];break}C=C+1&d}v[p]=y}g[_]=y}let S=A.subarray(0,x),w=new Map,D=i.clone();for(let _ in i.attributes)D.setAttribute(_,Ux(i.attributes[_],S,w));for(let _ in i.morphAttributes)D.morphAttributes[_]=i.morphAttributes[_].map(p=>Ux(p,S,w));return D.setIndex(x>65535?new hr(g.buffer,1):new ur(g,1)),D}function Ux(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Nx,Fx,Oa=vn(()=>{si();Nx=new Float64Array(1),Fx=new Int32Array(Nx.buffer)});function hs(i,e,t=10){let n=new Ei(i.map(c=>kx(...c))),s=14,r=new rs(n,s,1,t),o=r.attributes.position,a=kx();for(let c=0;c<=s;c++){let l=c/s,u=l*(e.length-1),f=Ws(e.length-2,Math.floor(u)),h=e[f]+(e[f+1]-e[f])*(u-f);n.getPointAt(l,a);for(let d=0;d<=t;d++){let m=c*(t+1)+d;o.setXYZ(m,a.x+(o.getX(m)-a.x)*h,a.y+(o.getY(m)-a.y)*h,a.z+(o.getZ(m)-a.z)*h)}}return r.computeVertexNormals(),r}function Hx({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:c,size:l=1,red:u=!1,horn:f=0,coat:h="#cf9163",lead:d=null}){let m=h,v="#6e4442",A="#ecd6c4",g="#d8ae84",x=(X,le,ne,te)=>i(X,Ft(ne),e(le,{own:r,vary:.5,...te})),S=(X,le,ne,te)=>{let ve=new yt;return ve.position.set(le,ne,te),X.add(ve),ve},w=new yt;w.scale.setScalar(l),t.add(w);let D=S(w,0,0,0);x(D,m,[sn(.225,.24,.42,0,.87,0),sn(.21,.25,.23,0,.89,.25,.2),sn(.215,.235,.22,0,.89,-.25)]),x(D,A,[sn(.13,.1,.32,0,.735,.02),sn(.055,.09,.05,0,.96,-.45,-.5)]);let _=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([X,le],ne)=>{let te=S(D,X*.115,.76,le),ve=ne>1,fe=S(te,0,-.36,ve?-.03:0);return x(te,m,[hs([[0,.06,0],[0,-.14,ve?.035:0],[0,-.37,ve?-.03:0]],ve?[.105,.08,.04]:[.085,.06,.04])]),x(fe,v,[hs([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Gt(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:te,knee:fe,back:ve,off:[0,.5,.75,.25][ne]}}),p=S(D,0,.98,.33);x(p,m,[hs([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&x(p,"#c4433c",[new Dn(.128,.03,10,26).rotateX(Ff/2+.5).translate(0,.06,.05)]),u&&x(p,"#f0c070",[sn(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let y=S(p,0,.39,.19);x(y,m,[sn(.115,.118,.145,0,.015,.01),sn(.077,.072,.12,0,-.035,.14,.12)]),x(y,A,[sn(.055,.045,.07,0,-.066,.165)]);let T=[-1,1].map(X=>{let le=S(y,X*.085,.055,-.035);return x(le,m,[new St(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ht().makeScale(X,1,1))]).material.side=Gn,le});x(y,"#2a1c2a",[-1,1].map(X=>sn(.016,.024,.018,X*.094,.03,.08))),f&&x(y,g,[-1,1].flatMap(X=>[hs([[X*.04,.08,-.03],[X*.13,.22,-.1],[X*.24,.36,-.1],[X*.23,.54,-.02]],[.021,.019,.016,.007],8),hs([[X*.1,.17,-.08],[X*.12,.26,.02],[X*.11,.33,.07]],[.016,.013,.006],8),hs([[X*.22,.33,-.1],[X*.31,.42,-.12],[X*.34,.52,-.1]],[.015,.012,.006],8)])),x(y,u?"#ff6a55":"#3a2632",[new St(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,f||x(y,m,[sn(.05,.035,.05,0,.12,-.03)]);let E=u&&n(.6);E&&E.material.color.set("#ff4a38");let C={x:c[0],z:c[1],y:0,a:c[2],v:0,busy:!0,root:w,size:l},M=null,R=Wr(1,6),U=0,O=0,F=0,L=0,Q=0,G=null,J=0,k=0,W=0,$=0,q=0,ie=(X,le)=>{for(let ne=1;ne<=8;ne++)if(!o(C.x+(X-C.x)*ne/8,C.z+(le-C.z)*ne/8,.3))return!1;return!0};return C.visit=(X,le,ne)=>{G={x:X,z:le},J=9,F=0;let te=C.x>X?1:-1;for(let ve of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let fe=X+Qn(ve*te)*1.2,ce=le+gr(ve*te)*1.2;if(za(fe-ne.x,ce-ne.z)>.85&&o(fe,ce,.3)&&ie(fe,ce)){M=[fe,ce],$=0,J=20;return}}},C.notice=(X,le)=>{!M&&za(X-C.x,le-C.z)<7&&(G={x:X,z:le},J=Wr(4,8),F=0)},C.step=(X,le,ne,te)=>{let ve=za(ne.x-C.x,ne.z-C.z);if(J=Xr(0,J-X),J||(G=null),q=Xr(0,q-X),!q&&ne.path.length&&ve<.45+.5*l){let Ge=Yr(C.x-ne.x,C.z-ne.z);q=2;for(let Le of[.9,-.9,.4,-.4,1.5,-1.5]){let st=C.x+Qn(Ge+Le)*1.5,ot=C.z+gr(Ge+Le)*1.5;if(o(st,ot,.3)&&ie(st,ot)){M=[st,ot],$=0;break}}}if(M){let Ge=M[0]-C.x,Le=M[1]-C.z,st=za(Ge,Le),ot=Uf(Yr(Ge,Le)-C.a);$+=X,C.a+=Xr(-1.7*X,Ws(1.7*X,ot));let Mt=(st>3?1.15:.7)*zx(1.5,.3,cm(ot))*zx(0,.5,st+.12);C.v+=(Mt-C.v)*Ws(1,X*3),(st<.15||$>16||ve<.8&&!q&&cm(Uf(Yr(ne.x-C.x,ne.z-C.z)-C.a))<.8)&&(M=null,R=Wr(4,9),$=0)}else{if(C.v+=(0-C.v)*Ws(1,X*4),R-=X,G&&C.v<.1&&(C.a+=Xr(-.9*X,Ws(.9*X,Uf(Yr(G.x-C.x,G.z-C.z)-C.a)*.6))),R<0&&!G)if(ve>2.4&&!(d&&za(d.x-C.x,d.z-C.z)>3)&&hm()<.55&&!F)F=1,R=Wr(4,7);else{F=0,R=Wr(3,6);for(let Ge=0;Ge<12;Ge++){let Le=d&&za(d.x-C.x,d.z-C.z)>2.2,st=Le?Yr(d.x-C.x,d.z-C.z)+Wr(-.7,.7):C.a+Wr(-2,2),ot=Wr(.8,3.2),Mt=C.x+Qn(st)*ot,Y=C.z+gr(st)*ot;if(o(Mt,Y,.32)&&ie(Mt,Y)){M=[Mt,Y],$=0;break}}}ve<2&&(F=0)}o(C.x+Qn(C.a)*C.v*X,C.z+gr(C.a)*C.v*X,.2)?(C.x+=Qn(C.a)*C.v*X,C.z+=gr(C.a)*C.v*X):M&&(M=null,R=1),C.y=a(C.x,C.z),U+=X*C.v/(.82*l);let fe=Math.floor(U*2);if(fe!==W){W=fe;let Ge=fe%2?.1*l:-.1*l;te(C.x+gr(C.a)*Ge,C.z-Qn(C.a)*Ge,C.a,.72*l)}O+=((M?0:F)-O)*(1-um(-X*1.7));let ce=ve<3.4&&!O.toFixed(1).startsWith("1")?ne:G,Qe=ce?Xr(-1.1,Ws(1.1,Uf(Yr(ce.x-C.x,ce.z-C.z)-C.a))):.45*Qn(le*.37)*Qn(le*.23+1),ae=ce&&ce!==ne?.35:0;L+=(Qe*(1-O)-L)*(1-um(-X*2.2)),Q+=(ae-Q)*(1-um(-X*2)),k=hm()<X*.35?1:Xr(0,k-X*3.5),C.busy=C.v>.03||O>.02&&O<.97||cm(Qe-L)>.1;let we=Ws(1,C.v/.6),_e=Qn(U*Ff*4)*we;w.position.set(C.x,C.y,C.z),w.rotation.y=C.a;let Ue=a(C.x+Qn(C.a)*.3*l,C.z+gr(C.a)*.3*l),be=a(C.x-Qn(C.a)*.3*l,C.z-gr(C.a)*.3*l);D.rotation.x+=(-Yr(Ue-be,.6*l)*.45-D.rotation.x)*Ws(1,X*5),D.position.y=.012*_e+.004*Qn(le*1.6);for(let Ge of _){let Le=((U+Ge.off)%1+1)%1,st=Le<.62,ot=st?Le/.62:(Le-.62)/.38,Mt=st?.42*(1-2*ot):.42*(2*ot*ot*(3-2*ot)-1),Y=st?0:Qn(Ff*ot);Ge.hip.rotation.x=-Mt*we-(Ge.back?-.1:.55)*Y*we+(Ge.back?0:.05*O),Ge.knee.rotation.x=(Ge.back?.55:.95)*Y*we;let ln=Ge.back?be:Ue,wt=-Qn(D.rotation.x)*(Ge.back?-.29:.27);Ge.hip.position.y=.76+Xr(-.12,Ws(.12,(ln-C.y)/l-wt))}p.rotation.set(1.5*O+.1*we+.035*_e+.25*Q,L*.55,0,"YXZ"),p.position.z=.33+.04*O,y.rotation.set(.28-.75*O+(O>.8?.1*Qn(le*5):0)+.5*Q,L*.5,.05*Qn(le*.5)),T.forEach((Ge,Le)=>{Ge.rotation.z=(Le?1:-1)*(.12*Qn(le*.7+Le)+.6*(Le===(W&1)?Qn(k*Ff):0))})},C.draw=(X,le)=>{if(w.updateMatrixWorld(!0),s.value.copy(w.matrixWorld).invert(),!E)return;let ne=1+.12*Qn(X*2.1);y.localToWorld(E.position.set(0,-.012,.28)),E.scale.setScalar((.62+.5*le)*ne)},C}var Ff,Ws,Xr,Qn,gr,cm,za,Yr,um,hm,zx,Uf,Wr,kx,sn,fm=vn(()=>{si();Oa();({PI:Ff,min:Ws,max:Xr,sin:Qn,cos:gr,abs:cm,hypot:za,atan2:Yr,exp:um,random:hm}=Math),zx=(i,e,t)=>(t=Ws(1,Xr(0,(t-i)/(e-i))),t*t*(3-2*t)),Uf=i=>Yr(Qn(i),gr(i)),Wr=(i,e)=>i+(e-i)*hm(),kx=(...i)=>new H(...i),sn=(i,e,t,n,s,r,o=0)=>new St(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function gb(i,e,t){i(e,t,[sn(.135,.14,.2,0,.165,-.02,-.18),sn(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[sn(.06,.1,.115,s*.1,.115,-.1),sn(.042,.03,.1,s*.1,.03,-.03),sn(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[sn(.066,.066,.06,0,.2,-.235),sn(.07,.075,.05,0,.17,.215)]);let n=wc(e,0,.3,.2);return i(n,t,[sn(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new St(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new St(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),sn(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>sn(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function xb(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[sn(.13,.145,.29,0,.43,-.02),sn(.125,.15,.15,0,.45,.18,.3),hs([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[sn(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([c,l],u)=>{let f=wc(e,c*.075,.4,l);return i(f,(u<2,s),[hs([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(f,t,[hs([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:f,off:[0,.5,.5,0][u]}}),o=wc(e,0,.66,.38);i(o,t,[sn(.115,.1,.115,0,.01,0),new _s(.066,.19,14).rotateX(_c/2).translate(0,-.022,.15),...[-1,1].map(c=>new _s(.052,.14,10).scale(1,1,.55).rotateZ(-c*.18).translate(c*.07,.12,-.02))]),i(o,n,[...[-1,1].map(c=>sn(.05,.05,.07,c*.06,-.035,.06)),sn(.04,.024,.08,0,-.055,.14)]),i(o,s,[sn(.022,.02,.02,0,-.018,.245),...[-1,1].map(c=>sn(.012,.019,.014,c*.062,.03,.1)),...[-1,1].map(c=>new _s(.026,.065,8).scale(1,1,.6).rotateZ(-c*.18).translate(c*.077,.162,-.02))]);let a=wc(e,0,.46,-.27);return i(a,t,[hs([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[hs([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function Wx({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:c,at:l,scale:u=1}){let f=new yt,h=wc(f,0,0,0),d=a==="rabbit",m=(L,Q,G)=>i(L,Ft(G),e(Q,{own:s,vary:.5}));f.scale.setScalar(u),t.add(f);let{head:v,legs:A,tail:g}=(d?gb:xb)(m,h,c),x={x:l[0],z:l[1],y:o(l[0],l[1]),a:l[2],v:0,busy:!0,root:f,size:d?.3:.6},S=null,w=!1,D=Do(.5,4),_=0,p=0,y=0,T=0,E=0,C=0,M=0,R=null,U=0,O=(L,Q)=>{for(let G=1;G<=6;G++)if(!r(x.x+(L-x.x)*G/6,x.z+(Q-x.z)*G/6,.22))return!1;return!0},F=(L,Q,G,J)=>{for(let k=0;k<12;k++){let W=L+Do(-Q,Q),$=Do(G,J),q=x.x+ji(W)*$,ie=x.z+Ha(W)*$;if(r(q,ie,.3)&&O(q,ie))return S=[q,ie],C=0,!0}return!1};return x.notice=(L,Q)=>{!S&&pm(L-x.x,Q-x.z)<6&&(R={x:L,z:Q},U=Do(3,6),T=0)},x.step=(L,Q,G,J)=>{let k=pm(G.x-x.x,G.z-x.z);if(U=ka(0,U-L),U||(R=null),M=ka(0,M-L),!M&&k<(d?1.25:.8)&&(M=1.5,F(Ga(x.x-G.x,x.z-G.z),1.3,1.6,3)&&(w=!0)),S){let ce=S[0]-x.x,Qe=S[1]-x.z,ae=pm(ce,Qe),we=mm(Ga(ce,Qe)-x.a);C+=L,x.a+=ka(-4*L,Xs(4*L,we)),x.v+=((w?d?2.4:2:d?1.1:.85)*Vx(1.6,.4,dm(we))*Vx(0,.4,ae+.1)-x.v)*Xs(1,L*5),(ae<.15||C>9)&&(S=null,w=!1,D=d?Do(1,5):Do(2,6),T=Qx()<.6?1:0)}else x.v+=(0-x.v)*Xs(1,L*6),D-=L,R&&(x.a+=ka(-1.5*L,Xs(1.5*L,mm(Ga(R.x-x.x,R.z-x.z)-x.a)*.8))),D<0&&!R&&(D=Do(1,3),T=0,F(x.a,2.2,d?.7:1.4,d?2:4));let W=ji(x.a)*x.v*L,$=Ha(x.a)*x.v*L;r(x.x+W,x.z+$,.16)?(x.x+=W,x.z+=$):S&&(S=null,D=.6),x.y=o(x.x,x.z),_+=L*x.v/(d?.5:.62)/u;let q=Gx(d?_:_*2);q!==E&&(E=q,J(x.x,x.z,x.a,.42*u));let ie=Xs(1,x.v/.4),X=_-Gx(_),le=d?ji(_c*Xs(1,X/.7))*ie:0;y+=((S||k<3?0:T)-y)*Xs(1,L*3);let ne=k<3.2?G:R,te=ne?ka(-1,Xs(1,mm(Ga(ne.x-x.x,ne.z-x.z)-x.a))):.5*ji(Q*.6+l[0])*ji(Q*.37);p+=(te*(1-y)-p)*Xs(1,L*4),x.busy=x.v>.03||y>.02&&y<.97||dm(te-p)>.1,f.position.set(x.x,x.y,x.z),f.rotation.y=x.a;let ve=.16,fe=o(x.x+ji(x.a)*ve,x.z+Ha(x.a)*ve)-o(x.x-ji(x.a)*ve,x.z-Ha(x.a)*ve);h.position.y=d?.15*le:.012*dm(ji(_*_c*2))*ie,h.rotation.x=-Ga(fe,ve*2)*.7+(d?.32*ie*(X<.7?Ha(_c*X/.7)*-1:1-(X-.7)/.15)*(X>.85?0:1):0),v.rotation.set((d?.3:.95)*y+(y>.8?.06*ji(Q*9):0),p*.8,.1*ji(Q*.7+l[1])*(1-ie)),d||(v.position.y=.66-.2*y,v.position.z=.38+.07*y);for(let ce of A)ce.g.rotation.x=.55*ji((_+ce.off)*_c*2)*ie;g&&g.rotation.set(.12*ie-.25*(1-ie),.28*ji(Q*1.5+_*5),0)},x.draw=()=>{f.updateMatrixWorld(!0),n.value.copy(f.matrixWorld).invert()},x}var _c,Xs,ka,ji,Ha,dm,pm,Ga,yC,Qx,Gx,mm,Do,Vx,wc,Xx=vn(()=>{si();Oa();fm();({PI:_c,min:Xs,max:ka,sin:ji,cos:Ha,abs:dm,hypot:pm,atan2:Ga,exp:yC,random:Qx,floor:Gx}=Math),mm=i=>Ga(ji(i),Ha(i)),Do=(i,e)=>i+(e-i)*Qx(),Vx=(i,e,t)=>(t=Xs(1,ka(0,(t-i)/(e-i))),t*t*(3-2*t)),wc=(i,e,t,n)=>{let s=new yt;return s.position.set(e,t,n),i.add(s),s}});function Yx(){let i=[],e=[],t=[],n=[],s=new Am,r=new Am,o=new Am;return{leaf(a,c,l,u,f,h,d,m,v=.3){let A=wb[a],g=a!=="plain",x=i.length/3,S=a==="petal"?-.25:.28;s.crossVectors(u,l).normalize(),r.crossVectors(l,s).normalize();let w=(D,_,p)=>{let y=(Math.abs(_)*S-D*D*.16)*h;o.copy(f).addScaledVector(r,v).addScaledVector(s,-_*v).normalize(),i.push(c.x+l.x*D*h+s.x*_*d+r.x*y,c.y+l.y*D*h+s.y*_*d+r.y*y,c.z+l.z*D*h+s.z*_*d+r.z*y),e.push(o.x,o.y,o.z),t.push(m[0]*p,m[1]*p,m[2]*p)};if(g){w(.5,0,.8),A.forEach(([_,p])=>w(_,p,1.05));let D=A.length;for(let _=0;_<D;_++)n.push(x,x+1+_,x+1+(_+1)%D)}else A.forEach(([D,_])=>w(D,_,1)),n.push(x,x+1,x+2,x,x+2,x+3)},done(){let a=new qt;a.setIndex(n);for(let[c,l]of[["position",i],["normal",e],["color",t]])a.setAttribute(c,new _t(l,3));return a}}}var vb,yb,_b,Am,wb,gm,qx=vn(()=>{si();pc();({sin:vb,cos:yb,PI:_b}=Math),Am=H,wb={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*_b,n=e%2?.3:.56;return[.5-yb(t)*n,vb(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};gm=new xs({colorWrite:!1,depthWrite:!1,side:Gn})});function Jx({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:c,screen:l,SNOW:u}){let f=(T,E,C,M)=>o(T,E,C,M,T*E>4?5:3),h=new yt,d=[],m=(T,E,C,M=0,R=1,U=.02)=>(T.position.set(E,n(E,C)-U,C),T.rotation.y=M,T.scale.setScalar(R),h.add(T),T.updateMatrixWorld(!0),T),v=(T,E,C,M=.03)=>new To(T,E,C,2,M),A=t(u,{vary:.25});function g(T){let E=new yt,C=3.3,M=2.9,R=1.95,U=1.6,O=.125,F=[],L=[];for(let X=0;X<8;X++){let le=O+X*.245;for(let ne of[-1,1])F.push(new Gt(O,O,C+.34,9).rotateZ(Fi/2).translate(0,le,ne*(M/2-O)),new Gt(O,O,M+.3,9).rotateX(Fi/2).translate(ne*(C/2-O),le+.12,0)),L.push(new Gt(.085,.085,.02,9).rotateX(Fi/2).translate(ne*(C/2-O),le+.12,M/2+.16))}for(let X=0;X<6;X++){let le=R+.1+X*.245,ne=C*(1-(le-R)/U)+.1;if(ne>.3)for(let te of[-1,1])F.push(new Gt(O,O,ne,9).rotateZ(Fi/2).translate(0,le,te*(M/2-O)))}e(E,Ft(F),t(bb)),e(E,Ft(L),t("#d8a583"));let Q=Sb(U,C/2),G=Mb(U,C/2)+.5;for(let X of[-1,1]){let le=new yt;le.position.set(0,R+U+.06,0),le.rotation.z=-X*Q,E.add(le),e(le,v(G,.1,M+.7),t(Va),[X*G/2,0,0]),e(le,f(G+.1,M+.86,.3,3+X),A,[X*G/2,.17,0])}e(E,new qi(.17,M+.5,6,12).rotateX(Fi/2),A,[0,R+U+.26,0]);let J=[];for(let X=0;X<7;X++)J.push(v(.5+.05*xm(X*5),.21,.5+.05*Eb(X*3),.05).rotateY(.12*xm(X*7)).translate(.95,2.45+X*.2,-.55));e(E,Ft(J),t("#8c7aa8")),e(E,v(.62,.16,.62,.07),A,[.95,3.9,-.55]);let k=M/2+.02,W=t("#ffc56a",{glow:"#e08a26"}),$=t(Co);e(E,v(.98,1.68,.1),$,[-.55,.86,k]),e(E,v(.8,1.54,.1),t(T),[-.55,.82,k+.05]),e(E,new St(.04,8,6),t(Ys),[-.27,.8,k+.13]);let q=r();q.position.set(-.55,1.2,k+.11),q.scale.setScalar(1.05),E.add(q);let ie=(X,le,ne,te,ve=.74,fe=.66)=>{let ce=new yt;ce.position.set(X,le,ne),ce.rotation.y=te,E.add(ce),e(ce,v(ve+.16,fe+.16,.08),$),e(ce,new Zn(ve,fe,.06),W,[0,0,.03]),e(ce,new Zn(.045,fe,.05),$,[0,0,.05]),e(ce,new Zn(ve,.045,.05),$,[0,0,.05]),e(ce,f(ve+.3,.24,.13,X),A,[0,-fe/2-.08,.1])};ie(.78,1.1,k,0);for(let X of[-1,1])ie(X*(C/2+.02),1.1,.1,X*Fi/2);return e(E,new Gt(.3,.3,.1,18).rotateX(Fi/2),$,[0,2.62,k]),e(E,new Gt(.21,.21,.1,18).rotateX(Fi/2),W,[0,2.62,k+.03]),e(E,v(1.3,.14,.6),t(Va),[-.55,.04,k+.3]),e(E,f(1.36,.3,.12,5),A,[-.55,.13,k+.5]),e(E,v(.13,.2,.13,.02),W,[.14,1.45,k+.14]),{g:E,eaves:[-1,1].map(X=>[Ro(X*(C/2+.3),R+U-x(C/2+.3,U,C),M/2+.42),Ro(0,R+U-.02,M/2+.42)]),W:C,D:M}}let x=(T,E,C)=>T*E/(C/2)+.02;function S(T){let E=new yt,C=60,M=10,R=Ec([[0,0,0],[0,T*.4,0],[0,T*.76,0],[.05*T,T*.93,0],[.17*T,T,0],[.3*T,T*.92,0],[.33*T,T*.78,0]],.075,C,M).toNonIndexed(),U=R.attributes.position,O=R.attributes.normal,F=[[[],[]],[[],[]]];for(let L=0;L<U.count;L+=6){let Q=L/6,G=Kx(Q/M),J=Q%M,k=Kx((G/5+J/M)*1)%2;for(let W=L;W<L+6;W++)F[k][0].push(U.getX(W),U.getY(W),U.getZ(W)),F[k][1].push(O.getX(W),O.getY(W),O.getZ(W))}F.forEach(([L,Q],G)=>{let J=new qt;J.setAttribute("position",new _t(L,3)),J.setAttribute("normal",new _t(Q,3)),e(E,J,t(G?bi:Co,{vary:.3}))});for(let L of[-1,1])e(E,new St(1,10,8).scale(.13,.075,.05),t(Sc),[L*.1,T*.6,.07],[0,0,L*.45]);return e(E,new St(.055,10,8),t(Ys),[0,T*.6,.1]),e(E,new St(1,14,8).scale(.26,.1,.24),A),E}function w(){let T=new yt,E=new Fs;E.moveTo(-.95,.4),E.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),E.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),E.bezierCurveTo(-.45,.78,.3,.72,.55,.86),E.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),E.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),E.closePath();let C=(R,U)=>new fr(E,{depth:R,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,U);e(T,Ft([C(.05,.42),C(.05,-.47)]),t(bi)),e(T,v(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(T,v(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(T,v(.1,.6,.88),t(bi),[.9,.85,0],[0,0,-.25]);let M=[];for(let R of[-1,1]){M.push(Ec([[-1.35,.1,R*.4],[-.6,.05,R*.4],[.7,.05,R*.4],[1.3,.16,R*.4],[1.58,.5,R*.4],[1.45,.78,R*.4],[1.28,.66,R*.4]],.038,40),Ec([[-1.17,1.5,R*.46],[-.95,1.5,R*.46],[-.7,1.08,R*.46],[-.1,.8,R*.46],[.5,.88,R*.46],[.78,1.2,R*.46],[1.02,1.33,R*.46]],.034,40));for(let U of[-.65,.55])M.push(new Gt(.03,.03,.38,8).translate(U,.24,R*.4))}e(T,Ft(M),t("#e8b45a",{glow:"#4a2c08"})),e(T,new St(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(T,new Gt(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(T,new Dn(.12,.03,8,16).rotateX(Fi/2),t(bi),[-.5,1.47,0]);for(let[R,U,O,F,L,Q,G,J]of[[.4,.32,Sc,Ys,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",bi,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",Co,.16,.82,-.12,-.2]]){let k=s(R,U,O,F);k.position.set(L,Q,G),k.rotation.y=J,T.add(k)}return e(T,f(.3,.96,.12,2),A,[-1.08,1.5,0]),T}function D(T){let E=new yt,C=(R,U,O,F,L,Q=0)=>new Gt(R,U,O,14).translate(F,L,Q),M="#2f2748";return e(E,new Gt(.36,.4,.14,20),t(Va),[0,.1,0]),e(E,Ft([C(.09,.1,.36,-.12,.34),C(.09,.1,.36,.12,.34),C(.29,.21,.36,0,1.92),C(.3,.3,.05,0,1.74)]),t(M)),e(E,Ft([C(.09,.09,.24,-.12,.62),C(.09,.09,.24,.12,.62)]),t(Co)),e(E,Ft([C(.25,.29,.66,0,1.03),C(.075,.085,.56,-.34,1.08),C(.075,.085,.56,.34,1.08)]),t(T)),e(E,Ft([C(.295,.295,.07,0,.86),...[-1,1].map(R=>new St(1,12,8).scale(.14,.07,.13).translate(R*.33,1.38,0)),C(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(R=>new St(.034,8,6).translate(0,R,.27)),new St(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(E,C(.2,.2,.36,0,1.55),t("#f0b08c")),e(E,Ft([new St(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(R=>new St(1,10,8).scale(.07,.16,.1).translate(R*.2,1.56,-.02))]),t(u)),e(E,Ft([...[-1,1].map(R=>new St(.028,8,6).translate(R*.075,1.63,.19)),...[-1,1].map(R=>new St(1,8,6).scale(.08,.025,.03).rotateZ(-R*.3).translate(R*.065,1.52,.2))]),t(M)),e(E,new St(1,16,8).scale(.28,.09,.28),A,[0,2.11,0]),E}let _=(T,E)=>{let C=new yt;return e(C,new St(T,24,18),t(E,{vary:.3}),[0,T*.82,0]),e(C,new Dn(T*.985,T*.06,8,28).rotateX(Fi/2+.25),t(Co),[0,T*.82,0]),e(C,new Gt(T*.22,T*.22,T*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,T*1.86,0]),e(C,new Dn(T*.13,T*.035,6,14),t(Ys),[0,T*2.08,0]),C},p=Ro();for(let[T,E,C,M,R]of Mc){let{g:U,eaves:O}=g(R);m(U,T,E,C,M,.06),c.push([T,E,2.15*M]),l.push([T,E,2.1*M,-.5,5.2*M]);for(let[F,L]of O)for(let Q=0;Q<=9;Q++)U.localToWorld(p.copy(F).lerp(L,Q/9)),(Q<9||F.x<0)&&a(p.x,p.y-.05*xm(Q/9*Fi*3)**2,p.z,1.5);d.push({x:T,z:E,lamp:U.localToWorld(Ro(.3,1.35,2.3)),smoke:U.localToWorld(Ro(.95,4.05,-.55))})}{let[T,E,C]=ci.sleigh;m(w(),T,E,C,1.12),c.push([T,E,1.15]),l.push([T,E,1.4,0,1.6])}ci.nut.forEach(([T,E],C)=>{m(D(C?"#3f6f8f":bi),T,E,.5,.92,.05),c.push([T,E,.34])}),ci.cane.forEach(([T,E,C],M)=>{m(S(1.35+.15*(M%3)),T,E,C,1,.05),c.push([T,E,.16])});for(let[T,E,C,M]of ci.ball)m(_(C,M),T,E,T*3).rotateZ(.16),c.push([T,E,C]);ci.gifts.forEach(([T,E],C)=>{for(let[M,R,U,O,F,L,Q,G]of[[.52,.4,bi,Co,0,0,0,.3],[.4,.5,Sc,Ys,.5,.14,0,-.4],[.34,.28,"#8a6cb0",Ys,.04,0,.4,.8],[.3,.24,"#f1e4dc",bi,.3,.5,0,.2]]){let J=m(s(M,R,U,O),T+F,E+L,G+C);J.position.y=n(T,E)+Q-.01}c.push([T+.22,E+.15,.6])});{let[T,E,C]=ci.sled,M=new yt;for(let U of[-1,0,1])e(M,v(.15,.035,1.15),t("#c98a5e"),[U*.17,.24,0]);for(let U of[-1,1])e(M,Ec([[U*.2,.04,-.6],[U*.2,.03,.4],[U*.2,.12,.72],[U*.2,.3,.72]],.026,20),t(bi));for(let U of[-.35,.3])e(M,v(.5,.05,.07),t(Va),[0,.2,U]);e(M,Ec([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(Co));let R=s(.36,.28,Ys,bi);R.position.set(0,.25,-.2),M.add(R),m(M,T,E,C,1.1),c.push([T,E,.5])}{let[T,E,C]=ci.wood,M=new yt,R=[],U=[];for(let O=0;O<4;O++)for(let F=0;F<6-O;F++){let L=(F-(5-O)/2)*.24,Q=.13+O*.2;R.push(new Gt(.115,.115,.8,10).rotateX(Fi/2).translate(L,Q,0)),U.push(new Gt(.09,.09,.02,10).rotateX(Fi/2).translate(L,Q,.4))}e(M,Ft(R),t("#7a4a4a")),e(M,Ft(U),t("#d8a583")),e(M,f(1.1,.86,.18,4),A,[0,.86,0],[0,0,0]),m(M,T,E,C,1.1),c.push([T,E,.75])}for(let T of ci.posts){let E=T.map(([C,M])=>{let R=new yt;return e(R,new Gt(.045,.06,1.75,9),t(Va),[0,.85,0]),e(R,new St(1,12,8).scale(.11,.075,.11),A,[0,1.75,0]),e(R,new Dn(.065,.024,6,14).rotateX(Fi/2),t(bi),[0,1.4,0]),m(R,C,M,0,1,.04),c.push([C,M,.12]),Ro(C,n(C,M)+1.62,M)});for(let C=1;C<E.length;C++){let M=E[C-1],R=E[C],U=Math.round(M.distanceTo(R)/.27),O=F=>M.clone().lerp(R,F).setY(M.y+(R.y-M.y)*F-.42*4*F*(1-F));e(h,new rs(new Ei(Array.from({length:9},(F,L)=>O(L/8))),24,.011,5),t(Va));for(let F=1;F<U;F++){let L=O(F/U);a(L.x,L.y-.05,L.z,1.35)}}}h.updateMatrixWorld(!0);let y=new Map;h.traverse(T=>{if(!T.isMesh)return;let E=T.geometry.index?T.geometry.toNonIndexed():T.geometry.clone();for(let C of Object.keys(E.attributes))C!=="position"&&C!=="normal"&&E.deleteAttribute(C);E.applyMatrix4(T.matrixWorld),y.has(T.material)?y.get(T.material).push(E):y.set(T.material,[E])});for(let[T,E]of y)e(i,Ft(E),T);return d}var Fi,xm,Eb,Sb,Mb,Kx,Ro,Ec,bb,Va,bi,Ys,Co,Sc,Qa,Ti,Mc,Tb,ci,Zx=vn(()=>{si();lm();Oa();({PI:Fi,sin:xm,cos:Eb,atan2:Sb,hypot:Mb,floor:Kx}=Math),Ro=(...i)=>new H(...i),Ec=(i,e,t=20,n=8)=>new rs(new Ei(i.map(s=>Ro(...s))),t,e,n),bb="#8f5550",Va="#5a3440",bi="#c4433c",Ys="#f0c070",Co="#f6ead8",Sc="#4f8572",Qa=1.304,Ti=([i,e,...t])=>[i*Qa,e*Qa,...t],Mc=[[-10.2,-2.5,.6,1,bi],[2.5,-9.3,-.12,1.08,Sc],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,bi]].map(Ti),Tb={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,bi],[.75,-5.25,.22,Ys],[.3,-5.5,.3,Sc],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,Ys],[-9.9,2.9,.3,Ys],[6.8,7.3,.28,bi]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},ci=Object.fromEntries(Object.entries(Tb).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(Ti)):typeof e[0]=="number"?Ti(e):e.map(Ti)]))});function jx(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,c=(f,h)=>Ib(_m(h.x-f.x,h.z-f.z)-f.a),l=(f,h)=>Cb(h.x-f.x,h.z-f.z),u=(f,h)=>l(f,h)+vm(c(f,h));return e.step=(f,h,d,m,v)=>{s+=((m?0:v)-s)*bc(1,f*(m?.22:.5)),n+=f*(1.55+2.6*s),e.breath=Tc(n)*(.75+.5*s),e.calm+=((m?1:0)-e.calm)*(1-Rb(-f*(m?1.6:6))),e.sway=Tc(h*.43)*e.calm;let A=0,g=0;if(!m)e.what=null,t=1;else{if(t-=f,e.what&&(a=vm(c(d,e.what))>1.75||l(d,e.what)>(e.what.big||6.5)?a+f:0,a>.5&&(e.what=null,t=bc(t,.4))),t<0){let w=i().filter(D=>D!==e.what&&l(d,D)<(D.big||5.5)&&l(d,D)>.5&&vm(c(d,D))<1.5).sort((D,_)=>u(d,D)-u(d,_));e.what=Nf()<.16?null:w[Bb(Nf()**1.8*bc(4,w.length))]||null,t=e.what?3+Nf()*3.5:1.4+Nf()*1.6,a=0}e.what?(A=ym(-1.05,bc(1.05,c(d,e.what))),g=ym(-.32,bc(.3,.7*_m(1.4+(d.y||0)-e.what.y,l(d,e.what))))):(A=.3*Tc(h*.31),g=-.08*ym(0,Tc(h*.23)))}let x=m?13:40,S=m?7:12;r+=((A-e.yaw)*x-r*S)*f,e.yaw+=r*f,o+=((g-e.pitch)*x-o*S)*f,e.pitch+=o*f},e}var Tc,Db,vm,bc,ym,Cb,_m,Rb,Nf,Bb,Ib,$x=vn(()=>{({sin:Tc,cos:Db,abs:vm,min:bc,max:ym,hypot:Cb,atan2:_m,exp:Rb,random:Nf,floor:Bb}=Math),Ib=i=>_m(Tc(i),Db(i))});function nv({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:c,far:l}){let[u,f]=Bo,h=n(u,f),d=t(c,{vary:.25}),m=(M,R,U,O=0)=>M.translate(u+R,n(u+R,f+U)+O,f+U);a.push(...wm),e(i,m(new Gt(.5,.56,.05,24),0,0,.01),t("#4a3550"));let v=[],A=[];for(let M=0;M<10;M++){let R=M/10*2*Dc+.1*xr(M*5),U=.125+.025*xr(M*7),O=.6*ev(R),F=.6*xr(R);v.push(m(new Ur(U,1).scale(1.15,.85,.95).rotateY(M*1.7),O,F,.06)),M%3!==1&&A.push(m(new St(U*.82,10,7).scale(1.1,.4,.95),O*1.05,F*1.05,.06+U*.68))}e(i,Ft(v),t("#7d6f9c")),e(i,Ft(A),d);let g=[],x=[];for(let M=0;M<6;M++){let R=M/6*2*Dc+.3,U=.62+.06*xr(M*3),O=F=>F.rotateX(-U).translate(0,.3,.25).rotateY(R).translate(u,h+.02,f);g.push(O(new Gt(.052,.072,.86,9))),x.push(O(new Gt(.044,.044,.02,9).translate(0,.435,0)))}e(i,Ft(g),t("#6d3f3c",{glow:"#2a0a04"})),e(i,Ft(x),t("#d8a583")),e(i,new St(1,16,8).scale(.3,.1,.3).translate(u,h+.05,f),t("#ff7a2a",{glow:"#e0561a"}));let S=[],w=[],D=[];for(let[M,R,U]of tv){let O=F=>m(F.rotateY(U),M,R,.15);S.push(O(new Gt(.18,.19,1.15,12).rotateZ(Dc/2)));for(let F of[-1,1])w.push(O(new Gt(.145,.145,.02,12).rotateZ(Dc/2).translate(F*.578,0,0)));D.push(O(s(1.02,.3,.1,3+M).translate(0,.18,0)))}e(i,Ft(S),t("#7a4a4a")),e(i,Ft(w),t("#d8a583")),e(i,Ft(D),d);let _={depthWrite:!1,transparent:!0,blending:os,blendSrcAlpha:as,blendDstAlpha:Cn},p={t:{value:0},at:{value:new H(u,h+.06,f)},size:{value:1}},y=new Ht(new Tn(2,1).translate(0,.5,0),new $t({..._,uniforms:p,blendSrc:Gr,blendDst:dr,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));y.frustumCulled=!1,y.renderOrder=3,i.add(y);let T=r(3),E=new Ht(new Tn(2,2).rotateX(-Dc/2).scale(2.7,1,2.7).translate(u,h+.05,f),new $t({..._,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:Cn,blendDst:Cn,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));E.renderOrder=2,E.layers.set(l),i.add(E),T.position.set(u,h+.55,f);let C=0;return{x:u,z:f,lamp:new H(u,h+.8,f+.15),power:1,draw(M,R){let U=this.power=1+.09*xr(M*7.1)+.06*xr(M*11.7+1)+.05*xr(M*17.3);p.t.value=M,p.size.value=.97+.06*xr(M*2.3),T.scale.setScalar(2.5*U*(1+.4*R)),T.material.opacity=.55+.4*R,E.material.uniforms.k.value=U*(.16+.34*R)},sparks(M,R){Math.random()<M*9&&R(1,[u,h+.55,f],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(C-=M)<0&&(C=.7,R(1,[u,h+1.35,f],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var Dc,xr,ev,Bo,tv,wm,iv=vn(()=>{si();Oa();({PI:Dc,sin:xr,cos:ev}=Math),Bo=[-1.3,-.75],tv=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],wm=[[...Bo,.62],...tv.flatMap(([i,e,t])=>[-.32,.32].map(n=>[Bo[0]+i+n*ev(t),Bo[1]+e-n*xr(t),.24]))]});function sv(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new H(1,1,1)},lp:n,rch:Hs},a=new $t({uniforms:o,vertexShader:Ub(e),fragmentShader:Nb,transparent:!0,depthWrite:!1,blending:os,blendSrc:Cn,blendDst:dr,blendSrcAlpha:as,blendDstAlpha:Cn}),c=new ct,l=(v,A)=>{let g=new _a,x=new Tn(2,2);g.index=x.index,g.setAttribute("position",x.attributes.position),g.instanceCount=v.length;let S={};for(let[_,p]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let y=S[_]=new vs(new Float32Array(v.length*p),p);A&&(y.usage=$h),g.setAttribute(_,y)}let w=(_,{at:p,color:y,light:T=1,move:E,shape:C,size:M,vel:R,when:U=0,seed:O=[qr(),qr(),qr(),qr()]})=>{c.set(y),S.base.set(p,_*3),S.tint.set([c.r*T,c.g*T,c.b*T],_*3),S.vel.set(R,_*4),S.look.set([Fb[C],M,Lb[E],U],_*4),S.seed.set(O,_*4)};v.forEach((_,p)=>w(p,_));let D=new Ht(g,a);return D.frustumCulled=!1,D.renderOrder=4,i.add(D),{put:w,at:S}},u=[];for(let{n:v,at:A,color:g,size:x,vel:S,...w}of s)for(let D=0;D<v;D++)u.push({...w,at:A?A():[Rn(-13,13),Rn(0,9),Rn(-7.5,5)],color:[].concat(g)[D%[].concat(g).length],size:Rn(...x),vel:S()});for(let v=0;v<t;v++)for(let A=0;A<r;A++)u.push({at:[0,0,0],color:A%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:Rn(.09,.15),vel:[v,0,0,0]});l(u);let f=96,h=l(Array.from({length:f},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),d=0,m=!1;return{toss(v,[A,g,x],[S,w,D],{color:_,shape:p="flake",size:y=[.03,.05],wide:T=.6,life:E=[.8,1.5],fall:C=1.2,light:M=1,spot:R=.16}){for(let U=0;U<v;U++)h.put(d,{at:[A+Rn(-R,R),g,x+Rn(-R,R)],color:[].concat(_)[Pb(qr()*[].concat(_).length)],light:M,move:"toss",shape:p,size:Rn(...y),vel:[S+Rn(-T,T),w*Rn(.6,1.3),D+Rn(-T,T),o.t.value],seed:[Rn(...E),qr(),qr(),C]}),d=(d+1)%f;m=!0},draw(v,A){o.t.value=v,o.cx.value=A;let g=o.dark.value=En.n,x=En.red*.35;if(o.day.value.set(1-.8*g,1-.74*g-.12*x,1-.56*g-.3*x),m){m=!1;for(let S of Object.values(h.at))S.needsUpdate=!0}}}}var qr,Pb,Rn,Lb,Fb,Ub,Nb,rv=vn(()=>{si();Ia();({random:qr,floor:Pb}=Math),Rn=(i,e)=>i+(e-i)*qr(),Lb={drift:0,hover:1,ember:2,toss:3},Fb={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},Ub=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,Nb=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var vv={};Vo(vv,{make:()=>eT});function Vb(i){let e=new An(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ls,wrapS:Qi,wrapT:Qi,anisotropy:4}),t=new $t({depthTest:!1,vertexShader:Tm,fragmentShader:"varying vec2 v;"+Xa+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new Tn(2,2),t);n.frustumCulled=!1;let s=new Bi;s.add(n),i.setRenderTarget(e),i.render(s,new Zi),i.setRenderTarget(null),Im.value=e.texture}function Ut(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(Sm[r])return Sm[r];let o=new Nr({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=Kr,a.uniforms.wv=bm,a.uniforms.wk=zf,a.uniforms.edge=hc,a.uniforms.rch=Hs,a.uniforms.wm=pf,a.uniforms.bk=Av,a.uniforms.dabs=Im,a.uniforms.own=s===!0||!s?gv:kf[s-2],a.uniforms.fbt=Es,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Xa+Bm+xv+mv).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),Sm[r]=o}function Qt(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function lv(i,e,t,n=0,s=6){let r=new To(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),u=o.getZ(a),f=it(un(c)/i,un(u)/e)*2;o.setY(a,l+(l>0?.12*t*Rm(c*2+n,u*2):-.55*t*it(0,f-.72)*(1.1+He(c*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function Dm(i,e){Js=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?jt(.25,.62):0,c=jt(-.2,.45)+(r?0:.3),l=jt(.42,.62),u=new Ur(l,e),f=u.attributes.position;for(let h=0;h<f.count;h++){let d=f.getX(h),m=f.getY(h),v=f.getZ(h),A=1+.09*Rm(d*6+r,v*6+m*5);f.setXYZ(h,d*A,m*A,v*A)}t.push(u.translate(Zt(o)*a,1.25+c,He(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+c)*.38+l*.47,0))}let s=r=>{let o=Ox(Ft(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function Wb(i,e){let t=new yt,[n,s]=Dm(e,4);return Qt(t,new Gt(.08,.12,.9,8),Ut("#6a3a3c"),[0,.4,0]),Qt(t,n,Ut("#5f68b8")),Qt(t,s,Ut(Jr,{vary:.3})),t.scale.setScalar(i),t}function Xb(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let c=a/(e-1),l=i*.345*(1-c*.7),u=i*(e>5?.25:.28),f=i*(.075+.665*c),h=jt(0,6.28),d=A=>new Us(A.map(g=>new xe(...g)),t);n.push(r(d([[l*.5,.035*u],[l*.93,-.035*u],[l,.015*u],[l*.965,.075*u],[l*.5,.52*u],[.001,u]]).translate(0,f,0)));let m=d([[l*.72,.27*u],[l*.83,.215*u],[l*.82,.265*u],[l*.47,.62*u],[.001,1.05*u]]),v=m.attributes.position;for(let A=0;A<v.count;A++){let g=v.getX(A),x=v.getZ(A),S=Pc(x,g),w=kt(.45,.8,lt(g,x)/l),D=1+.055*w*(He(S*5+h)+.7*He(S*8+h*2));v.setX(A,g*D),v.setZ(A,x*D),v.setY(A,v.getY(A)-w*.05*u*He(S*5+h))}m.computeVertexNormals(),s.push(r(m.translate(0,f,0))),o.push([l,f,u])}return o}function Yb(i,e){Js=e;let t=new yt,n=[],s=[],r=[],o=i>3;Xb(i,o?6:5,o?64:36,n,s).forEach(([l,u,f],h)=>{let d=(o?17:10)-h*(o?2:1);for(let m=0;m<d;m++){let v=m*6.283/d+h+jt(-.07,.07),A=l*jt(.74,.97);r.push([Zt(v)*A,u+(l-A)/l*f+.075*f+.02,He(v)*A])}}),Qt(t,new Gt(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Ut("#6a3a3c")),Qt(t,Ft(n),Ut(cv.green)),Qt(t,Ft(s),Ut(cv.snow,{vary:1})).castShadow=!1;let c=new Fs(Array.from({length:10},(l,u)=>{let f=u*en/5+en/2,h=(u%2?.42:1)*.085*i**.6;return new xe(Zt(f)*h,He(f)*h)}));return Qt(t,new fr(c,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function qb(i,e){Js=e;let t=Yx(),n=[],s=[],r=new _n,o=new _n,a=new _n,c=new _n,l=new _n,u=new _n,f=new yt,h=[],d=[],m=[],v=it(5,Math.round(i*1.9)),A=i*.33;for(let D=0;D<v;D++){let _=D/v,p=A*(1-_)**.85+.05,y=i*(.12+.8*_),T=i*.9/v*1.75,E=jt(0,6.28),C=22;{let U=new _s(p*.72,T,18,2,!0).translate(0,y+T*.5,0);h.push(U),d.push(new _s(p*.95,T*.7,14,1,!0).translate(0,y+T*.2,0))}let M=Math.round(4+p*9);for(let[U,O]of[[0,0],[1,.5]])for(let F=0;F<M;F++){let L=E+(F+.35*D+O)/M*6.283,Q=p*(U?.8:1+.1*He(L*7+E)),G=y+T*(U?.52:.36),J=.16*i/3*(.6+p*.5),k=i>3?1:.6,W=ie=>r.set(Zt(L)*Q*ie,G-(J+T*.3)*ie+J*.75*ie*ie*ie,He(L)*Q*ie),$=Math.round((5+Q*9)*k),q=(.09+.055*p)*(i>3?1:.8);if(!(He(L)<-.45)){c.set(Zt(L),.75,He(L)).normalize(),l.set(Zt(L),-.25,He(L)).normalize(),u.set(-He(L),0,Zt(L));for(let ie=0;ie<=$;ie++)for(let X of ie===$?[0]:[-1,1,.25]){let le=.22+.78*ie/$,ne=(.55+.6*le)*jt(.82,1.2);W(le),o.copy(l).multiplyScalar(X===.25?.8:.75).addScaledVector(u,X===.25?jt(-.4,.4):X).add(a.set(0,X===.25?.55:jt(-.28,.08),0)).normalize();let te=q*jt(.85,1.3)*(1.25-.45*le);t.leaf("plain",r,o,a.set(0,1,0),c,te*1.25,te*.36,[ne*.95,ne,ne*jt(.85,1.02)],.45)}if(Ks()<.85){let ie=jt(.3,.5),X=jt(.82,1),le=4,ne=q*jt(.75,1.1),te=n.length/3;for(let ve=0;ve<=le;ve++){let fe=ie+(X-ie)*ve/le,ce=He(en*(.12+.82*ve/le))*ne*jt(.85,1.15);W(fe);for(let[Qe,ae]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Qe*ce,r.y+.02+ae*ce*.55,r.z+u.z*Qe*ce)}for(let ve=0;ve<le;ve++)for(let fe=0;fe<3;fe++){let ce=te+ve*4+fe;s.push(ce,ce+1,ce+4,ce+1,ce+5,ce+4)}}}}let R=Math.round(4+p*9);for(let U=0;U<R;U++){let O=E+(U+.35*D)/R*6.283,F=1+.1*He(O*7+E);m.push([Zt(O)*p*F*.97,y+T*.36-(.16*i/3*(.6+p*.5)*.25+T*.3)+.05*He(U*2.4)-.02,He(O)*p*F*.97])}}Qt(f,new Gt(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Ut("#5a3440"));let g=new qt().setAttribute("position",new _t(n,3));g.setIndex(s),g.computeVertexNormals(),Qt(f,Ft(h),Ut("#23483f",{vary:.8}));let x=Ut("#478270",{vary:.8});x.side=Gn,x.vertexColors=!0,Qt(f,t.done(),x).castShadow=!1,Qt(f,Ft(d),gm);let S=Qt(f,g,Ut(Jr,{vary:.31}));S.material.side=Gn,S.castShadow=!1;let w=new Fs(Array.from({length:10},(D,_)=>{let p=_*en/5+en/2,y=(_%2?.42:1)*.085*i**.6;return new xe(Zt(p)*y,He(p)*y)}));return Qt(f,new fr(w,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:f,bulbs:m}}function Cm(i,e,t,n){let s=new yt;Qt(s,new To(i,e,i,2,.02),Ut(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])Qt(s,new Zn(r,e*1.03,o),Ut(n),[0,e/2,0]);for(let r of[-1,1])Qt(s,new Dn(i*.15,i*.045,6,14),Ut(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function Kb(){let i=new yt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new xe(...n));Qt(i,new Us(new uo(e).getPoints(18),20),Ut("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Gt(.092,.104,.042,18).translate(0,.021,0),new Gt(.062,.086,.036,18).translate(0,.358,0),new Dn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new rs(new Ei(e.map(s=>new _n(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*en/3+.3));return Qt(i,Ft(t.map(n=>n.toNonIndexed())),Ut("#5a3440")),i}function Jb(){let i=Cm(.3,.23,"#c97fae","#ffd9a0");return Qt(i,new St(.045,12,8),Ut("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function uv(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Yi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function Zb(){let i=new yt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+jt(-.03,.03);e.push(new St(1,6,5).scale(.055,.026,.03).rotateZ(s+jt(.4,1.6)).translate(Zt(s)*r,He(s)*r,jt(-.02,.035))),n%7===0&&t.push(new St(.022,8,6).translate(Zt(s)*.17,He(s)*.17,.05))}Qt(i,Ft(e),Ut("#3f7564")),Qt(i,Ft(t),Ut("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])Qt(i,new St(1,10,8).scale(.07,.04,.025),Ut("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function hv(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=dv(r),a=pv(r)+i;for(let c of[o-a,o+a])e.push(gn.x+r*gn.c+c*gn.s,-(gn.z-r*gn.s+c*gn.c),0);if(n){let c=(n-1)*2;t.push(c+1,c+3,c+2,c+1,c+2,c)}}let s=new qt;return s.setAttribute("position",new _t(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function $b(i,e,t=12,n=6e3){let s=new Map,r=new _n,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let c=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(c.isMeshLambertMaterial||c===gm)||c.transparent||a.matrixWorld.determinant()<=0)return;let l=[c.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(l);u||s.set(l,u=[]),u.push(a)});for(let a of s.values()){await e();let[c]=a,l=c.material.vertexColors,u=a.reduce((S,w)=>S+w.geometry.attributes.position.count,0),f=new Float32Array(u*3),h=new Float32Array(u*3),d=l&&new Float32Array(u*3).fill(1),m=new Map,v=0,A=a.reduce((S,w)=>S+(w.geometry.index||w.geometry.attributes.position).count,0),g=A>n*3;for(let S of a){let{position:w,normal:D,color:_}=S.geometry.attributes,p=S.geometry.index;o.getNormalMatrix(S.matrixWorld);for(let y=0;y<w.count;y++)r.fromBufferAttribute(w,y).applyMatrix4(S.matrixWorld).toArray(f,(v+y)*3),r.fromBufferAttribute(D,y).applyMatrix3(o).normalize().toArray(h,(v+y)*3),d&&_&&(d[(v+y)*3]=_.getX(y),d[(v+y)*3+1]=_.getY(y),d[(v+y)*3+2]=_.getZ(y));for(let y=0,T=(p||w).count;y<T;y+=3){let E=v+(p?p.getX(y):y),C=v+(p?p.getX(y+1):y+1),M=v+(p?p.getX(y+2):y+2),R=g?fn((f[E*3]+f[C*3]+f[M*3])/3/t)*1e3+fn((f[E*3+2]+f[C*3+2]+f[M*3+2])/3/t):0,U=m.get(R);U||m.set(R,U=[]),U.push(E,C,M)}v+=w.count,S.removeFromParent()}let x={position:new mn(f,3),normal:new mn(h,3),...d&&{color:new mn(d,3)}};for(let S of m.values()){let w=new qt,D=new Xi;for(let p in x)w.setAttribute(p,x[p]);w.setIndex(u>65535?new hr(S,1):new ur(S,1));for(let p of S)D.expandByPoint(r.fromArray(f,p*3));w.boundingBox=D,w.boundingSphere=D.getBoundingSphere(new ss);let _=new Ht(w,c.material);_.castShadow=c.castShadow,_.receiveShadow=c.receiveShadow,_.renderOrder=c.renderOrder,_.layers.mask=c.layers.mask,_.matrixAutoUpdate=!1,i.add(_)}}}async function eT(i,e,t,n={}){let s=n.rest||(()=>{});Vb(i);let r=new Bi;r.background=new ct("#b48bb4"),r.fog=new Bl("#a585bd",35,56);let o=new Jl("#fff",en*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new Tn(2,2,260,194).rotateX(-en/2),c=a.attributes.position;await s();for(let P=0;P<c.count;P++){let N=c.getX(P),j=c.getZ(P),Z=44*N*(.4+.6*N*N),oe=34*j*(.33+.67*j*j);c.setX(P,Z),c.setZ(P,oe),c.setY(P,Xn(Z,oe))}await s(),a.computeVertexNormals();{let P=Qt(r,a,Ut(Jr,{freq:.6,vary:.35}));P.castShadow=!1,P.renderOrder=1}let l=[[hn[0],hn[1]-1,2.9,0,7]],u=[],f=(P,N,j,Z=0,oe=1)=>(P.position.set(N,Xn(N,j)-.02,j),P.rotation.y=Z,P.scale.setScalar(oe),r.add(P),P),h=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([P,N,j,Z])=>[P,N,j*Qa,Z*Qa]),d=(P,N,j)=>qs(P,N)>.9&&!wm.some(([Z,oe])=>lt(P-Z,N-oe)<1)&&lt(P-Bo[0],N-Bo[1])>2&&lt(P-Wn[0],N-Wn[1])>j&&lt(P-hn[0],N-hn[1])>4.6&&lt(P-Em[0],N-Em[1])>1.8&&!Mc.some(([Z,oe])=>lt(P-Z,N-oe)<3.1||N>oe&&N-oe<6&&un(P-Z)<2.4)&&!h.some(([,,Z,oe])=>lt(P-Z,N-oe)<1.7)&&![ci.sleigh,ci.sled,ci.wood,...ci.nut,...ci.cane,...ci.gifts,...ci.ball,...ci.posts.flat()].some(([Z,oe])=>lt(P-Z,N-oe)<1.5),m=0;for(let[P,N,j]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let Z=P*Qa,oe=N*1.15,De=gn.x+Z*gn.c+oe*gn.s,ze=gn.z-Z*gn.s+oe*gn.c;d(De,ze,1.8)&&(await s(),f(Wb(j,16+m*3),De,ze,m*1.7),u.push([De,ze,.42*j]),l.push([De,ze,1.05*j,.5*j,2.6*j]),m++)}{let P=[[],[],[]],N=[[],[],[]],j=[],Z=[];for(let oe=0;oe<5;oe++)await s(),Z.push([Dm(301+oe*7,3),Dm(301+oe*7,2)]);Js=2718;for(let oe=0,De=0;oe<104&&De<9e3;De++){let ze=jt(-31,31),he=jt(-29,6),pe=1.5+2.9*Ks()**1.5,ke=pe*1.1,Je=jt(.55,.98);if(!(he<-14.5||un(ze)>17.4)||qs(ze,he)<.9+ke||!d(ze,he,3)||Mc.some(([Mn,Nn])=>lt(ze-Mn,he-Nn)<3.6+ke)||u.some(([Mn,Nn,Ot])=>lt(ze-Mn,he-Nn)<Ot+ke*.6)||j.some(([Mn,Nn,Ot])=>lt(ze-Mn,he-Nn)<(Ot+ke)*Je))continue;let Ye=he<-19||un(ze)>23,rt=Xn(ze,he)-.16*pe,It=jt(0,6.28),Rt=jt(.92,1.2),Bt=Z[fn(Ks()*5)][Ye?1:0],Jt=Mn=>Mn.scale(pe,pe*Rt,pe).rotateY(It).translate(ze,rt,he),[xn,ts,fi]=Ye?N:P;fi.push(Jt(new Gt(.08,.12,.9,7).translate(0,.4,0))),xn.push(Jt(Bt[0].clone())),ts.push(Jt(Bt[1].clone())),j.push([ze,he,ke]),u.push([ze,he,.3+pe*.2]),oe++,oe%8===0&&await s()}for(let[oe,De,ze]of[P,N])for(let he of[Qt(r,Ft(ze),Ut("#6a3a3c")),Qt(r,Ft(oe),Ut("#525aa8")),Qt(r,Ft(De),Ut(Jr,{vary:.3}))])he.castShadow=oe===P[0]&&he.material!==Ut("#6a3a3c"),oe===N[0]&&he.layers.set(Io)}Js=99,await s();{let P=[],N=new St(1,14,9);for(let j=0;j<300;j++){let Z=jt(-21,21),oe=jt(-13,14),De=jt(.08,.3),ze=Ks()*3;qs(Z,oe)>.75&&!Mc.some(([he,pe])=>lt(Z-he,oe-pe)<2.2)&&P.push(N.clone().scale(De*1.4,De*.7,De).rotateY(ze).translate(Z,Xn(Z,oe)+De*.1,oe))}Qt(r,Ft(P),Ut(Jr)).layers.set(Io)}{let[P,N]=Em,j=Xn(P,N),Z=new yt;Z.position.set(P,j-.05,N),Z.rotation.y=.35,r.add(Z);for(let[oe,De]of[[.46,.4],[.33,1.03],[.23,1.5]])Qt(Z,Of,Ut(Jr,{vary:.25}),[0,De,0],[0,0,0],oe);for(let oe of[-1,1])Qt(Z,Of,Ut("#2a2346"),[oe*.075,1.56,.2],[0,0,0],.028);for(let oe of[.95,1.1])Qt(Z,Of,Ut("#2a2346"),[0,oe,.325],[0,0,0],.03);Qt(Z,new _s(.04,.2,10).rotateX(en/2),Ut("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),Qt(Z,new Dn(.25,.055,8,20).rotateX(en/2),Ut("#c4433c"),[0,1.3,0]),u.push([P,N,.5])}let v=Mm.map(()=>[]),A=[],g=(P,N,j,Z=1)=>v[fn(Ks()*10)%7%4].push([P,N,j,Z]),x=new yt,S=Mm.map(()=>[]),w=[];r.add(x),x.position.set(hn[0],Xn(...hn)-.04,hn[1]),x.scale.setScalar(Rc),await s();for(let[P,N,j,Z]of[[5.9,7,...hn],...h]){await s();let{g:oe,bulbs:De}=P>3?qb(P,N):Yb(P,N),ze=Xn(j,Z)-.04;if(u.push([j,Z,P>3?3.1:P*.2]),P>3){x.add(oe);for(let he of De)S[fn(Ks()*10)%7%4].push([...he,1.55]);w.push([0,P*1.03,0,P]);continue}oe.position.set(j,ze,Z),r.add(oe),l.push([j,Z,P*.36,0,P*1.1]);for(let he of De)g(he[0]+j,he[1]+ze,he[2]+Z,1);A.push([j,ze+P*1.03,Z,P])}await s();let D=Jx({scene:r,add:Qt,paint:Ut,height:Xn,present:Cm,wreath:Zb,snowSlab:lv,hang:g,block:u,screen:l,SNOW:Jr}),_={value:0};await s();for(let[P,N,j]of[[r,v,A],[x,S,w]]){let Z=N.flatMap((Ye,rt)=>Ye.map(It=>[...It,...Mm[rt]])),oe=Z.length,De=new Float32Array(oe+j.length).map(()=>Ks()),ze="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",he=new Yi(new St(1,8,6),new $t({uniforms:{t:_},vertexShader:ze+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),oe),pe=new Yi(new Tn(2,2),new $t({uniforms:{t:_},transparent:!0,depthWrite:!1,blending:os,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,vertexShader:ze+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),oe+j.length),ke=new ht,Je=new ct;Z.forEach(([Ye,rt,It,Rt,Bt,Jt],xn)=>{he.setMatrixAt(xn,ke.makeScale(.042*Rt,.048*Rt,.042*Rt).setPosition(Ye,rt,It)),he.setColorAt(xn,Je.set(Jt).lerp(new ct(Bt),.35)),pe.setMatrixAt(xn,ke.makeScale(.2*Rt,.2*Rt,.2*Rt).setPosition(Ye,rt,It)),pe.setColorAt(xn,Je.set(Jt))}),j.forEach(([Ye,rt,It,Rt],Bt)=>{let Jt=.19*Rt;pe.setMatrixAt(oe+Bt,ke.makeScale(Jt,Jt,Jt).setPosition(Ye,rt,It)),pe.setColorAt(oe+Bt,Je.set("#ffb848"))});for(let Ye of[he,pe])Ye.geometry.setAttribute("ph",new vs(De,1)),Ye.frustumCulled=!1,P.add(Ye);pe.renderOrder=3}await s();for(let[P,N,j,Z,oe,De,ze]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let he=Cm(P,N,j,Z);he.position.set(oe,Xn(hn[0]+oe,hn[1]+De)-Xn(...hn)+.02,De),he.rotation.y=ze,x.add(he),u.push([hn[0]+oe*Rc,hn[1]+De*Rc,P*Rc*.75])}let p=320,y=new Yi(new St(1,10,5).scale(.058,.01,.115),Ut("#b3a6dc"),p),T=new ht,E=new Wi,C=new ii,M=new _n(1,1,1),R=new _n,U=new _n(0,0,0),O=new _n;for(let P=0;P<p;P++)y.setMatrixAt(P,T.compose(O.set(0,-9,0),C.identity(),U));y.frustumCulled=!1,y.layers.set(Io),r.add(y);let F=0,L=new ii,Q=new _n(0,1,0),G=new _n,J=(P,N,j,Z=1)=>{if(qs(P,N)<.26)return;let oe=Xn(P,N);G.set(oe-Xn(P+.1,N),.1,oe-Xn(P,N+.1)).normalize(),L.setFromUnitVectors(Q,G),y.setMatrixAt(F++%p,T.compose(O.set(P,oe+.001,N),C.setFromEuler(E.set(0,j,0)).premultiply(L),R.setScalar(Z))),y.instanceMatrix.needsUpdate=!0};await s();let k=new vc(hv(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new _n(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:jb}});k.rotation.x=-en/2,k.material.side=Gn,k.frustumCulled=!1,r.add(k);let W=k.material.uniforms;W.lp.value=Kr.value,W.bk.value=Av.value,W.dabs.value=Im.value,W.fbt.value=Es.value,W.moon.value=mf.value,W.edge.value=hc.value,W.wv.value=bm.value;let $=new Ht(hv(.25),new Yl({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));$.rotation.x=-en/2,$.position.y=.005,$.receiveShadow=!0,$.frustumCulled=!1,r.add($),await s();let q=(()=>{let P=document.createElement("canvas");P.width=P.height=128;let N=P.getContext("2d"),j=N.createRadialGradient(64,64,0,64,64,64);j.addColorStop(0,"rgba(255,214,140,1)"),j.addColorStop(.12,"rgba(255,170,80,.55)"),j.addColorStop(.4,"rgba(255,120,60,.14)"),j.addColorStop(1,"rgba(255,100,60,0)"),N.fillStyle=j,N.fillRect(0,0,128,128);let Z=new Ul(P);return Z.colorSpace=vi,Z})(),ie=P=>{let N=new Ll(new ga({map:q,blending:os,blendSrc:Gr,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,depthWrite:!1,transparent:!0,fog:!1}));return N.scale.setScalar(P),r.add(N),N};await s();let X=nv({scene:r,add:Qt,paint:Ut,height:Xn,snowSlab:lv,glow:ie,glowTex:q,block:u,SNOW:Jr,far:Io}),le=[...D,X];await s(),await $b(r,s),await s();let ne=60,te=8,ve={lamp:uv(r,Kb(),ne),gift:uv(r,Jb(),ne)},fe=new Yi(new Tn(2,2),new $t({uniforms:{map:{value:q}},transparent:!0,depthWrite:!1,blending:os,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ne);fe.frustumCulled=!1,fe.renderOrder=3,fe.count=0,r.add(fe);let ce=new Yi(new Tn(2,2).rotateX(-en/2),new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:os,blendSrc:Cn,blendDst:Cn,blendSrcAlpha:as,blendDstAlpha:Cn,uniforms:{map:{value:q}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ne);ce.frustumCulled=!1,ce.renderOrder=2,ce.count=0,ce.layers.set(Io),r.add(ce);let Qe=new Ht(new Tn(1,1).rotateX(-en/2),new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:os,blendSrc:Gr,blendDst:dr,blendSrcAlpha:as,blendDstAlpha:Cn}));Qe.renderOrder=2,r.add(Qe),await s();let ae=bf({add:Qt,ball:Of,capsule:Qb,paint:Ut},!1,Ac());ae.root.scale.setScalar(1.06),r.add(ae.root);let we=ie(1.25),_e=[],Ue=P=>(N,j,Z)=>qs(N,j)>.35&&un(N)<Yn.x&&un(j)<Yn.z&&!u.some(([oe,De,ze])=>lt(N-oe,j-De)<ze+Z)&&![...Jn,..._e].some(oe=>{if(oe===P())return!1;let De=lt(N-oe.x,j-oe.z);return De<(oe.size?.95:.55)&&De<lt(P().x-oe.x,P().z-oe.z)});for(let[P,N]of[{at:Ti([-.4,-2.3,.9]),red:!0,horn:1},{at:Ti([-3.1,.9,1.7]),size:.9},{at:Ti([-4.2,1.3,2.4]),size:.62,lead:1},{at:Ti([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:Ti([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:Ti([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let j=Hx({add:Qt,paint:Ut,scene:r,glow:ie,tag:P+2,own:kf[P],height:$i,free:Ue(()=>j),...N,lead:N.lead&&_e[N.lead]});_e.push(j)}for(let P of[{kind:"rabbit",fur:"#a9785f",at:Ti([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:Ti([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:Ti([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:Ti([-.6,-6.3,.4]),scale:1.1}]){await s();let N=_e.length,j=Wx({add:Qt,paint:Ut,scene:r,tag:N+2,own:kf[N],height:$i,free:Ue(()=>j),...P});_e.push(j)}let be=_e[0],Ge=9,Le=40,st=Array.from({length:Ge},(P,N)=>new _n(Wn[0],Xn(...Wn)+1.4-N*.07,Wn[1])),ot=new Yi(new St(1,12,8),Ut("#f6ead8",{own:!0}),Le);ot.castShadow=!0,ot.frustumCulled=!1,r.add(ot),Js=5;let Mt=new xs({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let Y=Array.from({length:600},()=>[jt(-11,11),jt(0,11),jt(-11,11),.014+.034*Ks()**2.2,jt(.45,.95),jt(0,6)]),ln=new Yi(new Ur(1,0),Mt,Y.length);ln.frustumCulled=!1,ln.layers.set(Io),r.add(ln);let wt=Array.from({length:60},()=>({p:new _n(0,-9,0),v:new _n,life:0})),on=0,Re=new Yi(new St(1,6,4),new xs({color:"#e9e2ff",fog:!1}),wt.length);Re.frustumCulled=!1,r.add(Re);let bt=new yi(27,1,1,90);bt.layers.enable(Io),k.getReflectionCamera(bt).layers.set(0);let Ke=new $t({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new xe},f:{value:33},size:{value:new xe},fbt:Es},vertexShader:Tm,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Xa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),xt=new Bi,z=new Zi,B=new Ht(new Tn(2,2),Ke);B.frustumCulled=!1,xt.add(B);let ee=P=>new An(1,1,{type:Vn,depthBuffer:!1,...P}),Se=ee(),ye=ee(),Be=ee(),Fe=ee(),me=ee(),Ae=ee(),Ie=ee({type:li}),Ze=ee({minFilter:nn,magFilter:nn}),V=ee({minFilter:nn,magFilter:nn}),de=ee({type:li,minFilter:nn,magFilter:nn});Ke.uniforms.bl.value=Fe.texture;let Me=me,Te=Ae,Ce=(P,N,j={})=>new $t({depthTest:!1,depthWrite:!1,defines:j,uniforms:N,vertexShader:Tm,fragmentShader:P}),Pe=(P,N)=>{B.material=P,i.setRenderTarget(N),i.render(xt,z)},pt={value:Ic.look},Ee=Ce(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:Ke.uniforms.a,d:Ke.uniforms.d,px:Ke.uniforms.px,f:Ke.uniforms.f,bs:Ke.uniforms.bs},{BLUR:18}),ut={a:{value:Se.texture},d:Ke.uniforms.d,px:Ke.uniforms.px,size:Ke.uniforms.size,f:Ke.uniforms.f,bs:Ke.uniforms.bs,m:{value:null},look:pt,fbt:Es},$e="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Xa+`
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
`,tl=Ce($e+"void main(){"+Ci+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,ut,{TAPS:2}),Fo=Ce($e+"void main(){"+Ci+" gl_FragColor=vec4(e,R,1.);}",ut),Gc=new Uint8Array(65536);Js=19;for(let P=0;P<65536;P++)Gc[P]=Ks()*256;let er=new Pr(Gc,256,256,ba);er.wrapS=er.wrapT=Qi,er.magFilter=er.minFilter=ai,er.needsUpdate=!0;let Pn={c0:{value:Ie.texture},f0:{value:Ze.texture},b:{value:3},k:{value:Ic.power},gr:{value:Ic.stroke},ice:{value:new xe},body:{value:new xe},size:ut.size,px:ut.px,tx:{value:new xe},grit:{value:er},look:pt,fbt:Es,st:{value:V.texture},fr:{value:de.texture},ice0:{value:new xe},body0:{value:new xe},ice1:{value:new xe},body1:{value:new xe}},ds="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Xa+`
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`,Uo=Ce(ds+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,Pn),nl=Ce(ds+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,Pn),il=Ce(ds+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,Pn);function No(P,N,j){let Z=it(1,fn(P*Bc.pic)),oe=it(1,fn(N*Bc.pic));for(let De of[Se,Ie,Ze])De.setSize(Z,oe);Fe.setSize(it(1,Z>>1),it(1,oe>>1));for(let De of[ye,Be,me,Ae])De.setSize(it(1,Z>>2),it(1,oe>>2));Ee.defines.BLUR!==j.blur&&(Ee.defines.BLUR=j.blur,Ee.needsUpdate=!0),Pn.tx.value.set(1/Z,1/oe),de.setSize(P,N),V.setSize(it(1,fn(Dt*j.marks)),it(1,fn(Fn*j.marks)))}let Oo=(P,N)=>(P.project(bt),N.set((P.x*.5+.5)*Dt,(P.y*.5+.5)*Fn)),zo=new _n,tr=new xe,eo=new _n(Wn[0],0,Wn[1]-3),_r=new xe,sl=new xe,Vc=new xe,rl=0,ol=0,Qc=0,I=!1,K=null;function ue(P,N){let j=N||!P,Z=Qc++%3;if(rl+=P,ol+=P,Oo(zo.copy(eo),_r),lt(eo.x-Vt.x,eo.z-Vt.z)>7&&(Vc.copy(_r),eo.set(Vt.x,0,Vt.z-1.5),Oo(zo.copy(eo),_r),sl.add(Vc).sub(_r)),Pn.ice.value.copy(_r).add(sl),Oo(zo.set(b.x,b.y+.8,b.z),Pn.body.value),Pe(Ee,Fe),Pe(Ke,Se),j||Z===0){Pe(We,ye),ut.m.value=ye.texture,Et.uniforms.dir.value.set(1,0),Pe(Et,Be),ut.m.value=Be.texture,Et.uniforms.dir.value.set(0,1),Pe(Et,ye),ut.m.value=ye.texture;let oe=wn.uniforms;oe.old.value=Te.texture,oe.k.value=N?1:1-Cc(-ol*5),oe.shift.value.set((Pn.ice.value.x-tr.x)/Dt,(Pn.ice.value.y-tr.y)/Fn),Pe(wn,Me),[Me,Te]=[Te,Me],tr.copy(Pn.ice.value),ol=0,ut.m.value=Te.texture,Pe(Fo,Ze)}ut.m.value=Te.texture,Pe(tl,Ie),ut.m.value=null,(j||Z===1)&&(Pn.b.value+=rl/Ic.period,rl=0,Pn.ice0.value.copy(Pn.ice.value),Pn.body0.value.copy(Pn.body.value),Pe(Uo,V)),(j||Z===2)&&(Pn.ice1.value.copy(Pn.ice.value),Pn.body1.value.copy(Pn.body.value),Pe(nl,de)),Pe(il,K)}let se=new An(8,2,{depthBuffer:!1}),re=Ce("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Ie.texture},r:{value:new Ct}}),Ne=new Uint8Array(64),je=async(P,N,j,Z)=>(re.uniforms.r.value.set(P,N,j,Z),Pe(re,se),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(se,0,0,8,2,Ne),Ne),Oe=(P,N)=>{let j=Zt(Ln),Z=He(Ln),oe=(Je,Ye)=>{let rt=Je*j-Ye*Z,It=33-(Je*Z+Ye*j);return[rt,It]},De=[Xn(...hn)+6.35*Rc,hn[1]],ze=[b.y,it(b.z,1.5)],he=0,pe=22;for(let Je=0;Je<12;Je++){let Ye=([Rt,Bt])=>{let[Jt,xn]=oe(Rt-.4,Bt-he);return Jt/xn*66/pe},rt=Ye(De),It=Ye(ze);pe*=(rt-It)/(P-N),pe=it(16,gt(40,pe)),he-=((Ye(De)+Ye(ze))/2-(P+N)/2)*pe/2/Z}let ke=Wa(hn[0],b.x,.5);return{x:ke,z:he+1.4,size:it(pe,(it(un(b.x-ke),un(hn[0]-ke)+1.6)+1.9+.45*it(0,un(hn[0]-ke)-6))*2/bt.aspect)}},Xe=t()?0:1,nt=null,at=null,Tt=!1,tt=!1,ft,cn=18,an=null,Yt=!1,Ln=.66,et=.1,zn=0,Dt=0,Fn=0,Kn=()=>{let P=getComputedStyle(document.documentElement);return[P.scrollPaddingTop,P.scrollPaddingRight,P.scrollPaddingBottom,P.scrollPaddingLeft].map(N=>parseFloat(N)||0)},to=[0,0,0,0];function Ni(P=zn){zn=P,to=Kn(),Dt=at?540:it(1,e.clientWidth),Fn=at?960:it(1,e.clientHeight);let N=av[zn],j=at?2:n.dpr||gt(Bc.dpr,it(1,devicePixelRatio||1)),Z=gt(j,fv(26e5/(Dt*Fn))),oe=it(1,fn(Dt*Z)),De=it(1,fn(Fn*Z));(e.width!==oe||e.height!==De)&&i.setDrawingBufferSize(Dt,Fn,Z);let ze=it(1,fn(oe*Bc.pic)),he=it(1,fn(De*Bc.pic)),pe=!I&&ft&&ft.width===ze&&ft.height===he&&ft.samples===N.edge;I=!1,pe||(ft&&(ft.depthTexture.dispose(),ft.dispose()),ft=new An(ze,he,{type:Vn,samples:N.edge,depthTexture:new ys(ze,he)})),k.getRenderTarget().setSize(it(1,fn(oe*N.mirror)),it(1,fn(De*N.mirror))),Ke.uniforms.a.value=ft.texture,Ke.uniforms.d.value=ft.depthTexture,Ke.uniforms.px.value.set(1/Dt,1/Fn),Ke.uniforms.size.value.set(Dt,Fn),No(oe,De,N),bt.aspect=Dt/Fn,Yt=bt.aspect>1.15;let ke=Yt?10:12*it(1,.6/bt.aspect);Ln=Yt?.6:.66,an=null,bt.clearViewOffset(),cn=ke,Ke.uniforms.bs.value=it(.55,gt(1,Fn/ke/85)),pe||(Ri=!0),zi=!0}let hi=sv(r,{LAMP:Bm,LAMPS:Lc,lamps:Kr,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[Rn(-14,14),Rn(.3,3.4),Rn(-10,8)],vel:()=>[Rn(.2,.5),Rn(.2,.5),Rn(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[Rn(1,2),Rn(-.06,.04),0,Rn(.7,1.3)]}]}),Nt=0,Un=!1,Oi=zp(r),Kt=jx(()=>[{x:X.x,z:X.z,y:X.lamp.y,big:7},{x:hn[0],z:hn[1],y:5.5,big:12},...Jn.map(P=>({x:P.x,z:P.z,y:P.y+.2+P.up})),..._e.map(P=>({x:P.x,z:P.z,y:P.y+1.1*P.size,big:7})),...u.filter(([P,N])=>lt(P-b.x,N-b.z)<9).map(([P,N])=>({x:P,z:N,y:Xn(P,N)+1,big:9}))]),b={x:Wn[0],z:Wn[1],y:Xn(...Wn),vx:0,vz:0,a:en,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},dt=2,Ri=!0,iA=1,zi=!0,Wc=!1,Xc=null,s1=new _n(0,1,0),Jn=[],Yc=Array.from({length:te},()=>({w:null,k:0})),sA=(P,N,j,Z,oe)=>{let De=j-hn[0],ze=Z-hn[1],he=lt(De,ze);he<3.8&&he>.01&&(j=hn[0]+De/he*3.8,Z=hn[1]+ze/he*3.8);for(let[ke,Je,Ye,rt,It]of l){let Rt=Je-Z,Bt=j-ke;Rt>rt&&Rt<It&&un(Bt)<Ye&&(j=ke+(Bt<0?-Ye:Ye))}[j,Z]=qc(j,Z,.15);let pe={id:P,kind:N,x:j,z:Z,y:$i(j,Z),turn:(j*7.3+Z*3.1)%.9,born:oe,mark:-9,lit:oe<0,up:0};if(N!=="gift"){let ke=un(He(j*12.9+Z*78.2)*437.5)%1,Je=.3;pe.tall=1.5+.45*ke,pe.beat=ke*6.283,pe.lean=new ii().setFromUnitVectors(s1,new _n($i(j-Je,Z)-$i(j+Je,Z),2*Je,$i(j,Z-Je)-$i(j,Z+Je)).normalize())}return Jn.push(pe),zi=!0,pe},r1=P=>{for(let N=Jn.length-1;N>=0;N--)Jn[N].id!=null&&!P.some(j=>j.id===Jn[N].id)&&Jn.splice(N,1);for(let N of P.slice(-ne+1)){if(Jn.some(Z=>Z.id===N.id))continue;let j=Jn.find(Z=>Z.id==null&&lt(Z.x-N.x,Z.z-N.z)<.02);j?j.id=N.id:sA(N.id,N.kind,N.x,N.z,N.fresh?dt:-9)}for(let N of Yc)N.w&&!Jn.includes(N.w)&&(N.w=null,N.k=0);zi=!0,t()&&(dt+=2,Sr(.03))},qc=(P,N,j=.25)=>{[P,N]=Gb(P,N);for(let[Z,oe,De]of u){let ze=P-Z,he=N-oe,pe=lt(ze,he),ke=De+j;if(pe<ke){let Je=pe>1e-4?ke/pe:1;P=Z+(pe>1e-4?ze:ke)*Je,N=oe+(pe>1e-4?he:0)*Je}}return[P,N]},ko=.24,es=fn(Yn.x*2/ko)+1,rA=fn(Yn.z*2/ko)+1,Kf=P=>[P%es*ko-Yn.x,fn(P/es)*ko-Yn.z],Ho=(P,N,j=.27)=>un(P)<=Yn.x&&un(N)<=Yn.z&&!u.some(([Z,oe,De])=>lt(P-Z,N-oe)<De+j),wr=Array.from({length:es*rA},(P,N)=>Ho(...Kf(N)));{let P=new Uint8Array(wr.length),N=[fn((Wn[1]+Yn.z)/ko)*es+fn((Wn[0]+Yn.x)/ko)];for(P[N[0]]=1;N.length;){let j=N.pop(),Z=j%es;for(let oe of[Z&&j-1,Z<es-1&&j+1,j-es,j+es])oe!==!1&&wr[oe]&&!P[oe]&&(P[oe]=1,N.push(oe))}P.forEach((j,Z)=>{wr[Z]=!!j})}let al=(P,N)=>!u.some(([j,Z,oe])=>{let De=N[0]-P[0],ze=N[1]-P[1],he=it(0,gt(1,((j-P[0])*De+(Z-P[1])*ze)/(De*De+ze*ze||1)));return lt(P[0]+De*he-j,P[1]+ze*he-Z)<oe+.27}),oA=(P,N,j)=>{let Z=-1,oe=1e9;for(let De=0;De<wr.length;De++)if(j(De)){let[ze,he]=Kf(De),pe=lt(ze-P,he-N);pe<oe&&(oe=pe,Z=De)}return Z},aA=(P,N)=>{let j=[b.x,b.z];if(Ho(P,N,.27)&&al(j,[P,N]))return[[P,N]];let Z=oA(...j,Ye=>wr[Ye]),oe=new Float32Array(wr.length).fill(1e9),De=new Int32Array(wr.length).fill(-1),ze=[[Z]];oe[Z]=0;for(let Ye=0;Ye<ze.length;Ye++)for(let rt of ze[Ye]||[]){if(fn(oe[rt]*2)!==Ye)continue;let It=rt%es,Rt=fn(rt/es);for(let Bt=-1;Bt<=1;Bt++)for(let Jt=-1;Jt<=1;Jt++){let xn=It+Bt,ts=Rt+Jt,fi=ts*es+xn;if(xn<0||ts<0||xn>=es||ts>=rA||!wr[fi])continue;let Mn=oe[rt]+(Bt&&Jt?1.414:1);Mn<oe[fi]-.001&&(oe[fi]=Mn,De[fi]=rt,(ze[fn(Mn*2)]||=[]).push(fi))}}let he=oA(P,N,Ye=>oe[Ye]<1e9),pe=[];for(let Ye=he;Ye>=0;Ye=De[Ye])pe.unshift(Kf(Ye));Ho(P,N,.27)&&al(pe.at(-1),[P,N])&&pe.push([P,N]);let ke=[],Je=j;for(let Ye=0;Ye<pe.length;){let rt=pe.length-1;for(;rt>Ye&&!al(Je,pe[rt]);)rt--;ke.push(Je=pe[rt]),Ye=rt+1}return ke},Jf=(P,N,j=!0)=>{[P,N]=qc(P,N,.45),b.a=vr(b.a+b.spin),b.spin=b.spinV=0,b.run=lt(P-b.x,N-b.z)>ti.far,b.path=aA(P,N),b.best=99,b.stuck=b.tries=0,b.drop=Wc,Wc=!1,j&&qs(P,N)<0&&W.rp.value.set(P,N,dt)},lA="lamp",Er=(P,N,j,Z,oe)=>{for(let De=0;De<P;De++){let ze=wt[on++%wt.length];ze.p.set(N,b.y+.03,j),ze.v.set(Z+(Math.random()-.5)*.7,.35+Math.random()*.7,oe+(Math.random()-.5)*.7),ze.life=.5+Math.random()*.3}},cA=()=>{let P=He(b.a),N=Zt(b.a),j=P>=-.2?1:-1,Z=sA(null,lA,b.x+P*.28-N*j*.46,b.z+N*.28+P*j*.46,dt);Xc={x:Z.x,z:Z.z},be.visit(Z.x,Z.z,b);for(let oe of _e)oe!==be&&oe.notice(Z.x,Z.z)},uA=()=>{b.drop&&(lA=b.drop,b.drop=!1,qs(b.x,b.z)<-.1?(b.spinV=b.yaw>=0?1:-1,b.spinT=0,b.spin=0,Er(8,b.x,b.z,b.vx*.6,b.vz*.6)):(b.give=Fa,cA()))};function hA(P){let N=qs(b.x,b.z)<-.1;b.ice+=((N?1:0)-b.ice)*gt(1,P*5);let j=0,Z=0;if(b.path.length&&!b.spinV&&!b.give&&!b.fall){let[he,pe]=b.path[0],ke=he-b.x,Je=pe-b.z,Ye=lt(ke,Je),rt=b.path.length===1,It=lt(b.vx,b.vz);if(Ye<(rt?N?.4:.12:al([b.x,b.z],b.path[1])?it(N?.8:.3,It*.34):.3)&&(!rt||!N||It<.4))b.path.shift(),b.best=99,b.stuck=0,rt&&uA();else{let Rt=N?b.glide?it(ti.top,It):b.hurry?ti.rush:ti.careful:b.cap+=((b.run?ti.run:ti.walk)-b.cap)*gt(1,P*3.2),Bt=rt?gt(Rt,N?.15+Ye*.5:.16+Ye*1.55):Rt;j=ke/Ye*Bt,Z=Je/Ye*Bt}if(b.path.length){let Rt=lt(b.path[0][0]-b.x,b.path[0][1]-b.z);Rt<b.best-.05?(b.best=Rt,b.stuck=0):(b.stuck+=P)>1.2&&(b.stuck=0,b.best=99,++b.tries>6?(b.path=[],uA()):b.path=aA(...b.path.at(-1)))}oi.all.length&&([j,Z]=l1(j,Z))}else b.stuck=0;if((!b.path.length||N)&&(b.cap=gt(ti.run,lt(b.vx,b.vz))),b.hurry=b.fall?0:it(0,b.hurry-P),b.hurryK+=((N&&b.hurry?1:0)-b.hurryK)*gt(1,P*6),b.glide=N&&(!b.hurry||b.fall>0)&&(b.run||lt(b.vx,b.vz)>ti.glide||b.fall>0),N&&!b.fall&&!b.spinV&&!b.give){let he=lt(b.vx,b.vz),pe=(!b.wasIce&&he>4?40:0)+it(0,he-2.4)*.1;Math.random()<pe*P&&(b.fall=1e-4,b.glide=!0,Er(14,b.x,b.z,b.vx*.5,b.vz*.5))}if(N&&!b.wasIce&&(b.next=.8+Math.random()*.9),b.skid){let he=b.skid;b.skid+=P,b.skid>ti.skid?b.skid=0:he<.42&&b.skid>=.42&&N&&!b.spinV&&!b.fall&&(b.doom||Math.random()<1/8)&&(b.fall=1e-4,b.glide=!0,b.doom=!1,Er(12,b.x,b.z,b.vx*.5,b.vz*.5));let pe=1+.5*kt(.3,0,b.skid)-.75*kt(.3,.6,b.skid)*kt(1.25,.85,b.skid);b.skid&&!b.glide&&(j*=pe,Z*=pe)}else if(N&&!b.fall&&!b.spinV&&!b.give&&b.path.length&&!b.hurry){let he=lt(b.vx,b.vz),pe=b.path.at(-1),ke=fn(b.ph/en);if(b.next-=he*P,b.next<0&&he>.55&&lt(pe[0]-b.x,pe[1]-b.z)>1.4&&(b.glide||ke!==Nt)){b.skid=1e-4,b.next=2.8+Math.random()*2.4,b.foot=ke%2?1:0,b.glide||(b.vx*=1.4,b.vz*=1.4);let Je=b.foot?1:-1;Er(9,b.x+He(b.a)*.3+Zt(b.a)*.09*Je,b.z+Zt(b.a)*.3-He(b.a)*.09*Je,b.vx*.9,b.vz*.9)}}if(b.dash=N&&b.hurry&&!b.fall&&lt(b.vx,b.vz)>1.3?b.dash+P:0,b.dash>b.nerve&&!b.skid&&!b.spinV&&!b.give&&(b.skid=1e-4,b.doom=!0,b.dash=0,b.nerve=.8+Math.random()*.8,b.foot=fn(b.ph/en)%2?1:0,Er(10,b.x,b.z,b.vx*.8,b.vz*.8)),b.skid||(b.doom=!1),b.skidK=kt(0,.15,b.skid)*kt(.84,.42,b.skid),N&&!b.glide){let he=1-Cc(-P*2.6);b.vx+=(j-b.vx)*he,b.vz+=(Z-b.vz)*he}else if(N){let he=j-b.vx,pe=Z-b.vz,ke=lt(he,pe),Je=b.path.length&&!b.spinV&&!b.fall?gt(ke,ti.push*P):0;ke>1e-4&&(b.vx+=he/ke*Je,b.vz+=pe/ke*Je);let Ye=Cc(-P*(b.fall?.9:ti.slip));b.vx*=Ye,b.vz*=Ye}else{let he=b.fall?3:5,pe=gt(1,P*15);b.ax+=((j-b.vx)*he-b.ax)*pe,b.az+=((Z-b.vz)*he-b.az)*pe,b.vx+=b.ax*P,b.vz+=b.az*P}if(N&&(b.ax=b.az=0),b.wasIce=N,b.dir!=null&&!b.thud&&b.fall>.4){b.thud=!0;let he=b.x+He(b.dir)*.3,pe=b.z+Zt(b.dir)*.3;N?Er(18,he,pe,b.vx*.5,b.vz*.5):hi.toss(18,[he,b.y+.1,pe],[0,1,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.075],life:[.5,1.1],fall:2.6,wide:1.5})}if(b.fall&&(b.fall+=P,b.fall>ti.fall&&(b.fall=0,b.dir=null)),b.spinV){b.spinT+=P/1.4;let he=gt(1,b.spinT),pe=1-(1-he)**2.4;b.spin=b.spinV*pe*en*2,he>=1&&(b.a=vr(b.a+b.spin),b.spin=b.spinV=0,b.give=Fa,cA())}let oe=lt(b.vx,b.vz),De=b.a;{let he=oe>.08&&!b.spinV&&!b.fall?vr(Pc(b.vx,b.vz)-b.a)*(N?1.7:6.5):0;b.turn+=(he-b.turn)*gt(1,P*14),b.a+=b.turn*P}b.yaw+=(vr(b.a-De)/it(P,1e-4)-b.yaw)*gt(1,P*4),b.x+=b.vx*P,b.z+=b.vz*P;{let[he,pe]=qc(b.x,b.z);if(b.tries<2)for(let ke of _e){let Je=he-ke.x,Ye=pe-ke.z,rt=lt(Je,Ye),It=.2+.42*ke.size;rt<It&&rt>.01&&(he=ke.x+Je/rt*It,pe=ke.z+Ye/rt*It)}if(oi.all.length&&!(b.fall&&b.fall<.3)){let ke=a1(he,pe,P);ke?[he,pe]=ke:(he=b.x,pe=b.z)}{let ke=he-b.x,Je=pe-b.z,Ye=lt(ke,Je);if(Ye>1e-6){let rt=gt(0,(b.vx*ke+b.vz*Je)/Ye);b.vx-=rt*ke/Ye,b.vz-=rt*Je/Ye}}b.x=he,b.z=pe}b.y+=($i(b.x,b.z)-b.y)*gt(1,P*14),b.runK+=((b.ice<.5&&!b.fall?kt(2.7,4.2,oe):0)-b.runK)*gt(1,P*4);let ze=(1-b.ice)*gt(1,oe/.5)*(b.fall?0:1);b.careK+=((b.ice>.5&&!b.glide&&oe>.06?1:0)-b.careK)*gt(1,P*5),b.ph+=P*en*2*oe*(b.fall?0:b.ice<.5?1/(1.4+1.2*b.runK):b.careK/(.62+.5*b.hurryK))*(1-b.skidK),b.give=it(0,b.give-P);{Kt.step(P,dt,b,oe<.08&&!b.spinV&&!b.give&&!b.fall&&!b.skid,gt(1,oe/ti.walk));let he=fn(b.ph/en),pe=b.a+b.spin;if(he!==Nt&&b.careK>.5&&(Nt=he,Er(2,b.x,b.z,0,0)),he!==Nt&&(Nt=he,ze>.3)){let Je=he%2?1:-1,Ye=b.x+Zt(pe)*.1*Je,rt=b.z-He(pe)*.1*Je;J(Ye,rt,pe),hi.toss(3,[Ye,b.y+.04,rt],[-b.vx*.2,.5,-b.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let ke=Kt.breath<-.2;if(ke!==Un&&(Un=ke,ke&&Kt.calm>.5)){let Je=pe+Kt.yaw;hi.toss(3,[b.x+He(Je)*.24,b.y+1.5,b.z+Zt(Je)*.24],[He(Je)*.32,.1,Zt(Je)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}b.ice>.5&&oe>.7&&Math.random()<P*6*oe&&Er(1,b.x,b.z,b.vx*.5,b.vz*.5);for(let he of _e)he.step(P,dt,b,J);lt(X.x-Vt.x,X.z-Vt.z)<14&&X.sparks(P,hi.toss);for(let he of D)lt(he.x-Vt.x,he.z-Vt.z)<13&&Math.random()<P*2.2&&hi.toss(1,he.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});tt||(Xe=it(0,Xe-P/(Tt?1.6:8))),pA(),ae.top.updateWorldMatrix(!0,!1),fA.copy(ae.top.matrixWorld).invert(),ae.top.localToWorld(st[0].copy(o1));for(let he=1;he<Ge;he++){let pe=st[he],ke=he/8;pe.x+=P*(.4+.3*He(dt*1.7+he*.5))*ke,pe.y+=P*(-2.3+.5*He(dt*2.6-he*.9)+gt(.6,oe*.45))*ke,pe.z+=P*.25*He(dt*2.1-he*.7)*ke;for(let Je=0;Je<2;Je++){pe.applyMatrix4(fA);let Ye=lt(pe.x,pe.z)||1,rt=pe.y>1.2?.15:.21+.1*kt(1.1,.5,pe.y);Ye<rt&&(pe.x*=rt/Ye,pe.z*=rt/Ye),pe.applyMatrix4(ae.top.matrixWorld),O.copy(pe).sub(st[he-1]),pe.copy(st[he-1]).addScaledVector(O,.085/(O.length()||1)),b.dir!=null&&(pe.y=it(pe.y,b.y+.05))}}for(let he of wt)he.life>0&&(he.life-=P,he.v.y-=3.2*P,he.p.addScaledVector(he.v,P),he.p.y<b.y+.01&&(he.life=0))}let o1=new _n(0,1.29,-.115),fA=new ht,ri={x:Wn[0],z:Wn[1]},Vt={x:Wn[0],z:Wn[1]},Xt={px:0,pz:0,zoom:1},Zf=Bx(.34,1.2);function dA(P,N,j){let Z=N.fall&&N.dir!=null?N.fall:0,oe=Z?vr(N.dir-N.a):0,De=Z?gt(1,Z/.42)**2*(1-.058*He(gt(1,it(0,Z-.42)/.3)*en))*(1-kt(1.5,2.35,Z)):0,ze=-Zt(oe),he=He(oe),pe=it(0,ze),ke=it(0,-ze),Je=Z?kt(1.35,2.1,Z)*(1-kt(2.45,3.3,Z)):0,Ye=De*He(Z*13)*kt(1.5,.5,Z),rt=lt(N.vx,N.vz),It=Z?0:N.fall,Rt=N.ice*(1-De),Bt=N.runK,Jt=gt(1,rt/.5)*(1-Rt)*(N.fall?0:1),xn=He(N.ph)*Jt,ts=N.spinV?He(gt(1,N.spinT)*en)**.5:0,fi=P.root,Mn=ax(N.give),Nn=j.breath*j.calm,Ot=It?kt(.08,.5,It)*(1-kt(ti.fall-1.1,ti.fall-.15,It)):0,no=It?He(gt(1,It/.55)*en):0,ge=It?He(kt(ti.fall-1.4,ti.fall-.1,It)*en):0,Pt=Rt*(1-Ot)*(He(dt*3.1)*.55+He(dt*5.3)*.3)*gt(1,.25+rt/1.6+.5*N.careK),dn=Bt*Jt*(.035*un(Zt(N.ph))-.045)+N.careK*(.012*un(Zt(N.ph))-.05),kn=N.skid,nr=N.skidK*(1-Ot),Mr=N.foot?1:-1,br=1-Ot,Tr=kt(0,.18,kn)*kt(.7,.36,kn)*br,io=kt(.56,.84,kn)*kt(1.28,.92,kn)*br,ki=kt(0,.12,kn)*kt(ti.skid,.9,kn)*br,Go=ki*He(kn*8.5)*Mr,Ts=N.hurryK*N.careK*(1-N.skidK)*br;P.slide.k=nr,P.slide.at[N.foot]=[.44,.035+.09*kt(0,.2,kn)*kt(.62,.3,kn),-.42,.1*Mr],P.slide.at[1-N.foot]=[-.15,0,.3,-.08*Mr],fi.position.set(N.x,N.y,N.z),fi.rotation.set((.06+.14*Bt)*Jt*gt(1,rt/1.5)-.04*Rt*gt(1,rt)*(1-Ot)-.35*no-.1*Tr+.05*io,N.a+N.spin,.05*Pt+.12*no*He(It*9)+.13*Go),P.pelvis(-.06*Rt*(1-Ot)-.015*Jt+dn+Nn*.004-(ov-.14)*Ot-.085*nr-.03*io,.1*Ot-.05*nr,.02*Jt+.03*Bt*Jt+.04*Rt*(1-Ot)+.01*Mn-Nn*.008-.58*Ot+.75*ge-.26*Tr+.16*io+.04*Ts,j.yaw*.2*j.calm-.3*Mr*nr,.018*j.sway+.03*Pt+.1*Go);let sd=N.careK*(1-Ot),EA=He(N.ph),Jc=Jt*(.13+.13*Bt+(.05+.03*Bt)*Zt(N.ph*2-.5))+Rt*(1-Ot)*(.17+.045*He(dt*1.9))+.045*sd*Zt(N.ph*2)+.26*Mn+.025*Nn+.045*j.calm*He(dt*.37)+.22*Ot-.12*ge-.24*Tr+.22*io+.1*Ts,f1=-(.14+.08*Bt)*xn-.1*sd*EA+j.yaw*.16*j.calm+.16*Mr*nr,SA=.055*xn-.08*j.sway-.06*Pt-.14*Go;if(P.bend(Jc,f1,SA),P.body.scale.set(1+.012*Nn,1+.009*Nn,1+.026*Nn),Ot>.02||ge>.02){let pn=.52*Ot*(1-.6*ge);P.foot(0,Wa(.12,pn-.03,it(Ot,ge)),0,-.35*Ot,-.12*Ot),P.foot(1,Wa(-.12,pn+.06,it(Ot,ge)),0,-.35*Ot,.12*Ot)}else if(Rt<.5)P.gait(N.ph,1.4+1.2*Bt,.15+.85*Bt,Jt/it(.5,1-Rt));else if(N.careK>.05&&!N.spinV)P.gait(N.ph,.62+.5*N.hurryK,.3*N.hurryK,N.careK);else{let pn=N.spinV?0:.25+.75*gt(1,rt/.9);P.foot(0,.13*pn,0,0,-.09),P.foot(1,-.13*pn,0,0,.09)}if(De>.01||Je>.01){let pn=De,ir=pn*pe,ul=.14*pn*(1-pe);P.pelvis(-.34*Je*(1-pn)-(ov-.15)*ir-.2*pn*(1-pe),-.06*Je,.5*Je-.42*ir),P.foot(0,.1*Je+pn*(.5*pe-.16*ke+.06*Ye),ul*.55+.05*pn*un(Ye),-.35*ir,-.1-.14*pn),P.foot(1,-.12*Je+pn*(.56*pe-.05*ke-.06*Ye),ul*.3,-.35*ir,.1+.14*pn)}let d1=.38+.55*Bt,cl=no*(1-Ot);if(P.arm[0].rotation.set(-.7*Jc+d1*xn-2*cl+.85*Ot-1.1*ge-ki*(1.25+1.05*He(kn*12.5))+.7*Ts*He(N.ph),0,-.09-.7*Rt*(1-Ot)-.75*ts-.022*Nn+.12*Pt-.5*cl-.25*Ot-.75*ki),P.elbow[0].rotation.x=-.25-.2*un(xn)-.25*Rt*(1-Ot)-.9*Bt*Jt+.2*Ot+.3*ki,P.arm[1].rotation.set(-.04-.85*Jc-.12*xn-.38*Mn-1.4*cl+.7*Ot-.6*ge-ki*(.95-.8*He(kn*12.5))-.35*Ts*He(N.ph),0,.13+.35*Rt*(1-Ot)+.6*ts+.022*Nn-.08*Pt+.45*cl+.3*Ot+.8*ki),P.elbow[1].rotation.x=-.96+.4*Mn+.45*ts+.5*cl+.3*Ot+.6*ki,P.hang(.12*xn+.1*gt(1,rt/2)+He(dt*2)*.05+.4*no*He(It*11)+.45*ki*He(kn*11),-.22*ts+.1*Pt+.25*Go),P.head.rotation.x=.04-.6*Jc+.14*Mn+j.pitch-.02*Nn+.25*Ot-.2*no+.16*Tr-.2*io,P.head.rotation.y=j.yaw*(1-.36*j.calm)*(1-Ot)+(.12+.07*Bt)*xn+.08*sd*EA,P.head.rotation.z=-.6*SA,Z){let pn=De,ir=it(pn,.8*He(gt(1,Z/.4)*en));P.bend(.55*Je+(.16*pe-.12*ke)*pn,0,-.22*he*pn),P.arm[0].rotation.set(-ir*(2.3*ke+.5*pe+.9*un(he))-.8*Je,0,-.1-ir*(.35+1.05*pe+.5*un(he))+.15*Ye),P.elbow[0].rotation.x=-.25-.3*ke*pn-.3*Je,P.arm[1].rotation.set(-ir*(2.2*ke+.7*pe+.9*un(he))-.6*Je,0,.13+ir*(.35+.95*pe+.5*un(he))-.15*Ye),P.elbow[1].rotation.x=-.6+.3*pn,P.head.rotation.set(.1+(.3*pe-.45*ke)*pn+.1*Je,0,-.2*he*pn),fi.quaternion.premultiply(C.setFromAxisAngle(O.set(Zt(N.dir),0,-He(N.dir)),pn*(1.52-1.36*pe)));let ul=.38*pn*(1-pe);fi.position.x-=He(N.dir)*ul,fi.position.z-=Zt(N.dir)*ul,fi.position.y+=(.06*un(he)+.05*ke)*pn*(1-pe),P.hang(.3*Ye,0)}}let pA=()=>dA(ae,b,Kt),oi=mx({scene:r,paint:Ut,glow:ie,owns:kf.slice(10),tag:12,pose:dA,surface:$i,field:Yn,icy:(P,N)=>qs(P,N)<-.1,MOVE:ti}),mA=-1;function Sr(P){hi.draw(dt,Vt.x),Oi(),r.background.copy(En.sky),r.fog.color.copy(En.fog),W.rch.value=Hs.value,pA(),un(En.hour-mA)>.03&&(mA=En.hour,zi=!0);let N=En.n,j=ae.root,Z=lt(b.vx,b.vz),oe=new Ei(st);for(let ge=0;ge<Le;ge++){let Pt=ge/(Le-1);oe.getPoint(Pt,O),ot.setMatrixAt(ge,T.makeScale(.04+.012*Pt,.045,.04+.012*Pt).setPosition(O))}ot.instanceMatrix.needsUpdate=!0,j.updateMatrixWorld(!0),ae.lantern.localToWorld(O.set(0,-.212,0));let De=1+.07*He(dt*7.3)+.05*He(dt*11.9);we.position.copy(O),we.scale.setScalar(1.3*De*(1+.55*N)),Kr.value[0].set(O.x,O.y,O.z,.5*De*(1+.5*N));let ze=gt(1,Z/.6);Qe.visible=!b.fall,Qe.position.set(b.x,b.y+.012,b.z),Qe.rotation.y=b.a+b.spin,Qe.scale.set(.62,1,.5+.3*ze),Qe.material.uniforms.k.value=(.3+.3*b.ice)*(1-.4*N);let he={lamp:0,gift:0},pe=0,ke=t();Jn.forEach((ge,Pt)=>{ge.lit||(ge.lit=!0,zi=!0,hi.toss(ge.kind==="gift"?14:26,[ge.x,ge.y+.3,ge.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let dn=dt-ge.born,kn=dn>1.6?1:kt(0,.55,dn)*(1+.16*He(gt(1,dn/1.6)*en)),nr=dt-ge.mark,Mr=nr<3.2?He(nr/3.2*en)*(.75+.25*Zt(nr*7)):0;dn<4.4&&(zi=!0);let br=0,Tr=0;if(ge.tall){let Ts=ke?1:kt(.5,4.2,dn);ge.up=Ts*(ge.tall+(ke?0:.07*He(dt*.9+ge.beat))),ke||(br=Ts*.05*He(dt*.55+ge.beat*2),Tr=Ts*.06*He(dt*.8+ge.beat*3))}let io=ge.kind==="gift"?.55:1,ki=dn>=0&&dn<3?io*kt(.12,.5,dn)*kt(2.8,.6,dn):0;if(ki>pe){pe=ki;let Ts=gt(1,it(0,dn-.12)/2.4);bm.value.set(ge.x,ge.y+.3,ge.z,5.2*(1-(1-Ts)**2.2)),zf.value=1.15*ki}ge.glow=kn*(1+1.1*ki)*(1+.9*Mr)*(1+.06*He(dt*2.7+ge.z*3)),ve[ge.kind].set(he[ge.kind]++,T.compose(O.set(ge.x+br,ge.y-.012+ge.up,ge.z),C.setFromEuler(E.set(Tr,ge.turn,-Tr*.7)),R.setScalar(1.18*kn+.001)));let Go=(ge.kind==="gift"?.52:.62)*(1+.75*N)*gt(ge.glow,2);T.makeScale(Go,1,1).setPosition(ge.x+br,ge.y+.25+ge.up,ge.z),T.elements[5]=(ge.kind==="gift"?.6:.8)+.5*Mr,fe.setMatrixAt(Pt,T),ge.tall&&ce.setMatrixAt(he.lamp-1,T.compose(O.set(ge.x,ge.y+.02,ge.z),ge.lean,R.set(1.15,it(.001,.34*(.45+.75*N)*gt(ge.glow,1.8)*gt(1,ge.up)),1.15)))}),ce.count=he.lamp,ce.visible=he.lamp>0,ce.instanceMatrix.needsUpdate=!0,pe||(zf.value=0),W.wk.value=zf.value;for(let ge in ve)ve[ge].done(he[ge]);fe.count=Jn.length,fe.visible=Jn.length>0,fe.instanceMatrix.needsUpdate=!0;for(let ge of _e)ge.root.visible=lt(ge.x-Vt.x,ge.z-Vt.z)<9+cn/Xt.zoom*(.6+.5*bt.aspect)||at||Xe>0,ge.draw(dt,N);oi.all.length&&oi.draw(dt,N,ge=>lt(ge.x-Vt.x,ge.z-Vt.z)<9+cn/Xt.zoom*(.6+.5*bt.aspect)||at||Xe>0);for(let ge=1;ge<Lc;ge++)Kr.value[ge].w=0;let Je=ge=>lt(ge.x-Vt.x,ge.z-Vt.z)-(Yc.some(Pt=>Pt.w===ge)?1:0),Ye=[...Jn].sort((ge,Pt)=>Je(ge)-Je(Pt)).slice(0,te),rt=Ye.filter(ge=>!Yc.some(Pt=>Pt.w===ge)),It=P?gt(1,P*1.6):1;Yc.forEach((ge,Pt)=>{ge.w&&!Ye.includes(ge.w)?(ge.k=it(0,ge.k-It),ge.k||(ge.w=null)):ge.w&&(ge.k=gt(1,ge.k+It)),!ge.w&&rt.length&&(ge.w=rt.shift(),ge.k=ge.w.born<0&&!Ri&&P?0:1);let dn=Kr.value[Pt+1];ge.w?dn.set(ge.w.x,ge.w.y+.3+ge.w.up*.5,ge.w.z,it(1e-4,(ge.w.kind==="gift"?.3:.4)*(1+.9*N)*ge.k*ge.w.glow)):dn.set(0,-9,0,1e-4)}),Y.forEach((ge,Pt)=>{let dn=((ge[1]-dt*ge[4]*.7)%11+11)%11;ln.setMatrixAt(Pt,T.makeScale(ge[3],ge[3],ge[3]).setPosition(Vt.x+ge[0]+He(dt*.5+ge[5])*.4,b.y+dn,Vt.z+ge[2]+He(dt*.37+ge[5]*2)*.3))}),ln.instanceMatrix.needsUpdate=!0,wt.forEach((ge,Pt)=>{let dn=ge.life>0?.02*gt(1,ge.life*3):0;Re.setMatrixAt(Pt,T.makeScale(dn,dn,dn).setPosition(ge.p))}),Re.instanceMatrix.needsUpdate=!0;let Rt=Ri?1:1-Cc(-P*1.5),Bt=b.path.at(-1),Jt=0,xn=0;if(Bt){Jt=Bt[0]-b.x,xn=Bt[1]-b.z;let ge=lt(Jt,xn),Pt=gt(1,3/it(ge,1e-4))*.35;Jt*=Pt,xn*=Pt}ri.x+=(b.x+Jt-ri.x)*Rt,ri.z+=(b.z+xn-ri.z)*Rt;let ts=-.06+He(dt*.17)*.06,fi=Ln+He(dt*.13)*.02;if(nt){let ge=Ri||!P?1:1-Cc(-P*2.6);Xt.px+=(nt.x-ri.x-Xt.px)*ge,Xt.pz+=(nt.z-ri.z-Xt.pz)*ge}Vt.x=ri.x+Xt.px,Vt.z=ri.z+Xt.pz;let Mn=cn/Xt.zoom,Nn=at?1:kt(0,1,Xe);if(Nn>0){let ge=at?Oe(.5,-.5):Oe(Yt?.62:.66,Yt?-.55:-.42);Vt.x=Wa(Vt.x,ge.x,Nn),Vt.z=Wa(Vt.z,ge.z,Nn),Mn=Mn*(ge.size/Mn)**Nn}Ke.uniforms.bs.value=it(.55,gt(1,Fn/Mn/85)),Zf(bt,{me:b,x:Vt.x,y:$i(Vt.x,Vt.z)+.4,z:Vt.z-1.4,yaw:ts,pitch:fi,high:Mn,shift:an,dt:P,fresh:Ri,pan:[Xt.px,Xt.pz],free:1-Nn}),o.target.position.set(Vt.x,0,Vt.z),o.position.set(Vt.x,0,Vt.z).add(En.sun),o.target.updateMatrixWorld(),Ke.uniforms.f.value=Wa(bt.position.distanceTo(j.position),33,kt(1,4,lt(Xt.px,Xt.pz))),W.t.value=dt,_.value=dt,Kr.value[te+1].set(hn[0],Xn(...hn)+2.4,hn[1]+3.2,2.2+.2*He(dt*2.1)+.14*He(dt*3.7)),X.draw(dt,N);{let ge=le.map(Pt=>[lt(Pt.x-Vt.x,Pt.z-Vt.z),Pt]).sort((Pt,dn)=>Pt[0]-dn[0]);for(let Pt=0;Pt<2;Pt++){let[dn,kn]=ge[Pt];Kr.value[te+2+Pt].set(kn.lamp.x,kn.lamp.y,kn.lamp.z,(kn===X?1.5*X.power:1.5)*(1+.5*N)*kt(15,9,dn)*(Pt?kt(0,2.5,ge[2][0]-dn):1)*(1+.04*He(dt*3.3+Pt*2))+1e-4)}}Kc=!Kc,k.onBeforeRender=Ri||Kc||!P?u1:()=>{},iA=Z>.015||b.spinV||b.give||b.fall||b.skid||oi.busy||_e.some(ge=>ge.busy&&lt(ge.x-Vt.x,ge.z-Vt.z)<14),zi||=iA;let Ot=Ri||!P||zi&&(av[zn].shade<2||!Kc);i.shadowMap.needsUpdate=Ot,Ot&&(zi=!1);let no=Ri;Ri=!1,gv.value.copy(j.matrixWorld).invert(),i.setRenderTarget(ft),i.render(r,bt),ue(P,no)}let AA=null,gA=performance.now()+2500;function xA(P,N,j){let Z=He(N),oe=Zt(N);b.fall=1e-4,b.dir=N,b.skid=0,b.doom=!1,b.vx=Z*1.035,b.vz=oe*1.035,b.ax=b.az=0,b.cap=0,b.thud=!1,gA=performance.now()+oi.CALM*1e3,zi=!0,oi.knock(P,vr(N+en),j),hi.toss(12,[(b.x+P.x)/2,b.y+.9,(b.z+P.z)/2],[0,.6,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.06],life:[.4,.8],fall:2.4,wide:1.1})}let jf=()=>!self.writing?.()&&!b.fall&&!b.spinV&&!b.give&&performance.now()>gA;function a1(P,N,j){for(let Z of oi.all)for(let[oe,De]of oi.body(Z)){let ze=P-oe,he=N-De,pe=lt(ze,he);if(!(pe>Mi+.06)){if(pe<.01&&(ze=.01,he=0,pe=.01),ze/=pe,he/=pe,(Z.vx-b.vx)*ze+(Z.vz-b.vz)*he>.4&&oi.ready(Z)&&jf())return b.x=P,b.z=N,xA(Z,Pc(ze,he)),AA?.(Z.id),null;if(pe<Mi){let ke=gt(Mi-pe,(lt(b.vx,b.vz)+.9)*j);P+=ze*ke,N+=he*ke}}}return qc(P,N)}function l1(P,N){let j=lt(P,N);if(j<.01)return[P,N];let Z=P/j,oe=N/j;for(let De of oi.all)for(let[ze,he]of oi.body(De)){let pe=ze-b.x,ke=he-b.z,Je=lt(pe,ke),Ye=pe*Z+ke*oe,rt=pe*oe-ke*Z;if(Je>1.5||Ye<0||un(rt)>Mi+.1||oi.ready(De)&&jf())continue;let It=b.path.at(-1);if(Je<Mi+.12&&b.path.length===1&&lt(It[0]-ze,It[1]-he)<Mi)return b.path=[[b.x,b.z]],[0,0];let Rt=rt>.2?-1:1,Bt=kt(1.5,.75,Je);return[(Z*(1-Bt)+oe*Rt*Bt)*j,(oe*(1-Bt)-Z*Rt*Bt)*j]}return[P,N]}function c1(P){let N=it(1,Math.round(P/.0167));for(let j=0;j<N;j++)dt+=P/N,hA(P/N);oi.all.length&&oi.step(P,b),Sr(P)}let Kc=!1,u1=k.onBeforeRender;Ni(),Jf(5.1,6.5,!1),b.path.push([2.7,2.3]);let $f=new fo,ed=new xe,td=()=>{for(let P=0;P<1200&&(b.path.length||b.spinV||b.give||b.fall||b.skid);P++)dt+=.0167,hA(.0167);dt+=2,Ri=!0,Sr(.03)},ll=[],h1=P=>{let N=e.getBoundingClientRect();ed.set((P.clientX-N.left)/N.width*2-1,1-(P.clientY-N.top)/N.height*2);let j=vA(P.clientX-N.left,P.clientY-N.top,N);if(j){if(b.fall)ll.length=0;else{for(ll.push(dt);ll[0]<dt-2.2;)ll.shift();ll.length>2&&(b.hurry=2)}yA(),Jf(...j),t()&&td()}},vA=(P,N,j=e.getBoundingClientRect())=>{ed.set(P/j.width*2-1,1-N/j.height*2),$f.setFromCamera(ed,bt);let Z=$f.ray.origin,oe=$f.ray.direction;if(oe.y>-.001)return null;let De=-Z.y/oe.y;for(let ze=0;ze<4;ze++)De=($i(Z.x+oe.x*De,Z.z+oe.z*De)-Z.y)/oe.y;return De>0?[Z.x+oe.x*De,Z.z+oe.z*De]:null},yA=()=>{nt=null,Tt=!0,ri.x+=Xt.px,ri.z+=Xt.pz,Zf.move(Xt.px,Xt.pz),Xt.px=Xt.pz=0},_A=()=>{let P=ri.x+Xt.px,N=ri.z+Xt.pz,j=Yn.x+2,Z=Yn.z+3;Xt.px+=it(-j,gt(j,P))-P,Xt.pz+=it(-Z,gt(Z,N))-N,zi=!0,t()&&Sr(.03)},nd=new _n,id=new _n,wA={show(P,N){Tt=!0,nt={x:P,z:N+.6},t()&&(zi=!0,Sr(.03))},pan(P,N){nt=null,Tt=!0,nd.setFromMatrixColumn(bt.matrixWorld,0).setY(0).normalize(),id.setFromMatrixColumn(bt.matrixWorld,1).setY(0).normalize();let j=cn/Xt.zoom/it(1,Fn),Z=1/it(.34,bt.matrixWorld.elements[9]);Xt.px+=-nd.x*P*j+id.x*N*j*Z,Xt.pz+=-nd.z*P*j+id.z*N*j*Z,_A()},zoom(P,N,j){nt=null,Tt=!0;let Z=e.getBoundingClientRect(),oe=N==null?null:vA(N-Z.left,j-Z.top,Z),De=Xt.zoom;Xt.zoom=it(.55,gt(2.6,De*P));let ze=Xt.zoom/De;if(ze!==1){if(oe){let he=ri.x+Xt.px,pe=ri.z+Xt.pz;Xt.px+=oe[0]+(he-oe[0])/ze-he,Xt.pz+=oe[1]+(pe-oe[1])/ze-pe}_A()}},get zoomed(){return Xt.zoom}};return{ear:{get kind(){return b.ice>.5?"ice":"dry"},get x(){return(b.x-ri.x)/4},get speed(){return lt(b.vx,b.vz)},get push(){return b.careK},get spin(){return!!b.spinV||b.skidK>.5},step:()=>fn(b.ph/en),river:0,wind:.75,get fire(){let P=lt(b.x-X.x,b.z-X.z);return kt(9,1.2,P)**1.6},get fireX(){return(X.x-b.x)/5}},gaze:Kt,prepare:async()=>{let P=new Bi;for(let oe of[Ee,Ke,nl,We,Et,wn,tl,Fo,Uo])P.add(new Ht(B.geometry,oe));i.setRenderTarget(ft);let N=i.compileAsync(r,bt),j=i.compileAsync(P,z);i.setRenderTarget(null);let Z=i.compileAsync(new Bi().add(new Ht(B.geometry,il)),z);await Promise.all([N,j,Z]).catch(()=>{})},colorAt:je,deer:be,herd:_e,get picture(){return ft},advance:c1,draw:Sr,settle:td,resize:Ni,sleep:()=>{I=!0;for(let P of[Se,ye,Be,Fe,de,me,Ae,Ie,Ze,V])P.setSize(1,1);ft.dispose(),ft.depthTexture.dispose(),k.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:h1,key:P=>{let N={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[P.key];N&&(P.preventDefault(),[N[0],N[1]]=Ix(N),yA(),Jf(b.x+N[0]*3,b.z+N[1]*3),t()&&td())},cam:wA,scene:r,camera:bt,me:b,wishes:Jn,show:r1,mark(P){let N=Jn.find(j=>j.id===P);N&&(N.mark=dt,wA.show(N.x,N.z))},take(){let P=Xc;return Xc=null,P},cancel(){b.drop=Wc=!1,Xc=null},undo(){for(let P=Jn.length-1;P>=0;P--)Jn[P].id==null&&Jn.splice(P,1);zi=!0},photo(P){at=!0;try{Ni(),Sr(0),P(e)}finally{at=null,Ni(),Sr(0)}},free:(P,N)=>Ho(...N)&&al(P,N),crown:P=>(ae.head.getWorldPosition(P),P.y+=.39,P),guests:oi,here:()=>({x:b.x,z:b.z,a:vr(b.a+b.spin),vx:b.vx,vz:b.vz,f:b.fall?3:b.spinV?4:b.skid?1+b.foot:b.give?5:0,d:b.fall?b.dir:null}),set onBump(P){AA=P},bumped(P,N,j){let Z=oi.all.find(oe=>oe.id===P);if(Z){if(b.dir!=null&&b.fall&&b.fall<.5){j&&N!=null&&Z.fall&&(b.dir=vr(N+en),Z.dir=N);return}jf()&&lt(Z.x-b.x,Z.z-b.z)<3.5&&xA(Z,N!=null?vr(N+en):Pc(b.x-Z.x,b.z-Z.z),!0)}},scatter(){for(let N=0;N<40;N++){let j=Wn[0]+(Math.random()*2-1)*2.4,Z=Wn[1]+(Math.random()*2-1)*1;if(Ho(j,Z)){ri.x=Vt.x=b.x=j,ri.z=Vt.z=b.z=Z,b.y=$i(j,Z),Zf.move(j-Wn[0],Z-Wn[1]),Ri=!0;break}}let P=b.path.at(-1);if(P)for(let N=0;N<20;N++){let j=P[0]+(Math.random()*2-1)*1.6,Z=P[1]+(Math.random()*2-1)*.9;if(Ho(j,Z)){b.path[b.path.length-1]=[j,Z];break}}},height:$i,field:Yn,set drop(P){Wc=P},set shut(P){tt=P},stale:()=>Kn().join()!==to.join(),set out(P){K=P}}}var He,Zt,un,gt,it,en,lt,Cc,fn,fv,Pc,_n,Yn,ti,ov,Wa,Wn,hn,Rc,Em,Ob,Jr,Io,Ic,Bc,av,Js,Ks,jt,kt,vr,gn,zb,dv,kb,pv,qs,Hb,Rm,Xn,$i,Gb,Xa,Lc,Bm,bm,zf,mv,Kr,Tm,Av,Im,gv,kf,xv,Sm,Of,Qb,cv,Mm,jb,yv=vn(()=>{si();Px();lm();Oa();pc();Zp();Ua();fm();Xx();qx();Zx();Ia();$x();iv();rv();am();Df();({sin:He,cos:Zt,abs:un,min:gt,max:it,PI:en,hypot:lt,exp:Cc,floor:fn,sqrt:fv,atan2:Pc}=Math),_n=H,Yn={x:15.6,z:10.2},ti={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},ov=.7577,Wa=(i,e,t)=>i+(e-i)*t,Wn=[5.7,9.2],hn=[-6,-4.7],Rc=1.7,Em=[-8.7,3.3],Ob=9,Jr="#ece6f4",Io=1,Ic={look:.4,power:.165,period:4,stroke:.1},Bc={dpr:2,pic:.72},av=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],Js=7,Ks=()=>(Js=Js*16807%2147483647,Js/2147483647),jt=(i,e)=>i+(e-i)*Ks(),kt=(i,e,t)=>(t=gt(1,it(0,(t-i)/(e-i))),t*t*(3-2*t)),vr=i=>Pc(He(i),Zt(i)),gn={x:3.82,z:2.74,c:Zt(.94),s:He(.94)},zb=(i,e)=>[(i-gn.x)*gn.c-(e-gn.z)*gn.s,(i-gn.x)*gn.s+(e-gn.z)*gn.c],dv=i=>-.2+.75*He(i*.32+.6)+.3*He(i*.8+1.3),kb=i=>.75*.32*Zt(i*.32+.6)+.3*.8*Zt(i*.8+1.3),pv=i=>2.6+.3*He(i*.5+2),qs=(i,e)=>{let[t,n]=zb(i,e);return(un(n-dv(t))-pv(t))/fv(1+kb(t)**2)},Hb=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${gn.x},${gn.z});vec2 p=vec2(w.x*${gn.c.toFixed(5)}-w.y*${gn.s.toFixed(5)},w.x*${gn.s.toFixed(5)}+w.y*${gn.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,Rm=(i,e)=>He(i*1.1+e*.7)*.5+He(i*.43-e*1.3+2)*.6+He(i*2.3+e*2.1)*.18,Xn=(i,e)=>{let t=qs(i,e),n=kt(.3,1.6,t),s=it(un(i)/Yn.x,un(e)/Yn.z),r=kt(-13,-23,e);return-.5+kt(0,.22,t)*.6+n*(.14+.1*Rm(i*1.6,e*1.6))+kt(1.5,5,t)*(.12+.1*He(i*.5+e*.4))+kt(1,1.8,s)*(1.6+1.4*r)*kt(.2,4.5,t)},$i=(i,e)=>it(0,Xn(i,e)),Gb=(i,e)=>[it(-Yn.x,gt(Yn.x,i)),it(-Yn.z,gt(Yn.z,e))],Xa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Lc=Ob+3,Bm=`uniform vec4 lp[${Lc}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${Lc};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,bm={value:new Ct(0,-9,0,0)},zf={value:0},mv=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,Kr={value:Array.from({length:Lc},()=>new Ct(0,-9,0,0))},Tm="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Av={value:1.3*Ic.look},Im={value:null},gv={value:new ht},kf=Array.from({length:10+tm},()=>({value:new ht})),xv=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;Sm={};Of=new St(1,32,22),Qb=(i,e)=>new qi(i,e,8,20);cv={green:"#4a4f98",snow:"#a9a3dc"};Mm=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];jb="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Xa+Bm+xv+Hb+mv+`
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
 gl_FragColor=vec4(col,1.);}`});var wv={};Vo(wv,{start:()=>sT});function sT(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:c}={}){let l=new cf({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});l.shadowMap.enabled=!0,l.shadowMap.type=po,l.shadowMap.autoUpdate=!1,Xp(l);let u=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u.matches&&!n,h={},d={},m=t,v=null,A=!n&&matchMedia("(pointer: coarse)").matches?sm.coarse:sm.fine,g=i.clientWidth,x=i.clientHeight,S=0,w=0,D=0,_=t,p=Ex(A),y=new $t({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new xe},fbt:Es},vertexShader:dc,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+wo+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),T=new Ht(new Tn(2,2),y),E=new Bi().add(T),C=new Zi;T.frustumCulled=!1;let M=()=>{let te=l.getDrawingBufferSize(new xe);return new An(te.x,te.y,{depthBuffer:!1})},R=()=>new Promise(te=>setTimeout(te,60)),U=()=>{let te=performance.now();return async()=>{let ve=_!==m;performance.now()-te<(ve?30:5)||(await new Promise(fe=>setTimeout(fe,ve?0:24)),te=performance.now())}};async function O(te){let ve=[],fe=new An(16,16,{type:Vn,samples:4});te.scene.traverse(ce=>{(ce.isMesh||ce.isSprite)&&ce.visible&&ve.push([ce,ce.frustumCulled])});for(let[ce]of ve)ce.visible=!1;for(let ce=0;ce<ve.length;){let Qe=performance.now(),ae=[];for(;ce<ve.length&&ae.length<(_!==m?20:5);)ae.push(ve[ce++]);for(let[we]of ae)we.visible=!0,we.frustumCulled=!1;l.shadowMap.needsUpdate=!1,l.setRenderTarget(fe),l.render(te.scene,te.camera),l.setRenderTarget(null);for(let[we,_e]of ae)we.visible=!1,we.frustumCulled=_e;await new Promise(we=>setTimeout(we,_!==m?0:24))}for(let[ce]of ve)ce.visible=!0;fe.dispose()}let F=Promise.resolve();function L(te){return d[te]||=F=F.catch(()=>{}).then(async()=>{D++;let ve=await tT[te](),fe=te!==t;fe&&await R();let ce=await ve(l,i,f,{dpr:s,rest:fe&&!n?U():null});if(fe&&await R(),ce.resize(A),await ce.prepare(),fe){if(n||await O(ce),!v){let Qe=M();ce.out=Qe,ce.draw(0),ce.out=null,Qe.dispose()}ce.sleep()}return h[te]=ce}).catch(ve=>{throw delete d[te],ve}).finally(()=>{D--})}let Q=0,G=()=>{clearTimeout(Q),n||(Q=setTimeout(()=>{if(v)return G();L(e[(e.indexOf(m)+1)%e.length]).catch(te=>console.error(te))},1500))};function J(){v&&(h[v.from].sleep(),h[m].out=null,v.a.dispose(),v.b.dispose(),v=null,p.hold(),G())}async function k(te,ve=1){if(_=te,r?.(te),!h[te])try{await L(te)}catch(we){console.error(we),_===te&&(_=m,r?.(m));return}if(_!==te||(J(),te===m))return;let fe=m,ce=h[te];if(f()){h[fe].sleep(),m=te,ce.resize(A),ce.settle(),G();return}let Qe=M(),ae=M();h[fe].out=Qe,h[fe].draw(0),h[fe].out=null,m=te,ce.resize(A),ce.out=ae,v={from:fe,a:Qe,b:ae,t:0},y.uniforms.a.value=Qe.texture,y.uniforms.b.value=ae.texture,y.uniforms.way.value=ve,y.uniforms.size.value.set(g,x),w=performance.now(),n||(cancelAnimationFrame(S),S=requestAnimationFrame(ie))}function W(te){if(n||Af(te),om(te*_v),h[m].advance(te*_v),a?.(te,h[m],m,En),v){if(v.t+=te/iT,v.t>=1){J(),h[m].draw(0);return}let ve=v.t;y.uniforms.turn.value=ve*ve*(3-2*ve),l.setRenderTarget(null),l.render(E,C)}}function $(){h[m]&&(g=i.clientWidth,x=i.clientHeight,J(),h[m].resize(A),f()&&h[m].draw(.03))}let q=0;function ie(te){S=requestAnimationFrame(ie);let ve=te-w;if(ve<30)return;if(w=te,te-q>1e3&&(q=te,h[m].stale()&&$()),v||D||ve>1500)p.hold();else{let ce=p.note(ve,!h[m].me.path.length&&!ei.busy);ce!=null&&(A=ce,$())}let fe=c&&performance.now();W(nT(.09,ve/1e3)),c?.({gap:ve,work:performance.now()-fe,season:m,level:A,busy:!!(v||D)})}let X=()=>{f()&&h[m]&&!v&&(om(0,!0),h[m].draw(.03))},le={orbit:ei,look(te,ve,fe){Cx(te,ve,fe),X()},front(){Rx(),X()},go:k,step:te=>k(e[(e.indexOf(_)+te+e.length)%e.length],te),get season(){return m},world:()=>h[m],tap:te=>{v||h[m].tap(te)},key:te=>{v||h[m].key(te)}};if(n)return Object.assign(le,{evening:En,setHour:_o,passEvening:Af,worlds:h,renderer:l,frame:W,load:L,ready:L(t).then(()=>{h[t].draw(0)}),run(te,ve=.033){for(let fe=0;fe<te;fe+=ve)W(ve)},quality(te){A=te,$()}});c&&Object.assign(le,{renderer:l,frame:W,me:()=>h[m].me,hold:()=>cancelAnimationFrame(S),resume:()=>{w=performance.now(),p.hold(),S=requestAnimationFrame(ie)}});let ne=()=>{cancelAnimationFrame(S),w=performance.now(),p.hold(45),f()?(J(),h[m].settle()):S=requestAnimationFrame(ie)};return new ResizeObserver(()=>{(i.clientWidth!==g||i.clientHeight!==x)&&$()}).observe(i),u.addEventListener("change",ne),L(t).then(()=>{h[t].draw(0),o?.(),ne(),G()}).catch(te=>{console.error(te),o?.(te)}),le}var tT,nT,jC,_v,iT,Ev=vn(()=>{si();pc();Sx();Ia();am();tT={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(yv(),vv))).make},{min:nT,max:jC}=Math,_v=1.2,iT=1.5});var Sv={};Vo(Sv,{makeSound:()=>aT});function aT(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,c,l,u,f,h,d,m,v,A=null,g=0,x=1,S,w=0,D="",_=-1e9,p=0,y=-1,T=0,E=0,C=(W,$)=>{let q=t.createGain();return q.gain.value=W,q.connect($),q},M=(W,$,q,ie)=>{let X=t.createBiquadFilter();return X.type=W,X.frequency.value=$,X.Q.value=q,X.connect(ie),X},R=(W,$,q=1)=>{let ie=t.createBufferSource();return ie.buffer=W,ie.loop=!0,ie.playbackRate.value=q,ie.connect($),ie.start(0,Zs()*3),ie},U=(W,$,q=.3)=>W.setTargetAtTime($,t.currentTime,q);function O(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=C(0,r);let W=$=>{let q=t.sampleRate*5,ie=t.sampleRate*.5|0,X=new Float32Array(q+ie),le=0,ne=0,te=0;for(let ce=0;ce<q+ie;ce++){let Qe=Zs()*2-1;$?(le=.997*le+.03*Qe,ne=.97*ne+.06*Qe,te=.8*te+.09*Qe,X[ce]=(le+ne+te)*1.3):X[ce]=Qe*.5}let ve=t.createBuffer(1,q,t.sampleRate),fe=ve.getChannelData(0);fe.set(X.subarray(0,q));for(let ce=0;ce<ie;ce++){let Qe=ce/ie;fe[ce]=X[ce]*Math.sqrt(Qe)+X[q+ce]*Math.sqrt(1-Qe)}return ve};c=[W(!1),W(!0)],l=C(0,o),u=M("bandpass",320,.7,l),R(c[1],u),f=C(0,o),v=M("bandpass",2400,.5,f),R(c[0],v,.8),h=C(0,o),R(c[1],M("bandpass",620,.6,C(1.5,h)),1.1),d=C(.2,h),R(c[0],M("bandpass",1900,.8,d),.7),S=C(0,o),R(c[1],M("lowpass",260,.5,S),.9),n=i?.(t,o),a=C(0,o),m=M("bandpass",2600,1.1,a),R(c[0],m)}function F({soft:W=0,type:$="bandpass",f:q,q:ie=.8,to:X=q,v:le,up:ne=.006,len:te,at:ve=0,pan:fe=0}){let ce=t.currentTime+ve,Qe=t.createBufferSource(),ae=t.createGain(),we=t.createBiquadFilter();Qe.buffer=c[W],we.type=$,we.Q.value=ie,we.frequency.setValueAtTime(q,ce),we.frequency.exponentialRampToValueAtTime(X,ce+te),ae.gain.setValueAtTime(0,ce),ae.gain.linearRampToValueAtTime(le,ce+ne),ae.gain.exponentialRampToValueAtTime(4e-4,ce+ne+te),Qe.connect(we),we.connect(ae),L(ae,fe),Qe.start(ce,Zs()*4),Qe.stop(ce+ne+te+.03)}function L(W,$){if(t.createStereoPanner){let q=t.createStereoPanner();q.pan.value=rT(-.7,Hf(.7,$)),W.connect(q),q.connect(o)}else W.connect(o)}function Q({f:W,to:$,v:q,len:ie,at:X=0,pan:le=0}){let ne=t.currentTime+X,te=t.createOscillator(),ve=t.createGain();te.frequency.setValueAtTime(W,ne),te.frequency.exponentialRampToValueAtTime($,ne+ie),ve.gain.setValueAtTime(0,ne),ve.gain.linearRampToValueAtTime(q,ne+.008),ve.gain.exponentialRampToValueAtTime(4e-4,ne+ie),te.connect(ve),L(ve,le),te.start(ne),te.stop(ne+ie+.02)}let G=(W,$,q,ie,X,le)=>{for(let ne=0;ne<W;ne++)F({f:fs(ie,X),q:2.2,v:q*fs(.35,1),up:.002,len:fs(.012,.035),at:Zs()**1.4*$,pan:le})},J={grass(W,$){Q({f:105,to:52,v:.16*W,len:.09,pan:$}),F({soft:1,type:"lowpass",f:700,to:240,v:.34*W,len:.11,pan:$}),F({f:fs(2100,3e3),to:1500,q:.6,v:.1*W,up:.03,len:.13,at:.02,pan:$})},dry(W,$){J.grass(W*.85,$),G(7,.11,.17*W,2600,5600,$)},water(W,$){F({f:900,to:420,q:.7,v:.34*W,up:.015,len:.24,pan:$}),F({f:3200,to:1800,q:.6,v:.1*W,up:.03,len:.2,pan:$});for(let q=0;q<3;q++){let ie=fs(420,900);Q({f:ie,to:ie*1.7,v:.05*W,len:.07,at:.06+Zs()*.18,pan:$})}},ice(W,$){F({soft:1,f:480,to:300,q:1,v:.7*W,up:.03,len:.17,pan:$}),G(16,.24,.36*W,1300,3400,$),F({f:3400,to:5200,q:1.4,v:.07*W,up:.06,len:.26,at:.04,pan:$})}},k={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-T>1500&&++E>2&&(t.close().catch(()=>{}),t=null),t||(O(),_=performance.now(),E=0),t.state==="running"&&(E=0),T=performance.now();let W=performance.now(),$=t.state==="running"&&W-p>800&&t.currentTime===y;W-p>800&&(p=W,y=t.currentTime),$&&t.suspend().catch(()=>{}),($||t.state!=="running")&&t.resume().catch(()=>{}),U(o.gain,oT,.8)},get fresh(){return performance.now()-_<1500},set(W){if(s=W,W)return k.wake();t&&(U(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(W){t&&(W?t.suspend().catch(()=>{}):k.wake())},frame(W,$,q){if(!t||!s||t.state!=="running")return;n?.step(),g+=W;let ie=$.x*.6,X=$.speed,le=.5+.3*Zr(g*.37)+.2*Zr(g*.83+1.3),ne=.5+.5*Zr(g*.61+2)*Zr(g*.23);if(U(l.gain,$.wind*(.12+.3*le*le)),U(u.frequency,210+260*le),U(f.gain,(q==="winter"?.012:.03)*$.wind*(.25+ne)),U(v.frequency,1700+1500*ne),U(h.gain,$.river*.25,.5),$.river&&(U(d.gain,.13+.07*Zr(g*1.9)*Zr(g*.7)),(x-=W)<0)){x=Zs()**2*.5;let ce=fs(380,1150);Q({f:ce,to:ce*fs(1.3,1.9),v:fs(.006,.026),len:fs(.04,.11),pan:fs(-.6,.6)})}let te=$.fire||0;if(U(S.gain,te*(.2+.06*Zr(g*5.3)*Zr(g*1.7)),.25),te>.02&&(w-=W)<0){w=Zs()**2*.55+.04;let ce=Zs()**3,Qe=$.fireX*.6;F({f:fs(1100,3600),q:1.6,v:te*(.1+.4*ce),up:.001,len:fs(.012,.04),pan:Qe}),ce>.35&&G(4,.12,te*.22,1800,5200,Qe)}let ve=$.kind==="ice";U(a.gain,ve?Hf(.075,X*.035)+($.spin?.05:0):0,.08),ve&&U(m.frequency,1900+620*X,.1);let fe=$.step();D!==q&&(D=q,A=fe),fe!==A&&(A=fe,(ve?$.push>.12:X>.2)&&J[$.kind](1.5*(ve?.5+.6*Hf(1,$.push):.5+.5*Hf(1,X/2.4)+Zs()*.12),ie))}};return k}var Hf,rT,Zs,Zr,$C,eR,fs,oT,Mv=vn(()=>{({min:Hf,max:rT,random:Zs,sin:Zr,exp:$C,PI:eR}=Math),fs=(i,e)=>i+(e-i)*Zs(),oT=.95});var Lv={};Vo(Lv,{makeCarol:()=>yT,notes:()=>_T});function xT({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],c=r.split("|").map(Rv),l=o.split(" ").map(h=>h.split("+").map(d=>AT[d])),u=0,f=s?Rv(s):[];for(let[h,d]of f)a.push([u,e+h,d,.74]),u+=d;return c.forEach((h,d)=>{let m=u+d*n,v=l[d],A=d===c.length-1,g=0;for(let[x,S]of h)a.push([m+g,e+x,S+(A&&g+S>=n-.5?1:0),g===0?.9:.74]),g+=S;for(let x=0;x<n;x++){let S=v[x]||v[0],w=x===0||v[x]&&v[x]!==v[x-1];A&&x&&!w||a.push(w?[m+x,e-24+S[0],n-x,.46]:[m+x,e-12+S[x%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:c,chords:l,meter:n,list:a.sort((h,d)=>h[0]-d[0]),beats:u+c.length*n+1}}function vT(){let i=[],e=0;for(let[t,n,s]of[[bv,Tv,0],[bv,Tv,1],[fT,mT,1]]){let r=e;t.forEach(([o,a],c)=>{let l=c===t.length-1;i.push([r,jr+o,a+(l?1:0),c&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let c=e+1+a*3,l=f=>Array.isArray(o[0])?o[f]:o,u=a===n.length-1;i.push([c,jr-24+l(0)[0],3,.5]),u?i.push([c+.5,jr-12+7,2,.2],[c+1,jr-12+12,2,.2]):(i.push([c+1,jr-12+l(1)[1],2,.24],[c+2,jr-12+l(2)[2],1.5,.24]),s&&i.push([c+.5,jr-12+l(0)[2],2,.15],[c+1.5,jr-12+l(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function yT(i,e){let t=Pv(),n=i.createGain();n.gain.value=uT,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let h=0;h<2;h++){let d=o.getChannelData(h),m=0;for(let v=0;v<r;v++)m+=(Pm()*2-1-m)*.35,d[v]=m*Bv(1-v/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let c=(h,d,m,v)=>{let A=hT(d),g=lT(1,(d-50)/36),x=1.1+1.5*(1-g)+.35*m,S=i.createGain();S.connect(n),S.connect(a);for(let[w,D,_]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-g),.34],[5.42,.05,.09]]){if(A*w>9e3)continue;let p=i.createOscillator(),y=i.createGain();p.frequency.value=A*w,y.gain.setValueAtTime(0,h),y.gain.linearRampToValueAtTime(v*D*.2,h+.004),y.gain.exponentialRampToValueAtTime(8e-5,h+x*_),p.connect(y),y.connect(S),p.start(h),p.stop(h+x*_+.02),w===1&&(p.onended=()=>S.disconnect())}},l=null,u=0,f=0;return{step(){let h=i.currentTime;for(l==null&&(l=h+1.6);;){let{list:d,beats:m,beat:v}=t[u];if(f>=d.length){f=0,l+=m*v+cT,u=(u+1)%t.length;continue}let[A,g,x,S]=d[f],w=A>m-7?(A-m+7)**2*.012:0,D=l+(A+w)*v;if(D>h+.35)return;f++,D>h-.25&&c(Math.max(h,D)+Pm()*.008,g,x,S*(.93+.1*Pm()))}}}}var lT,Pm,Bv,cT,uT,hT,jr,bv,fT,Ui,dT,pT,Ya,Fc,Iv,Tv,mT,AT,Lm,Dv,Cv,gT,Rv,Pv,_T,Fv=vn(()=>{({min:lT,random:Pm,pow:Bv}=Math),cT=5,uT=.9,hT=i=>440*Bv(2,(i-69)/12),jr=74,bv=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],fT=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Ui=[0,4,7],dT=[2,5,9],pT=[4,7,11],Ya=[5,9,12],Fc=[7,11,14],Iv=[9,12,16],Tv=[Ui,Ui,Ya,Ui,Ya,[Ui,Ya,Fc],[Ui,Ui,Fc],Ui],mT=[Ui,pT,Ya,Ui,Iv,[Ui,Ya,Fc],[Ui,Ui,Fc],Ui],AT={I:Ui,ii:dT,II:[2,6,9],IV:Ya,V:Fc,vi:Iv},Lm="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",Dv="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",Cv="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",gT=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${Cv} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${Cv} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${Lm} -5:.5 | ${Lm} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${Lm}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${Dv} | ${Dv} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],Rv=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));Pv=()=>[vT(),...gT.map(xT)];_T=Pv});si();var lc="https://vgkmoxogtehhzrncoaej.supabase.co",cc="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var Lp=3e4,vM=6e4,Ra=!!(lc&&cc),vo=null,Fp=()=>{if(vo)return vo;try{vo=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(vo||"")){vo=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",vo)}catch{}}return vo};async function ff(i,e){let t=await fetch(`${lc}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:cc,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var yM=i=>ff("winter_read",{p_path:i}),N0=i=>ff("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:Fp()}),O0=i=>ff("winter_remove",{p_id:i,p_device:Fp()}),Up=(i=null,e=null)=>ff("winter_admin",{p_pass:i,p_ticket:e,p_device:Fp()});function z0(i,e,t){let n=!0,s=0,r=!1,o="",a=Lp,c=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await yM(i),f=JSON.stringify(u);a=f===o?Math.min(vM,a*1.4):Lp,n&&f!==o&&(e(u),o=f)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(c,a))}},l=()=>{document.hidden||(a=Lp,c())};return document.addEventListener("visibilitychange",l),c(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",l)}}function k0(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}Df();Ua();var{PI:Ax,cos:Bf,exp:gx,hypot:So,max:eb,min:Cf,random:Na,sin:If,atan2:nm}=Math,Rf=i=>nm(If(i),Bf(i)),tb=1.7,nb=2.85,ib=220,xx=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),vx=i=>{let e=Ss.find(n=>n[0]===i),t=n=>So(...xx(n[1]).map((s,r)=>s-xx(e[1])[r]));return Ss.reduce((n,s)=>t(s)>t(n)?s:n)[0]};function im({id:i,look:e,home:t,walk:n=tb,world:s}){let{guests:r,free:o,here:a}=s,{hear:c}=r,l={x:0,z:0,a:0,vx:0,vz:0,f:0,d:void 0},u=null,f=1,h=null,d=0,m=0,v=0,A=0,g=(w,D,_)=>{for(let p=0;p<60;p++){let y=Na()*Ax*2,T=D+Na()*(_-D),E=[w.x+If(y)*T,w.z+Bf(y)*T];if(o([l.x,l.z],E))return E}return null};function x(w){if(t){[l.x,l.z]=t;return}for(let D=0;D<80;D++){let _=Na()*Ax*2,p=[w.x+If(_)*2.2,w.z+Bf(_)*2.2];if(o([w.x,w.z],p)){[l.x,l.z]=p;break}}!l.x&&!l.z&&(l.x=w.x+1,l.z=w.z)}function S(w){if(t){let y=g({x:t[0],z:t[1]},0,t[2]);y&&So(y[0]-w.x,y[1]-w.z)>1.3&&(u=y);return}let D=w.x-l.x,_=w.z-l.z,p=So(D,_)||1;if(++m%3===0&&p>1.4)for(let y of[1.6,.8,0]){let T=[w.x+D/p*y,w.z+_/p*y];if(o([l.x,l.z],T)){u=T;return}}u=g(w,1.2,3.2)}return{id:i,bump(){d=nb,u=null,f=1.5+Na()*1.5;let w=r.all.find(D=>D.id===i)?.dir??0;l.d=w,l.f=3,l.vx=If(w)*1.24,l.vz=Bf(w)*1.24,A=0},greet(w){d>0||(u=null,f=6,h=nm(w.x-l.x,w.z-l.z),l.f=5,setTimeout(()=>{l.f===5&&(l.f=0)},700),A=0)},tick(){let w=performance.now(),D=Cf(.1,(w-v)/1e3),_=a();v||(v=w,x(_)),v=w;let p=0,y=0;if(d>0){d-=D;let O=gx(-D*3.4);p=l.vx*O,y=l.vz*O,d<=0&&(l.f=0,l.d=void 0)}else{if(!u&&(f-=D)<0&&(h=null,S(_),f=t?3+Na()*6:1+Na()*2.5),u){let F=u[0]-l.x,L=u[1]-l.z,Q=So(F,L);if(Q<.12)u=null;else{let G=Cf(n,.25+Q*1.6);p=F/Q*G,y=L/Q*G}}let O=1-gx(-D*6);p=l.vx+(p-l.vx)*O,y=l.vz+(y-l.vz)*O}let T=l.x+p*D,E=l.z+y*D,C=T-_.x,M=E-_.z,R=So(C,M);if(R<Mi){let O=r.all.find(F=>F.id===i);if(_.f||!O||!r.ready(O)){let F=Mi/eb(R,.01);T=_.x+C*F,E=_.z+M*F,u&&So(T-l.x,E-l.z)<.3*D&&(u=null)}}!o([l.x,l.z],[T,E])&&o([l.x,l.z],[l.x,l.z])&&(T=l.x,E=l.z,p=y=0,u=null),l.x=T,l.z=E,l.vx=p,l.vz=y;let U=So(p,y);d<=0&&U>.1?l.a=Rf(l.a+Rf(nm(p,y)-l.a)*Cf(1,D*7)):d<=0&&h!=null&&(l.a=Rf(l.a+Rf(h-l.a)*Cf(1,D*5))),w-A>(U>.05||l.f||h!=null||!A?ib:1500)&&(A=w,c({id:i,look:e,t:w/1e3,x:l.x,z:l.z,a:l.a,vx:U>.05?p:0,vz:U>.05?y:0,f:l.f,d:l.d}))}}}Df();Ua();var oC=Tf+1,sb=2,yx=3e4,rb=7e4,ob=6e5,_x=3e5,ab=(i,e)=>e<5?Math.max(220,i*i*25):Math.max(400,i*i*30)*(e>16?3:1),lb=new Set(Ss.map(i=>i[0])),Mo=(i,e)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=e,bo=(i,e)=>+i.toFixed(e);function wx({look:i,state:e,hear:t,leave:n,clear:s,bumped:r,field:o,nearest:a}){let c=[...crypto.getRandomValues(new Uint8Array(4))].map(k=>k.toString(16).padStart(2,"0")).join(""),l=new Map,u="everyone",f=0,h=null,d=!1,m=0,v=0,A=0,g=0,x=0,S=0,w=0,D=null,_=performance.now(),p=!1,y=!0,T=0,E=!1,C=!1,M=()=>`realtime:winter-walk-${u}-${f}`,R=(k,W,$=M())=>{h?.readyState===1&&h.send(JSON.stringify({topic:$,event:k,payload:W,ref:String(++m),join_ref:"1"}))};function U(k){let W=e();!W||!d||(D=W,w=performance.now(),R("broadcast",{type:"broadcast",event:"p",payload:{i:c,l:i,t:bo(w/1e3,2),x:bo(W.x,2),z:bo(W.z,2),a:bo(W.a,2),u:bo(W.vx,2),w:bo(W.vz,2),f:W.f,...W.f===3&&W.d!=null&&{d:bo(W.d,2)},...k}}))}function O(k){if(!k||typeof k!="object"||typeof k.i!="string"||!/^[a-f0-9]{8}$/.test(k.i)||k.i===c)return;if(k.q===1){E&&(C=!0);return}if(k.b===1){l.delete(k.i)&&n(k.i);return}if(!lb.has(k.l)||!Mo(k.t,1e8)||!Mo(k.x,o.x+.5)||!Mo(k.z,o.z+.5)||!Mo(k.a,7)||!Mo(k.u,12)||!Mo(k.w,12)||![0,1,2,3,4,5].includes(k.f)||k.d!==void 0&&!Mo(k.d,3.2))return;let W=performance.now(),$=l.get(k.i);if(!$&&l.size>=Tf){k.h===1&&c<[...l.keys()].sort()[0]&&W-T>1e3&&(T=W,R("broadcast",{type:"broadcast",event:"p",payload:{i:c,q:1}}));return}if($){if($.room=Math.min(6,$.room+(W-$.at)/180)-1,$.room<0){$.room=0;return}$.at=W}else l.set(k.i,{at:W,room:5});t({id:k.i,look:k.l,t:k.t,x:k.x,z:k.z,a:k.a,vx:k.u,vz:k.w,f:k.f,d:k.d}),k.f===3&&k.o===c&&r(k.i,k.d,k.i<c),k.h===1&&!S&&(S=setTimeout(()=>{S=0,U()},100+Math.random()*500))}function F(){for(let k of l.keys())n(k);l.clear(),s()}function L(k){clearTimeout(A),clearInterval(g),clearTimeout(x),clearTimeout(S),S=0;let W=h;if(h=null,W){if(W.onclose=W.onmessage=W.onerror=W.onopen=null,d&&!k&&W.readyState===1)try{W.send(JSON.stringify({topic:M(),event:"broadcast",payload:{type:"broadcast",event:"p",payload:{i:c,b:1}},ref:String(++m),join_ref:"1"}))}catch{}try{W.close()}catch{}}d=!1,F()}function Q(k){L(!0),!(p||!y)&&(A=setTimeout(G,k??Math.min(_x,2e3*2**v++)*(.7+Math.random()*.6)))}function G(){if(h||p||!y||document.hidden)return;try{h=new WebSocket(`${lc.replace("http","ws")}/realtime/v1/websocket?apikey=${cc}&vsn=1.0.0`)}catch{return Q()}x=setTimeout(Q,12e3);let k=!0;h.onopen=()=>R("phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}}),h.onclose=h.onerror=()=>Q(),h.onmessage=W=>{if(k=!0,typeof W.data!="string"||W.data.length>1e3)return;let $;try{$=JSON.parse(W.data)}catch{return}if($?.topic===M())if($.event==="broadcast")d&&$.payload?.event==="p"&&O($.payload.payload);else if($.event==="phx_reply"&&!d&&$.ref==="1"){if($.payload?.status!=="ok")return Q();clearTimeout(x),d=E=!0,C=!1,U({h:1}),x=setTimeout(()=>{v=0,E=!1,C&&(f+1<sb?(f++,Q(100)):(f=0,Q(_x)))},1800)}else($.event==="phx_error"||$.event==="phx_close")&&Q()},m=0,g=setInterval(()=>{if(!k)return Q();k=!1,R("heartbeat",{},"phoenix")},25e3)}let J=()=>{_=performance.now(),y||(y=!0,G())};for(let k of["pointerdown","keydown"])addEventListener(k,J,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?L():(v=0,G())}),addEventListener("pagehide",()=>L()),addEventListener("pageshow",k=>{k.persisted&&G()}),G(),{id:c,move(k){k!==u&&(L(),u=k,f=0,v=0,G())},bump(k){l.has(k)&&U({o:k})},stop(){p=!0,L()},tick(){if(!d)return;let k=performance.now();for(let[le,ne]of l)k-ne.at>rb&&(l.delete(le),n(le));if(k-_>ob){y=!1,L();return}let W=e();if(!W||!D||!l.size&&k-w<yx)return;let $=Math.hypot(W.vx,W.vz)>.12,q=Math.hypot(D.vx,D.vz)>.12,ie=ab(l.size+1,a?.()??9),X=$&&q&&Math.abs(Math.atan2(W.vx*D.vz-W.vz*D.vx,W.vx*D.vx+W.vz*D.vz))>.5;(k-w>($?ie:yx)||k-w>ie*.45&&($!==q||X||W.f!==D.f))&&U()}}}Ua();var ET=location.origin+location.pathname,Hv="hello",js="everyone",Gv=40,Vf=200,Ve=i=>document.getElementById(i),Bn=Ve("view"),qm=Ve("lamps"),$r={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Vv=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},Qv={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},Yf=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,Vf),Uv=0,gi=i=>{let e=Ve("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Uv),Uv=setTimeout(()=>e.classList.remove("show"),2600)},Wv=i=>kc.has(i.id)?"익명 (나)":"익명",Xv={lamp:"등불",gift:"선물 상자"},ST=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,$a=i=>{el();let e=Ve(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},el=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&el()}));addEventListener("keydown",i=>{i.key==="Escape"&&(el(),$s(),tA())});var qn=null,Fm=!0,Sn={id:js,name:""},Qf=!1,ui=[],kc=new Set($r.get("mine",[])),km=()=>$r.get("myPath",null),Km=()=>$r.get("local",[]),Po=null,In=null,Lo=new Map;function qf(){let i=Sn.id!==js;Ve("title").hidden=!i,document.body.classList.toggle("named",i),Ve("name").textContent=i?Sn.name+"의 겨울 길":"";let e=ui.length;Ve("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=Ve("ask"),n=Sn.id===js?Qf:km()?.id!==Sn.id;t.classList.toggle("show",n&&!ui.some(s=>kc.has(s.id))),Ve("askText").textContent=Sn.id===js?"친구가 소원을 남겨 달래요.":(Sn.name==="친구"?"친구가":Sn.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function Jm(){let i=new Set(ui.slice(-Gv).map(e=>e.id));for(let[e,t]of Lo)i.has(e)||(t.remove(),Lo.delete(e));for(let e of ui){if(!i.has(e.id)||Lo.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(Xv[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),Yv(e)}),qm.append(t),Lo.set(e.id,t)}qf(),Zm(),Wf()}function Zm(){qn?.world?.()?.show(ui.slice(-Gv))}var rn=new H;function Wf(){let i=qn?.world?.();if(!i)return;GT(i),HT(i);let e=i.camera,t=Bn.clientWidth,n=Bn.clientHeight;for(let s of i.wishes){let r=Lo.get(s.id);if(!r)continue;rn.set(s.x,s.y+.24+s.up,s.z).project(e);let o=rn.z>1||Math.abs(rn.x)>1.05||Math.abs(rn.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(rn.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));rn.set(s.x,s.y+.24+s.up,s.z).project(e);let c=`translate(${((rn.x+1)/2*t).toFixed(1)}px,${((1-rn.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==c&&(r.style.transform=r.at=c)}}function Yv(i){Ve("cardWho").textContent=Wv(i),Ve("cardText").textContent=i.text,Ve("cardWhen").textContent=Vv(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),Xf=i,Hc=0,jv(),Ve("card").classList.add("show"),qn?.world?.()?.mark(i.id)}var $s=()=>Ve("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||$s()},!0);var qv,MT=new Promise(i=>{qv=i}),Um=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),bT=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function Nm(i){i&&(i.shut=!0,await Promise.all([Um(MT,2500),Um(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),Um(bT(12),3e3)]),i.shut=!1),self.lift?.()}var Om=null,Ja=[];function TT(){Om?.(),Om=null,ui=[];for(let n of Lo.values())n.remove();Lo.clear();let i=n=>{Ja=Ja.filter(r=>performance.now()-r.since<15e3);let s=[...Km(),...Ja].filter(r=>r.path===Sn.id);ui=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),Jm(),qv()};if(!Ra){i([]);return}Ve("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:Sn.id,text:Yf(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;Om=z0(Sn.id,n=>{t=!0,n.name&&(Sn.name=n.name),i(e(n.wishes))},()=>{t||(i([]),Ve("tally").textContent="불빛을 아직 불러오지 못했어요")})}function Kv(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:js;if(Qf=i===Hv,Sn={id:e,name:""},e!==js){let t=km()?.id===e?km().name:null;Sn.name=t||"친구"}qf(),TT(),Ka?.move(Sn.id)}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?e1(i):Kv(i)});var ni=Ve("wishText");ni.maxLength=Vf;var jm=()=>{Ve("wishCount").textContent=ni.value.length+" / "+Vf,Ve("wishCount").classList.toggle("near",ni.value.length>=Vf-20),Ve("send").setAttribute("aria-disabled",!Yf(ni.value))};ni.addEventListener("input",jm);var qa=window.visualViewport,$m=()=>{if(!qa||qa.scale>1.01)return;let i=Ve("write").style;i.setProperty("--top",qa.offsetTop+"px"),i.setProperty("--tall",qa.height+"px"),i.setProperty("--full",innerHeight+"px")};qa?.addEventListener("resize",$m);qa?.addEventListener("scroll",$m);Ve("leave").addEventListener("click",()=>{$s(),Ve("writeSub").textContent=Ra?Sn.id===js?"이름 없이 남아요.":(Sn.name==="친구"?"친구의":Sn.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",Ve("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",jm(),$m(),$a("write"),Ra||gi("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>ni.focus({preventScroll:!0}),300)});Ve("askGo").addEventListener("click",()=>Ve("leave").click());var Jv=()=>{Qf&&(Qf=!1,qf())};Ve("leave").addEventListener("click",Jv);Bn.addEventListener("pointerdown",Jv);var Di=null;function ja(){let i=Yf(ni.value);!i||!Ve("write").classList.contains("show")||(qn?.world?.()?.take(),Di={text:i,kind:Math.random()<.5?"lamp":"gift"},el(),ni.blur(),Ve("hint").classList.add("show"),Ve("bar").style.visibility="hidden")}var DT=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),Hm=!1,Zv=0,eA="";ni.addEventListener("keydown",i=>{eA=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),ja()):DT(ni.value.slice(0,ni.selectionEnd))&&(i.isComposing?Hm=!0:setTimeout(ja)))});ni.addEventListener("compositionend",()=>{Hm&&setTimeout(ja),Hm=!1});ni.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(ja))});addEventListener("pointerdown",()=>{Zv=performance.now(),eA=""},!0);ni.addEventListener("blur",()=>{performance.now()-Zv>600&&eA!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&ja()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,c=e()*6,l=0;return Array.from({length:r},(u,f)=>(l=e()<.05?1.6+e()*1.8:l*.45,[f/r*100,1.7+.8*Math.sin(f*o+a)+.5*Math.sin(f*o*2.7+c)+e()*1.1+l,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([c,l,u])=>{let f=(l+u*r).toFixed(2)+"px",h=`calc(100% - ${f})`,d=c.toFixed(2)+"%",m=(100-c).toFixed(2)+"%";return[`${d} ${f}`,`${h} ${d}`,`${m} ${h}`,`${f} ${m}`][a]}).join()).join()+")";Ve("paper").style.setProperty("--torn",s(0)),Ve("paper").style.setProperty("--face",s(1))}Ve("send").addEventListener("mousedown",i=>i.preventDefault());Ve("send").addEventListener("click",()=>Yf(ni.value)?ja():ni.focus({preventScroll:!0}));Ve("write").firstElementChild.addEventListener("click",i=>{i.target!==ni&&i.target!==Ve("send")&&ni.focus({preventScroll:!0})});function tA(){Di&&qn?.world?.()?.cancel(),Di=null,Ve("hint").classList.remove("show"),Ve("bar").style.visibility=""}Ve("unhint").addEventListener("click",tA);function CT(i){if(!Di)return;let e=qn?.world?.();if(!e)return;Di.at=performance.now(),Ve("hint").classList.remove("show");let t=Bn.getBoundingClientRect(),n=new fo;n.setFromCamera(new xe((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Di.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function RT(){if(!Di?.at)return;let i=qn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Di.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Di.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Di.tapped[1]))],r={path:Sn.id,text:Di.text,kind:Di.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};tA(),BT(r)}async function BT(i){let e=null,t="";if(Ra)try{e=await N0(i)}catch(s){t=Qv[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){qn?.world?.()?.undo(),Zm(),gi(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};kc.add(n.id),$r.set("mine",[...kc].slice(-200)),ni.value="",jm(),e||$r.set("local",[...Km(),n].slice(-60)),e&&Ja.push({...n,since:performance.now()}),n.path===Sn.id&&!ui.some(s=>s.id===n.id)&&(ui.push(n),Jm()),gi(e?(Xv[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),qf()}var Xf=null,Hc=0,Gm=!1;function jv(){Ve("cardDo").hidden=!Gm&&(Xf.local||kc.has(Xf.id)),Ve("cardDo").textContent=Gm?Hc?"정말 지우기":"지우기":Hc?"신고 보내기":"신고"}Ve("cardDo").addEventListener("click",async()=>{let i=Xf;if(!i)return;if(!Hc){Hc=1,jv();return}$s();let e="removed";if(!i.local)try{e=await O0(i.id)}catch(t){gi(Qv[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){gi("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&$r.set("local",Km().filter(t=>t.id!==i.id)),Ja=Ja.filter(t=>t.id!==i.id),ui=ui.filter(t=>t.id!==i.id),Jm(),gi("지웠어요")});var Za=null,$v=i=>{Gm=i,$r.set("admin",i)};$r.get("admin",!1)&&Ra&&Up().then(i=>$v(i==="ok")).catch(()=>{});function e1(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(Za=e[1]||null,history.replaceState(null,"",location.pathname+location.search),Ve("adminSub").textContent=Za?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",Ve("adminPass").autocomplete=Za?"new-password":"current-password",Ve("adminPass").value="",$a("admin"))}Ve("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=Ve("adminPass").value,t=Ve("adminGo");if(e.length<8){gi("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{await Up(e,Za)==="ok"?($v(!0),Za=null,Ve("adminPass").value="",Ve("adminPass").blur(),el(),gi("이제 이 기기에서 소원을 지울 수 있어요")):gi(Za?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){gi(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var Vm=null,yr=null,Nv=parseFloat(new URLSearchParams(location.search).get("hour")),zm=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function nA(i,e=!1){if(i===yr&&i==null)return;yr=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;Vm?.holdHour(i,e||t),t&&qn?.world?.()?.draw(.03),t1()}function t1(){let i=new Date,e=yr??i.getHours()+i.getMinutes()/60;Ve("timeNow").textContent=yr==null?`실제 시간 ${zm(e)}`:zm(e),Ve("timeBar").value=e,Ve("timeBar").setAttribute("aria-valuetext",zm(e)),Ve("timeBtn").classList.toggle("set",yr!=null);for(let t of Ve("times").children)t.setAttribute("aria-pressed",String(t.value===""?yr==null:yr===+t.value))}Ve("timeBtn").addEventListener("click",()=>{$s(),$a("time"),t1()});Ve("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&nA(e.value===""?null:+e.value)});Ve("timeBar").addEventListener("input",i=>nA(+i.target.value,!0));isFinite(Nv)&&nA(Nv,!0);Ve("seeBtn").addEventListener("click",()=>{$s();let i=Ve("seeList");if(i.textContent="",Ve("seeH").textContent=Sn.id===js?"남겨진 소원":Sn.name+"님의 길에 남겨진 소원",Ve("seeSub").textContent=(ui.length?`불빛 ${ui.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!ui.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(Ve("tally").textContent)?Ve("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...ui].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=ST(e.kind),s.textContent=e.text,r.textContent=Wv(e)+" · "+Vv(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{el(),Yv(e)})}$a("see")});var Qm=ET+"#"+Hv,n1="겨울 들판에 소원 하나 남겨 줘";Ve("askBtn").addEventListener("click",async()=>{if($s(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:n1,url:Qm});return}catch(i){if(i?.name==="AbortError")return}Ve("linkText").value=Qm,$a("share")});Ve("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n1+`
`+Qm),gi("메시지와 링크를 복사했어요")}catch{let i=Ve("linkText");i.focus(),i.select(),gi("링크를 길게 눌러 복사해 주세요")}});var zc=null,Nc="";async function IT(){let i=qn?.world?.();if(!i){gi("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(s=>t.drawImage(s,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(Sn.id===js?"두고 가는 저녁":Ve("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(ui.length?`불빛 ${ui.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",Sn.id!==js&&t.fillText("두고 가는 저녁",540,1830),zc=await new Promise(s=>e.toBlob(s,"image/png")),Nc&&URL.revokeObjectURL(Nc),Nc=zc?URL.createObjectURL(zc):e.toDataURL("image/png"),Ve("shotImg").src=Nc,Ve("shotSub").textContent="1080 × 1920 크기예요. 미리보기를 길게 눌러도 저장할 수 있어요.",$a("shot")}Ve("shotBtn").addEventListener("click",()=>{$s(),IT().catch(i=>{console.error(i),gi("장면을 담지 못했어요")})});Ve("saveShot").addEventListener("click",async()=>{if(!zc)return;let i="두고가는저녁_겨울길.png",e=new File([zc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=Nc,t.download=i,t.click()});var Ov="",PT=i=>{let e=i.glass.toFixed(2);e!==Ov&&document.documentElement.style.setProperty("--glass",Ov=e)},LT=k0(),FT=new URLSearchParams(location.search).get("together")!=="0",Ka=null,UT=[.7,.8,.9],NT="explorer",zv=new URLSearchParams(location.search).get("friend")==="1",Oc=null;function OT(i){let e=matchMedia("(prefers-reduced-motion: reduce)").matches;if(i&&!Po){Po=im({id:"dailywook",look:NT,home:UT,walk:.95,world:i}),Po.tick();let n=i.guests.all.find(s=>s.npc);e&&n&&(n.show=1),In=document.createElement("button"),In.id="plate",In.type="button",In.innerHTML='<b aria-live="polite">dailywook</b>',In.addEventListener("click",i1),qm.append(In),i.onBump=s=>{s===Po.id?Po.bump():s===Oc?.id?Oc.bump():Ka?.bump(s)}}if(zv&&i&&!Oc&&(Oc=im({id:"f0000001",look:vx(Ac()[0]),world:i})),zv||!FT||Ka||!i||e)return;i.scatter();let t=i.guests;Ka=wx({look:Ac()[0],field:i.field,hear:t.hear,leave:t.leave,clear:t.clear,bumped:i.bumped,state:()=>{let n=i.here();return n.vx*=1.2,n.vz*=1.2,n},nearest:()=>t.nearest(i.here())}),Ka.move(Sn.id)}var zT=["Merry Christmas!","Happy New Year!","You did great this year.","Thank you for this year.","Be happy, always.","May your new year be warm.","Good things are coming.","See you next year!"],Uc=[],kv="",Wm=0;function i1(){In&&($s(),Uc.length||(Uc=zT.map(i=>[Math.random(),i]).sort((i,e)=>i[0]-e[0]).map(i=>i[1]),Uc.at(-1)===kv&&Uc.reverse()),!In.sore&&(Xm(kv=Uc.pop()),clearTimeout(Wm),Wm=setTimeout(()=>Xm("dailywook"),5500),Po.greet(qn.world().camera.position)))}function Xm(i){let e=In.firstChild;e.textContent=i,In.classList.toggle("says",i!=="dailywook"),e.style.animation="none",e.offsetWidth,e.style.animation="",In.wide=In.offsetWidth,Wf()}function kT(i,e){let t=e?.guests.all.find(d=>d.npc);if(!t)return!1;let n=Bn.getBoundingClientRect(),s=i.clientX-n.left,r=i.clientY-n.top,o=()=>(rn.project(e.camera),[(rn.x+1)/2*n.width,(1-rn.y)/2*n.height]);rn.set(t.x,t.y,t.z);let a=o();e.guests.above(t,rn);let c=o(),l=c[0]-a[0],u=c[1]-a[1],f=l*l+u*u||1,h=Math.max(0,Math.min(1,((s-a[0])*l+(r-a[1])*u)/f));return Math.hypot(a[0]+l*h-s,a[1]+u*h-r)<Math.max(20,Math.sqrt(f)*.24)}var Ym=i=>i.fall>.3&&i.fall<2.3,Gf=new Map;function HT(i){for(let e of[i.me,...i.guests.all])if(!e.npc&&Ym(e)&&!Gf.has(e)){let t=document.createElement("p");t.className="ouch",t.setAttribute("aria-hidden","true"),t.innerHTML="<b>아야!</b>",qm.append(t),Gf.set(e,t)}for(let[e,t]of Gf){if(!Ym(e)||e.leaving){t.remove(),Gf.delete(e);continue}e===i.me?i.crown(rn):i.guests.above(e,rn),rn.project(i.camera),t.hidden=rn.z>1||Math.abs(rn.x)>1.1||Math.abs(rn.y)>1.1,t.style.transform=`translate(${((rn.x+1)/2*Bn.clientWidth).toFixed(1)}px,${((1-rn.y)/2*Bn.clientHeight).toFixed(1)}px) translate(-50%,-100%) rotate(${e===i.me?3:-3}deg)`}}function GT(i){let e=i.guests.all.find(h=>h.npc);if(!In||!e)return;let t=Ym(e);t!==In.sore&&(In.sore=t,clearTimeout(Wm),Xm(t?"아야!":"dailywook"));let n=i.camera,s=Bn.clientWidth,r=Bn.clientHeight;i.guests.above(e,rn);let o=n.position.distanceTo(rn);rn.project(n);let a=rn.z>1||Math.abs(rn.x)>1.2||Math.abs(rn.y)>1.2;if(In.hidden!==a&&(In.hidden=a),a)return;let c=Math.min(1.4,.85+r/(2*o*Math.tan(n.fov*Math.PI/360))/250),l=(In.wide||0)*c/2+8,u=(rn.x+1)/2*s;In.classList.contains("says")&&Math.abs(rn.x)<1.05&&(u=Math.max(l,Math.min(s-l,u)));let f=`translate(${u.toFixed(1)}px,${((1-rn.y)/2*r).toFixed(1)}px) translate(-50%,-100%) rotate(-2deg) scale(${c.toFixed(2)})`;In.at!==f&&(In.style.transform=In.at=f)}var VT=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=Ve("leave").getBoundingClientRect(),o=Bn.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),c=document.documentElement,l=c.classList.contains("band")?.6:0,u=l?c.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],f=0;for(let h=0;h<64;h+=4){let d=m=>i((a[h+m]*(1-l)+(u[m]||0)*l)*.7+76.5);f+=(.2126*d(0)+.7152*d(1)+.0722*d(2))/16}Ve("leave").classList.toggle("day",f>(Ve("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(Ev(),wv)),Promise.resolve().then(()=>(Mv(),Sv)),Promise.resolve().then(()=>(Fv(),Lv)),Promise.resolve().then(()=>(Ia(),Q0))]),s=e(t);Vm=n,yr!=null&&Vm.holdHour(yr,!0),qn=i(Bn,{seasons:["winter"],first:"winter",onFrame:(x,S,w,D)=>{Fm=!0,s?.frame(x,S.ear,w),PT(D),LT.frame(D.hour),Ka?.tick(),Oc?.tick(),Po?.tick(),VT(qn?.world?.())},onReady:x=>{if(x){Bn.remove(),Nm();return}Bn.classList.add("on"),OT(qn.world()),Zm(),Wf(),Nm(qn.world())}});let r=Ve("sound");if(!s)r.remove();else{let x=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}x();for(let S of["touchend","pointerup","click","keydown"])addEventListener(S,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),x();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}gi(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&gi(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,c=0,l=null,u=0,f=0,h=()=>qn.world?.()?.cam,d=(x,S,w=0)=>qn.look(w-x*.0062,S*.005,1);for(let x of[Bn,Ve("lamps")])x.addEventListener("pointerdown",S=>{if(o.set(S.pointerId,[S.clientX,S.clientY]),x===Bn)try{Bn.setPointerCapture(S.pointerId)}catch{}o.size===1?(a=[S.clientX,S.clientY],c=0,u=performance.now()):(c=2,l=null)});addEventListener("pointermove",x=>{let S=o.get(x.pointerId);if(!S)return;let w=[x.clientX,x.clientY],D=h();if(o.set(x.pointerId,w),!D)return;if(o.size>=2){let[T,E]=[...o.values()],C=(T[0]+E[0])/2,M=(T[1]+E[1])/2,R=Math.max(1,Math.hypot(T[0]-E[0],T[1]-E[1])),U=Math.atan2(E[1]-T[1],E[0]-T[0]);if(!l){l={x:C,y:M,gap:R,lean:U,x0:C,y0:M,gap0:R,spun:0,turning:!1,pinching:!1};return}let O=Math.atan2(Math.sin(U-l.lean),Math.cos(U-l.lean));l.spun+=O,!l.turning&&(Math.hypot(C-l.x0,M-l.y0)>12||Math.abs(l.spun)>.14)?l.turning=!0:l.turning&&d(C-l.x,M-l.y,O),!l.pinching&&Math.abs(Math.log(R/l.gap0))>.09?l.pinching=!0:l.pinching&&D.zoom(R/l.gap,C,M),Object.assign(l,{x:C,y:M,gap:R,lean:U});return}if(c===2)return;let _=!c;if(_&&Math.hypot(w[0]-a[0],w[1]-a[1])<=6)return;c=1;let[p,y]=_?[w[0]-a[0],w[1]-a[1]]:[w[0]-S[0],w[1]-S[1]];x.buttons&2?d(p,y):D.pan(p,y)});let m=x=>{o.has(x.pointerId)&&(f=performance.now(),o.delete(x.pointerId),o.size<2&&(l=null),!o.size&&c&&(c=performance.now()))};addEventListener("pointerup",m),addEventListener("pointercancel",m),Bn.addEventListener("contextmenu",x=>x.preventDefault()),Bn.addEventListener("wheel",x=>{x.preventDefault(),h()?.zoom(Math.exp(-x.deltaY*(x.ctrlKey?.01:.0015)),x.clientX,x.clientY)},{passive:!1});let v=()=>c>2&&performance.now()-c<400;Ve("lamps").addEventListener("click",x=>{v()&&(x.stopPropagation(),x.preventDefault())},!0),Bn.addEventListener("click",x=>{if(v()||f-u>450&&x.pointerType!=="mouse")return;$s();let S=qn.world?.();if(!Di&&kT(x,S)){i1();return}S&&(S.drop=Di?Di.kind:!1),CT(x),qn.tap(x)}),Bn.addEventListener("keydown",x=>qn.key(x)),Bn.addEventListener("webglcontextlost",()=>{let x=()=>{if(!(document.hidden||self.writing())){clearInterval(S);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},S=setInterval(x,1e3)});let A=matchMedia("(prefers-reduced-motion: reduce)"),g=()=>{requestAnimationFrame(g),!(!Fm&&!A.matches)&&(Fm=!1,Wf(),RT())};requestAnimationFrame(g)}catch(i){console.error(i),Bn.remove(),Nm()}})();Kv(location.hash.slice(1));e1(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
