var Jv=Object.defineProperty;var _n=(i,e)=>()=>(i&&(e=i(i=0)),e);var ko=(i,e)=>{for(var t in e)Jv(i,t,{get:e[t],enumerable:!0})};function Zv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bg(){let i=bl("canvas");return i.style.display="block",i}function Tl(...i){let e="THREE."+i.shift();la?la("log",e,...i):console.log(e,...i)}function Ig(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function At(...i){i=Ig(i);let e="THREE."+i.shift();if(la)la("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Ig(i);let e="THREE."+i.shift();if(la)la("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ds(...i){let e=i.join(" ");e in hA||(hA[e]=!0,At(...i))}function Pg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function e1(i,e){return(i%e+e)%e}function jf(i,e,t){return(1-t)*i+t*e}function Jh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ug(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function t1(){let i={enabled:!0,workingColorSpace:Sl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hr?Ml:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sl]:{primaries:e,whitePoint:n,transfer:Ml,toXYZ:dA,fromXYZ:pA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:dA,fromXYZ:pA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),i}function rr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function td(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}function od(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function pd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ro.fromArray(i,r);let a=s.x*Math.abs(ro.x)+s.y*Math.abs(ro.y)+s.z*Math.abs(ro.z),c=e.dot(ro),l=t.dot(ro),u=n.dot(ro);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function EA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function iu(i,e,t,n,s,r){ea.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(pl.x=r*ea.x-s*ea.y,pl.y=s*ea.x+r*ea.y):pl.copy(ea),i.copy(e),i.x+=pl.x,i.y+=pl.y,i.applyMatrix4(Og)}function x1(i,e,t,n,s,r,o,a){let c;if(e.side===_i?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===zr,a),c===null)return null;pu.copy(a),pu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pu);return l<t.near||l>t.far?null:{distance:l,point:pu.clone(),object:i}}function mu(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,au),i.getVertexAttribute("position",c,lu),i.getVertexAttribute("position",l,cu);let u=x1(i,e,t,n,au,lu,cu,BA);if(u){let f=new k;fa.getBarycoord(BA,au,lu,cu,f),s&&(i.getVertexAttribute("uv",a,uu),i.getVertexAttribute("uv",c,hu),i.getVertexAttribute("uv",l,fu),u.uv=new ye().addScaledVector(uu,f.x).addScaledVector(hu,f.y).addScaledVector(fu,f.z)),r&&(i.getVertexAttribute("uv1",a,uu),i.getVertexAttribute("uv1",c,hu),i.getVertexAttribute("uv1",l,fu),u.uv1=new ye().addScaledVector(uu,f.x).addScaledVector(hu,f.y).addScaledVector(fu,f.z)),o&&(i.getVertexAttribute("normal",a,DA),i.getVertexAttribute("normal",c,CA),i.getVertexAttribute("normal",l,RA),u.normal=new k().addScaledVector(DA,f.x).addScaledVector(CA,f.y).addScaledVector(RA,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new k,materialIndex:0};fa.getNormal(au,lu,cu,h.normal),u.face=h,u.barycoord=f}return u}function cp(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function GA(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function w1(i,e){let t=1-i;return t*t*e}function E1(i,e){return 2*(1-i)*i*e}function S1(i,e){return i*i*e}function _l(i,e,t,n){return w1(i,e)+E1(i,t)+S1(i,n)}function M1(i,e){let t=1-i;return t*t*t*e}function b1(i,e){let t=1-i;return 3*t*t*i*e}function T1(i,e){return 3*(1-i)*i*i*e}function D1(i,e){return i*i*i*e}function wl(i,e,t,n,s){return M1(i,e)+b1(i,t)+T1(i,n)+D1(i,s)}function C1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zg(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=L1(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Gl(r,o,t,a,c,l,0),o}function zg(i,e,t,n,s){let r;if(s===W1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=VA(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=VA(o/n|0,i[o],i[o+1],r);return r&&ga(r,r.next)&&(Ql(r),r=r.next),r}function uo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ga(t,t.next)||Mn(t.prev,t,t.next)===0)){if(Ql(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&z1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?B1(i,n,s,r):R1(i)){e.push(c.i,i.i,l.i),Ql(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=I1(uo(i),e),Gl(i,e,t,n,s,r,2)):o===2&&P1(i,e,t,n,s,r):Gl(uo(i),e,t,n,s,r,1);break}}}function R1(i){let e=i.prev,t=i,n=i.next;if(Mn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&yl(s,a,r,c,o,l,p.x,p.y)&&Mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function B1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),_=Math.max(a,c,l),A=Math.max(u,f,h),x=Id(d,p,e,t,n),g=Id(_,A,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=x&&y&&y.z<=g;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=A&&w!==s&&w!==o&&yl(a,u,c,f,l,h,w.x,w.y)&&Mn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=A&&y!==s&&y!==o&&yl(a,u,c,f,l,h,y.x,y.y)&&Mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=x;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=A&&w!==s&&w!==o&&yl(a,u,c,f,l,h,w.x,w.y)&&Mn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=g;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=A&&y!==s&&y!==o&&yl(a,u,c,f,l,h,y.x,y.y)&&Mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function I1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ga(n,s)&&Hg(n,t,t.next,s)&&Vl(n,s)&&Vl(s,n)&&(e.push(n.i,t.i,s.i),Ql(t),Ql(t.next),t=i=s),t=t.next}while(t!==i);return uo(t)}function P1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G1(o,a)){let c=Gg(o,a);o=uo(o,o.next),c=uo(c,c.next),Gl(o,e,t,n,s,r,0),Gl(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function L1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=zg(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(H1(l))}s.sort(F1);for(let r=0;r<s.length;r++)t=U1(s[r],t);return t}function F1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function U1(i,e){let t=N1(i,e);if(!t)return e;let n=Gg(t,i);return uo(n,n.next),uo(t,t.next)}function N1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ga(i,t))return t;do{if(ga(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&kg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Vl(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&O1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function O1(i,e){return Mn(i.prev,i,e.prev)<0&&Mn(e.next,i,i.next)<0}function z1(i,e,t,n){let s=i;do s.z===0&&(s.z=Id(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Id(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function H1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function yl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&kg(i,e,t,n,s,r,o,a)}function G1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V1(i,e)&&(Vl(i,e)&&Vl(e,i)&&Q1(i,e)&&(Mn(i.prev,i,e.prev)||Mn(i,e.prev,e))||ga(i,e)&&Mn(i.prev,i,i.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ga(i,e){return i.x===e.x&&i.y===e.y}function Hg(i,e,t,n){let s=yu(Mn(i,e,t)),r=yu(Mn(i,e,n)),o=yu(Mn(t,n,i)),a=yu(Mn(t,n,e));return!!(s!==r&&o!==a||s===0&&vu(i,t,e)||r===0&&vu(i,n,e)||o===0&&vu(t,i,n)||a===0&&vu(t,e,n))}function vu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yu(i){return i>0?1:i<0?-1:0}function V1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vl(i,e){return Mn(i.prev,i,i.next)<0?Mn(i,e,i.next)>=0&&Mn(i,i.prev,e)>=0:Mn(i,e,i.prev)<0||Mn(i,i.next,e)<0}function Q1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gg(i,e){let t=Pd(i.i,i.x,i.y),n=Pd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function VA(i,e,t,n){let s=Pd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ql(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function QA(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function WA(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Y1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function go(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(XA(s))s.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(XA(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pi(i){let e={};for(let t=0;t<i.length;t++){let n=go(i[t]);for(let s in n)e[s]=n[s]}return e}function XA(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function up(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}function na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _u(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Z1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function j1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Vg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Z1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function YA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function eg(i,e){return i.distance-e.distance}function Nd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nd(r[o],e,t,!0)}}function dp(i,e,t,n){let s=ay(n);switch(t){case np:return i*e;case Ea:return i*e/s.components*s.byteLength;case mh:return i*e/s.components*s.byteLength;case Gr:return i*e*2/s.components*s.byteLength;case Ah:return i*e*2/s.components*s.byteLength;case ip:return i*e*3/s.components*s.byteLength;case rs:return i*e*4/s.components*s.byteLength;case gh:return i*e*4/s.components*s.byteLength;case Zl:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:case _h:return Math.max(i,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(i,8)*Math.max(e,8)/2;case wh:case Eh:case Mh:case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:case tc:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gh:case Vh:case Qh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nc:case Yh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(i){switch(i){case si:case jd:return{byteLength:1,components:1};case wa:case $d:case zn:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case vs:case fh:case di:return{byteLength:4,components:1};case ep:case tp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var tg,zd,ng,fo,ig,ya,zr,_i,On,po,_a,kd,Hd,Gd,ns,mo,sg,rg,og,ag,is,Tn,lg,cg,kr,cr,ug,hg,fg,dg,pg,mg,Ag,gg,xg,Tu,Du,Cu,oa,Ru,Bu,Iu,Pu,uh,vg,yg,Ls,Vd,Qd,Wd,Xd,Yd,qd,Kd,Td,_g,Jd,ur,Hr,Kl,Jl,ki,Ts,Lu,nn,hh,Zd,ni,wg,ss,si,jd,$d,wa,fh,vs,di,zn,dh,ph,Ao,ep,tp,np,ip,rs,Cs,Fs,Ea,mh,Gr,Ah,gh,Zl,jl,$l,ec,xh,vh,yh,_h,wh,Eh,Sh,Mh,bh,tc,Th,Dh,Ch,Rh,Bh,Ih,Ph,Lh,Fh,Uh,Nh,Oh,zh,kh,Hh,Gh,Vh,Qh,Wh,Xh,nc,Yh,El,Fu,Mu,Dd,Cd,Rd,Bd,Eg,qh,Sg,hr,gi,Sl,Ml,tn,bu,Mg,bg,Tg,Dg,sp,Cg,Rg,rp,op,ap,Kh,lp,$i,aa,jv,hA,la,Lg,Rs,hi,Zf,Uu,ye,$n,k,$f,fA,vt,ed,dA,pA,Wt,Ho,Nu,n1,ca,i1,nd,vi,Ct,Ou,mn,Dl,zu,ht,Go,us,s1,r1,Mr,Yc,Ni,mA,AA,Hi,ua,o1,gA,Vo,er,qc,cl,a1,l1,xA,vA,yA,_A,c1,Qo,id,sd,rd,yi,yt,u1,ha,Ng,hs,io,ct,fi,Cl,Ti,fs,tr,ad,nr,Wo,Xo,wA,ld,cd,ud,hd,fd,dd,fa,Gi,ir,ds,Kc,Yo,qo,Ko,br,Tr,so,ul,Jc,Zc,ro,h1,Nn,jc,f1,pn,Rl,or,ar,_t,d1,hl,md,es,p1,ji,Ad,Jo,Oi,fl,Ms,$c,eu,qt,Bl,Ai,da,gd,m1,A1,zi,g1,Bs,pa,Zo,dl,jo,$o,ea,pl,Og,tu,ml,nu,SA,xd,MA,Il,sr,vd,su,ru,ma,ps,bA,oo,ou,TA,au,lu,cu,DA,CA,RA,uu,hu,fu,yd,du,BA,pu,Ht,Al,IA,PA,LA,gl,Au,_d,FA,wd,Cr,ku,Rr,UA,v1,Br,ms,ta,NA,gu,OA,y1,xl,vl,Vi,ao,_1,xu,Ir,zA,Hu,Pl,Ll,As,Fl,Ul,ii,gs,Gt,xs,Gu,Qi,Aa,Vu,kA,HA,Ed,Sd,Md,ts,Nl,Qu,Ol,Wu,zl,kl,co,Xu,Yu,Hl,Is,Ld,lo,lr,X1,Pr,Lr,bn,St,Xn,Ps,Wl,jh,K1,J1,$t,qu,Fr,Ku,Ju,Ur,Zu,ju,$u,eh,Wi,Nr,th,nh,ih,Xl,Or,sh,rh,Qg,oh,ah,bd,KA,JA,lh,wu,Eu,bs,Xi,Dr,ZA,jA,xi,Yl,Fd,ql,xa,ia,sa,va,ch,hp,$1,fp,ey,ty,ny,iy,sy,ry,oy,Su,Ud,xn,ST,$A,ho,Od,pp=_n(()=>{tg=0,zd=1,ng=2,fo=1,ig=2,ya=3,zr=0,_i=1,On=2,po=0,_a=1,kd=2,Hd=3,Gd=4,ns=5,mo=100,sg=101,rg=102,og=103,ag=104,is=200,Tn=201,lg=202,cg=203,kr=204,cr=205,ug=206,hg=207,fg=208,dg=209,pg=210,mg=211,Ag=212,gg=213,xg=214,Tu=0,Du=1,Cu=2,oa=3,Ru=4,Bu=5,Iu=6,Pu=7,uh=0,vg=1,yg=2,Ls=0,Vd=1,Qd=2,Wd=3,Xd=4,Yd=5,qd=6,Kd=7,Td="attached",_g="detached",Jd=300,ur=301,Hr=302,Kl=303,Jl=304,ki=1e3,Ts=1001,Lu=1002,nn=1003,hh=1004,Zd=1005,ni=1006,wg=1007,ss=1008,si=1009,jd=1010,$d=1011,wa=1012,fh=1013,vs=1014,di=1015,zn=1016,dh=1017,ph=1018,Ao=1020,ep=35902,tp=35899,np=1021,ip=1022,rs=1023,Cs=1026,Fs=1027,Ea=1028,mh=1029,Gr=1030,Ah=1031,gh=1033,Zl=33776,jl=33777,$l=33778,ec=33779,xh=35840,vh=35841,yh=35842,_h=35843,wh=36196,Eh=37492,Sh=37496,Mh=37488,bh=37489,tc=37490,Th=37491,Dh=37808,Ch=37809,Rh=37810,Bh=37811,Ih=37812,Ph=37813,Lh=37814,Fh=37815,Uh=37816,Nh=37817,Oh=37818,zh=37819,kh=37820,Hh=37821,Gh=36492,Vh=36494,Qh=36495,Wh=36283,Xh=36284,nc=36285,Yh=36286,El=2300,Fu=2301,Mu=2302,Dd=2303,Cd=2400,Rd=2401,Bd=2402,Eg=3200,qh=0,Sg=1,hr="",gi="srgb",Sl="srgb-linear",Ml="linear",tn="srgb",bu=7680,Mg=519,bg=512,Tg=513,Dg=514,sp=515,Cg=516,Rg=517,rp=518,op=519,ap=35044,Kh=35048,lp="300 es",$i=2e3,aa=2001;jv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jv.Float16Array=Float16Array);hA={},la=null;Lg={[Tu]:Tu,[Cu]:Iu,[Ru]:Ru,[oa]:Bu,[Du]:Du,[Iu]:Cu,[Pu]:Pu,[Bu]:oa},Rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zf=Math.PI/180,Uu=180/Math.PI;ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||c!==h||l!==d||u!==p){let A=c*h+l*d+u*p+f*_;A<0&&(h=-h,d=-d,p=-p,_=-_,A=-A);let x=1-a;if(A<.9995){let g=Math.acos(A),w=Math.sin(g);x=Math.sin(x*g)/w,a=Math.sin(a*g)/w,c=c*x+h*a,l=l*x+d*a,u=u*x+p*a,f=f*x+_*a}else{c=c*x+h*a,l=l*x+d*a,u=u*x+p*a,f=f*x+_*a;let g=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=g,l*=g,u*=g,f*=g}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $f.copy(this).projectOnVector(e),this.sub($f)}reflect(e){return this.sub($f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$f=new k,fA=new $n,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],A=s[3],x=s[6],g=s[1],w=s[4],y=s[7],T=s[2],E=s[5],m=s[8];return r[0]=o*_+a*g+c*T,r[3]=o*A+a*w+c*E,r[6]=o*x+a*y+c*m,r[1]=l*_+u*g+f*T,r[4]=l*A+u*w+f*E,r[7]=l*x+u*y+f*m,r[2]=h*_+d*g+p*T,r[5]=h*A+d*w+p*E,r[8]=h*x+d*y+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ed.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ed.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ed=new vt,dA=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pA=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=t1();Nu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ho===void 0&&(Ho=bl("canvas")),Ho.width=e.width,Ho.height=e.height;let s=Ho.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ho}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rr(t[n]/255)*255):t[n]=rr(t[n]);return{data:t,width:e.width,height:e.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n1=0,ca=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(td(s[o].image)):r.push(td(s[o]))}else r=td(s);n.url=r}return t||(e.images[this.uuid]=n),n}};i1=0,nd=new k,vi=class i extends Rs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=ni,o=ss,a=rs,c=si,l=i.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=fr(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nd).x}get height(){return this.source.getSize(nd).y}get depth(){return this.source.getSize(nd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){At(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Jd;vi.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=zt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],_=c[2],A=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-A)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+A)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,T=(x+1)/2,E=(u+h)/4,m=(f+_)/4,S=(p+A)/4;return w>y&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=m/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=S/r),this.set(n,s,r,t),this}let g=Math.sqrt((A-p)*(A-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(A-p)/g,this.y=(f-_)/g,this.z=(h-u)/g,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ou=class extends Rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ca(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dl=class extends vi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},zu=class extends vi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,A)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,A){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=_,x[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Go.setFromMatrixColumn(e,0).length(),r=1/Go.setFromMatrixColumn(e,1).length(),o=1/Go.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s1,e,r1)}lookAt(e,t,n){let s=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Mr.crossVectors(n,Ni),Mr.lengthSq()===0&&(Math.abs(n.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Mr.crossVectors(n,Ni)),Mr.normalize(),Yc.crossVectors(Ni,Mr),s[0]=Mr.x,s[4]=Yc.x,s[8]=Ni.x,s[1]=Mr.y,s[5]=Yc.y,s[9]=Ni.y,s[2]=Mr.z,s[6]=Yc.z,s[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],A=n[10],x=n[14],g=n[3],w=n[7],y=n[11],T=n[15],E=s[0],m=s[4],S=s[8],D=s[12],M=s[1],v=s[5],C=s[9],I=s[13],F=s[2],B=s[6],z=s[10],N=s[14],Q=s[3],H=s[7],J=s[11],V=s[15];return r[0]=o*E+a*M+c*F+l*Q,r[4]=o*m+a*v+c*B+l*H,r[8]=o*S+a*C+c*z+l*J,r[12]=o*D+a*I+c*N+l*V,r[1]=u*E+f*M+h*F+d*Q,r[5]=u*m+f*v+h*B+d*H,r[9]=u*S+f*C+h*z+d*J,r[13]=u*D+f*I+h*N+d*V,r[2]=p*E+_*M+A*F+x*Q,r[6]=p*m+_*v+A*B+x*H,r[10]=p*S+_*C+A*z+x*J,r[14]=p*D+_*I+A*N+x*V,r[3]=g*E+w*M+y*F+T*Q,r[7]=g*m+w*v+y*B+T*H,r[11]=g*S+w*C+y*z+T*J,r[15]=g*D+w*I+y*N+T*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],A=e[11],x=e[15],g=c*d-l*h,w=a*d-l*f,y=a*h-c*f,T=o*d-l*u,E=o*h-c*u,m=o*f-a*u;return t*(_*g-A*w+x*y)-n*(p*g-A*T+x*E)+s*(p*w-_*T+x*m)-r*(p*y-_*E+A*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],A=e[14],x=e[15],g=t*a-n*o,w=t*c-s*o,y=t*l-r*o,T=n*c-s*a,E=n*l-r*a,m=s*l-r*c,S=u*_-f*p,D=u*A-h*p,M=u*x-d*p,v=f*A-h*_,C=f*x-d*_,I=h*x-d*A,F=g*I-w*C+y*v+T*M-E*D+m*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(a*I-c*C+l*v)*B,e[1]=(s*C-n*I-r*v)*B,e[2]=(_*m-A*E+x*T)*B,e[3]=(h*E-f*m-d*T)*B,e[4]=(c*M-o*I-l*D)*B,e[5]=(t*I-s*M+r*D)*B,e[6]=(A*y-p*m-x*w)*B,e[7]=(u*m-h*y+d*w)*B,e[8]=(o*C-a*M+l*S)*B,e[9]=(n*M-t*C-r*S)*B,e[10]=(p*E-_*y+x*g)*B,e[11]=(f*y-u*E-d*g)*B,e[12]=(a*D-o*v-c*S)*B,e[13]=(t*v-n*D+s*S)*B,e[14]=(_*w-p*T-A*g)*B,e[15]=(u*T-f*w+h*g)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,p=r*f,_=o*u,A=o*f,x=a*f,g=c*l,w=c*u,y=c*f,T=n.x,E=n.y,m=n.z;return s[0]=(1-(_+x))*T,s[1]=(d+y)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(h+x))*E,s[6]=(A+g)*E,s[7]=0,s[8]=(p+w)*m,s[9]=(A-g)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Go.set(s[0],s[1],s[2]).length(),a=Go.set(s[4],s[5],s[6]).length(),c=Go.set(s[8],s[9],s[10]).length();r<0&&(o=-o),us.copy(this);let l=1/o,u=1/a,f=1/c;return us.elements[0]*=l,us.elements[1]*=l,us.elements[2]*=l,us.elements[4]*=u,us.elements[5]*=u,us.elements[6]*=u,us.elements[8]*=f,us.elements[9]*=f,us.elements[10]*=f,t.setFromRotationMatrix(us),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=$i,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===$i)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===aa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=$i,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===$i)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===aa)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Go=new k,us=new ht,s1=new k(0,0,0),r1=new k(1,1,1),Mr=new k,Yc=new k,Ni=new k,mA=new ht,AA=new $n,Hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return AA.setFromEuler(this),this.setFromQuaternion(AA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o1=0,gA=new k,Vo=new $n,er=new ht,qc=new k,cl=new k,a1=new k,l1=new $n,xA=new k(1,0,0),vA=new k(0,1,0),yA=new k(0,0,1),_A={type:"added"},c1={type:"removed"},Qo={type:"childadded",child:null},id={type:"childremoved",child:null},sd=!0,rd=!0,yi=class i extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Hi,n=new $n,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new vt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=sd,this.matrixWorldAutoUpdate=rd,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.premultiply(Vo),this}rotateX(e){return this.rotateOnAxis(xA,e)}rotateY(e){return this.rotateOnAxis(vA,e)}rotateZ(e){return this.rotateOnAxis(yA,e)}translateOnAxis(e,t){return gA.copy(e).applyQuaternion(this.quaternion),this.position.add(gA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xA,e)}translateY(e){return this.translateOnAxis(vA,e)}translateZ(e){return this.translateOnAxis(yA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qc.copy(e):qc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(cl,qc,this.up):er.lookAt(qc,cl,this.up),this.quaternion.setFromRotationMatrix(er),s&&(er.extractRotation(s.matrixWorld),Vo.setFromRotationMatrix(er),this.quaternion.premultiply(Vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_A),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c1),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_A),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,a1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,l1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rd=e}};yi.DEFAULT_UP=new k(0,1,0);yt=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},u1={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let A=t.getJointPose(_,n),x=this._getHandJoint(l,_);A!==null&&(x.matrix.fromArray(A.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=A.radius),x.visible=A!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},io={h:0,s:0,l:0};ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=e1(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=od(o,r,e+1/3),this.g=od(o,r,e),this.b=od(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=gi){function n(r){r!==void 0&&parseFloat(r)<1&&At("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:At("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);At("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){let n=Ng[e.toLowerCase()];return n!==void 0?this.setHex(n,t):At("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return Wt.workingToColorSpace(fi.copy(this),e),Math.round(zt(fi.r*255,0,255))*65536+Math.round(zt(fi.g*255,0,255))*256+Math.round(zt(fi.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(fi.copy(this),t);let n=fi.r,s=fi.g,r=fi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=gi){Wt.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,s=fi.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(io),hs.s===0&&(hs.h=io.h),io.s===0&&(io.h=hs.h);let n=jf(hs.h,io.h,t),s=jf(hs.s,io.s,t),r=jf(hs.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new ct;ct.NAMES=Ng;Cl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fs=new k,tr=new k,ad=new k,nr=new k,Wo=new k,Xo=new k,wA=new k,ld=new k,cd=new k,ud=new k,hd=new Ct,fd=new Ct,dd=new Ct,fa=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fs.subVectors(e,t),s.cross(fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fs.subVectors(s,t),tr.subVectors(n,t),ad.subVectors(e,t);let o=fs.dot(fs),a=fs.dot(tr),c=fs.dot(ad),l=tr.dot(tr),u=tr.dot(ad),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,nr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,nr.x),c.addScaledVector(o,nr.y),c.addScaledVector(a,nr.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return hd.setScalar(0),fd.setScalar(0),dd.setScalar(0),hd.fromBufferAttribute(e,t),fd.fromBufferAttribute(e,n),dd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hd,r.x),o.addScaledVector(fd,r.y),o.addScaledVector(dd,r.z),o}static isFrontFacing(e,t,n,s){return fs.subVectors(n,t),tr.subVectors(e,t),fs.cross(tr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),fs.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Wo.subVectors(s,n),Xo.subVectors(r,n),ld.subVectors(e,n);let c=Wo.dot(ld),l=Xo.dot(ld);if(c<=0&&l<=0)return t.copy(n);cd.subVectors(e,s);let u=Wo.dot(cd),f=Xo.dot(cd);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Wo,o);ud.subVectors(e,r);let d=Wo.dot(ud),p=Xo.dot(ud);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Xo,a);let A=u*p-d*f;if(A<=0&&f-u>=0&&d-p>=0)return wA.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(wA,a);let x=1/(A+_+h);return o=_*x,a=h*x,t.copy(n).addScaledVector(Wo,o).addScaledVector(Xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ds):ds.fromBufferAttribute(r,o),ds.applyMatrix4(e.matrixWorld),this.expandByPoint(ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kc.copy(n.boundingBox)),Kc.applyMatrix4(e.matrixWorld),this.union(Kc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ul),Jc.subVectors(this.max,ul),Yo.subVectors(e.a,ul),qo.subVectors(e.b,ul),Ko.subVectors(e.c,ul),!pd(h1,Yo,qo,Ko,Jc)))return!1;br.subVectors(qo,Yo),Tr.subVectors(Ko,qo),so.subVectors(Yo,Ko);let t=[0,-br.z,br.y,0,-Tr.z,Tr.y,0,-so.z,so.y,br.z,0,-br.x,Tr.z,0,-Tr.x,so.z,0,-so.x,-br.y,br.x,0,-Tr.y,Tr.x,0,-so.y,so.x,0];return pd(t,Yo,qo,Ko,Jc)?(Zc.crossVectors(br,Tr),t=[Zc.x,Zc.y,Zc.z],pd(t,Yo,qo,Ko,Jc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new k,new k,new k,new k,new k,new k,new k,new k],ds=new k,Kc=new Gi,Yo=new k,qo=new k,Ko=new k,br=new k,Tr=new k,so=new k,ul=new k,Jc=new k,Zc=new k,ro=new k,h1=[1,0,0,0,1,0,0,0,1];Nn=new k,jc=new ye,f1=0,pn=class extends Rs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ap,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jc.fromBufferAttribute(this,t),jc.applyMatrix3(e),this.setXY(t,jc.x,jc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ug(e,this.array)}},Rl=class extends pn{constructor(e,t,n){super(new Uint8Array(e),t,n)}},or=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ar=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_t=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},d1=new Gi,hl=new k,md=new k,es=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);let t=hl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(md)),this.expandByPoint(hl.copy(e.center).sub(md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p1=0,ji=new ht,Ad=new yi,Jo=new k,Oi=new Gi,fl=new Gi,Ms=new k,$c=new k,eu=new k,qt=class i extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zv(e)?ar:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,n){return ji.makeTranslation(e,t,n),this.applyMatrix4(ji),this}scale(e,t,n){return ji.makeScale(e,t,n),this.applyMatrix4(ji),this}lookAt(e){return Ad.lookAt(e),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?($c.addVectors(this.boundingBox.min,Oi.min),eu.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint($c),this.boundingBox.expandByPoint(eu)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fl.setFromBufferAttribute(a),this.morphTargetsRelative?($c.addVectors(Oi.min,fl.min),eu.addVectors(Oi.max,fl.max),Oi.expandByPoint($c),Oi.expandByPoint(eu)):(Oi.expandByPoint(fl.min),Oi.expandByPoint(fl.max))}Oi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ms.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ms));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ms.fromBufferAttribute(a,l),c&&(Jo.fromBufferAttribute(e,l),Ms.add(Jo)),s=Math.max(s,n.distanceToSquared(Ms))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new k,c[D]=new k;let u=new k,f=new k,h=new k,d=new ye,p=new ye,_=new ye,A=new k,x=new k;function g(D,M,v){l[D]=l[M]=l[v]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,v),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(A.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(C),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(C),a[D].add(A),a[M].add(A),a[v].add(A),c[D].add(x),c[M].add(x),c[v].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,M=w.length;D<M;++D){let v=w[D],C=v.start,I=v.count;for(let F=C,B=Math.min(e.count,C+I);F<B;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new k,T=new k,E=new k,m=new k;function S(D){E.fromBufferAttribute(s,D),m.copy(E);let M=a[D];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),T.crossVectors(m,M);let C=T.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,C)}for(let D=0,M=n.count;D<M;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),A=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,A),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,A),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(A,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ms.fromBufferAttribute(e,t),Ms.normalize(),e.setXYZ(t,Ms.x,Ms.y,Ms.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let _=0,A=c.length;_<A;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let x=0;x<u;x++)h[p++]=l[d++]}return new pn(h,u,f)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ap,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=EA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=EA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Ai=new k,da=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ai.fromBufferAttribute(this,t),Ai.applyMatrix4(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ai.fromBufferAttribute(this,t),Ai.applyNormalMatrix(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ai.fromBufferAttribute(this,t),Ai.transformDirection(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ug(e,this.data.array)}},gd=new k,m1=new k,A1=new vt,zi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gd.subVectors(n,t).cross(m1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||A1.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},g1=0,Bs=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=_a,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=cr,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bu,this.stencilZFail=bu,this.stencilZPass=bu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){At(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pa=class extends Bs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dl=new k,jo=new k,$o=new k,ea=new ye,pl=new ye,Og=new ht,tu=new k,ml=new k,nu=new k,SA=new ye,xd=new ye,MA=new ye,Il=class extends yi{constructor(e=new pa){if(super(),this.isSprite=!0,this.type="Sprite",Zo===void 0){Zo=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bl(t,5);Zo.setIndex([0,1,2,0,2,3]),Zo.setAttribute("position",new da(n,3,0,!1)),Zo.setAttribute("uv",new da(n,2,3,!1))}this.geometry=Zo,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jo.setFromMatrixScale(this.matrixWorld),Og.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$o.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jo.multiplyScalar(-$o.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;iu(tu.set(-.5,-.5,0),$o,o,jo,s,r),iu(ml.set(.5,-.5,0),$o,o,jo,s,r),iu(nu.set(.5,.5,0),$o,o,jo,s,r),SA.set(0,0),xd.set(1,0),MA.set(1,1);let a=e.ray.intersectTriangle(tu,ml,nu,!1,dl);if(a===null&&(iu(ml.set(-.5,.5,0),$o,o,jo,s,r),xd.set(0,1),a=e.ray.intersectTriangle(tu,nu,ml,!1,dl),a===null))return;let c=e.ray.origin.distanceTo(dl);c<e.near||c>e.far||t.push({distance:c,point:dl.clone(),uv:fa.getInterpolation(dl,tu,ml,nu,SA,xd,MA,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};sr=new k,vd=new k,su=new k,ru=new k,ma=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vd.copy(e).add(t).multiplyScalar(.5),su.copy(t).sub(e).normalize(),ru.copy(this.origin).sub(vd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(su),a=ru.dot(this.direction),c=-ru.dot(su),l=ru.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vd).addScaledVector(su,h),d}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),s=sr.dot(sr)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,A=t.z-o.z,x=n.x-o.x,g=n.y-o.y,w=n.z-o.z,y=Math.abs(c),T=Math.abs(l),E=Math.abs(u),m,S,D,M,v,C,I,F,B,z,N,Q;if(y>=T&&y>=E?(D=c,C=f,B=p,Q=x,c>=0?(m=l,S=u,M=h,v=d,I=_,F=A,z=g,N=w):(m=u,S=l,M=d,v=h,I=A,F=_,z=w,N=g)):T>=E?(D=l,C=h,B=_,Q=g,l>=0?(m=u,S=c,M=d,v=f,I=A,F=p,z=w,N=x):(m=c,S=u,M=f,v=d,I=p,F=A,z=x,N=w)):(D=u,C=d,B=A,Q=w,u>=0?(m=c,S=l,M=f,v=h,I=p,F=_,z=x,N=g):(m=l,S=c,M=h,v=f,I=_,F=p,z=g,N=x)),D===0)return null;let H=m/D,J=S/D,V=1/D,W=M-H*C,$=v-J*C,K=I-H*B,ne=F-J*B,X=z-H*Q,fe=N-J*Q,ie=X*ne-fe*K,te=W*fe-$*X,he=K*$-ne*W;if(s){if(ie<0||te<0||he<0)return null}else if((ie<0||te<0||he<0)&&(ie>0||te>0||he>0))return null;let _e=ie+te+he;if(_e===0)return null;let le=V*(ie*C+te*B+he*Q);return(_e>0?le<0:le>0)?null:this.at(le/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bA=new ht,oo=new ma,ou=new es,TA=new k,au=new k,lu=new k,cu=new k,DA=new k,CA=new k,RA=new k,uu=new ye,hu=new ye,fu=new ye,yd=new Ct,du=new Ct,BA=new k,pu=new k,Ht=class extends yi{constructor(e=new qt,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){du.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=c[l];f!==0&&(yd.fromBufferAttribute(o[l],t),a?du.addScaledVector(yd,f):du.addScaledVector(yd.sub(n),f))}n.add(du)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(ou.containsPoint(oo.origin)===!1&&(oo.intersectSphere(ou,TA)===null||oo.origin.distanceToSquared(TA)>(e.far-e.near)**2))&&(bA.copy(r).invert(),oo.copy(e.ray).applyMatrix4(bA),!(n.boundingBox!==null&&oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let A=h[p],x=o[A.materialIndex],g=Math.max(A.start,d.start),w=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let y=g,T=w;y<T;y+=3){let E=a.getX(y),m=a.getX(y+1),S=a.getX(y+2);s=mu(this,x,e,n,l,u,f,E,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let A=p,x=_;A<x;A+=3){let g=a.getX(A),w=a.getX(A+1),y=a.getX(A+2);s=mu(this,o,e,n,l,u,f,g,w,y),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let A=h[p],x=o[A.materialIndex],g=Math.max(A.start,d.start),w=Math.min(c.count,Math.min(A.start+A.count,d.start+d.count));for(let y=g,T=w;y<T;y+=3){let E=y,m=y+1,S=y+2;s=mu(this,x,e,n,l,u,f,E,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let A=p,x=_;A<x;A+=3){let g=A,w=A+1,y=A+2;s=mu(this,o,e,n,l,u,f,g,w,y),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};Al=new Ct,IA=new Ct,PA=new Ct,LA=new Ct,gl=new Ct,Au=new k,_d=new es,FA=new ht,wd=new ma,Cr=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Td,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Au),this.boundingBox.expandByPoint(Au)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new es),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Au),this.boundingSphere.expandByPoint(Au)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(s),e.ray.intersectsSphere(_d)!==!1&&(FA.copy(s).invert(),wd.copy(e.ray).applyMatrix4(FA),!(this.boundingBox!==null&&wd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(gl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,gl),n.x=gl.x,n.y=gl.y,n.z=gl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_g?this.bindMatrixInverse.copy(this.bindMatrix).invert():At("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;IA.fromBufferAttribute(s.attributes.skinIndex,e),PA.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Al.copy(t),t.set(0,0,0,0)):(Al.set(t.x,t.y,t.z,1),t.set(0,0,0)),Al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=PA.getComponent(r);if(o!==0){let a=IA.getComponent(r);LA.copy(Al).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(LA,o)}}return t.isVector4&&(t.w=Al.w),t.applyMatrix4(this.bindMatrixInverse)}},ku=class extends yi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends vi{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,u=nn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},UA=new ht,v1=new ht,Br=class i{constructor(e=[],t=[]){this.uuid=fr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){At("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:v1;UA.multiplyMatrices(a,t[r]),UA.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Rr(t,e,e,rs,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(At("Skeleton: No bone found with UUID:",r),o=new ku),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ms=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new ht,NA=new ht,gu=[],OA=new Gi,y1=new ht,xl=new Ht,vl=new es,Vi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),OA.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(OA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),vl.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),NA.multiplyMatrices(n,ta),xl.matrixWorld=NA,xl.raycast(e,gu);for(let o=0,a=gu.length;o<a;o++){let c=gu[o];c.instanceId=r,c.object=this,t.push(c)}gu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Ea,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ao=new es,_1=new ye(.5,.5),xu=new k,Ir=class{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],A=r[10],x=r[11],g=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,x-p,T-g).normalize(),s[1].setComponents(l+o,d+u,x+p,T+g).normalize(),s[2].setComponents(l+a,d+f,x+_,T+w).normalize(),s[3].setComponents(l-a,d-f,x-_,T-w).normalize(),n)s[4].setComponents(c,h,A,y).normalize(),s[5].setComponents(l-c,d-h,x-A,T-y).normalize();else if(s[4].setComponents(l-c,d-h,x-A,T-y).normalize(),t===$i)s[5].setComponents(l+c,d+h,x+A,T+y).normalize();else if(t===aa)s[5].setComponents(c,h,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=_1.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xu.x=s.normal.x>0?e.max.x:e.min.x,xu.y=s.normal.y>0?e.max.y:e.min.y,xu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zA=new ht,Hu=class i{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zA.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ir),n[s].setFromProjectionMatrix(zA,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ir),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Pl=class extends vi{constructor(e=[],t=ur,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends vi{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},As=class extends vi{constructor(e,t,n=vs,s,r,o,a=nn,c=nn,l,u=Cs,f=1){if(u!==Cs&&u!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fl=class extends As{constructor(e,t=vs,n=ur,s,r,o=nn,a=nn,c,l=Cs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ul=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ii=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function p(_,A,x,g,w,y,T,E,m,S,D){let M=y/m,v=T/S,C=y/2,I=T/2,F=E/2,B=m+1,z=S+1,N=0,Q=0,H=new k;for(let J=0;J<z;J++){let V=J*v-I;for(let W=0;W<B;W++){let $=W*M-C;H[_]=$*g,H[A]=V*w,H[x]=F,l.push(H.x,H.y,H.z),H[_]=0,H[A]=0,H[x]=E>0?1:-1,u.push(H.x,H.y,H.z),f.push(W/m),f.push(1-J/S),N+=1}}for(let J=0;J<S;J++)for(let V=0;V<m;V++){let W=h+V+B*J,$=h+V+B*(J+1),K=h+(V+1)+B*(J+1),ne=h+(V+1)+B*J;c.push(W,$,ne),c.push($,K,ne),Q+=6}a.addGroup(d,Q,D),d+=Q,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gs=class i extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+r,_=s+1,A=new k,x=new k;for(let g=0;g<=p;g++){let w=0,y=0,T=0,E=0;if(g<=n){let D=g/n,M=D*Math.PI/2;y=-u-e*Math.cos(M),T=e*Math.sin(M),E=-e*Math.cos(M),w=D*f}else if(g<=n+r){let D=(g-n)/r;y=-u+D*t,T=e,E=0,w=f+D*h}else{let D=(g-n-r)/n,M=D*Math.PI/2;y=u+e*Math.sin(M),T=e*Math.cos(M),E=e*Math.sin(M),w=f+h+D*f}let m=Math.max(0,Math.min(1,w/d)),S=0;g===0?S=-.5/s:g===p&&(S=.5/s);for(let D=0;D<=s;D++){let M=D/s,v=M*Math.PI*2,C=Math.sin(v),I=Math.cos(v);x.x=-T*I,x.y=y,x.z=T*C,a.push(x.x,x.y,x.z),A.set(-T*I,E,T*C),A.normalize(),c.push(A.x,A.y,A.z),l.push(M+S,m)}if(g>0){let D=(g-1)*_;for(let M=0;M<s;M++){let v=D+M,C=D+M+1,I=g*_+M,F=g*_+M+1;o.push(v,C,I),o.push(C,F,I)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gt=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],A=n/2,x=0;g(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(){let y=new k,T=new k,E=0,m=(t-e)/n;for(let S=0;S<=r;S++){let D=[],M=S/r,v=M*(t-e)+e;for(let C=0;C<=s;C++){let I=C/s,F=I*c+a,B=Math.sin(F),z=Math.cos(F);T.x=v*B,T.y=-M*n+A,T.z=v*z,f.push(T.x,T.y,T.z),y.set(B,m,z).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-M),D.push(p++)}_.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let M=_[D][S],v=_[D+1][S],C=_[D+1][S+1],I=_[D][S+1];(e>0||D!==0)&&(u.push(M,v,I),E+=3),(t>0||D!==r-1)&&(u.push(v,C,I),E+=3)}l.addGroup(x,E,0),x+=E}function w(y){let T=p,E=new ye,m=new k,S=0,D=y===!0?e:t,M=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,A*M,0),h.push(0,M,0),d.push(.5,.5),p++;let v=p;for(let C=0;C<=s;C++){let F=C/s*c+a,B=Math.cos(F),z=Math.sin(F);m.x=D*z,m.y=A*M,m.z=D*B,f.push(m.x,m.y,m.z),h.push(0,M,0),E.x=B*.5+.5,E.y=z*.5*M+.5,d.push(E.x,E.y),p++}for(let C=0;C<s;C++){let I=T+C,F=v+C;y===!0?u.push(F,F+1,I):u.push(F+1,F,I),S+=3}l.addGroup(x,S,y===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gu=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let w=new k,y=new k,T=new k;for(let E=0;E<t.length;E+=3)d(t[E+0],w),d(t[E+1],y),d(t[E+2],T),c(w,y,T,g)}function c(g,w,y,T){let E=T+1,m=[];for(let S=0;S<=E;S++){m[S]=[];let D=g.clone().lerp(y,S/E),M=w.clone().lerp(y,S/E),v=E-S;for(let C=0;C<=v;C++)C===0&&S===E?m[S][C]=D:m[S][C]=D.clone().lerp(M,C/v)}for(let S=0;S<E;S++)for(let D=0;D<2*(E-S)-1;D++){let M=Math.floor(D/2);D%2===0?(h(m[S][M+1]),h(m[S+1][M]),h(m[S][M])):(h(m[S][M+1]),h(m[S+1][M+1]),h(m[S+1][M]))}}function l(g){let w=new k;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(g),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function u(){let g=new k;for(let w=0;w<r.length;w+=3){g.x=r[w+0],g.y=r[w+1],g.z=r[w+2];let y=A(g)/2/Math.PI+.5,T=x(g)/Math.PI+.5;o.push(y,1-T)}p(),f()}function f(){for(let g=0;g<o.length;g+=6){let w=o[g+0],y=o[g+2],T=o[g+4],E=Math.max(w,y,T),m=Math.min(w,y,T);E>.9&&m<.1&&(w<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),T<.2&&(o[g+4]+=1))}}function h(g){r.push(g.x,g.y,g.z)}function d(g,w){let y=g*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function p(){let g=new k,w=new k,y=new k,T=new k,E=new ye,m=new ye,S=new ye;for(let D=0,M=0;D<r.length;D+=9,M+=6){g.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),E.set(o[M+0],o[M+1]),m.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),T.copy(g).add(w).add(y).divideScalar(3);let v=A(T);_(E,M+0,g,v),_(m,M+2,w,v),_(S,M+4,y,v)}}function _(g,w,y,T){T<0&&g.x===1&&(o[w]=g.x-1),y.x===0&&y.z===0&&(o[w]=T/2/Math.PI+.5)}function A(g){return Math.atan2(g.z,-g.x)}function x(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ye:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new ht;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Aa=class extends Qi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vu=class extends Aa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};kA=new k,HA=new k,Ed=new cp,Sd=new cp,Md=new cp,ts=class extends Qi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(HA.subVectors(s[0],s[1]).add(s[0]),l=HA);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(kA.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=kA),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),A=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),A<1e-4&&(A=_),Ed.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,_,A),Sd.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,_,A),Md.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,_,A)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Sd.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Md.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Ed.calc(c),Sd.calc(c),Md.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Nl=class extends Qi{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wl(e,s.x,r.x,o.x,a.x),wl(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qu=class extends Qi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wl(e,s.x,r.x,o.x,a.x),wl(e,s.y,r.y,o.y,a.y),wl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends Qi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wu=class extends Qi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends Qi{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_l(e,s.x,r.x,o.x),_l(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Qi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_l(e,s.x,r.x,o.x),_l(e,s.y,r.y,o.y),_l(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(GA(a,c.x,l.x,u.x,f.x),GA(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Xu=Object.freeze({__proto__:null,ArcCurve:Vu,CatmullRomCurve3:ts,CubicBezierCurve:Nl,CubicBezierCurve3:Qu,EllipseCurve:Aa,LineCurve:Ol,LineCurve3:Wu,QuadraticBezierCurve:zl,QuadraticBezierCurve3:kl,SplineCurve:co}),Yu=class extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hl=class extends Yu{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ol(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zl(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Nl(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Aa(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Is=class extends Hl{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hl().fromJSON(s))}return this}};Ld=class{static triangulate(e,t,n=2){return C1(e,t,n)}},lo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];QA(e),WA(n,e);let o=e.length;t.forEach(QA);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,WA(n,t[c]);let a=Ld.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};lr=class i extends qt{constructor(e=new Is([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:X1,w,y=!1,T,E,m,S;if(x){w=x.getSpacedPoints(u),y=!0,h=!1;let ae=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,ae),E=new k,m=new k,S=new k}h||(A=0,d=0,p=0,_=0);let D=a.extractPoints(l),M=D.shape,v=D.holes;!lo.isClockWise(M)&&(M=M.reverse());for(let ae=0,ve=v.length;ae<ve;ae++){let we=v[ae];lo.isClockWise(we)&&(v[ae]=we.reverse())}function I(ae){let we=10000000000000001e-36,Fe=ae[0];for(let be=1;be<=ae.length;be++){let He=be%ae.length,Ye=ae[He],st=Ye.x-Fe.x,ot=Ye.y-Fe.y,Mt=st*st+ot*ot,Y=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Fe.x),Math.abs(Fe.y)),an=we*Y*Y;if(Mt<=an){ae.splice(He,1),be--;continue}Fe=Ye}}I(M),v.forEach(I);let F=v.length,B=M;for(let ae=0;ae<F;ae++){let ve=v[ae];M=M.concat(ve)}function z(ae,ve,we){return ve||mt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ve,we)}let N=M.length;function Q(ae,ve,we){let Fe,be,He,Ye=ae.x-ve.x,st=ae.y-ve.y,ot=we.x-ae.x,Mt=we.y-ae.y,Y=Ye*Ye+st*st,an=Ye*Mt-st*ot;if(Math.abs(an)>Number.EPSILON){let wt=Math.sqrt(Y),rn=Math.sqrt(ot*ot+Mt*Mt),Re=ve.x-st/wt,bt=ve.y+Ye/wt,Ke=we.x-Mt/rn,xt=we.y+ot/rn,O=((Ke-Re)*Mt-(xt-bt)*ot)/(Ye*Mt-st*ot);Fe=Re+Ye*O-ae.x,be=bt+st*O-ae.y;let R=Fe*Fe+be*be;if(R<=2)return new ye(Fe,be);He=Math.sqrt(R/2)}else{let wt=!1;Ye>Number.EPSILON?ot>Number.EPSILON&&(wt=!0):Ye<-Number.EPSILON?ot<-Number.EPSILON&&(wt=!0):Math.sign(st)===Math.sign(Mt)&&(wt=!0),wt?(Fe=-st,be=Ye,He=Math.sqrt(Y)):(Fe=Ye,be=st,He=Math.sqrt(Y/2))}return new ye(Fe/He,be/He)}let H=[];for(let ae=0,ve=B.length,we=ve-1,Fe=ae+1;ae<ve;ae++,we++,Fe++)we===ve&&(we=0),Fe===ve&&(Fe=0),H[ae]=Q(B[ae],B[we],B[Fe]);let J=[],V,W=H.concat();for(let ae=0,ve=F;ae<ve;ae++){let we=v[ae];V=[];for(let Fe=0,be=we.length,He=be-1,Ye=Fe+1;Fe<be;Fe++,He++,Ye++)He===be&&(He=0),Ye===be&&(Ye=0),V[Fe]=Q(we[Fe],we[He],we[Ye]);J.push(V),W=W.concat(V)}let $;if(A===0)$=lo.triangulateShape(B,v);else{let ae=[],ve=[];for(let we=0;we<A;we++){let Fe=we/A,be=d*Math.cos(Fe*Math.PI/2),He=p*Math.sin(Fe*Math.PI/2)+_;for(let Ye=0,st=B.length;Ye<st;Ye++){let ot=z(B[Ye],H[Ye],He);te(ot.x,ot.y,-be),Fe===0&&ae.push(ot)}for(let Ye=0,st=F;Ye<st;Ye++){let ot=v[Ye];V=J[Ye];let Mt=[];for(let Y=0,an=ot.length;Y<an;Y++){let wt=z(ot[Y],V[Y],He);te(wt.x,wt.y,-be),Fe===0&&Mt.push(wt)}Fe===0&&ve.push(Mt)}}$=lo.triangulateShape(ae,ve)}let K=$.length,ne=p+_;for(let ae=0;ae<N;ae++){let ve=h?z(M[ae],W[ae],ne):M[ae];y?(m.copy(T.normals[0]).multiplyScalar(ve.x),E.copy(T.binormals[0]).multiplyScalar(ve.y),S.copy(w[0]).add(m).add(E),te(S.x,S.y,S.z)):te(ve.x,ve.y,0)}for(let ae=1;ae<=u;ae++)for(let ve=0;ve<N;ve++){let we=h?z(M[ve],W[ve],ne):M[ve];y?(m.copy(T.normals[ae]).multiplyScalar(we.x),E.copy(T.binormals[ae]).multiplyScalar(we.y),S.copy(w[ae]).add(m).add(E),te(S.x,S.y,S.z)):te(we.x,we.y,f/u*ae)}for(let ae=A-1;ae>=0;ae--){let ve=ae/A,we=d*Math.cos(ve*Math.PI/2),Fe=p*Math.sin(ve*Math.PI/2)+_;for(let be=0,He=B.length;be<He;be++){let Ye=z(B[be],H[be],Fe);te(Ye.x,Ye.y,f+we)}for(let be=0,He=v.length;be<He;be++){let Ye=v[be];V=J[be];for(let st=0,ot=Ye.length;st<ot;st++){let Mt=z(Ye[st],V[st],Fe);y?te(Mt.x,Mt.y+w[u-1].y,w[u-1].x+we):te(Mt.x,Mt.y,f+we)}}}X(),fe();function X(){let ae=s.length/3;if(h){let ve=0,we=N*ve;for(let Fe=0;Fe<K;Fe++){let be=$[Fe];he(be[2]+we,be[1]+we,be[0]+we)}ve=u+A*2,we=N*ve;for(let Fe=0;Fe<K;Fe++){let be=$[Fe];he(be[0]+we,be[1]+we,be[2]+we)}}else{for(let ve=0;ve<K;ve++){let we=$[ve];he(we[2],we[1],we[0])}for(let ve=0;ve<K;ve++){let we=$[ve];he(we[0]+N*u,we[1]+N*u,we[2]+N*u)}}n.addGroup(ae,s.length/3-ae,0)}function fe(){let ae=s.length/3,ve=0;ie(B,ve),ve+=B.length;for(let we=0,Fe=v.length;we<Fe;we++){let be=v[we];ie(be,ve),ve+=be.length}n.addGroup(ae,s.length/3-ae,1)}function ie(ae,ve){let we=ae.length;for(;--we>=0;){let Fe=we,be=we-1;be<0&&(be=ae.length-1);for(let He=0,Ye=u+A*2;He<Ye;He++){let st=N*He,ot=N*(He+1),Mt=ve+Fe+st,Y=ve+be+st,an=ve+be+ot,wt=ve+Fe+ot;_e(Mt,Y,an,wt)}}}function te(ae,ve,we){c.push(ae),c.push(ve),c.push(we)}function he(ae,ve,we){le(ae),le(ve),le(we);let Fe=s.length/3,be=g.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);Xe(be[0]),Xe(be[1]),Xe(be[2])}function _e(ae,ve,we,Fe){le(ae),le(ve),le(Fe),le(ve),le(we),le(Fe);let be=s.length/3,He=g.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);Xe(He[0]),Xe(He[1]),Xe(He[3]),Xe(He[1]),Xe(He[2]),Xe(He[3])}function le(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function Xe(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Y1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xu[s.type]().fromJSON(s)),new i(n,e.options)}},X1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ye(r,o),new ye(a,c),new ye(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],A=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ye(o,1-c),new ye(l,1-f),new ye(h,1-p),new ye(_,1-x)]:[new ye(a,1-c),new ye(u,1-f),new ye(d,1-p),new ye(A,1-x)]}};Pr=class i extends Gu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Lr=class i extends qt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new k,h=new ye,d=new k,p=new k,_=new k,A=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:A=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-A,d.z=x*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:A=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-A,d.z=x*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let g=0;g<=t;g++){let w=n+g*u*s,y=Math.sin(w),T=Math.cos(w);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*y,f.y=e[E].y,f.z=e[E].x*T,o.push(f.x,f.y,f.z),h.x=g/t,h.y=E/(e.length-1),a.push(h.x,h.y);let m=c[3*E+0]*y,S=c[3*E+1],D=c[3*E+0]*T;l.push(m,S,D)}}for(let g=0;g<t;g++)for(let w=0;w<e.length-1;w++){let y=w+g*e.length,T=y,E=y+e.length,m=y+e.length+1,S=y+1;r.push(T,E,S),r.push(m,S,E)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},bn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],_=[],A=[];for(let x=0;x<u;x++){let g=x*h-o;for(let w=0;w<l;w++){let y=w*f-r;p.push(y,-g,0),_.push(0,0,1),A.push(w/a),A.push(1-x/c)}}for(let x=0;x<c;x++)for(let g=0;g<a;g++){let w=g+l*x,y=g+l*(x+1),T=g+1+l*(x+1),E=g+1+l*x;d.push(w,y,E),d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},St=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new k,h=new k,d=[],p=[],_=[],A=[];for(let x=0;x<=n;x++){let g=[],w=x/n,y=o+w*a,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),m=0;x===0&&o===0?m=.5/t:x===n&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let D=S/t,M=s+D*r;f.x=-E*Math.cos(M),f.y=T,f.z=E*Math.sin(M),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),A.push(D+m,1-w),g.push(l++)}u.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let w=u[x][g+1],y=u[x][g],T=u[x+1][g],E=u[x+1][g+1];(x!==0||o>0)&&d.push(w,y,E),(x!==n-1||c<Math.PI)&&d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new k,d=new k,p=new k;for(let _=0;_<=n;_++){let A=o+_/n*a;for(let x=0;x<=s;x++){let g=x/s*r;d.x=(e+t*Math.cos(A))*Math.cos(g),d.y=(e+t*Math.cos(A))*Math.sin(g),d.z=t*Math.sin(A),l.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let A=1;A<=s;A++){let x=(s+1)*_+A-1,g=(s+1)*(_-1)+A-1,w=(s+1)*(_-1)+A,y=(s+1)*_+A;c.push(x,g,y),c.push(g,w,y)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ps=class i extends qt{constructor(e=new kl(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new ye,u=new k,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function _(){for(let w=0;w<t;w++)A(w);A(r===!1?t:0),g(),x()}function A(w){u=e.getPointAt(w/t,u);let y=o.normals[w],T=o.binormals[w];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,S=Math.sin(m),D=-Math.cos(m);c.x=D*y.x+S*T.x,c.y=D*y.y+S*T.y,c.z=D*y.z+S*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=t;w++)for(let y=1;y<=s;y++){let T=(s+1)*(w-1)+(y-1),E=(s+1)*w+(y-1),m=(s+1)*w+y,S=(s+1)*(w-1)+y;p.push(T,E,S),p.push(E,m,S)}}function g(){for(let w=0;w<=t;w++)for(let y=0;y<=s;y++)l.x=w/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Wl=class extends Bs{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ct(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};jh={clone:go,merge:pi},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qu=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fr=class extends Bs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=uh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ku=class extends Bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ju=class extends Bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ur=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zu=class extends Ur{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rd:r=e,a=2*t-n;break;case Bd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rd:o=e,c=2*n-t;break;case Bd:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,A=_*p,x=-h*A+2*h*_-h*p,g=(1+h)*A+(-1.5-2*h)*_+(-.5+h)*p+1,w=(-1-d)*A+(1.5+d)*_+.5*p,y=d*A-d*_;for(let T=0;T!==a;++T)r[T]=x*o[u+T]+g*o[l+T]+w*o[c+T]+y*o[f+T];return r}},ju=class extends Ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},$u=class extends Ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eh=class extends Ur{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let A=0;A!==a;++A)r[A]=o[l+A]*_+o[c+A]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],A=o[c+p],x=d*h+p*2,g=f[x],w=f[x+1],y=e*h+p*2,T=u[y],E=u[y+1],m=j1(n,t,g,T,s);r[p]=Vg(m,_,w,E,A)}return r}};Wi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_u(e.settings)&&(n.settings={inTangents:na(e.settings.inTangents,Array),outTangents:na(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case El:t=this.InterpolantFactoryMethodDiscrete;break;case Fu:t=this.InterpolantFactoryMethodLinear;break;case Mu:t=this.InterpolantFactoryMethodSmooth;break;case Dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return At("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Fu;case this.InterpolantFactoryMethodSmooth:return Mu;case this.InterpolantFactoryMethodBezier:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_u(this.settings)&&(YA(this.settings.inTangents,e),YA(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_u(this.settings)&&(qA(this.settings.inTangents,e),qA(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){mt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){mt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$v(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){mt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_u(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Fu;Nr=class extends Wi{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=El;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;th=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}};th.prototype.ValueTypeName="color";nh=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}};nh.prototype.ValueTypeName="number";ih=class extends Ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)$n.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};Xl.prototype.ValueTypeName="quaternion";Xl.prototype.InterpolantFactoryMethodSmooth=void 0;Or=class extends Wi{constructor(e,t,n){super(e,t,n)}};Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=El;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;sh=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}};sh.prototype.ValueTypeName="vector";rh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qg=new rh,oh=class{constructor(e){this.manager=e!==void 0?e:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";ah=class extends yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bd=new ht,KA=new k,JA=new k,lh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;KA.setFromMatrixPosition(e.matrixWorld),t.position.copy(KA),JA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(JA),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=new k,Eu=new $n,bs=new k,Xi=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wu,Eu,bs),bs.x===1&&bs.y===1&&bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Eu,bs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wu,Eu,bs),bs.x===1&&bs.y===1&&bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Eu,bs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Dr=new k,ZA=new ye,jA=new ye,xi=class extends Xi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uu*2*Math.atan(Math.tan(Zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,ZA,jA),t.subVectors(jA,ZA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yl=class extends Xi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends lh{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ql=class extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xa=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ia=-90,sa=1,va=class extends yi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xi(ia,sa,e,t);s.layers=this.layers,this.add(s);let r=new xi(ia,sa,e,t);r.layers=this.layers,this.add(r);let o=new xi(ia,sa,e,t);o.layers=this.layers,this.add(o);let a=new xi(ia,sa,e,t);a.layers=this.layers,this.add(a);let c=new xi(ia,sa,e,t);c.layers=this.layers,this.add(c);let l=new xi(ia,sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hp="\\[\\]\\.:\\/",$1=new RegExp("["+hp+"]","g"),fp="[^"+hp+"]",ey="[^"+hp.replace("\\.","")+"]",ty=/((?:WC+[\/:])*)/.source.replace("WC",fp),ny=/(WCOD+)?/.source.replace("WCOD",ey),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fp),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fp),ry=new RegExp("^"+ty+ny+iy+sy+"$"),oy=["material","materials","bones","map"],Su=["__proto__","constructor","prototype"],Ud=class{constructor(e,t,n){let s=n||xn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($1,"")}static parseTrackName(e){let t=ry.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){At("PropertyBinding: No target node found for track: "+this.path+".");return}if(Su.includes(n)||Su.includes(t.objectIndex)||Su.includes(s)||Su.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=Ud;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ST=new Float32Array(1),$A=new ht,ho=class{constructor(e,t,n=0,s=1/0){this.ray=new ma(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $A.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($A),this}intersectObject(e,t=!0,n=[]){return Nd(e,this,n,t),n.sort(eg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nd(e[s],this,n,t);return n.sort(eg),n}};Od=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function f0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dy(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],A=h[p];A.start<=_.start+_.count+1?_.count=Math.max(_.count,A.start+A.count-_.start):(++d,h[d]=A)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let A=h[p];i.bufferSubData(u,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}function nf(i,e,t){return new rc(i,{minFilter:ss,generateMipmaps:e,type:zn,colorSpace:Sl,depthBuffer:t})}function Ma(i,e,t){return new $t({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:_i,blending:po,depthTest:!1,depthWrite:!1})}function Wg(i){return Ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xg(i){return Ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Kw(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Zw(i,e,t,n,s,r){let o=new ct(0),a=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function _(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let m=E.mapping;(m===ur||m===Hr||m===Kl||m===Jl)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=A(T):E=e.get(E)}return E}function A(T){let E=T.background,m=d.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(T,m));let S=T.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==S){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new gp(i)),m.renderTarget=p.fromTexture(E,S,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(T){let E=!1,m=_(T);m===null?w(o,a):m&&m.isColor&&(w(m,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,E){let m=_(E);m&&m.isCubeTexture?(l===void 0&&(l=new Ht(new ii(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:go(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,D,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jw.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d0),l.material.toneMapped=Wt.getTransfer(m.colorSpace)!==tn,(u!==m||f!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Ht(new bn(2,2),new $t({name:"BackgroundMaterial",uniforms:go(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(m.colorSpace)!==tn,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,E){T.getRGB($h,up(i)),t.buffers.color.setClear($h.r,$h.g,$h.b,E,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:x,addToRenderList:g,dispose:y}}function jw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(v,C,I,F,B){let z=!1,N=f(v,F,I,C);r!==N&&(r=N,l(r.object)),z=d(v,F,I,B),z&&p(v,F,I,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(v,C,I,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,C,I,F){let B=F.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let N=v.isInstancedMesh===!0?v.id:0,Q=z[N];Q===void 0&&(Q={},z[N]=Q);let H=Q[I.id];H===void 0&&(H={},Q[I.id]=H);let J=H[B];return J===void 0&&(J=h(c()),H[B]=J),J}function h(v){let C=[],I=[],F=[];for(let B=0;B<t;B++)C[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:v,attributes:{},index:null}}function d(v,C,I,F){let B=r.attributes,z=C.attributes,N=0,Q=I.getAttributes();for(let H in Q)if(Q[H].location>=0){let V=B[H],W=z[H];if(W===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function p(v,C,I,F){let B={},z=C.attributes,N=0,Q=I.getAttributes();for(let H in Q)if(Q[H].location>=0){let V=z[H];V===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),B[H]=W,N++}r.attributes=B,r.attributesNum=N,r.index=F}function _(){let v=r.newAttributes;for(let C=0,I=v.length;C<I;C++)v[C]=0}function A(v){x(v,0)}function x(v,C){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),B[v]!==C&&(i.vertexAttribDivisor(v,C),B[v]=C)}function g(){let v=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==v[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function w(v,C,I,F,B,z,N){N===!0?i.vertexAttribIPointer(v,C,I,B,z):i.vertexAttribPointer(v,C,I,F,B,z)}function y(v,C,I,F){_();let B=F.attributes,z=I.getAttributes(),N=C.defaultAttributeValues;for(let Q in z){let H=z[Q];if(H.location>=0){let J=B[Q];if(J===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let V=J.normalized,W=J.itemSize,$=e.get(J);if($===void 0)continue;let K=$.buffer,ne=$.type,X=$.bytesPerElement,fe=ne===i.INT||ne===i.UNSIGNED_INT||J.gpuType===fh;if(J.isInterleavedBufferAttribute){let ie=J.data,te=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,he=J.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)x(H.location+_e,ie.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let _e=0;_e<H.locationSize;_e++)A(H.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<H.locationSize;_e++)w(H.location+_e,W/H.locationSize,ne,V,te*X,(he+W/H.locationSize*_e)*X,fe)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)x(H.location+ie,J.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<H.locationSize;ie++)A(H.location+ie);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ie=0;ie<H.locationSize;ie++)w(H.location+ie,W/H.locationSize,ne,V,W*X,W/H.locationSize*ie*X,fe)}}else if(N!==void 0){let V=N[Q];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(H.location,V);break;case 3:i.vertexAttrib3fv(H.location,V);break;case 4:i.vertexAttrib4fv(H.location,V);break;default:i.vertexAttrib1fv(H.location,V)}}}}g()}function T(){D();for(let v in n){let C=n[v];for(let I in C){let F=C[I];for(let B in F){let z=F[B];for(let N in z)u(z[N].object),delete z[N];delete F[B]}}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let I in C){let F=C[I];for(let B in F){let z=F[B];for(let N in z)u(z[N].object),delete z[N];delete F[B]}}delete n[v.id]}function m(v){for(let C in n){let I=n[C];for(let F in I){let B=I[F];if(B[v.id]===void 0)continue;let z=B[v.id];for(let N in z)u(z[N].object),delete z[N];delete B[v.id]}}}function S(v){for(let C in n){let I=n[C],F=v.isInstancedMesh===!0?v.id:0,B=I[F];if(B!==void 0){for(let z in B){let N=B[z];for(let Q in N)u(N[Q].object),delete N[Q];delete B[z]}delete I[F],Object.keys(I).length===0&&delete n[C]}}}function D(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:A,disableUnusedAttributes:g}}function $w(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eE(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==rs&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let S=m===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==si&&m!==di&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(At("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:A,maxAttributes:x,maxVertexUniforms:g,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:E}}function tE(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zi,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,A=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!A)r?u(null):l();else{let g=r?0:n,w=g*4,y=x.clippingState||null;c.value=y,y=u(p,h,w,d);for(let T=0;T!==w;++T)y[T]=t[T];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,A=null;if(_!==0){if(A=c.value,p!==!0||A===null){let x=d+_*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(A===null||A.length<x)&&(A=new Float32Array(x));for(let w=0,y=d;w!==_;++w,y+=4)o.copy(f[w]).applyMatrix4(g,a),o.normal.toArray(A,y),A[y+3]=o.constant}c.value=A,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,A}}function aE(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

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
	`)}function lE(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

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
	`)}function cE(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iE}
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
	`)}function uE(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Kl||d===Jl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new rc(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Kl||d===Jl,_=d===ur||d===Hr;if(p||_){let A=t.get(h),x=A!==void 0?A.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new sf(i)),A=p?n.fromEquirectangular(h,A):n.fromCubemap(h,A),A.texture.pmremVersion=h.pmremVersion,t.set(h,A),A.texture;if(A!==void 0)return A.texture;{let g=h.image;return p&&g&&g.height>0||_&&g&&c(g)?(n===null&&(n=new sf(i)),A=p?n.fromEquirectangular(h):n.fromCubemap(h),A.texture.pmremVersion=h.pmremVersion,t.set(h,A),h.addEventListener("dispose",u),A.texture):null}}}return h}function a(h,d){return d===Kl?h.mapping=ur:d===Jl&&(h.mapping=Hr),h}function c(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hE(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ds("WebGLRenderer: "+n+" extension not supported."),s}}}function fE(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let A in p.attributes)e.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let A in _)e.update(_[A],i.ARRAY_BUFFER)}function f(p){let _=p.index,A=p.attributes.position,x=0;if(A===void 0)return;let g=_!==null?_.count:A.count-1,w=A.count>=65535?ar:or,y=new w(Math.ceil(g/3)*6,1),T=y.array;if(_!==null){let m=_.array;x=_.version;for(let S=0,D=0;S<g;S+=3){let M=m[S+0],v=m[S+1],C=m[S+2];T[D++]=M,T[D++]=v,T[D++]=v,T[D++]=C,T[D++]=C,T[D++]=M}}else{x=A.version;for(let m=0,S=0;m<g;m+=3){let D=m+0,M=m+1,v=m+2;T[S++]=D,T[S++]=M,T[S++]=M,T[S++]=v,T[S++]=v,T[S++]=D}}y.version=x;let E=r.get(p);E&&e.remove(E),r.set(p,y)}function h(p){let _=r.get(p);if(_){let A=p.index;A!==null&&_.version<A.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function dE(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let A=0;A<d;A++)_+=h[A];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function pE(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mE(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let D=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*f),m=new Dl(E,y,T,f);m.type=di,m.needsUpdate=!0;let S=w*4;for(let M=0;M<f;M++){let v=A[M],C=x[M],I=g[M],F=y*T*4*M;for(let B=0;B<v.count;B++){let z=B*S;d===!0&&(s.fromBufferAttribute(v,B),E[F+z+0]=s.x,E[F+z+1]=s.y,E[F+z+2]=s.z,E[F+z+3]=0),p===!0&&(s.fromBufferAttribute(C,B),E[F+z+4]=s.x,E[F+z+5]=s.y,E[F+z+6]=s.z,E[F+z+7]=0),_===!0&&(s.fromBufferAttribute(I,B),E[F+z+8]=s.x,E[F+z+9]=s.y,E[F+z+10]=s.z,E[F+z+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:m,size:new ye(y,T)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function AE(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function xE(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new qt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ht(u,f),d=new Yl(-1,1,1,-1,0,1),p=null,_=null,A=!1,x,g=null,w=[],y=!1,T=performance.now();this.setSize=function(E,m){o.setSize(E,m),a!==null&&a.setSize(E,m),c!==null&&c.setSize(E,m);for(let S=0;S<w.length;S++){let D=w[S];D.setSize&&D.setSize(E,m)}},this.setEffects=function(E){w=E,y=w.length>0&&w[0].isRenderPass===!0;let m=o.width,S=o.height;w.length>0&&a===null&&(a=new mn(m,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new mn(m,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(M=>M.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new As(m,S),r===!0&&(l.format=Fs,l.type=Ao)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let M=0;M<w.length;M++){let v=w[M];v.setSize&&v.setSize(m,S),D&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(l)}},this.begin=function(E,m){if(A||E.toneMapping===Ls&&w.length===0)return!1;if(g=m,m!==null){let S=m.width,D=m.height;(o.width!==S||o.height!==D)&&this.setSize(S,D)}return y===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=Ls,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=x,A=!0;let m=performance.now(),S=(m-T)/1e3;T=m;let D=o,M=a;for(let v=0;v<w.length;v++){let C=w[v];C.enabled!==!1&&(C.render(E,M,D,S),C.needsSwap!==!1&&(D=M,M=M===a?c:a))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,f.defines={},Wt.getTransfer(p)===tn&&(f.defines.SRGB_TRANSFER="");let v=gE[_];v&&(f.defines[v]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(g),E.render(h,d),g=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}function ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kg[s];if(r===void 0&&(r=new Float32Array(s),Kg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function of(i,e){let t=Jg[e];t===void 0&&(t=new Int32Array(e),Jg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;i.uniform2fv(this.addr,e),qn(t,e)}}function _E(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yn(t,e))return;i.uniform3fv(this.addr,e),qn(t,e)}}function wE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;i.uniform4fv(this.addr,e),qn(t,e)}}function EE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;$g.set(n),i.uniformMatrix2fv(this.addr,!1,$g),qn(t,n)}}function SE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;jg.set(n),i.uniformMatrix3fv(this.addr,!1,jg),qn(t,n)}}function ME(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;Zg.set(n),i.uniformMatrix4fv(this.addr,!1,Zg),qn(t,n)}}function bE(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function TE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;i.uniform2iv(this.addr,e),qn(t,e)}}function DE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;i.uniform3iv(this.addr,e),qn(t,e)}}function CE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;i.uniform4iv(this.addr,e),qn(t,e)}}function RE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function BE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;i.uniform2uiv(this.addr,e),qn(t,e)}}function IE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;i.uniform3uiv(this.addr,e),qn(t,e)}}function PE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;i.uniform4uiv(this.addr,e),qn(t,e)}}function af(i){return i.version===0&&(i.compareFunction=op,i.needsUpdate=!0),i}function LE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=af(g0):r=A0,t.setTexture2D(e||r,s)}function FE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||y0,s)}function UE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=af(x0):r=_0,t.setTextureCube(e||r,s)}function NE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||v0,s)}function OE(i){switch(i){case 5126:return vE;case 35664:return yE;case 35665:return _E;case 35666:return wE;case 35674:return EE;case 35675:return SE;case 35676:return ME;case 5124:case 35670:return bE;case 35667:case 35671:return TE;case 35668:case 35672:return DE;case 35669:case 35673:return CE;case 5125:return RE;case 36294:return BE;case 36295:return IE;case 36296:return PE;case 35678:case 36198:case 36298:case 36306:case 35682:return LE;case 35679:case 36299:case 36307:return FE;case 35680:case 36300:case 36308:case 36293:return UE;case 36289:case 36303:case 36311:case 36292:return NE}}function zE(i,e){i.uniform1fv(this.addr,e)}function kE(i,e){let t=ba(e,this.size,2);i.uniform2fv(this.addr,t)}function HE(i,e){let t=ba(e,this.size,3);i.uniform3fv(this.addr,t)}function GE(i,e){let t=ba(e,this.size,4);i.uniform4fv(this.addr,t)}function VE(i,e){let t=ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function QE(i,e){let t=ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function WE(i,e){let t=ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function XE(i,e){i.uniform1iv(this.addr,e)}function YE(i,e){i.uniform2iv(this.addr,e)}function qE(i,e){i.uniform3iv(this.addr,e)}function KE(i,e){i.uniform4iv(this.addr,e)}function JE(i,e){i.uniform1uiv(this.addr,e)}function ZE(i,e){i.uniform2uiv(this.addr,e)}function jE(i,e){i.uniform3uiv(this.addr,e)}function $E(i,e){i.uniform4uiv(this.addr,e)}function eS(i,e,t){let n=this.cache,s=e.length,r=of(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=af(g0):o=A0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tS(i,e,t){let n=this.cache,s=e.length,r=of(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||y0,r[o])}function nS(i,e,t){let n=this.cache,s=e.length,r=of(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=af(x0):o=_0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function iS(i,e,t){let n=this.cache,s=e.length,r=of(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||v0,r[o])}function sS(i){switch(i){case 5126:return zE;case 35664:return kE;case 35665:return HE;case 35666:return GE;case 35674:return VE;case 35675:return QE;case 35676:return WE;case 5124:case 35670:return XE;case 35667:case 35671:return YE;case 35668:case 35672:return qE;case 35669:case 35673:return KE;case 5125:return JE;case 36294:return ZE;case 36295:return jE;case 36296:return $E;case 35678:case 36198:case 36298:case 36306:case 35682:return eS;case 35679:case 36299:case 36307:return tS;case 35680:case 36300:case 36308:case 36293:return nS;case 36289:case 36303:case 36311:case 36292:return iS}}function e0(i,e){i.seq.push(e),i.map[e.id]=e}function rS(i,e,t){let n=i.name,s=n.length;for(mp.lastIndex=0;;){let r=mp.exec(n),o=mp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){e0(t,l===void 0?new xp(a,i,e):new vp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new yp(a),e0(t,f)),t=f}}}function t0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function lS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function cS(i){Wt._getMatrix(n0,Wt.workingColorSpace,i);let e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Ml:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function i0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lS(i.getShaderSource(e),a)}else return r}function uS(i,e){let t=cS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function fS(i,e){let t=hS[e];return t===void 0?(At("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function dS(){Wt.getLuminanceCoefficients(ef);let i=ef.x.toFixed(4),e=ef.y.toFixed(4),t=ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function mS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function AS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sc(i){return i!==""}function s0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function r0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function _p(i){return i.replace(gS,xS)}function xS(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _p(t)}function o0(i){return i.replace(vS,yS)}function yS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wS(i){return _S[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function SS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ES[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function bS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":MS[i.combine]||"ENVMAP_BLENDING_NONE"}function TS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=wS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=SS(t),f=bS(t),h=pS(t),d=mS(r),p=s.createProgram(),_,A,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),_.length>0&&(_+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),A.length>0&&(A+=`
`)):(_=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),A=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,uS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),o=_p(o),o=s0(o,t),o=r0(o,t),a=_p(a),a=s0(a,t),a=r0(a,t),o=o0(o),a=o0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,A=["#define varying in",t.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let g=x+_+o,w=x+A+a,y=t0(s,s.VERTEX_SHADER,g),T=t0(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(M){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",F=v.trim(),B=C.trim(),z=I.trim(),N=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let H=i0(s,y,"vertex"),J=i0(s,T,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+H+`
`+J)}else F!==""?At("WebGLProgram: Program Info Log:",F):(B===""||z==="")&&(Q=!1);Q&&(M.diagnostics={runnable:N,programLog:F,vertexShader:{log:B,prefix:_},fragmentShader:{log:z,prefix:A}})}s.deleteShader(y),s.deleteShader(T),m=new Sa(s,p),S=AS(s,p)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,oS)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function CS(i){return i===Gr||i===tc||i===nc}function RS(i,e,t,n,s,r){let o=new ua,a=new wp,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,S,D,M,v,C){let I=M.fog,F=v.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?M.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=e.get(m.envMap||B,z),Q=h[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&At("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=J!==void 0?J.length:0,W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let $,K,ne,X;if(Q){let Ve=Ns[Q];$=Ve.vertexShader,K=Ve.fragmentShader}else{$=m.vertexShader,K=m.fragmentShader;let Ve=a.getVertexShaderStage(m),Et=a.getFragmentShaderStage(m);a.update(m,Ve,Et),ne=Ve.id,X=Et.id}let fe=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),te=v.isInstancedMesh===!0,he=v.isBatchedMesh===!0,_e=!!m.map,le=!!m.matcap,Xe=!!N,ae=Xe&&N.isPMREMTexture===!0,ve=!!m.aoMap,we=!!m.lightMap,Fe=!!m.bumpMap&&m.wireframe===!1,be=!!m.normalMap,He=!!m.displacementMap,Ye=!!m.emissiveMap,st=!!m.metalnessMap,ot=!!m.roughnessMap,Mt=m.anisotropy>0,Y=m.clearcoat>0,an=m.diffuseRoughness>0,wt=m.dispersion>0,rn=m.retroreflectivity>0,Re=m.iridescence>0,bt=m.sheen>0,Ke=m.transmission>0,xt=Mt&&!!m.anisotropyMap,O=Y&&!!m.clearcoatMap,R=Y&&!!m.clearcoatNormalMap,ee=Y&&!!m.clearcoatRoughnessMap,Se=an&&!!m.diffuseRoughnessMap,xe=Re&&!!m.iridescenceMap,Be=Re&&!!m.iridescenceThicknessMap,Le=bt&&!!m.sheenColorMap,me=bt&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,Ie=!!m.specularColorMap,Ze=!!m.specularIntensityMap,G=Ke&&!!m.transmissionMap,de=Ke&&!!m.thicknessMap,Me=!!m.gradientMap,Te=!!m.alphaMap,Ce=m.alphaTest>0,Pe=!!m.alphaHash,pt=!!m.extensions,Ee=Ls;m.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ut=ae?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$e={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:K,defines:m.defines,customVertexShaderID:ne,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:he,batchingColor:he&&v._colorsTexture!==null,instancing:te,instancingColor:te&&v.instanceColor!==null,instancingMorph:te&&v.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:_e,matcap:le,envMap:Xe,envMapMode:Xe&&N.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:ve,lightMap:we,bumpMap:Fe,normalMap:be,displacementMap:He,emissiveMap:Ye,normalMapObjectSpace:be&&m.normalMapType===Sg,normalMapTangentSpace:be&&m.normalMapType===qh,packedNormalMap:be&&m.normalMapType===qh&&CS(m.normalMap.format),metalnessMap:st,roughnessMap:ot,anisotropy:Mt,anisotropyMap:xt,clearcoat:Y,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:ee,diffuseRoughness:an,diffuseRoughnessMap:Se,dispersion:wt,retroreflection:rn,iridescence:Re,iridescenceMap:xe,iridescenceThicknessMap:Be,sheen:bt,sheenColorMap:Le,sheenRoughnessMap:me,specularMap:Ae,specularColorMap:Ie,specularIntensityMap:Ze,transmission:Ke,transmissionMap:G,thicknessMap:de,gradientMap:Me,opaque:m.transparent===!1&&m.blending===_a&&m.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Pe,combine:m.combine,mapUv:_e&&d(m.map.channel),aoMapUv:ve&&d(m.aoMap.channel),lightMapUv:we&&d(m.lightMap.channel),bumpMapUv:Fe&&d(m.bumpMap.channel),normalMapUv:be&&d(m.normalMap.channel),displacementMapUv:He&&d(m.displacementMap.channel),emissiveMapUv:Ye&&d(m.emissiveMap.channel),metalnessMapUv:st&&d(m.metalnessMap.channel),roughnessMapUv:ot&&d(m.roughnessMap.channel),anisotropyMapUv:xt&&d(m.anisotropyMap.channel),clearcoatMapUv:O&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(m.sheenRoughnessMap.channel),specularMapUv:Ae&&d(m.specularMap.channel),specularColorMapUv:Ie&&d(m.specularColorMap.channel),specularIntensityMapUv:Ze&&d(m.specularIntensityMap.channel),transmissionMapUv:G&&d(m.transmissionMap.channel),thicknessMapUv:de&&d(m.thicknessMap.channel),alphaMapUv:Te&&d(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Mt),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!F.attributes.uv&&(_e||Te),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&be===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:W,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:_e&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===tn,decodeVideoTextureEmissive:Ye&&m.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(m.emissiveMap.colorSpace)===tn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===On,flipSided:m.side===_i,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&m.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)S.push(D),S.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(A(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function A(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function g(m){let S=h[m.type],D;if(S){let M=Ns[S];D=jh.clone(M.uniforms)}else D=m.uniforms;return D}function w(m,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new TS(i,S,m,s),l.push(D),u.set(S,D)),D}function y(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){a.remove(m)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:g,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:E}}function BS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function IS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function l0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function c0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,A,x){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:A,group:x},i[e]=g):(g.id=h.id,g.object=h,g.geometry=d,g.material=p,g.materialVariant=o(h),g.groupOrder=_,g.renderOrder=h.renderOrder,g.z=A,g.group=x),e++,g}function c(h,d,p,_,A,x,g){g.reversedDepth===!0&&(A=-A);let w=a(h,d,p,_,A,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function l(h,d,p,_,A,x){let g=a(h,d,p,_,A,x);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function u(h,d){t.length>1&&t.sort(h||IS),n.length>1&&n.sort(d||l0),s.length>1&&s.sort(d||l0)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function PS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new c0,i.set(n,[o])):s>=r.length?(o=new c0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function LS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ct};break;case"SpotLight":t={position:new k,direction:new k,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function FS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function NS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OS(i){let e=new LS,t=FS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ht,o=new ht;function a(l){let u=0,f=0,h=0,d=0,p=0,_=0,A=0,x=0,g=0,w=0,y=0,T=0,E=0,m=0,S=0,D=0;l.sort(NS);for(let v=0,C=l.length;v<C;v++){let I=l[v],F=I.color,B=I.intensity,z=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gr?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*B,f+=F.g*B,h+=F.b*B;else if(I.isSunLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,J=t.get(I);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=N;let V=H.getViewportCount();for(let W=0;W<V;W++)n.sunShadowMatrix[_+W]=H.getMatrix(W),n.sunShadowCascade[_+W]=H._cascadeData[W];_+=V,p++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,J=t.get(I);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.directionalShadow[A]=J,n.directionalShadowMap[A]=N,n.directionalShadowMatrix[A]=I.shadow.matrix,T++}n.directional[A]=Q,A++}else if(I.isSpotLight){let Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(B),Q.distance=z,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[g]=Q;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[g]=H.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.spotShadow[g]=J,n.spotShadowMap[g]=N,m++}g++}else if(I.isRectAreaLight){let Q=e.get(I);Q.color.copy(F).multiplyScalar(B),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=Q,w++}else if(I.isPointLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let H=I.shadow,J=t.get(I);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=I.shadow.matrix,E++}n.point[x]=Q,x++}else if(I.isHemisphereLight){let Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(B),Q.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[y]=Q,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let M=n.hash;(M.sunLength!==d||M.directionalLength!==A||M.pointLength!==x||M.spotLength!==g||M.rectAreaLength!==w||M.hemiLength!==y||M.numSunShadows!==p||M.numDirectionalShadows!==T||M.numPointShadows!==E||M.numSpotShadows!==m||M.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=A,n.spot.length=g,n.rectArea.length=w,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,M.sunLength=d,M.directionalLength=A,M.pointLength=x,M.spotLength=g,M.rectAreaLength=w,M.hemiLength=y,M.numSunShadows=p,M.numDirectionalShadows=T,M.numPointShadows=E,M.numSpotShadows=m,M.numSpotMaps=S,n.version=US++)}function c(l,u){let f=0,h=0,d=0,p=0,_=0,A=0,x=u.matrixWorldInverse;for(let g=0,w=l.length;g<w;g++){let y=l[g];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),h++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let T=n.hemi[A];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),A++}}}return{setup:a,setupView:c,state:n}}function u0(i){let e=new OS(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new u0(i),e.set(s,[a])):r>=o.length?(a=new u0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function QS(i,e,t){let n=new Ir,s=new ye,r=new ye,o=new Ct,a=new Ku,c=new Ju,l={},u=t.maxTextureSize,f={[zr]:_i,[_i]:zr,[On]:On},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:kS,fragmentShader:HS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(p,h),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let x=this.type;this.render=function(E,m,S){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||E.length===0)return;this.type===ig&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let D=i.getRenderTarget(),M=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),C=i.state;C.setBlending(po),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=x!==this.type;I&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=E.length;F<B;F++){let z=E[F],N=z.shadow;if(N===void 0){At("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Q=N.getFrameExtents();s.multiply(Q),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ya){if(z.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new mn(s.x,s.y,{format:Gr,type:zn,minFilter:ni,magFilter:ni,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new As(s.x,s.y,di),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Cs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn}else z.isPointLight?(N.map=new rc(s.x),N.map.depthTexture=new Fl(s.x,vs)):(N.map=new mn(s.x,s.y),N.map.depthTexture=new As(s.x,s.y,vs)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Cs,this.type===fo?(N.map.depthTexture.compareFunction=H?rp:sp,N.map.depthTexture.minFilter=ni,N.map.depthTexture.magFilter=ni):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let J=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,S);let V=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let W=0;W<J;W++){let $=N.getCamera(W);if(z.isPointLight){let K=N.camera,ne=N.matrix,X=z.distance||K.far;X!==K.far&&(K.far=X,K.updateProjectionMatrix()),ic.setFromMatrixPosition(z.matrixWorld),K.position.copy(ic),Ap.copy(K.position),Ap.add(GS[W]),K.up.copy(VS[W]),K.lookAt(Ap),K.updateMatrixWorld(),ne.makeTranslation(-ic.x,-ic.y,-ic.z),h0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(h0,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,W),i.clear();else{W===0&&(i.setRenderTarget(N.map),i.clear());let K=N.getViewport(W);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(o)}n=N.getFrustum(W),y(m,S,$,z,V,this.type)}N.isPointLightShadow!==!0&&this.type===ya&&g(N,S),N.needsUpdate=!1}x=this.type,A.needsUpdate=!1,i.setRenderTarget(D,M,v)};function g(E,m){let S=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new mn(s.x,s.y,{format:Gr,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,S,h,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,S,d,_,null)}function w(E,m,S,D){let M=null,v=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(v!==void 0)M=v;else if(M=S.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let C=M.uuid,I=m.uuid,F=l[C];F===void 0&&(F={},l[C]=F);let B=F[I];B===void 0&&(B=M.clone(),F[I]=B,m.addEventListener("dispose",T)),M=B}if(M.visible=m.visible,M.wireframe=m.wireframe,D===ya?M.side=m.shadowSide!==null?m.shadowSide:m.side:M.side=m.shadowSide!==null?m.shadowSide:f[m.side],M.alphaMap=m.alphaMap,M.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,M.map=m.map,M.clipShadows=m.clipShadows,M.clippingPlanes=m.clippingPlanes,M.clipIntersection=m.clipIntersection,M.displacementMap=m.displacementMap,M.displacementScale=m.displacementScale,M.displacementBias=m.displacementBias,M.wireframeLinewidth=m.wireframeLinewidth,M.linewidth=m.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=i.properties.get(M);C.light=S}return M}function y(E,m,S,D,M,v){if(E.visible===!1)return;if(E.layers.test(M)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===ya)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let F=e.update(E),B=E.material;if(Array.isArray(B)){let z=F.groups;for(let N=0,Q=z.length;N<Q;N++){let H=z[N],J=B[H.materialIndex];if(J&&J.visible){let V=w(E,J,D,v);E.onBeforeShadow(i,E,m,S,F,V,H),i.renderBufferDirect(S,null,F,V,E,H),E.onAfterShadow(i,E,m,S,F,V,H)}}}else if(B.visible){let z=w(E,B,D,v);E.onBeforeShadow(i,E,m,S,F,z,null),i.renderBufferDirect(S,null,F,z,E,null),E.onAfterShadow(i,E,m,S,F,z,null)}}let I=E.children;for(let F=0,B=I.length;F<B;F++)y(I[F],m,S,D,M,v)}function T(E){E.target.removeEventListener("dispose",T);for(let S in l){let D=l[S],M=E.target.uuid;M in D&&(D[M].dispose(),delete D[M])}}}function WS(i,e){function t(){let G=!1,de=new Ct,Me=null,Te=new Ct(0,0,0,0);return{setMask:function(Ce){Me!==Ce&&!G&&(i.colorMask(Ce,Ce,Ce,Ce),Me=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,Pe,pt,Ee,ut){ut===!0&&(Ce*=Ee,Pe*=Ee,pt*=Ee),de.set(Ce,Pe,pt,Ee),Te.equals(de)===!1&&(i.clearColor(Ce,Pe,pt,Ee),Te.copy(de))},reset:function(){G=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let G=!1,de=!1,Me=null,Te=null,Ce=null;return{setReversed:function(Pe){if(de!==Pe){let pt=e.get("EXT_clip_control");Pe?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),de=Pe;let Ee=Ce;Ce=null,this.setClear(Ee)}},getReversed:function(){return de},setTest:function(Pe){Pe?ie(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Pe){Me!==Pe&&!G&&(i.depthMask(Pe),Me=Pe)},setFunc:function(Pe){if(de&&(Pe=Lg[Pe]),Te!==Pe){switch(Pe){case Tu:i.depthFunc(i.NEVER);break;case Du:i.depthFunc(i.ALWAYS);break;case Cu:i.depthFunc(i.LESS);break;case oa:i.depthFunc(i.LEQUAL);break;case Ru:i.depthFunc(i.EQUAL);break;case Bu:i.depthFunc(i.GEQUAL);break;case Iu:i.depthFunc(i.GREATER);break;case Pu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Pe}},setLocked:function(Pe){G=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,de&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){G=!1,Me=null,Te=null,Ce=null,de=!1}}}function s(){let G=!1,de=null,Me=null,Te=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null;return{setTest:function($e){G||($e?ie(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!G&&(i.stencilMask($e),de=$e)},setFunc:function($e,Ve,Et){(Me!==$e||Te!==Ve||Ce!==Et)&&(i.stencilFunc($e,Ve,Et),Me=$e,Te=Ve,Ce=Et)},setOp:function($e,Ve,Et){(Pe!==$e||pt!==Ve||Ee!==Et)&&(i.stencilOp($e,Ve,Et),Pe=$e,pt=Ve,Ee=Et)},setLocked:function($e){G=$e},setClear:function($e){ut!==$e&&(i.clearStencil($e),ut=$e)},reset:function(){G=!1,de=null,Me=null,Te=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,A=!1,x=null,g=null,w=null,y=null,T=null,E=null,m=null,S=new ct(0,0,0),D=0,M=!1,v=null,C=null,I=null,F=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=Q>=2);let J=null,V={},W=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),K=new Ct().fromArray(W),ne=new Ct().fromArray($);function X(G,de,Me,Te){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(G,Pe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Me;pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(de+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let fe={};fe[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(oa),be(!1),He(zd),ie(i.CULL_FACE),we(po);function ie(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function te(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function he(G,de){return G===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===de&&h[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),h[i.DRAW_FRAMEBUFFER]=de,h[i.READ_FRAMEBUFFER]=de,!0):h[G]===de?!1:(i.bindFramebuffer(G,de),h[G]=de,!0)}function _e(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),h[G]||null}function le(G,de){let Me=p,Te=!1;if(G){Me=d.get(de),Me===void 0&&(Me=[],d.set(de,Me));let Ce=G.textures;if(Me.length!==Ce.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,pt=Ce.length;Pe<pt;Pe++)Me[Pe]=i.COLOR_ATTACHMENT0+Pe;Me.length=Ce.length,Te=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Me)}function Xe(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let ae={[mo]:i.FUNC_ADD,[sg]:i.FUNC_SUBTRACT,[rg]:i.FUNC_REVERSE_SUBTRACT};ae[og]=i.MIN,ae[ag]=i.MAX;let ve={[is]:i.ZERO,[Tn]:i.ONE,[lg]:i.SRC_COLOR,[kr]:i.SRC_ALPHA,[pg]:i.SRC_ALPHA_SATURATE,[fg]:i.DST_COLOR,[ug]:i.DST_ALPHA,[cg]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[dg]:i.ONE_MINUS_DST_COLOR,[hg]:i.ONE_MINUS_DST_ALPHA,[mg]:i.CONSTANT_COLOR,[Ag]:i.ONE_MINUS_CONSTANT_COLOR,[gg]:i.CONSTANT_ALPHA,[xg]:i.ONE_MINUS_CONSTANT_ALPHA};function we(G,de,Me,Te,Ce,Pe,pt,Ee,ut,$e){if(G===po){A===!0&&(te(i.BLEND),A=!1);return}if(A===!1&&(ie(i.BLEND),A=!0),G!==ns){if(G!==x||$e!==M){if((g!==mo||T!==mo)&&(i.blendEquation(i.FUNC_ADD),g=mo,T=mo),$e)switch(G){case _a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kd:i.blendFunc(i.ONE,i.ONE);break;case Hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",G);break}else switch(G){case _a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",G);break}w=null,y=null,E=null,m=null,S.set(0,0,0),D=0,x=G,M=$e}return}Ce=Ce||de,Pe=Pe||Me,pt=pt||Te,(de!==g||Ce!==T)&&(i.blendEquationSeparate(ae[de],ae[Ce]),g=de,T=Ce),(Me!==w||Te!==y||Pe!==E||pt!==m)&&(i.blendFuncSeparate(ve[Me],ve[Te],ve[Pe],ve[pt]),w=Me,y=Te,E=Pe,m=pt),(Ee.equals(S)===!1||ut!==D)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ut),S.copy(Ee),D=ut),x=G,M=!1}function Fe(G,de){G.side===On?te(i.CULL_FACE):ie(i.CULL_FACE);let Me=G.side===_i;de&&(Me=!Me),be(Me),G.blending===_a&&G.transparent===!1?we(po):we(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Te=G.stencilWrite;a.setTest(Te),Te&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),st(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(G){v!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),v=G)}function He(G){G!==tg?(ie(i.CULL_FACE),G!==C&&(G===zd?i.cullFace(i.BACK):G===ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),C=G}function Ye(G){G!==I&&(N&&i.lineWidth(G),I=G)}function st(G,de,Me){G?(ie(i.POLYGON_OFFSET_FILL),(F!==de||B!==Me)&&(F=de,B=Me,o.getReversed()&&(de=-de,Me=-Me),i.polygonOffset(de,Me))):te(i.POLYGON_OFFSET_FILL)}function ot(G){G?ie(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Mt(G){G===void 0&&(G=i.TEXTURE0+z-1),J!==G&&(i.activeTexture(G),J=G)}function Y(G,de,Me){Me===void 0&&(J===null?Me=i.TEXTURE0+z-1:Me=J);let Te=V[Me];Te===void 0&&(Te={type:void 0,texture:void 0},V[Me]=Te),(Te.type!==G||Te.texture!==de)&&(J!==Me&&(i.activeTexture(Me),J=Me),i.bindTexture(G,de||fe[G]),Te.type=G,Te.texture=de)}function an(){let G=V[J];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function rn(){try{i.compressedTexImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function Re(){try{i.texSubImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function bt(){try{i.texSubImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function O(){try{i.texStorage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function R(){try{i.texStorage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function ee(){try{i.texImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function Se(){try{i.texImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function xe(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function Be(G,de){f[G]!==de&&(i.pixelStorei(G,de),f[G]=de)}function Le(G){K.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),K.copy(G))}function me(G){ne.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ne.copy(G))}function Ae(G,de){let Me=l.get(de);Me===void 0&&(Me=new WeakMap,l.set(de,Me));let Te=Me.get(G);Te===void 0&&(Te=i.getUniformBlockIndex(de,G.name),i.uniformBlockBinding(de,Te,Te),Me.set(G,Te))}function Ie(G,de,Me){let Ce=l.get(de).get(G);c[Ce]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Me),c[Ce]=Me)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,V={},h={},c={},d=new WeakMap,p=[],_=null,A=!1,x=null,g=null,w=null,y=null,T=null,E=null,m=null,S=new ct(0,0,0),D=0,M=!1,v=null,C=null,I=null,F=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:te,bindFramebuffer:he,getBoundFramebuffer:_e,drawBuffers:le,useProgram:Xe,setBlending:we,setMaterial:Fe,setFlipSided:be,setCullFace:He,setLineWidth:Ye,setPolygonOffset:st,setScissorTest:ot,activeTexture:Mt,bindTexture:Y,unbindTexture:an,compressedTexImage2D:wt,compressedTexImage3D:rn,texImage2D:ee,texImage3D:Se,pixelStorei:Be,getParameter:xe,updateUBOMapping:Ae,uniformBlockBinding:Ie,texStorage2D:O,texStorage3D:R,texSubImage2D:Re,texSubImage3D:bt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:xt,scissor:Le,viewport:me,reset:Ze}}function XS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(O=>p.delete(O)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,R){return A?new OffscreenCanvas(O,R):bl("canvas")}function g(O,R,ee){let Se=1,xe=xt(O);if((xe.width>ee||xe.height>ee)&&(Se=ee/Math.max(xe.width,xe.height)),Se<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Be=Math.floor(Se*xe.width),Le=Math.floor(Se*xe.height);h===void 0&&(h=x(Be,Le));let me=R?x(Be,Le):h;return me.width=Be,me.height=Le,me.getContext("2d").drawImage(O,0,0,Be,Le),At("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Be+"x"+Le+")."),me}else return"data"in O&&At("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),O;return O}function w(O){return O.type===di&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){i.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(O,R,ee,Se,xe,Be=!1){if(O!==null){if(i[O]!==void 0)return i[O];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Le;Se&&(Le=e.get("EXT_texture_norm16"),Le||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=R;if(R===i.RED&&(ee===i.FLOAT&&(me=i.R32F),ee===i.HALF_FLOAT&&(me=i.R16F),ee===i.UNSIGNED_BYTE&&(me=i.R8),ee===i.UNSIGNED_SHORT&&Le&&(me=Le.R16_EXT),ee===i.SHORT&&Le&&(me=Le.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.R8UI),ee===i.UNSIGNED_SHORT&&(me=i.R16UI),ee===i.UNSIGNED_INT&&(me=i.R32UI),ee===i.BYTE&&(me=i.R8I),ee===i.SHORT&&(me=i.R16I),ee===i.INT&&(me=i.R32I)),R===i.RG&&(ee===i.FLOAT&&(me=i.RG32F),ee===i.HALF_FLOAT&&(me=i.RG16F),ee===i.UNSIGNED_BYTE&&(me=i.RG8),ee===i.UNSIGNED_SHORT&&Le&&(me=Le.RG16_EXT),ee===i.SHORT&&Le&&(me=Le.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RG8UI),ee===i.UNSIGNED_SHORT&&(me=i.RG16UI),ee===i.UNSIGNED_INT&&(me=i.RG32UI),ee===i.BYTE&&(me=i.RG8I),ee===i.SHORT&&(me=i.RG16I),ee===i.INT&&(me=i.RG32I)),R===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ee===i.UNSIGNED_INT&&(me=i.RGB32UI),ee===i.BYTE&&(me=i.RGB8I),ee===i.SHORT&&(me=i.RGB16I),ee===i.INT&&(me=i.RGB32I)),R===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ee===i.UNSIGNED_INT&&(me=i.RGBA32UI),ee===i.BYTE&&(me=i.RGBA8I),ee===i.SHORT&&(me=i.RGBA16I),ee===i.INT&&(me=i.RGBA32I)),R===i.RGB&&(ee===i.UNSIGNED_SHORT&&Le&&(me=Le.RGB16_EXT),ee===i.SHORT&&Le&&(me=Le.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),R===i.RGBA){let Ae=Be?Ml:Wt.getTransfer(xe);ee===i.FLOAT&&(me=i.RGBA32F),ee===i.HALF_FLOAT&&(me=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(me=Ae===tn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Le&&(me=Le.RGBA16_EXT),ee===i.SHORT&&Le&&(me=Le.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function m(O,R){let ee;return O?R===null||R===vs||R===Ao?ee=i.DEPTH24_STENCIL8:R===di?ee=i.DEPTH32F_STENCIL8:R===wa&&(ee=i.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vs||R===Ao?ee=i.DEPTH_COMPONENT24:R===di?ee=i.DEPTH_COMPONENT32F:R===wa&&(ee=i.DEPTH_COMPONENT16),ee}function S(O,R){return w(O)===!0||O.isFramebufferTexture&&O.minFilter!==nn&&O.minFilter!==ni?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function D(O){let R=new WeakRef(O);n.get(O).__ref=R,p.add(R),_.register(O,R,R)}function M(O){let R=n.get(O).__ref;R!==void 0&&(p.delete(R),_.unregister(R))}function v(O){I(O.target)}function C(O){F(O.target)}function I(O){O.removeEventListener("dispose",v),M(O),z(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&f.delete(O)}function F(O){O.removeEventListener("dispose",C),M(O),Q(O)}function B(){for(let O of p){let R=O.deref();R!==void 0&&(R.isRenderTarget===!0?F(R):I(R))}p.clear(),f.clear()}function z(O){let R=n.get(O);if(R.__webglInit===void 0)return;let ee=O.source,Se=d.get(ee);if(Se){let xe=Se[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&N(O),Object.keys(Se).length===0&&d.delete(ee)}n.remove(O)}function N(O){let R=n.get(O);i.deleteTexture(R.__webglTexture);let ee=O.source,Se=d.get(ee);delete Se[R.__cacheKey],o.memory.textures--}function Q(O){let R=n.get(O);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ee=O.depthTexture;if(ee&&ee.renderTarget===O&&I(ee),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(R.__webglFramebuffer[xe]))for(let Be=0;Be<R.__webglFramebuffer[xe].length;Be++)i.deleteFramebuffer(R.__webglFramebuffer[xe][Be]);else i.deleteFramebuffer(R.__webglFramebuffer[xe]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[xe])}else{if(Array.isArray(R.__webglFramebuffer))for(let xe=0;xe<R.__webglFramebuffer.length;xe++)i.deleteFramebuffer(R.__webglFramebuffer[xe]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let xe=0;xe<R.__webglColorRenderbuffer.length;xe++)R.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[xe]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Se=O.textures;for(let xe=0,Be=Se.length;xe<Be;xe++){let Le=n.get(Se[xe]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(Se[xe])}n.remove(O)}let H=0;function J(){H=0}function V(){return H}function W(O){H=O}function $(){let O=H;return O>=s.maxTextures&&At("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,O}function K(O){let R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function ne(O,R){let ee=n.get(O);if(O.isVideoTexture&&bt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ee.__version!==O.version){let Se=O.image;if(Se===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{we(ee,O,R);return}}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+R)}function X(O,R){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){we(ee,O,R);return}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+R)}function fe(O,R){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){we(ee,O,R);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+R)}function ie(O,R){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){Fe(ee,O,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+R)}let te={[ki]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Lu]:i.MIRRORED_REPEAT},he={[nn]:i.NEAREST,[hh]:i.NEAREST_MIPMAP_NEAREST,[Zd]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[wg]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},_e={[bg]:i.NEVER,[op]:i.ALWAYS,[Tg]:i.LESS,[sp]:i.LEQUAL,[Dg]:i.EQUAL,[rp]:i.GEQUAL,[Cg]:i.GREATER,[Rg]:i.NOTEQUAL};function le(O,R){let ee=R.magFilter,Se=R.minFilter;if(R.type===di&&R.format!==Cs&&R.format!==Fs&&e.has("OES_texture_float_linear")===!1&&((ee!==nn||Se!==nn&&Se!==hh)&&Ds("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=nn,Se=Se!==nn&&Se!==ni&&R.mipmaps.length>0?hh:nn),i.texParameteri(O,i.TEXTURE_WRAP_S,te[R.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,te[R.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,te[R.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,he[ee]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,he[Se]),R.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,_e[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==Zd&&R.minFilter!==ss||R.type===di&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let xe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Xe(O,R){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",v),D(R));let Se=R.source,xe=d.get(Se);xe===void 0&&(xe={},d.set(Se,xe));let Be=K(R);if(Be!==O.__cacheKey){xe[Be]===void 0&&(xe[Be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),xe[Be].usedTimes++;let Le=xe[O.__cacheKey];Le!==void 0&&(xe[O.__cacheKey].usedTimes--,Le.usedTimes===0&&N(R)),O.__cacheKey=Be,O.__webglTexture=xe[Be].texture}return ee}function ae(O,R,ee){return Math.floor(Math.floor(O/ee)/R)}function ve(O,R,ee,Se){let Be=O.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ee,Se,R.data);else{Be.sort((Ze,G)=>Ze.start-G.start);let Le=0;for(let Ze=1;Ze<Be.length;Ze++){let G=Be[Le],de=Be[Ze],Me=G.start+G.count,Te=ae(de.start,R.width,4),Ce=ae(G.start,R.width,4);de.start<=Me+1&&Te===Ce&&ae(de.start+de.count-1,R.width,4)===Te?G.count=Math.max(G.count,de.start+de.count-G.start):(++Le,Be[Le]=de)}Be.length=Le+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ze=0,G=Be.length;Ze<G;Ze++){let de=Be[Ze],Me=Math.floor(de.start/4),Te=Math.ceil(de.count/4),Ce=Me%R.width,Pe=Math.floor(Me/R.width),pt=Te,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,pt,Ee,ee,Se,R.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function we(O,R,ee){let Se=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Se=i.TEXTURE_3D);let xe=Xe(O,R),Be=R.source;t.bindTexture(Se,O.__webglTexture,i.TEXTURE0+ee);let Le=n.get(Be);if(Be.version!==Le.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ee=Wt.getPrimaries(Wt.workingColorSpace),ut=R.colorSpace===hr?null:Wt.getPrimaries(R.colorSpace),$e=R.colorSpace===hr||Ee===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Ae=g(R.image,!1,s.maxTextureSize);Ae=Ke(R,Ae);let Ie=r.convert(R.format,R.colorSpace),Ze=r.convert(R.type),G=E(R.internalFormat,Ie,Ze,R.normalized,R.colorSpace,R.isVideoTexture);le(Se,R);let de,Me=R.mipmaps,Te=R.isVideoTexture!==!0,Ce=Le.__version===void 0||xe===!0,Pe=Be.dataReady,pt=S(R,Ae);if(R.isDepthTexture)G=m(R.format===Fs,R.type),Ce&&(Te?t.texStorage2D(i.TEXTURE_2D,1,G,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,G,Ae.width,Ae.height,0,Ie,Ze,null));else if(R.isDataTexture)if(Me.length>0){Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,G,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,G,de.width,de.height,0,Ie,Ze,de.data);R.generateMipmaps=!1}else Te?(Ce&&t.texStorage2D(i.TEXTURE_2D,pt,G,Ae.width,Ae.height),Pe&&ve(R,Ae,Ie,Ze)):t.texImage2D(i.TEXTURE_2D,0,G,Ae.width,Ae.height,0,Ie,Ze,Ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Te&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,G,Me[0].width,Me[0].height,Ae.depth);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)if(de=Me[Ee],R.format!==rs)if(Ie!==null)if(Te){if(Pe)if(R.layerUpdates.size>0){let $e=dp(de.width,de.height,R.format,R.type);for(let Ve of R.layerUpdates){let Et=de.data.subarray(Ve*$e/de.data.BYTES_PER_ELEMENT,(Ve+1)*$e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Ve,de.width,de.height,1,Ie,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,Ae.depth,Ie,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,G,de.width,de.height,Ae.depth,0,de.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,Ae.depth,Ie,Ze,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,G,de.width,de.height,Ae.depth,0,Ie,Ze,de.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,G,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],R.format!==rs?Ie!==null?Te?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,G,de.width,de.height,0,de.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,G,de.width,de.height,0,Ie,Ze,de.data)}else if(R.isDataArrayTexture)if(Te){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,G,Ae.width,Ae.height,Ae.depth),Pe)if(R.layerUpdates.size>0){let Ee=dp(Ae.width,Ae.height,R.format,R.type);for(let ut of R.layerUpdates){let $e=Ae.data.subarray(ut*Ee/Ae.data.BYTES_PER_ELEMENT,(ut+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Ae.width,Ae.height,1,Ie,Ze,$e)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ie,Ze,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,Ae.width,Ae.height,Ae.depth,0,Ie,Ze,Ae.data);else if(R.isData3DTexture)Te?(Ce&&t.texStorage3D(i.TEXTURE_3D,pt,G,Ae.width,Ae.height,Ae.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ie,Ze,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,G,Ae.width,Ae.height,Ae.depth,0,Ie,Ze,Ae.data);else if(R.isFramebufferTexture){if(Ce)if(Te)t.texStorage2D(i.TEXTURE_2D,pt,G,Ae.width,Ae.height);else{let Ee=Ae.width,ut=Ae.height;for(let $e=0;$e<pt;$e++)t.texImage2D(i.TEXTURE_2D,$e,G,Ee,ut,0,Ie,Ze,null),Ee>>=1,ut>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),Ae.hasAttribute("drawable")||Ae.setAttribute("drawable",""),Ae.parentNode!==Ee){Ee.appendChild(Ae),f.add(R),Ee.onpaint=Et=>{let yn=Et.changedElements;for(let Mi of f)yn.includes(Mi.image)&&(Mi.needsUpdate=!0)},Ee.requestPaint();return}let ut;try{ut=Ee.getElementImageDefaultSize(Ae)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;Ee.requestPaint();return}let $e=Math.ceil(ut.width),Ve=Math.ceil(ut.height);if($e===0||Ve===0)return;(Ce||O.__width!==$e||O.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=$e,O.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ae,{width:$e,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Te&&Ce){let Ee=xt(Me[0]);t.texStorage2D(i.TEXTURE_2D,pt,G,Ee.width,Ee.height)}for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ie,Ze,de):t.texImage2D(i.TEXTURE_2D,Ee,G,Ie,Ze,de);R.generateMipmaps=!1}else if(Te){if(Ce){let Ee=xt(Ae);t.texStorage2D(i.TEXTURE_2D,pt,G,Ee.width,Ee.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ze,Ae)}else t.texImage2D(i.TEXTURE_2D,0,G,Ie,Ze,Ae);w(R)&&R.mipmapsAutoUpdate===!0&&y(Se),Le.__version=Be.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Fe(O,R,ee){if(R.image.length!==6)return;let Se=Xe(O,R),xe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ee);let Be=n.get(xe);if(xe.version!==Be.__version||Se===!0){t.activeTexture(i.TEXTURE0+ee);let Le=Wt.getPrimaries(Wt.workingColorSpace),me=R.colorSpace===hr?null:Wt.getPrimaries(R.colorSpace),Ae=R.colorSpace===hr||Le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ie=R.isCompressedTexture||R.image[0].isCompressedTexture,Ze=R.image[0]&&R.image[0].isDataTexture,G=[];for(let Ve=0;Ve<6;Ve++)!Ie&&!Ze?G[Ve]=g(R.image[Ve],!0,s.maxCubemapSize):G[Ve]=Ze?R.image[Ve].image:R.image[Ve],G[Ve]=Ke(R,G[Ve]);let de=G[0],Me=r.convert(R.format,R.colorSpace),Te=r.convert(R.type),Ce=E(R.internalFormat,Me,Te,R.normalized,R.colorSpace),Pe=R.isVideoTexture!==!0,pt=Be.__version===void 0||Se===!0,Ee=xe.dataReady,ut=S(R,de);le(i.TEXTURE_CUBE_MAP,R);let $e;if(R.isDepthTexture){if(Ce=m(R.format===Fs,R.type),pt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,de.width,de.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ce,de.width,de.height,0,Me,Te,null)}else if(Ie){Pe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,de.width,de.height);for(let Ve=0;Ve<6;Ve++){$e=G[Ve].mipmaps;for(let Et=0;Et<$e.length;Et++){let yn=$e[Et];R.format!==rs?Me!==null?Pe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,0,0,yn.width,yn.height,Me,yn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,Ce,yn.width,yn.height,0,yn.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,0,0,yn.width,yn.height,Me,Te,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,Ce,yn.width,yn.height,0,Me,Te,yn.data)}}}else{if($e=R.mipmaps,Pe&&pt){$e.length>0&&ut++;let Ve=xt(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Ze){Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,G[Ve].width,G[Ve].height,Me,Te,G[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ce,G[Ve].width,G[Ve].height,0,Me,Te,G[Ve].data);for(let Et=0;Et<$e.length;Et++){let Mi=$e[Et].image[Ve].image;Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,0,0,Mi.width,Mi.height,Me,Te,Mi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,Ce,Mi.width,Mi.height,0,Me,Te,Mi.data)}}else{Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Me,Te,G[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ce,Me,Te,G[Ve]);for(let Et=0;Et<$e.length;Et++){let yn=$e[Et];Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,0,0,Me,Te,yn.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,Ce,Me,Te,yn.image[Ve])}}}w(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Be.__version=xe.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function be(O,R,ee,Se,xe,Be){let Le=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Ae=E(ee.internalFormat,Le,me,ee.normalized,ee.colorSpace),Ie=n.get(R),Ze=n.get(ee);if(Ze.__renderTarget=R,!Ie.__hasExternalTextures){let G=Math.max(1,R.width>>Be),de=Math.max(1,R.height>>Be);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,Be,Ae,G,de,R.depth,0,Le,me,null):t.texImage2D(xe,Be,Ae,G,de,0,Le,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Re(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,xe,Ze.__webglTexture,0,rn(R)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,xe,Ze.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(O,R,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,O),R.depthBuffer){let Se=R.depthTexture,xe=Se&&Se.isDepthTexture?Se.type:null,Be=m(R.stencilBuffer,xe),Le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rn(R),Be,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rn(R),Be,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,O)}else{let Se=R.textures;for(let xe=0;xe<Se.length;xe++){let Be=Se[xe],Le=r.convert(Be.format,Be.colorSpace),me=r.convert(Be.type),Ae=E(Be.internalFormat,Le,me,Be.normalized,Be.colorSpace);Re(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rn(R),Ae,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rn(R),Ae,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(O,R,ee){let Se=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(R.depthTexture);xe.__renderTarget=R;let Be=Se?R.depthTexture.image[0]:R.depthTexture.image;(!xe.__webglTexture||Be.width!==R.width||Be.height!==R.height)&&(Be.width=R.width,Be.height=R.height,R.depthTexture.needsUpdate=!0),Se?ie(R.depthTexture,0):ne(R.depthTexture,0);let Le=xe.__webglTexture,me=rn(R),Ae=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ie=R.depthTexture.format===Fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Cs)Re(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Ae,Le,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Ae,Le,0);else if(R.depthTexture.format===Fs)Re(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Ae,Le,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Ae,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(O){let R=n.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){let Se=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Se){let xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Se.removeEventListener("dispose",xe)};Se.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=Se}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(ee)for(let Se=0;Se<6;Se++)Ye(R.__webglFramebuffer[Se],O,Se);else O.texture.mipmaps.length>0?Ye(R.__webglFramebuffer[0],O,0):Ye(R.__webglFramebuffer,O,0);else if(ee){R.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Se]),R.__webglDepthbuffer[Se]===void 0)R.__webglDepthbuffer[Se]=i.createRenderbuffer(),He(R.__webglDepthbuffer[Se],O,!1);else{let xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=R.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Be)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),He(R.__webglDepthbuffer,O,!1);else{let xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(O,R,ee){let Se=n.get(O);R!==void 0&&be(Se.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&st(O)}function Mt(O){let R=O.texture,ee=n.get(O),Se=n.get(R);O.addEventListener("dispose",C),D(O);let xe=O.textures,Be=O.isWebGLCubeRenderTarget===!0,Le=xe.length>1;if(Le||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=R.version,o.memory.textures++),Be){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(R.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)ee.__webglFramebuffer[me][Ae]=i.createFramebuffer()}else ee.__webglFramebuffer[me]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<R.mipmaps.length;me++)ee.__webglFramebuffer[me]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Le)for(let me=0,Ae=xe.length;me<Ae;me++){let Ie=n.get(xe[me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Re(O)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<xe.length;me++){let Ae=xe[me];ee.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let Ie=r.convert(Ae.format,Ae.colorSpace),Ze=r.convert(Ae.type),G=E(Ae.internalFormat,Ie,Ze,Ae.normalized,Ae.colorSpace,O.isXRRenderTarget===!0),de=rn(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,G,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),He(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),le(i.TEXTURE_CUBE_MAP,R);for(let me=0;me<6;me++)if(R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)be(ee.__webglFramebuffer[me][Ae],O,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ae);else be(ee.__webglFramebuffer[me],O,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);w(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let me=0,Ae=xe.length;me<Ae;me++){let Ie=xe[me],Ze=n.get(Ie),G=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(G=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,Ze.__webglTexture),le(G,Ie),be(ee.__webglFramebuffer,O,Ie,i.COLOR_ATTACHMENT0+me,G,0),w(Ie)&&y(G)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(me=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Se.__webglTexture),le(me,R),R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)be(ee.__webglFramebuffer[Ae],O,R,i.COLOR_ATTACHMENT0,me,Ae);else be(ee.__webglFramebuffer,O,R,i.COLOR_ATTACHMENT0,me,0);w(R)?y(me):R.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&st(O)}function Y(O){let R=O.textures;for(let ee=0,Se=R.length;ee<Se;ee++){let xe=R[ee];if(w(xe)&&xe.mipmapsAutoUpdate===!0){let Be=T(O),Le=n.get(xe).__webglTexture;t.bindTexture(Be,Le),y(Be),t.unbindTexture()}}}let an=[];function wt(O){if(O.samples>0){if(Re(O)===!1){let R=O.textures,ee=O.width,Se=O.height,xe=i.COLOR_BUFFER_BIT,Be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(O),me=R.length>1;if(me)for(let Ie=0;Ie<R.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let Ze=n.get(R[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,ee,Se,0,0,ee,Se,xe,i.NEAREST),c===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+Ie),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&an.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ie=0;Ie<R.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let Ze=n.get(R[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let R=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function rn(O){return Math.min(s.maxSamples,O.samples)}function Re(O){let R=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function bt(O){let R=o.render.frame;u.get(O)!==R&&(u.set(O,R),O.update())}function Ke(O,R){let ee=O.colorSpace,Se=O.format,xe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==Sl&&ee!==hr&&(Wt.getTransfer(ee)===tn?(Se!==rs||xe!==si)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",ee)),R}function xt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=V,this.setTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=X,this.setTexture3D=fe,this.setTextureCube=ie,this.rebindTextures=ot,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re,this.dispose=B}function YS(i,e){function t(n,s=hr){let r,o=Wt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ep)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return i.BYTE;if(n===$d)return i.SHORT;if(n===wa)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===np)return i.ALPHA;if(n===ip)return i.RGB;if(n===rs)return i.RGBA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===Ea)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===Gr)return i.RG;if(n===Ah)return i.RG_INTEGER;if(n===gh)return i.RGBA_INTEGER;if(n===Zl||n===jl||n===$l||n===ec)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===yh||n===_h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Eh||n===Sh||n===Mh||n===bh||n===tc||n===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===Eh)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mh)return r.COMPRESSED_R11_EAC;if(n===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tc)return r.COMPRESSED_RG11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dh||n===Ch||n===Rh||n===Bh||n===Ih||n===Ph||n===Lh||n===Fh||n===Uh||n===Nh||n===Oh||n===zh||n===kh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wh||n===Xh||n===nc||n===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function ZS(i,e){function t(A,x){A.matrixAutoUpdate===!0&&A.updateMatrix(),x.value.copy(A.matrix)}function n(A,x){x.color.getRGB(A.fogColor.value,up(i)),x.isFog?(A.fogNear.value=x.near,A.fogFar.value=x.far):x.isFogExp2&&(A.fogDensity.value=x.density)}function s(A,x,g,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(A,x):x.isMeshLambertMaterial?(r(A,x),x.envMap&&(A.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(A,x),f(A,x)):x.isMeshPhongMaterial?(r(A,x),u(A,x),x.envMap&&(A.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(A,x),h(A,x),x.isMeshPhysicalMaterial&&d(A,x,y)):x.isMeshMatcapMaterial?(r(A,x),p(A,x)):x.isMeshDepthMaterial?r(A,x):x.isMeshDistanceMaterial?(r(A,x),_(A,x)):x.isMeshNormalMaterial?r(A,x):x.isLineBasicMaterial?(o(A,x),x.isLineDashedMaterial&&a(A,x)):x.isPointsMaterial?c(A,x,g,w):x.isSpriteMaterial?l(A,x):x.isShadowMaterial?(A.color.value.copy(x.color),A.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(A,x){A.opacity.value=x.opacity,x.color&&A.diffuse.value.copy(x.color),x.emissive&&A.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(A.map.value=x.map,t(x.map,A.mapTransform)),x.alphaMap&&(A.alphaMap.value=x.alphaMap,t(x.alphaMap,A.alphaMapTransform)),x.bumpMap&&(A.bumpMap.value=x.bumpMap,t(x.bumpMap,A.bumpMapTransform),A.bumpScale.value=x.bumpScale,x.side===_i&&(A.bumpScale.value*=-1)),x.normalMap&&(A.normalMap.value=x.normalMap,t(x.normalMap,A.normalMapTransform),A.normalScale.value.copy(x.normalScale),x.side===_i&&A.normalScale.value.negate()),x.displacementMap&&(A.displacementMap.value=x.displacementMap,t(x.displacementMap,A.displacementMapTransform),A.displacementScale.value=x.displacementScale,A.displacementBias.value=x.displacementBias),x.emissiveMap&&(A.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,A.emissiveMapTransform)),x.specularMap&&(A.specularMap.value=x.specularMap,t(x.specularMap,A.specularMapTransform)),x.alphaTest>0&&(A.alphaTest.value=x.alphaTest);let g=e.get(x),w=g.envMap,y=g.envMapRotation;w&&(A.envMap.value=w,A.envMapRotation.value.setFromMatrix4(JS.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(w0),A.reflectivity.value=x.reflectivity,A.ior.value=x.ior,A.refractionRatio.value=x.refractionRatio),x.lightMap&&(A.lightMap.value=x.lightMap,A.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,A.lightMapTransform)),x.aoMap&&(A.aoMap.value=x.aoMap,A.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,A.aoMapTransform))}function o(A,x){A.diffuse.value.copy(x.color),A.opacity.value=x.opacity,x.map&&(A.map.value=x.map,t(x.map,A.mapTransform))}function a(A,x){A.dashSize.value=x.dashSize,A.totalSize.value=x.dashSize+x.gapSize,A.scale.value=x.scale}function c(A,x,g,w){A.diffuse.value.copy(x.color),A.opacity.value=x.opacity,A.size.value=x.size*g,A.scale.value=w*.5,x.map&&(A.map.value=x.map,t(x.map,A.uvTransform)),x.alphaMap&&(A.alphaMap.value=x.alphaMap,t(x.alphaMap,A.alphaMapTransform)),x.alphaTest>0&&(A.alphaTest.value=x.alphaTest)}function l(A,x){A.diffuse.value.copy(x.color),A.opacity.value=x.opacity,A.rotation.value=x.rotation,x.map&&(A.map.value=x.map,t(x.map,A.mapTransform)),x.alphaMap&&(A.alphaMap.value=x.alphaMap,t(x.alphaMap,A.alphaMapTransform)),x.alphaTest>0&&(A.alphaTest.value=x.alphaTest)}function u(A,x){A.specular.value.copy(x.specular),A.shininess.value=Math.max(x.shininess,1e-4)}function f(A,x){x.gradientMap&&(A.gradientMap.value=x.gradientMap)}function h(A,x){A.metalness.value=x.metalness,x.metalnessMap&&(A.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,A.metalnessMapTransform)),A.roughness.value=x.roughness,x.roughnessMap&&(A.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,A.roughnessMapTransform)),x.envMap&&(A.envMapIntensity.value=x.envMapIntensity)}function d(A,x,g){A.ior.value=x.ior,x.diffuseRoughness>0&&(A.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),x.sheen>0&&(A.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),A.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(A.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,A.sheenColorMapTransform)),x.sheenRoughnessMap&&(A.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,A.sheenRoughnessMapTransform))),x.clearcoat>0&&(A.clearcoat.value=x.clearcoat,A.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(A.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,A.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(A.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_i&&A.clearcoatNormalScale.value.negate())),x.dispersion>0&&(A.dispersion.value=x.dispersion),x.retroreflectivity>0&&(A.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(A.iridescence.value=x.iridescence,A.iridescenceIOR.value=x.iridescenceIOR,A.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(A.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,A.iridescenceMapTransform)),x.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),x.transmission>0&&(A.transmission.value=x.transmission,A.transmissionSamplerMap.value=g.texture,A.transmissionSamplerSize.value.set(g.width,g.height),x.transmissionMap&&(A.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,A.transmissionMapTransform)),A.thickness.value=x.thickness,x.thicknessMap&&(A.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=x.attenuationDistance,A.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(A.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(A.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=x.specularIntensity,A.specularColor.value.copy(x.specularColor),x.specularColorMap&&(A.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,A.specularColorMapTransform)),x.specularIntensityMap&&(A.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,x){x.matcap&&(A.matcap.value=x.matcap)}function _(A,x){let g=e.get(x).light;A.referencePosition.value.setFromMatrixPosition(g.matrixWorld),A.nearDistance.value=g.shadow.camera.near,A.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jS(i,e,t,n){let s={},r={};function o(g,w){let y=w.program;n.uniformBlockBinding(g,y,s[g.id])}function a(g,w){let y=s[g.id];y===void 0&&(p(g),y=c(g),s[g.id]=y,g.addEventListener("dispose",A));let T=w.program;n.updateUBOMapping(g,T);let E=e.render.frame;r[g.id]!==E&&(l(g),r[g.id]=E)}function c(g){let w=i.createBuffer(),y=g.__size,T=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(g){let w=s[g.id],y=g.uniforms,T=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,m=y.length;E<m;E++){let S=y[E];if(Array.isArray(S))for(let D=0,M=S.length;D<M;D++)u(S[D],E,D,T);else u(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,w,y,T){if(h(g,w,y,T)===!0){let E=g.__offset,m=g.value;if(Array.isArray(m)){let S=0;for(let D=0;D<m.length;D++){let M=m[D],v=_(M,!0);f(M,g.__data,S),S+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,g.__data)}}function f(g,w,y){typeof g=="number"||typeof g=="boolean"?w[y]=g:g.isMatrix3?(w[y]=g.elements[0],w[y+1]=g.elements[1],w[y+2]=g.elements[2],w[y+3]=0,w[y+4]=g.elements[3],w[y+5]=g.elements[4],w[y+6]=g.elements[5],w[y+7]=0,w[y+8]=g.elements[6],w[y+9]=g.elements[7],w[y+10]=g.elements[8],w[y+11]=0):ArrayBuffer.isView(g)?w.set(g.subarray(0,w.length-y),y):g.toArray(w,y)}function h(g,w,y,T){let E=g.value,m=w+"_"+y;if(Array.isArray(E)){T[m]===void 0&&(T[m]=[]);let S=T[m],D=!1;for(let M=0;M<E.length;M++)d(E[M],S,M)===!0&&(D=!0);return D}return d(E,T,m)}function d(g,w,y){if(w[y]===void 0)return typeof g=="number"||typeof g=="boolean"?w[y]=g:ArrayBuffer.isView(g)?w[y]=g.slice():w[y]=g.clone(),!0;{let T=w[y];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return w[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function p(g){let w=g.uniforms,y=0,T=16;for(let m=0,S=w.length;m<S;m++){let D=Array.isArray(w[m])?w[m]:[w[m]];for(let M=0,v=D.length;M<v;M++){let C=D[M],I=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(w[m])||Array.isArray(C.value),B=y;for(let N=0,Q=I.length;N<Q;N++){let H=I[N],J=_(H,F),V=y%T,W=V%J.boundary,$=V+W;y+=W,$!==0&&T-$<J.storage&&(y+=T-$),N===0&&(B=y),y+=J.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((y-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let E=y%T;return E>0&&(y+=T-E),g.__size=y,g.__cache={},this}function _(g,w){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):At("WebGLRenderer: Unsupported uniform value type.",g),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function A(g){let w=g.target;w.removeEventListener("dispose",A),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:x}}function eM(){return Us===null&&(Us=new Rr($S,16,16,Gr,zn),Us.name="DFG_LUT",Us.minFilter=ni,Us.magFilter=ni,Us.wrapS=Ts,Us.wrapT=Ts,Us.generateMipmaps=!1,Us.needsUpdate=!0),Us}var py,my,Ay,gy,xy,vy,yy,_y,wy,Ey,Sy,My,by,Ty,Dy,Cy,Ry,By,Iy,Py,Ly,Fy,Uy,Ny,Oy,zy,ky,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Ky,Jy,Zy,jy,$y,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,C_,R_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,G_,V_,Q_,W_,X_,Y_,q_,K_,J_,Z_,j_,$_,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,Aw,gw,xw,vw,yw,_w,ww,Ew,Sw,Mw,bw,Tw,Dw,Cw,Rw,Bw,Iw,Pw,Lw,Fw,Uw,Nw,Ow,zw,kw,Hw,Gw,Vw,Qw,Ww,Xw,Lt,rc,tf,Yw,Yg,qw,gp,qe,Ns,$h,Jw,d0,qg,nE,iE,p0,m0,sE,rE,oE,sf,gE,A0,g0,x0,v0,y0,_0,Kg,Jg,Zg,jg,$g,xp,vp,yp,mp,Sa,oS,aS,n0,hS,ef,gS,vS,_S,ES,MS,DS,wp,Ep,US,kS,HS,GS,VS,h0,ic,Ap,qS,KS,Sp,Mp,JS,w0,$S,Us,rf,ri=_n(()=>{pp();pp();py=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,my=`#ifdef USE_ALPHAHASH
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
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yy=`#ifdef USE_AOMAP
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
#endif`,_y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wy=`#ifdef USE_BATCHING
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
#endif`,Ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,by=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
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
#endif`,Dy=`#ifdef USE_BUMPMAP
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
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ny=`#define PI 3.141592653589793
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
} // validated`,Oy=`vec3 transformedNormal = objectNormal;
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
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ky=`#ifdef USE_ENVMAP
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
#endif`,Jy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r_=`#ifdef USE_ANISOTROPY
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,f_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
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
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ew=`#ifdef USE_SKINNING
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
#endif`,tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nw=`#ifdef USE_SKINNING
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
#endif`,iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ow=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aw=`#ifdef USE_TRANSMISSION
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
#endif`,lw=`#ifdef USE_TRANSMISSION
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pw=`uniform sampler2D t2D;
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
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Aw=`uniform float backgroundBlurriness;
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
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vw=`#include <common>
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
}`,yw=`#if DEPTH_PACKING == 3200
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
}`,_w=`#define DISTANCE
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
}`,ww=`#define DISTANCE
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
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mw=`uniform float scale;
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
}`,bw=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Cw=`#define LAMBERT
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
}`,Rw=`#define LAMBERT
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
}`,Bw=`#define MATCAP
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
}`,Iw=`#define MATCAP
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
}`,Pw=`#define NORMAL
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
}`,Lw=`#define NORMAL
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
}`,Fw=`#define PHONG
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
}`,Uw=`#define PHONG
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
}`,Nw=`#define STANDARD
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
}`,Ow=`#define STANDARD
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
}`,zw=`#define TOON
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
}`,kw=`#define TOON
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
}`,Hw=`uniform float size;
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Qw=`uniform vec3 color;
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
}`,Ww=`uniform float rotation;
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
}`,Xw=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:py,alphahash_pars_fragment:my,alphamap_fragment:Ay,alphamap_pars_fragment:gy,alphatest_fragment:xy,alphatest_pars_fragment:vy,aomap_fragment:yy,aomap_pars_fragment:_y,batching_pars_vertex:wy,batching_vertex:Ey,begin_vertex:Sy,beginnormal_vertex:My,bsdfs:by,iridescence_fragment:Ty,bumpmap_pars_fragment:Dy,clipping_planes_fragment:Cy,clipping_planes_pars_fragment:Ry,clipping_planes_pars_vertex:By,clipping_planes_vertex:Iy,color_fragment:Py,color_pars_fragment:Ly,color_pars_vertex:Fy,color_vertex:Uy,common:Ny,defaultnormal_vertex:Oy,displacementmap_pars_vertex:zy,displacementmap_vertex:ky,emissivemap_fragment:Hy,emissivemap_pars_fragment:Gy,colorspace_fragment:Vy,colorspace_pars_fragment:Qy,envmap_fragment:Wy,envmap_common_pars_fragment:Xy,envmap_pars_fragment:Yy,envmap_pars_vertex:qy,envmap_physical_pars_fragment:r_,envmap_vertex:Ky,fog_vertex:Jy,fog_pars_vertex:Zy,fog_fragment:jy,fog_pars_fragment:$y,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:o_,lights_toon_pars_fragment:a_,lights_phong_fragment:l_,lights_phong_pars_fragment:c_,lights_physical_fragment:u_,lights_physical_pars_fragment:h_,lights_fragment_begin:f_,lights_fragment_maps:d_,lights_fragment_end:p_,lightprobes_pars_fragment:m_,logdepthbuf_fragment:A_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:v_,map_fragment:y_,map_pars_fragment:__,map_particle_fragment:w_,map_particle_pars_fragment:E_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:M_,morphinstance_vertex:b_,morphcolor_vertex:T_,morphnormal_vertex:D_,morphtarget_pars_vertex:C_,morphtarget_vertex:R_,normal_fragment_begin:B_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:F_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:k_,opaque_fragment:H_,packing:G_,premultiplied_alpha_fragment:V_,project_vertex:Q_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:J_,shadowmap_vertex:Z_,shadowmask_pars_fragment:j_,skinbase_vertex:$_,skinning_pars_vertex:ew,skinning_vertex:tw,skinnormal_vertex:nw,specularmap_fragment:iw,specularmap_pars_fragment:sw,tonemapping_fragment:rw,tonemapping_pars_fragment:ow,transmission_fragment:aw,transmission_pars_fragment:lw,uv_pars_fragment:cw,uv_pars_vertex:uw,uv_vertex:hw,worldpos_vertex:fw,background_vert:dw,background_frag:pw,backgroundCube_vert:mw,backgroundCube_frag:Aw,cube_vert:gw,cube_frag:xw,depth_vert:vw,depth_frag:yw,distance_vert:_w,distance_frag:ww,equirect_vert:Ew,equirect_frag:Sw,linedashed_vert:Mw,linedashed_frag:bw,meshbasic_vert:Tw,meshbasic_frag:Dw,meshlambert_vert:Cw,meshlambert_frag:Rw,meshmatcap_vert:Bw,meshmatcap_frag:Iw,meshnormal_vert:Pw,meshnormal_frag:Lw,meshphong_vert:Fw,meshphong_frag:Uw,meshphysical_vert:Nw,meshphysical_frag:Ow,meshtoon_vert:zw,meshtoon_frag:kw,points_vert:Hw,points_frag:Gw,shadow_vert:Vw,shadow_frag:Qw,sprite_vert:Ww,sprite_frag:Xw},rc=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_i,blending:po});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=ni),new va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new va(1,10,null),this._boxMesh=new Ht(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ur||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Yw=256,Yg=256,qw=512,gp=class{constructor(e){this._cubeMapGenerator=new tf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jh(6/r),16),Yw),a=Math.min(2*o,Yg),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nf(o,!1,!1),n.texture.minFilter=ni);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kw());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ur||e.mapping===Hr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jh(s),Yg),qw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};qe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ns={basic:{uniforms:pi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:pi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:pi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:pi([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:pi([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ct(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:pi([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:pi([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:pi([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:pi([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:pi([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:pi([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:pi([qe.common,qe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:pi([qe.lights,qe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ns.physical={uniforms:pi([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};$h={r:0,b:0,g:0},Jw=new ht,d0=new vt;d0.set(-1,0,0,0,1,0,0,0,1);qg=256,nE=3,iE=20,p0=256,m0=16,sE=3,rE=new k,oE=new ct,sf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=rE}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(oE));let A=new va(n,s,u);return A.position.copy(a),A.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qg,Jh(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===Hr?this._setSize(e.image.length===0?qg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),n=Math.log2(e)-nE;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aE(),this._integrationMaterial=lE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/m0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-sE)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(p0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};gE={[Vd]:"LINEAR_TONE_MAPPING",[Qd]:"REINHARD_TONE_MAPPING",[Wd]:"CINEON_TONE_MAPPING",[Xd]:"ACES_FILMIC_TONE_MAPPING",[qd]:"AGX_TONE_MAPPING",[Kd]:"NEUTRAL_TONE_MAPPING",[Yd]:"CUSTOM_TONE_MAPPING"};A0=new vi,g0=new As(1,1),x0=new Fl(1),v0=new Dl,y0=new zu,_0=new Pl,Kg=[],Jg=[],Zg=new Float32Array(16),jg=new Float32Array(9),$g=new Float32Array(4);xp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=OE(t.type)}},vp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sS(t.type)}},yp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mp=/(\w+)(\])?(\[|\.)?/g;Sa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);rS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};oS=37297,aS=0;n0=new vt;hS={[Vd]:"Linear",[Qd]:"Reinhard",[Wd]:"Cineon",[Xd]:"ACESFilmic",[qd]:"AgX",[Kd]:"Neutral",[Yd]:"Custom"};ef=new k;gS=/^[ \t]*#include +<([\w\d./]+)>/gm;vS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_S={[fo]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};ES={[Hr]:"ENVMAP_MODE_REFRACTION"};MS={[uh]:"ENVMAP_BLENDING_MULTIPLY",[vg]:"ENVMAP_BLENDING_MIX",[yg]:"ENVMAP_BLENDING_ADD"};DS=0,wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ep(e),t.set(e,n)),n}},Ep=class{constructor(e){this.id=DS++,this.code=e,this.usedTimes=0}};US=0;kS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HS=`uniform sampler2D shadow_pass;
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
}`,GS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],VS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],h0=new ht,ic=new k,Ap=new k;qS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KS=`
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

}`,Sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ul(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:qS,fragmentShader:KS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends Rs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",A=new Sp,x={},g=t.getContextAttributes(),w=null,y=null,T=[],E=[],m=new ye,S=null,D=null,M=new xi;M.viewport=new Ct;let v=new xi;v.viewport=new Ct;let C=[M,v],I=new ch,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=T[K];return ne===void 0&&(ne=new ha,T[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=T[K];return ne===void 0&&(ne=new ha,T[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=T[K];return ne===void 0&&(ne=new ha,T[K]=ne),ne.getHandSpace()};function z(K){let ne=E.indexOf(K.inputSource);if(ne===-1)return;let X=T[ne];X!==void 0&&(X.update(K.inputSource,K.frame,l||o),X.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<T.length;K++){let ne=E[K];ne!==null&&(E[K]=null,T[K].disconnect(ne))}F=null,B=null,A.reset();for(let K in x)delete x[K];if(e.setRenderTarget(w),d=null,h=null,f=null,s=null,y=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,fe=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?Fs:Cs,fe=g.stencil?Ao:vs);let te={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new mn(h.textureWidth,h.textureHeight,{format:rs,type:si,depthTexture:new As(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mn(d.framebufferWidth,d.framebufferHeight,{format:rs,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Q(K){for(let ne=0;ne<K.removed.length;ne++){let X=K.removed[ne],fe=E.indexOf(X);fe>=0&&(E[fe]=null,T[fe].disconnect(X))}for(let ne=0;ne<K.added.length;ne++){let X=K.added[ne],fe=E.indexOf(X);if(fe===-1){for(let te=0;te<T.length;te++)if(te>=E.length){E.push(X),fe=te;break}else if(E[te]===null){E[te]=X,fe=te;break}if(fe===-1)break}let ie=T[fe];ie&&ie.connect(X)}}function H(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ne=K.near,X=K.far;A.texture!==null&&(A.depthNear>0&&(ne=A.depthNear),A.depthFar>0&&(X=A.depthFar)),I.near=v.near=M.near=ne,I.far=v.far=M.far=X,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=K.layers.mask|6,M.layers.mask=I.layers.mask&-5,v.layers.mask=I.layers.mask&-3;let fe=K.parent,ie=I.cameras;H(I,fe);for(let te=0;te<ie.length;te++)H(ie[te],fe);I.projectionMatrix.copy(M.projectionMatrix),I.projectionMatrixInverse.copy(M.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),J(K,I,fe)};function J(K,ne,X){X===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(X.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Uu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(I)},this.getCameraTexture=function(K){return x[K]};let V=null;function W(K,ne){if(u=ne.getViewerPose(l||o),p=ne,u!==null){let X=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;X.length!==I.cameras.length&&(I.cameras.length=0,fe=!0);for(let _e=0;_e<X.length;_e++){let le=X[_e],Xe=null;if(d!==null)Xe=d.getViewport(le);else{let ve=f.getViewSubImage(h,le);Xe=ve.viewport,_e===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let ae=C[_e];ae===void 0&&(ae=new xi,ae.layers.enable(_e),ae.viewport=new Ct,C[_e]=ae),ae.matrix.fromArray(le.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(le.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),_e===0&&(I.matrix.copy(ae.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),fe===!0&&I.cameras.push(ae)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let _e=f.getDepthInformation(X[0]);_e&&_e.isValid&&_e.texture&&A.init(_e,s.renderState)}if(ie&&ie.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<X.length;_e++){let le=X[_e].camera;if(le){let Xe=x[le];Xe||(Xe=new Ul,x[le]=Xe);let ae=f.getCameraImage(le);Xe.sourceTexture=ae}}}}for(let X=0;X<T.length;X++){let fe=E[X],ie=T[X];fe!==null&&ie!==void 0&&ie.update(fe,ne,l||o)}V&&V(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let $=new f0;$.setAnimationLoop(W),this.setAnimationLoop=function(K){V=K},this.dispose=function(){}}},JS=new ht,w0=new vt;w0.set(-1,0,0,0,1,0,0,0,1);$S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Us=null;rf=class{constructor(e={}){let{canvas:t=Bg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,A=new Set([gh,Ah,mh]),x=new Set([si,vs,wa,Ao,dh,ph]),g=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,m=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,v=!1,C=null,I=null,F=null,B=null;this._outputColorSpace=gi;let z=0,N=0,Q=null,H=-1,J=null,V=new Ct,W=new Ct,$=null,K=new ct(0),ne=0,X=t.width,fe=t.height,ie=1,te=null,he=null,_e=new Ct(0,0,X,fe),le=new Ct(0,0,X,fe),Xe=!1,ae=new Ir,ve=new Hu,we=!1,Fe=!1,be=new ht,He=new k,Ye=new Ct,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Mt(){return Q===null?ie:1}let Y=n;function an(P,q){return t.getContext(P,q)}let wt,rn,Re,bt,Ke,xt,O,R,ee,Se,xe,Be,Le,me,Ae,Ie,Ze,G,de,Me,Te,Ce,Pe;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),Y===null){let q="webgl2";if(Y=an(q,P),Y===null)throw an(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(P){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),mt("WebGLRenderer: "+P.message),P}function pt(){wt=new hE(Y),wt.init(),Te=new YS(Y,wt),rn=new eE(Y,wt,e,Te),Re=new WS(Y,wt),rn.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),I=Y.createFramebuffer(),F=Y.createFramebuffer(),B=Y.createFramebuffer(),bt=new pE(Y),Ke=new BS,xt=new XS(Y,wt,Re,Ke,rn,Te,bt),O=new uE(M),R=new dy(Y),Ce=new jw(Y,R),ee=new fE(Y,R,bt,Ce),Se=new AE(Y,ee,R,Ce,bt),G=new mE(Y,rn,xt),Ae=new tE(Ke),xe=new RS(M,O,wt,rn,Ce,Ae),Be=new ZS(M,Ke),Le=new PS,me=new zS(wt),Ze=new Zw(M,O,Re,Se,p,c),Ie=new QS(M,Se,rn),Pe=new jS(Y,bt,rn,Re),de=new $w(Y,wt,bt),Me=new dE(Y,wt,bt),bt.programs=xe.programs,M.capabilities=rn,M.extensions=wt,M.properties=Ke,M.renderLists=Le,M.shadowMap=Ie,M.state=Re,M.info=bt}_!==si&&(D=new xE(_,t.width,t.height,a,s,r));let Ee=new Mp(M,Y);this.xr=Ee,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=wt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=wt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(P){P===void 0||P===ie||(ie=P,this.setSize(X,fe,!1))},this.getSize=function(P){return P.set(X,fe)},this.setSize=function(P,q,ce=!0){if(Ee.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,fe=q,t.width=Math.floor(P*ie),t.height=Math.floor(q*ie),ce===!0&&(t.style.width=P+"px",t.style.height=q+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(X*ie,fe*ie).floor()},this.setDrawingBufferSize=function(P,q,ce){X=P,fe=q,ie=ce,t.width=Math.floor(P*ce),t.height=Math.floor(q*ce),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(_===si){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(V)},this.getViewport=function(P){return P.copy(_e)},this.setViewport=function(P,q,ce,se){P.isVector4?_e.set(P.x,P.y,P.z,P.w):_e.set(P,q,ce,se),Re.viewport(V.copy(_e).multiplyScalar(Mt()).round())},this.getScissor=function(P){return P.copy(le)},this.setScissor=function(P,q,ce,se){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,q,ce,se),Re.scissor(W.copy(le).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(P){Re.setScissorTest(Xe=P)},this.setOpaqueSort=function(P){te=P},this.setTransparentSort=function(P){he=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ce=!0){let se=0;if(P){let re=!1;if(Q!==null){let Ue=Q.texture.format;re=A.has(Ue)}if(re){let Ue=Q.texture.type,je=x.has(Ue),Ne=Ze.getClearColor(),Qe=Ze.getClearAlpha(),nt=Ne.r,at=Ne.g,Tt=Ne.b;je?(g[0]=nt,g[1]=at,g[2]=Tt,g[3]=Qe,Y.clearBufferuiv(Y.COLOR,0,g)):(w[0]=nt,w[1]=at,w[2]=Tt,w[3]=Qe,Y.clearBufferiv(Y.COLOR,0,w))}else se|=Y.COLOR_BUFFER_BIT}q&&(se|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(se|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&Y.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),D!==null&&D.dispose(),Ze.dispose(),Le.dispose(),me.dispose(),xt.dispose(),Ke.dispose(),O.dispose(),Se.dispose(),ee.dispose(),Ce.dispose(),Pe.dispose(),xe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Js),Ee.removeEventListener("sessionend",Cn),cs.stop()};function ut(P){P.preventDefault(),Tl("WebGLRenderer: Context Lost."),v=!0}function $e(){Tl("WebGLRenderer: Context Restored."),v=!1;let P=bt.autoReset,q=Ie.enabled,ce=Ie.autoUpdate,se=Ie.needsUpdate,re=Ie.type;pt(),bt.autoReset=P,Ie.enabled=q,Ie.autoUpdate=ce,Ie.needsUpdate=se,Ie.type=re}function Ve(P){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Et(P){let q=P.target;q.removeEventListener("dispose",Et),yn(q)}function yn(P){Mi(P),Ke.remove(P)}function Mi(P){let q=Ke.get(P).programs;q!==void 0&&(q.forEach(function(ce){xe.releaseProgram(ce)}),(P.isShaderMaterial||P.isNodeMaterial)&&xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ce,se,re,Ue){q===null&&(q=st);let je=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ne=zc(P,q,ce,se,re);Re.setMaterial(se,je);let Qe=ce.index,nt=1;if(se.wireframe===!0){if(Qe=ee.getWireframeAttribute(ce),Qe===void 0)return;nt=2}let at=ce.drawRange,Tt=ce.attributes.position,tt=at.start*nt,ft=(at.start+at.count)*nt;Ue!==null&&(tt=Math.max(tt,Ue.start*nt),ft=Math.min(ft,(Ue.start+Ue.count)*nt)),Qe!==null?(tt=Math.max(tt,0),ft=Math.min(ft,Qe.count)):Tt!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Tt.count));let ln=ft-tt;if(ln<0||ln===1/0)return;Ce.setup(re,se,Ne,ce,Qe);let on,Yt=de;if(Qe!==null&&(on=R.get(Qe),Yt=Me,Yt.setIndex(on)),re.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Mt()),Yt.setMode(Y.LINES)):Yt.setMode(Y.TRIANGLES);else if(re.isLine){let Rn=se.linewidth;Rn===void 0&&(Rn=1),Re.setLineWidth(Rn*Mt()),re.isLineSegments?Yt.setMode(Y.LINES):re.isLineLoop?Yt.setMode(Y.LINE_LOOP):Yt.setMode(Y.LINE_STRIP)}else re.isPoints?Yt.setMode(Y.POINTS):re.isSprite&&Yt.setMode(Y.TRIANGLES);if(re.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Rn=re._multiDrawStarts,et=re._multiDrawCounts,Fn=re._multiDrawCount,Dt=Qe?R.get(Qe).bytesPerElement:1,Bn=Ke.get(se).currentProgram.getUniforms();for(let Qn=0;Qn<Fn;Qn++)Bn.setValue(Y,"_gl_DrawID",Qn),Yt.render(Rn[Qn]/Dt,et[Qn])}else if(re.isInstancedMesh)Yt.renderInstances(tt,ln,re.count);else if(ce.isInstancedBufferGeometry){let Rn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,et=Math.min(ce.instanceCount,Rn);Yt.renderInstances(tt,ln,et)}else Yt.render(tt,ln)};function $a(P,q,ce,se){C!==null&&P.isNodeMaterial&&C.setObject(se,P),we===!0&&Ae.setState(P,ce,!1),P.transparent===!0&&P.side===On&&P.forceSinglePass===!1?(P.side=_i,P.needsUpdate=!0,Zs(P,q,se),P.side=zr,P.needsUpdate=!0,Zs(P,q,se),P.side=On):Zs(P,q,se)}this.compile=function(P,q,ce=null){ce===null&&(ce=P),C!==null&&C.renderStart(P,q,ce),E=me.get(ce),E.init(q),S.push(E),ce.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(E.pushLight(re),re.castShadow&&E.pushShadow(re))}),P!==ce&&P.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(E.pushLight(re),re.castShadow&&E.pushShadow(re))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),Fe=this.localClippingEnabled,we=Ae.init(this.clippingPlanes,Fe),we===!0&&Ae.setGlobalState(this.clippingPlanes,q),C!==null&&Ie.render(E.state.shadowsArray,ce,q);let se=new Set;return P.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ue=re.material;if(Ue)if(Array.isArray(Ue))for(let je=0;je<Ue.length;je++){let Ne=Ue[je];$a(Ne,ce,q,re),se.add(Ne)}else $a(Ue,ce,q,re),se.add(Ue)}),E=S.pop(),C!==null&&C.renderEnd(),se},this.compileAsync=function(P,q,ce=null){let se=this.compile(P,q,ce);return new Promise(re=>{function Ue(){if(se.forEach(function(je){let Qe=Ke.get(je).currentProgram;(Qe===void 0||Qe.isReady())&&se.delete(je)}),se.size===0){re(P);return}setTimeout(Ue,10)}wt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Io=null;function Oc(P){Io&&Io(P)}function Js(){cs.stop()}function Cn(){cs.start()}let cs=new f0;cs.setAnimationLoop(Oc),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(P){Io=P,Ee.setAnimationLoop(P),P===null?cs.stop():cs.start()},Ee.addEventListener("sessionstart",Js),Ee.addEventListener("sessionend",Cn),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;C!==null&&C.renderStart(P,q);let ce=Ee.enabled===!0&&Ee.isPresenting===!0,se=D!==null&&(Q===null||ce)&&D.begin(M,Q);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(q),q=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,q,Q),E=me.get(P,S.length),E.init(q),E.state.textureUnits=xt.getTextureUnits(),S.push(E),be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ve.setFromArrayCamera(q):ae.setFromProjectionMatrix(be,$i,q.reversedDepth),Fe=this.localClippingEnabled,we=Ae.init(this.clippingPlanes,Fe),T=Le.get(P,m.length),T.init(),m.push(T),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let je=M.xr.getDepthSensingMesh();je!==null&&Po(je,q,-1/0,M.sortObjects)}Po(P,q,0,M.sortObjects),T.finish(),C!==null&&C.updateLights(E.state.lightsArray),M.sortObjects===!0&&T.sort(te,he),ot=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ot&&Ze.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ae.beginShadows();let re=E.state.shadowsArray;if(Ie.render(re,P,q),we===!0&&Ae.endShadows(),(se&&D.hasRenderPass())===!1){let je=T.opaque,Ne=T.transmissive;if(E.setupLights(),q.isArrayCamera){let Qe=q.cameras;if(Ne.length>0)for(let nt=0,at=Qe.length;nt<at;nt++){let Tt=Qe[nt];tl(je,Ne,P,Tt)}ot&&Ze.render(P);for(let nt=0,at=Qe.length;nt<at;nt++){let Tt=Qe[nt];el(T,P,Tt,Tt.viewport)}}else Ne.length>0&&tl(je,Ne,P,q),ot&&Ze.render(P),el(T,P,q)}Q!==null&&N===0&&(xt.updateMultisampleRenderTarget(Q),xt.updateRenderTargetMipmap(Q)),se&&D.end(M),P.isScene===!0&&P.onAfterRender(M,P,q),Ce.resetDefaultState(),H=-1,J=null,S.pop(),S.length>0?(E=S[S.length-1],xt.setTextureUnits(E.state.textureUnits),we===!0&&Ae.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,C!==null&&C.renderEnd()};function Po(P,q,ce,se){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ce=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let je=q.isArrayCamera?ve:ae;if(!P.frustumCulled||P.intersectsFrustum(je)){se&&Ye.setFromMatrixPosition(P.matrixWorld).applyMatrix4(be);let Ne=Se.update(P),Qe=P.material;Qe.visible&&T.push(P,Ne,Qe,ce,Ye.z,null,q)}}else if(P.isMesh||P.isLine||P.isPoints){let je=q.isArrayCamera?ve:ae;if(!P.frustumCulled||P.intersectsFrustum(je)){let Ne=Se.update(P),Qe=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ye.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ye.copy(Ne.boundingSphere.center)),Ye.applyMatrix4(P.matrixWorld).applyMatrix4(be)),Array.isArray(Qe)){let nt=Ne.groups;for(let at=0,Tt=nt.length;at<Tt;at++){let tt=nt[at],ft=Qe[tt.materialIndex];ft&&ft.visible&&T.push(P,Ne,ft,ce,Ye.z,tt,q)}}else Qe.visible&&T.push(P,Ne,Qe,ce,Ye.z,null,q)}}}let Ue=P.children;for(let je=0,Ne=Ue.length;je<Ne;je++)Po(Ue[je],q,ce,se)}function el(P,q,ce,se){let{opaque:re,transmissive:Ue,transparent:je}=P;E.setupLightsView(ce),we===!0&&Ae.setGlobalState(M.clippingPlanes,ce),se&&Re.viewport(V.copy(se)),re.length>0&&Lo(re,q,ce),Ue.length>0&&Lo(Ue,q,ce),je.length>0&&Lo(je,q,ce),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function tl(P,q,ce,se){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[se.id]===void 0){let tt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[se.id]=new mn(1,1,{generateMipmaps:!0,type:tt?zn:si,minFilter:ss,samples:Math.max(4,rn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let Ue=E.state.transmissionRenderTarget[se.id],je=se.viewport||V;Ue.setSize(je.z*M.transmissionResolutionScale,je.w*M.transmissionResolutionScale);let Ne=M.getRenderTarget(),Qe=M.getActiveCubeFace(),nt=M.getActiveMipmapLevel();M.setRenderTarget(Ue),M.getClearColor(K),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),ot&&Ze.render(ce);let at=M.toneMapping;M.toneMapping=Ls;let Tt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),E.setupLightsView(se),we===!0&&Ae.setGlobalState(M.clippingPlanes,se),Lo(P,ce,se),xt.updateMultisampleRenderTarget(Ue),xt.updateRenderTargetMipmap(Ue),wt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,ln=q.length;ft<ln;ft++){let on=q[ft],{object:Yt,geometry:Rn,material:et,group:Fn}=on;if(et.side===On&&Yt.layers.test(se.layers)){let Dt=et.side;et.side=_i,et.needsUpdate=!0,Fo(Yt,ce,se,Rn,et,Fn),et.side=Dt,et.needsUpdate=!0,tt=!0}}tt===!0&&(xt.updateMultisampleRenderTarget(Ue),xt.updateRenderTargetMipmap(Ue))}M.setRenderTarget(Ne,Qe,nt),M.setClearColor(K,ne),Tt!==void 0&&(se.viewport=Tt),M.toneMapping=at}function Lo(P,q,ce){let se=q.isScene===!0?q.overrideMaterial:null;for(let re=0,Ue=P.length;re<Ue;re++){let je=P[re],{object:Ne,geometry:Qe,group:nt}=je,at=je.material;at.allowOverride===!0&&se!==null&&(at=se),Ne.layers.test(ce.layers)&&Fo(Ne,q,ce,Qe,at,nt)}}function Fo(P,q,ce,se,re,Ue){C!==null&&re.isNodeMaterial&&C.setObject(P,re),P.onBeforeRender(M,q,ce,se,re,Ue),P.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),re.onBeforeRender(M,q,ce,se,P,Ue),re.transparent===!0&&re.side===On&&re.forceSinglePass===!1?(re.side=_i,re.needsUpdate=!0,M.renderBufferDirect(ce,q,se,re,P,Ue),re.side=zr,re.needsUpdate=!0,M.renderBufferDirect(ce,q,se,re,P,Ue),re.side=On):M.renderBufferDirect(ce,q,se,re,P,Ue),P.onAfterRender(M,q,ce,se,re,Ue)}function Uo(P){let q=0;for(let ce of P)ce.texture!==null&&q++;return q}function Zs(P,q,ce){q.isScene!==!0&&(q=st);let se=Ke.get(P),re=E.state.lights,Ue=E.state.shadowsArray,je=re.state.version,Ne=xe.getParameters(P,re.state,Ue,q,ce,E.state.lightProbeGridArray),Qe=xe.getProgramCacheKey(Ne),nt=se.programs;se.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,se.fog=q.fog;let at=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;se.envMap=O.get(P.envMap||se.environment,at),se.envMapRotation=se.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",Et),nt=new Map,se.programs=nt,se.programVariants=new Map);let Tt=nt.get(Qe);if(Tt!==void 0){if(se.currentProgram===Tt&&se.lightsStateVersion===je)return nl(P,Ne),Tt}else Ne.uniforms=xe.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,ce,Ne),P.onBeforeCompile(Ne,M),Tt=xe.acquireProgram(Ne,Qe),nt.set(Qe,Tt),se.uniforms=Ne.uniforms;let tt=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(tt.clippingPlanes=Ae.uniform),nl(P,Ne),se.needsLights=sl(P),se.lightsStateVersion=je,se.needsLights&&(tt.ambientLightColor.value=re.state.ambient,tt.sunLights.value=re.state.sun,tt.sunLightShadows.value=re.state.sunShadow,tt.directionalLights.value=re.state.directional,tt.directionalLightShadows.value=re.state.directionalShadow,tt.spotLights.value=re.state.spot,tt.spotLightShadows.value=re.state.spotShadow,tt.rectAreaLights.value=re.state.rectArea,tt.ltc_1.value=re.state.rectAreaLTC1,tt.ltc_2.value=re.state.rectAreaLTC2,tt.pointLights.value=re.state.point,tt.pointLightShadows.value=re.state.pointShadow,tt.hemisphereLights.value=re.state.hemi,tt.sunShadowMatrix.value=re.state.sunShadowMatrix,tt.sunShadowCascade.value=re.state.sunShadowCascade,tt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,tt.spotLightMatrix.value=re.state.spotLightMatrix,tt.spotLightMap.value=re.state.spotLightMap,tt.pointShadowMatrix.value=re.state.pointShadowMatrix),se.numLightProbeGrids=Uo(E.state.lightProbeGridArray),se.currentProgram=Tt,se.uniformsList=null,Tt}function $r(P,q,ce,se,re){let Ue=Ke.get(P),je=Ue.currentProgram.id+","+se+","+re,Ne=Ue.programVariants.get(je);return Ne===void 0?(Ne=Zs(P,q,ce),Ue.programVariants.set(je,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=se,Ue.toneMapping=re),Ne}function xr(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Sa.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function nl(P,q){let ce=Ke.get(P);ce.outputColorSpace=q.outputColorSpace,ce.batching=q.batching,ce.batchingColor=q.batchingColor,ce.instancing=q.instancing,ce.instancingColor=q.instancingColor,ce.instancingMorph=q.instancingMorph,ce.skinning=q.skinning,ce.morphTargets=q.morphTargets,ce.morphNormals=q.morphNormals,ce.morphColors=q.morphColors,ce.morphTargetsCount=q.morphTargetsCount,ce.numClippingPlanes=q.numClippingPlanes,ce.numIntersection=q.numClipIntersection,ce.vertexAlphas=q.vertexAlphas,ce.vertexTangents=q.vertexTangents,ce.toneMapping=q.toneMapping}function zc(P,q,ce,se,re){q.isScene!==!0&&(q=st),xt.resetTextureUnits();let Ue=q.fog,je=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?q.environment:null,Ne=Q===null?M.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wt.workingColorSpace,Qe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,nt=O.get(se.envMap||je,Qe),at=se.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Tt=!!ce.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ce.morphAttributes.position,ft=!!ce.morphAttributes.normal,ln=!!ce.morphAttributes.color,on=Ls;se.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(on=M.toneMapping);let Yt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Rn=Yt!==void 0?Yt.length:0,et=Ke.get(se),Fn=E.state.lights;if(we===!0&&(Fe===!0||P!==J)){let Kt=P===J&&se.id===H;Ae.setState(se,P,Kt)}let Dt=!1,Bn=!1;se.version===et.__version?et.needsLights&&et.lightsStateVersion!==Fn.state.version||re.isBatchedMesh&&et.batching===!1||!re.isBatchedMesh&&et.batching===!0||re.isBatchedMesh&&et.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&et.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&et.instancing===!1||!re.isInstancedMesh&&et.instancing===!0||re.isSkinnedMesh&&et.skinning===!1||!re.isSkinnedMesh&&et.skinning===!0||re.isInstancedMesh&&et.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&et.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&et.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&et.instancingMorph===!1&&re.morphTexture!==null||et.envMap!==nt||se.fog===!0&&et.fog!==Ue||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ae.numPlanes||et.numIntersection!==Ae.numIntersection)||et.vertexAlphas!==at||et.vertexTangents!==Tt||et.morphTargets!==tt||et.morphNormals!==ft||et.morphColors!==ln||et.morphTargetsCount!==Rn||et.numLightProbeGrids!==Uo(E.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==Ne||et.toneMapping!==on)&&(Bn=!0):(Dt=!0,et.__version=se.version);let Qn=et.currentProgram;(Dt===!0||Bn===!0)&&(Qn=Bn===!0?$r(se,q,re,Ne,on):Zs(se,q,re),C&&se.isNodeMaterial&&C.onUpdateProgram(se,Qn,et));let eo=!1,Pi=!1,ci=!1,Nt=Qn.getUniforms(),In=et.uniforms;if(Re.useProgram(Qn.program)&&(eo=!0,Pi=!0,ci=!0),se.id!==H&&(H=se.id,Pi=!0),eo||J!==P){Re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Nt.setValue(Y,"projectionMatrix",P.projectionMatrix),Nt.setValue(Y,"viewMatrix",P.matrixWorldInverse);let b=Nt.map.cameraPosition;b!==void 0&&b.setValue(Y,He.setFromMatrixPosition(P.matrixWorld)),rn.logarithmicDepthBuffer&&Nt.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Nt.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,Pi=!0,ci=!0)}if(et.needsLights&&(Fn.state.sunShadowMap.length>0&&Nt.setValue(Y,"sunShadowMap",Fn.state.sunShadowMap,xt),Fn.state.directionalShadowMap.length>0&&Nt.setValue(Y,"directionalShadowMap",Fn.state.directionalShadowMap,xt),Fn.state.spotShadowMap.length>0&&Nt.setValue(Y,"spotShadowMap",Fn.state.spotShadowMap,xt),Fn.state.pointShadowMap.length>0&&Nt.setValue(Y,"pointShadowMap",Fn.state.pointShadowMap,xt)),re.isSkinnedMesh){Nt.setOptional(Y,re,"bindMatrix"),Nt.setOptional(Y,re,"bindMatrixInverse");let Kt=re.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Nt.setValue(Y,"boneTexture",Kt.boneTexture,xt))}re.isBatchedMesh&&(Nt.setOptional(Y,re,"batchingTexture"),Nt.setValue(Y,"batchingTexture",re._matricesTexture,xt),Nt.setOptional(Y,re,"batchingIdTexture"),Nt.setValue(Y,"batchingIdTexture",re._indirectTexture,xt),Nt.setOptional(Y,re,"batchingColorTexture"),re._colorsTexture!==null&&Nt.setValue(Y,"batchingColorTexture",re._colorsTexture,xt));let Li=ce.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&G.update(re,ce,Qn),(Pi||et.receiveShadow!==re.receiveShadow)&&(et.receiveShadow=re.receiveShadow,Nt.setValue(Y,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&q.environment!==null&&(In.envMapIntensity.value=q.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=eM()),Pi){if(Nt.setValue(Y,"toneMappingExposure",M.toneMappingExposure),et.needsLights&&il(In,ci),Ue&&se.fog===!0&&Be.refreshFogUniforms(In,Ue),Be.refreshMaterialUniforms(In,se,ie,fe,E.state.transmissionRenderTarget[P.id]),et.needsLights&&et.numLightProbeGrids>0){let Kt=y,b=0;for(let dt of E.state.lightProbeGridArray)dt.texture!==null&&(Kt.textures[b]=dt.texture,Kt.min[b]=dt.boundingBox.min,Kt.max[b]=dt.boundingBox.max,Kt.resolution[b]=dt.resolution,Kt.intensity[b]=dt.intensity,b++);for(let dt in Kt)Kt[dt].length=b;In.probesSH.value=Kt.textures,In.probesMin.value=Kt.min,In.probesMax.value=Kt.max,In.probesResolution.value=Kt.resolution,In.probesIntensity.value=Kt.intensity}Sa.upload(Y,xr(et),In,xt)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Sa.upload(Y,xr(et),In,xt),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Nt.setValue(Y,"center",re.center),Nt.setValue(Y,"modelViewMatrix",re.modelViewMatrix),Nt.setValue(Y,"normalMatrix",re.normalMatrix),Nt.setValue(Y,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){let Kt=se.uniformsGroups;for(let b=0,dt=Kt.length;b<dt;b++){let bi=Kt[b];Pe.update(bi,Qn),Pe.bind(bi,Qn)}}return Qn}function il(P,q){P.ambientLightColor.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function sl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(P,q,ce){let se=Ke.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ke.get(P.texture).__webglTexture=q,Ke.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ce,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ce=Ke.get(P);ce.__webglFramebuffer=q,ce.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ce=0){Q=P,z=q,N=ce;let se=null,re=!1,Ue=!1;if(P){let Ne=Ke.get(P);if(Ne.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(Y.FRAMEBUFFER,Ne.__webglFramebuffer),V.copy(P.viewport),W.copy(P.scissor),$=P.scissorTest,Re.viewport(V),Re.scissor(W),Re.setScissorTest($),H=-1;return}else if(Ne.__webglFramebuffer===void 0)xt.setupRenderTarget(P);else if(Ne.__hasExternalTextures)xt.rebindTextures(P,Ke.get(P.texture).__webglTexture,Ke.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let at=P.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&Ke.has(at)&&(P.width!==at.image.width||P.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(P)}}let Qe=P.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ue=!0);let nt=Ke.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?se=nt[q][ce]:se=nt[q],re=!0):P.samples>0&&xt.useMultisampledRTT(P)===!1?se=Ke.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?se=nt[ce]:se=nt,V.copy(P.viewport),W.copy(P.scissor),$=P.scissorTest}else V.copy(_e).multiplyScalar(ie).round(),W.copy(le).multiplyScalar(ie).round(),$=Xe;if(ce!==0&&(se=I),Re.bindFramebuffer(Y.FRAMEBUFFER,se)&&Re.drawBuffers(P,se),Re.viewport(V),Re.scissor(W),Re.setScissorTest($),re){let Ne=Ke.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ne.__webglTexture,ce)}else if(Ue){let Ne=q;for(let Qe=0;Qe<P.textures.length;Qe++){let nt=Ke.get(P.textures[Qe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Qe,nt.__webglTexture,ce,Ne)}}else if(P!==null&&ce!==0){let Ne=Ke.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ne.__webglTexture,ce)}H=-1};function kc(P){let q=Ke.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=rn.textureFormatReadable(P.format),q.__typeReadable=rn.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,ce,se,re,Ue,je,Ne=0){if(!(P&&P.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(Qe=Qe[je]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe){let nt=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Qe);try{let at=P.textures[Ne],Tt=at.format,tt=at.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);let ft=kc(at);if(ft.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-se&&ce>=0&&ce<=P.height-re&&Y.readPixels(q,ce,se,re,Te.convert(Tt),Te.convert(tt),Ue)}finally{Re.bindFramebuffer(Y.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(P,q,ce,se,re,Ue,je,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(Qe=Qe[je]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe)if(q>=0&&q<=P.width-se&&ce>=0&&ce<=P.height-re){let nt=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Qe);let at=P.textures[Ne],Tt=at.format,tt=at.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);let ft=kc(at);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ln),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ue.byteLength,Y.STREAM_READ),Y.readPixels(q,ce,se,re,Te.convert(Tt),Te.convert(tt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(Y.READ_FRAMEBUFFER,nt);let on=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Pg(Y,on,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ln),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ue),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ln),Y.deleteSync(on),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ce=0){let se=Math.pow(2,-ce),re=Math.floor(P.image.width*se),Ue=Math.floor(P.image.height*se),je=q!==null?q.x:0,Ne=q!==null?q.y:0;xt.setTexture2D(P,0),Re.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ce,0,0,je,Ne,re,Ue),Re.unbindTexture()},this.copyTextureToTexture=function(P,q,ce=null,se=null,re=0,Ue=0){let je,Ne,Qe,nt,at,Tt,tt,ft,ln,on=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(ce!==null)je=ce.max.x-ce.min.x,Ne=ce.max.y-ce.min.y,Qe=ce.isBox3?ce.max.z-ce.min.z:1,nt=ce.min.x,at=ce.min.y,Tt=ce.isBox3?ce.min.z:0;else{let Nt=Math.pow(2,-re);je=Math.floor(P.width*Nt),Ne=Math.floor(P.height*Nt),P.isDataArrayTexture?Qe=on.depth:P.isData3DTexture?Qe=Math.floor(on.depth*Nt):Qe=1,nt=0,at=0,Tt=0}se!==null?(tt=se.x,ft=se.y,ln=se.z):(tt=0,ft=0,ln=0);let Yt=Te.convert(q.format),Rn=Te.convert(q.type),et;q.isData3DTexture?(xt.setTexture3D(q,0),et=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(xt.setTexture2DArray(q,0),et=Y.TEXTURE_2D_ARRAY):(xt.setTexture2D(q,0),et=Y.TEXTURE_2D),Re.activeTexture(Y.TEXTURE0),Re.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),Re.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Re.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let Fn=Re.getParameter(Y.UNPACK_ROW_LENGTH),Dt=Re.getParameter(Y.UNPACK_IMAGE_HEIGHT),Bn=Re.getParameter(Y.UNPACK_SKIP_PIXELS),Qn=Re.getParameter(Y.UNPACK_SKIP_ROWS),eo=Re.getParameter(Y.UNPACK_SKIP_IMAGES);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,on.width),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,on.height),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,nt),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,at),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tt);let Pi=P.isDataArrayTexture||P.isData3DTexture,ci=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let Nt=Ke.get(P),In=Ke.get(q),Li=Ke.get(Nt.__renderTarget),Kt=Ke.get(In.__renderTarget);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Li.__webglFramebuffer),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let b=0;b<Qe;b++)Pi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(P).__webglTexture,re,Tt+b),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(q).__webglTexture,Ue,ln+b)),Y.blitFramebuffer(nt,at,nt+je,at+Ne,tt,ft,tt+je,ft+Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(re!==0||P.isRenderTargetTexture||Ke.has(P)){let Nt=Ke.get(P),In=Ke.get(q);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,F),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,B);for(let Li=0;Li<Qe;Li++)Pi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Nt.__webglTexture,re,Tt+Li):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Nt.__webglTexture,re),ci?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,In.__webglTexture,Ue,ln+Li):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,In.__webglTexture,Ue),re!==0?Y.blitFramebuffer(nt,at,nt+je,at+Ne,tt,ft,tt+je,ft+Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):ci?Y.copyTexSubImage3D(et,Ue,tt,ft,ln+Li,nt,at,je,Ne):Y.copyTexSubImage2D(et,Ue,tt,ft,nt,at,je,Ne);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ci?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(et,Ue,tt,ft,ln,je,Ne,Qe,Yt,Rn,on.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(et,Ue,tt,ft,ln,on.width,on.height,Qe,Yt,on.data):Y.texSubImage3D(et,Ue,tt,ft,ln,je,Ne,Qe,Yt,Rn,on):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ue,tt,ft,je,Ne,Yt,Rn,on.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ue,tt,ft,on.width,on.height,Yt,on.data):Y.texSubImage2D(Y.TEXTURE_2D,Ue,tt,ft,je,Ne,Yt,Rn,on);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,Fn),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,Bn),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,Qn),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,eo),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(et),Re.unbindTexture()},this.initRenderTarget=function(P){Ke.get(P).__webglFramebuffer===void 0&&xt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?xt.setTextureCube(P,0):P.isData3DTexture?xt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?xt.setTexture2DArray(P,0):xt.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){z=0,N=0,Q=null,Re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}});var R0={};ko(R0,{EDGE:()=>cc,GLIM:()=>uf,HOURS:()=>vo,MOON:()=>hf,dimmer:()=>Bp,evening:()=>wn,holdHour:()=>aM,passEvening:()=>ff,reach:()=>Os,setHour:()=>yo});function yo(i){i=(i%24+24)%24;let e=0;for(;vo[e+1][0]<=i;)e++;let t=Cp[vo[e][1]],n=Cp[vo[e+1][1]],s=oM((i-vo[e][0])/(vo[e+1][0]-vo[e][0])),r=(o,a,c)=>o.set(Da(a[0],c[0],s),Da(a[1],c[1],s),Da(a[2],c[2],s));uf.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(hf.value,t.ice,n.ice),r(cc.value,t.edge,n.edge),r(wn.dim,t.dim,n.dim),r(wn.sun,t.sun,n.sun),wn.sky.setRGB(...t.sky.map((o,a)=>Da(o,n.sky[a],s))),wn.fog.setRGB(...t.fog.map((o,a)=>Da(o,n.fog[a],s)));for(let o of["n","red","glass"])wn[o]=Da(t[o],n[o],s);wn.hour=i,Os.value=3.4+4.6*wn.n}function aM(i,e){C0=i,cf=!e,e&&yo(i??Rp())}function ff(i){let e=C0??Rp();if(cf){let t=((e-wn.hour)%24+36)%24-12;cf=Math.abs(t)>.01,yo(cf?wn.hour+t*(1-Math.exp(-i*5)):e);return}(D0+=i)>2&&(D0=0,yo(e))}function Bp(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=wn.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var sM,rM,oM,Da,Cp,vo,T0,lc,wn,Os,uf,hf,cc,Rp,D0,C0,cf,Ca=_n(()=>{ri();({min:sM,max:rM}=Math),oM=i=>(i=sM(1,rM(0,i)),i*i*(3-2*i)),Da=(i,e,t)=>i+(e-i)*t,Cp={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},vo=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],T0=i=>new ct(i).toArray();for(let i of Object.values(Cp))i.sky=T0(i.sky),i.fog=T0(i.fog);lc=()=>new k,wn={hour:0,n:0,red:0,glass:.69,sky:new ct,fog:new ct,dim:lc(),sun:lc()},Os={value:3.4},uf={value:Array.from({length:5},lc)},hf={value:lc()},cc={value:lc()};Rp=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},D0=0,C0=null,cf=!1;yo(Rp())});var zp={};ko(zp,{BK:()=>F0,BRUSH:()=>I0,DABS:()=>Np,FBT:()=>ys,FIELD:()=>pf,FULL_QUAD:()=>hc,LAMP:()=>Fp,LAMPS:()=>Af,MAX_LIGHTS:()=>B0,NOISE:()=>_o,OWN:()=>U0,SUNBEAM:()=>mf,add:()=>O0,bakeDabs:()=>AM,bakeNoise:()=>Op,ball:()=>gM,between:()=>L0,capsule:()=>xM,grassPaint:()=>vM,lamps:()=>Up,mood:()=>Lp,paint:()=>N0,reseed:()=>P0,rnd:()=>Pp,smooth:()=>dM,wind:()=>uc,wrap:()=>pM});function Op(i){let e=new mn(1024,1024,{type:zn,depthBuffer:!1,generateMipmaps:!0,minFilter:ss,wrapS:ki,wrapT:ki}),t=new Ht(new bn(2,2),new $t({depthTest:!1,vertexShader:hc,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new Ti;n.add(t),i.setRenderTarget(e),i.render(n,new Xi),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),ys.value=e.texture}function AM(i){let e=new mn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ss,wrapS:ki,wrapT:ki,anisotropy:4}),t=new $t({depthTest:!1,vertexShader:hc,fragmentShader:"varying vec2 v;"+_o+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new bn(2,2),t);n.frustumCulled=!1;let s=new Ti;s.add(n),i.setRenderTarget(e),i.render(s,new Xi),i.setRenderTarget(null),Np.value=e.texture}function N0(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if(Ip[a])return Ip[a];let c=new Fr({color:i,emissive:e});return c.onBeforeCompile=l=>{l.uniforms.lp=Up,l.uniforms.rch=Os,l.uniforms.bk=F0,l.uniforms.dabs=Np,l.uniforms.own=U0,l.uniforms.wt=uc.time,l.uniforms.fbt=ys,l.uniforms.md=Lp,l.uniforms.fq={value:t},l.uniforms.vy={value:n},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+_o+mf+Fp+mM).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},c.customProgramCacheKey=()=>"paint"+s+r+o,Ip[a]=c}function O0(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function vM(i,{tip:e=.4,stiff:t=1}={}){let n=new Fr({color:i,side:On});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:Up,rch:Os,md:Lp,wt:uc.time,press:uc.press,ring:uc.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${_o}${mf}${Fp}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${pf.x.toFixed(2)},${pf.z.toFixed(2)}))/${pf.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+_o+mf).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var lM,cM,uM,hM,fM,B0,I0,df,P0,Pp,L0,dM,pM,_o,Lp,mf,uc,Af,Fp,Up,hc,F0,Np,U0,mM,ys,Ip,gM,xM,pf,fc=_n(()=>{ri();Ca();({sin:lM,cos:cM,min:uM,max:hM,atan2:fM}=Math),B0=9,I0={look:.4,power:.165,period:4,stroke:.1},df=7,P0=i=>{df=i},Pp=()=>(df=df*16807%2147483647,df/2147483647),L0=(i,e)=>i+(e-i)*Pp(),dM=(i,e,t)=>(t=uM(1,hM(0,(t-i)/(e-i))),t*t*(3-2*t)),pM=i=>fM(lM(i),cM(i)),_o=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Lp={value:Array.from({length:9},()=>new k)},mf=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,uc={time:{value:0},press:{value:null},ring:{value:new k(0,0,-9)}},Af=B0+2,Fp=`uniform vec4 lp[${Af}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${Af};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,Up={value:Array.from({length:Af},()=>new Ct(0,-9,0,0))},hc="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",F0={value:1.3*I0.look},Np={value:null},U0={value:new ht},mM=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,ys={value:null};Ip={};gM=new St(1,32,22),xM=(i,e)=>new gs(i,e,8,20);pf={x:0,z:-.5,size:27,n:128}});var z0,k0,H0,G0=_n(()=>{z0="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",k0="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",H0="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function SM(){let i=new Int16Array(kp(z0)),e=new Uint8Array(kp(H0)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,c,l]=[0,1,2].map(p=>i[o*3+p]/2e4),u=Di(.74,.51,c)*Di(0,.16,Math.abs(l)),f=Di(-.12,.12,a),h=l>0?5:7,d=Di(_f-.17,_f+.15,c);for(let p of[0,1])!n[o*4+p]&&d&&(s[o*4+2]+=s[o*4+p]*d,s[o*4+p]*=1-d,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,h,h+1,0],o*4),s.set([1-u,u*(1-f),u*f,0],o*4))}let r=new qt().setIndex(new pn(new Uint16Array(kp(k0)),1));return r.setAttribute("position",new pn(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new pn(n,4)),r.setAttribute("skinWeight",new pn(s,4)),r.computeVertexNormals(),r}function yf(i,e=26){let t=[],n=[],s=e+1;for(let[a,c,l,u]of i)for(let f=0;f<=e;f++){let h=f/e*2*Hs,d=Ba(h),p=wo(h);t.push(Math.sign(p)*Math.abs(p)**.9*u*(1+.1*d*Di(.08,.12,c)),a,l+d*c)}for(let a=0;a+1<i.length;a++)for(let c=0;c<e;c++){let l=a*s+c,u=l+s;n.push(l,l+1,u,l+1,u+1,u)}let r=new qt().setIndex(n);r.setAttribute("position",new _t(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let c=a*s,l=c+e,u=new k().fromBufferAttribute(o,c).add(new k().fromBufferAttribute(o,l)).normalize();o.setXYZ(c,u.x,u.y,u.z),o.setXYZ(l,u.x,u.y,u.z)}return r}function MM(){let i=[];for(let r=0;r+1<gf.length;r++)for(let o of r<9?[0,.5]:[0])i.push(gf[r].map((a,c)=>ks(a,gf[r+1][c],o)));i.push(gf.at(-1));let e=yf(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=Di(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new pn(n,4)),e.setAttribute("skinWeight",new pn(s,4)),e}function bM(){let i=yf([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-vf,.125,.036,.065],[-vf,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-vf+.013*Di(-.035,-.022,n)*(1-Di(.02,.06,n)))}return i.computeVertexNormals(),i}function wf({add:i,ball:e,capsule:t,paint:n}=zp,s=!1,r=null){let o=vf+(s?.034:0),a=Ra-zs-o,c=new yt,l=new yt,u={root:c,body:l};c.rotation.order="YXZ",c.add(l);let f=(z,N)=>"#"+new ct(z).multiplyScalar(N).getHexString(),h=r?r[1]:"#c58a55",d="#3a2530",p="#f6ead8",_="#f0c4a4",A=(z,N,Q,H=l,J=e,V,W)=>i(H,J,n(Q,{...W,own:!0}),z,V,N);u.knee=[],u.ankle=[];let x=[];u.leg=[-1,1].map((z,N)=>{let Q=new yt,H=u.knee[N]=new yt,J=u.ankle[N]=new yt;Q.rotation.order="ZYX",Q.position.set(z*.085,Ra,0),c.add(Q),H.position.y=-zs,Q.add(H),J.position.y=-a,H.add(J),A([0,0,0],1,"#2e2747",Q,X0(zs,.078,.056)),A([0,0,0],1,"#2e2747",H,X0(a*.75,.056,.05));let[V,W,$]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new ct(r[2]).lerp(new ct("#ffffff"),.14).getHexString(),f(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],K=X=>-a+X,ne=new Cr(MM(),n(V,{own:!0}));if(ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,c.add(ne),x.push([ne,H,J]),A([0,0,0],1,$,J,bM()),A([0,K(.171),-.004],1,W,H,yf([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let X=0;X<5;X++){let fe=.02+X*.028,ie=[.088,.074,.064,.06,.06][X];A([0,K(fe),ie],[.026,.006,.008],$,H)}for(let X of[-.05,.1])A([0,-.112,X],1,"#8f93c4",J,new Gt(.011,.011,.03,8));A([0,-.124,.03],1,"#8f93c4",J,new ii(.014,.03,.29))}else A([0,K(.068),-.004],1,$,H,yf([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),A([z*.061,K(.068),.012],[.006,.014,.014],"#d8b06a",H);return Q}),c.updateMatrixWorld(!0);for(let[z,N,Q]of x){let H=Q.matrixWorld.clone(),J=H.clone().invert();z.applyMatrix4(H),z.updateMatrixWorld(!0),z.bind(new Br([N,Q],[N,Q].map(V=>V.matrixWorld.clone().invert())),z.matrixWorld.clone())}l.position.y=Hp;let g=u.waist=new yt,w=u.top=new yt,y=new yt;g.rotation.order="YXZ",g.position.y=y.position.y=_f,w.position.y=-_f,g.add(w),l.add(g,y),u.bend=(z,N=0,Q=0)=>{g.rotation.set(z,N,Q),y.quaternion.identity().slerp(g.quaternion,.5)},A([0,0,0],[1,1,.87],r?f(h,.45):"#8a5438",y,new Xn(.17,.017,8,36).rotateX(Hs/2)),u.elbow=[],u.arm=[-1,1].map((z,N)=>{let Q=new yt,H=u.elbow[N]=new yt;return Q.position.set(z*.175,1.17,0),w.add(Q),H.position.set(z*.03,-.2,0),H.rotation.order="ZYX",H.rotation.z=z*W0,Q.add(H),A([z*.0053,-.2128,0],.045,_,H),Q});let T=[0,1,2,3].map(z=>{let N=new yt;return N.position.set(z%2?.085:-.085,Ra-Hp,0),l.add(N),N}),E=[l,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...T,w];u.arm.forEach((z,N)=>{z.rotation.z=(N?1:-1)*(EM-W0)}),c.updateMatrixWorld(!0);let m=l.matrixWorld.clone().invert(),S=E.map(z=>m.clone().multiply(z.matrixWorld).invert()),D=u.coat=new Cr(SM(),n(h,{own:!0}));D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1,l.add(D),D.bind(new Br(E,S),new ht),A([0,1.28,0],1,p,w,new Xn(.105,.058,14,30),[Hs/2,0,0]),A([0,1.33,0],1,p,w,new Xn(.095,.045,14,30),[Hs/2+.12,0,0]);let M=u.head=new yt;M.position.set(0,1.49,0),w.add(M),A([0,0,.012],[.135,.152,.138],_,M),A([0,.035,-.028],[.162,.16,.158],d,M),A([0,-.06,-.05],[.166,.115,.128],d,M);for(let z of[-1,1])A([z*.125,-.045,.03],[.045,.115,.08],d,M),A([z*.05,-.005,.143],[.0115,.017,.008],"#33202a",M),A([z*.078,-.045,.125],[.026,.016,.012],"#e88f7d",M);A([0,.095,.085],[.128,.062,.078],d,M,e,[.35,0,0]);let v=u.lantern=new yt;v.position.set(.0124,-.2341,.02),u.elbow[1].add(v),A([0,-.09,0],1,"#3a2a35",v,new Xn(.05,.006,6,20));for(let z of[-.135,-.29])A([0,z,0],1,"#3a2a35",v,new Gt(.062,.062,.018,20));A([0,-.212,0],[.05,.068,.05],"#ffe0bd",v,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let C=new $n,I=new $n,F=new Hi;u.hang=(z,N=0)=>{I.setFromEuler(F.set(c.rotation.x,0,c.rotation.z,"YXZ")).multiply(l.quaternion).multiply(g.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),v.quaternion.copy(I.invert()).multiply(C.setFromEuler(F.set(z,0,N,"XYZ")))};let B=new k;return u.pelvis=(z,N,Q,H=0,J=0)=>{for(let V of u.leg)V.position.y=Ra+z,V.position.z=N;l.rotation.set(Q,H,J),l.position.set(0,Ra+z,N).sub(B.set(0,Ra-Hp,0).applyEuler(l.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(z,N,Q=0,H=0,J=0)=>{if(u.slide.k){let te=u.slide.k,he=u.slide.at[z];N=ks(N,he[0],te),Q=ks(Q,he[1],te),H=ks(H,he[2],te),J=ks(J,he[3],te)}let V=u.leg[z],W=H>0?TM:DM,$=(V.position.y-Q-o*Ba(H)-W*wo(H))/Ba(J),K=N+W*(1-Ba(H))+o*wo(H)-V.position.z,ne=xf(zs+a-.002,Gp(.12,_M($,K))),X=-wM(K,$)-Q0((zs*zs+ne*ne-a*a)/(2*zs*ne)),fe=Hs-Q0((zs*zs+a*a-ne*ne)/(2*zs*a));V.rotation.set(X,0,J),u.knee[z].rotation.x=fe,u.ankle[z].rotation.x=H-X-fe;let ie=X-l.rotation.x;T[z].rotation.set(xf(0,ie+.4),0,J*.6),T[z+2].rotation.set(Gp(0,ie)*.8,0,J*.8)},u.gait=(z,N,Q,H)=>{let J=ks(.6,.37,Q),V=J*N,W=ks(.01,-.07,Q);for(let $=0;$<2;$++){let K=((z/(2*Hs)+$/2)%1+1)%1,ne=ks(.55,.75,Q),X=ks(.3,.12,Q),fe,ie=0,te;if(K<J){let he=K/J;fe=V*(.5-he),te=ne*Di(.48,1.05,he)-X*(1-Di(0,.22,he))}else{let he=(K-J)/(1-J),_e=-V*(1-J)/J*.7,le=he*he*(3-2*he);fe=V*(le-.5)+_e*(he*(1-he)*(1-he)-he*he*(1-he)),ie=ks(.06,.2,Q)*wo(Hs*he**.8),te=ne*.985*(1-Di(.1,.75,he))+.5*Q*wo(Hs*xf(1,he/.75))-X*Di(.6,1,he)}u.foot($,(W+fe)*H+($?.012:-.012)*(1-H),ie*H,te*H)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var Hs,xf,Gp,wo,Ba,_M,Q0,wM,Di,ks,EM,W0,kp,X0,gf,Ia,Y0,Ra,zs,vf,TM,DM,_f,Hp,Vp=_n(()=>{ri();fc();G0();({PI:Hs,min:xf,max:Gp,sin:wo,cos:Ba,hypot:_M,acos:Q0,atan2:wM}=Math),Di=(i,e,t)=>(t=xf(1,Gp(0,(t-i)/(e-i))),t*t*(3-2*t)),ks=(i,e,t)=>i+(e-i)*t,EM=.62,W0=.14,kp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;X0=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=Hs/2*s/6;n.push(new ye(t*wo(r),-i-t*Ba(r)))}for(let s=0;s<=6;s++){let r=Hs/2*s/6;n.push(new ye(e*Ba(r),e*wo(r)))}return new Lr(n,20)},gf=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];Ia=1.5,Y0=i=>i&&Di(0,.45,Ia-i)*Di(0,.8,i),Ra=.7577,zs=.372,vf=.105,TM=.145,DM=-.08,_f=.92,Hp=.086});function dc(){let i=_s.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=_s.find(n=>n[0]===t)}catch{}if(!e){e=_s[Math.floor(Math.random()*_s.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var _s,Pa=_n(()=>{_s=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function PM(i,e){let t=(y,T)=>{let E=new ps({color:y});return T?.glow&&E.color.set(T.glow).multiplyScalar(2.2),E},s=wf({add:(y,T,E,m=[0,0,0],S=[0,0,0],D=1)=>{let M=new Ht(T,E);return M.position.set(...m),M.rotation.set(...S),typeof D=="number"?M.scale.setScalar(D):M.scale.set(...D),y.add(M),M},ball:new St(1,16,12),capsule:(y,T)=>new gs(y,T,4,10),paint:t},!1,i),r=[],o=[],a=[],c=[],l=[],u=[],f=[],h=[],d=[],p=new ht,_=new Map,A=new k,x=new vt;s.root.traverse(y=>{y.isMesh&&r.push(y)});for(let y of r){let T=y.geometry,E=T.attributes,m=c.length/3,S=y.material.color,D,M;y.isSkinnedMesh?(D=y.bindMatrix,M=o.length,o.push(...y.skeleton.bones),a.push(...y.skeleton.boneInverses)):(y.updateMatrix(),D=y.matrix,M=_.get(y.parent),M==null&&(_.set(y.parent,M=o.length),o.push(y.parent),a.push(p))),x.getNormalMatrix(D);for(let v=0;v<E.position.count;v++){A.fromBufferAttribute(E.position,v).applyMatrix4(D),c.push(A.x,A.y,A.z),A.fromBufferAttribute(E.normal,v).applyMatrix3(x).normalize(),l.push(A.x,A.y,A.z),u.push(S.r,S.g,S.b);for(let C=0;C<4;C++){let I=y.isSkinnedMesh?E.skinWeight.array[v*4+C]:C?0:1;h.push(I),f.push(I?M+(y.isSkinnedMesh?E.skinIndex.array[v*4+C]:0):0)}}if(T.index)for(let v of T.index.array)d.push(m+v);else for(let v=0;v<E.position.count;v++)d.push(m+v)}for(let y of r)y.removeFromParent(),y.geometry.dispose();let g=new qt().setIndex(d);for(let[y,T,E]of[["position",c,3],["normal",l,3],["color",u,3],["skinWeight",h,4]])g.setAttribute(y,new _t(T,E));g.setAttribute("skinIndex",new Rl(f,4));let w=new Cr(g,e);return w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,w.bind(new Br(o,a),p),{P:s,mesh:w}}function Z0({scene:i,paint:e,glow:t,owns:n,tag:s,pose:r,surface:o,field:a,icy:c,MOVE:l}){let u=[],f=Array.from({length:La},(v,C)=>C),h={breath:0,calm:0,yaw:0,pitch:0,sway:0},d=()=>performance.now()/1e3,p=!1,_=v=>{i.remove(v.P.root,v.mesh),v.light.removeFromParent(),v.light.material.dispose(),v.mesh.geometry.dispose(),v.mesh.skeleton.dispose(),f.push(v.slot),u.splice(u.indexOf(v),1),p=!0};function A(v,C){let I=f.pop();if(I==null)return null;let F=e("#ffffff",{own:s+I});F.vertexColors=!0;let{P:B,mesh:z}=PM(_s.find(H=>H[0]===C),F),N=t(1.25);B.root.scale.setScalar(1.06),i.add(B.root,z);let Q={id:v,slot:I,P:B,mesh:z,light:N,came:d(),calm:0,same:0,fell:-99,dir:null,lag:.5,buf:[],at:0,off:null,wait:.5,show:0,leaving:!1,flag:0,x:0,y:0,z:0,vx:0,vz:0,a:0,spin:0,spinV:0,spinT:0,give:0,ice:0,runK:0,fall:0,ph:0,careK:0,skid:0,skidK:0,foot:0,hurryK:0};return u.push(Q),Q}function x(v){let C=u.find(N=>N.id===v.id);if(C?.leaving&&(_(C),C=null),C||=A(v.id,v.look),!C)return;let I=d(),F=I-v.t;(C.off==null||Math.abs(F-C.off)>4)&&(C.off=F,C.buf.length=0),C.off=Ln(C.off+.004,F);let B=C.buf.at(-1),z={t:v.t,x:v.x,z:v.z,a:v.a,vx:v.vx,vz:v.vz,f:v.f,d:v.d};if(!(B&&z.t<=B.t)){if(B){let N=z.t-B.t;N<3&&ws(B.vx,B.vz)>.12&&(C.wait+=(Ln(2,Es(.36,N*1.05+.1))-C.wait)*.35),N>3&&C.buf.push({...B,t:z.t-.4,vx:0,vz:0,f:0})}(!B||ws(z.x-B.x,z.z-B.z)>IM)&&(C.buf.length=0,C.show=0,Object.assign(C,{x:z.x,z:z.z,y:o(z.x,z.z),a:z.a,vx:0,vz:0,ice:c(z.x,z.z)?1:0})),C.buf.push(z),C.buf.length>24&&C.buf.shift()}}let g=v=>{let C=u.find(I=>I.id===v);C&&(C.leaving=!0)};function w(v,C,I){v.flag=C,C===1||C===2?(v.skid=1e-4,v.foot=C-1):C===3?d()-v.fell>2.7&&(v.fall=1e-4,v.dir=I??null,v.skid=0,v.fell=d(),v.calm=v.fell+J0):C===4?(v.spinV=1,v.spinT=0):C===5&&(v.give=Ia)}function y(v,C,I=v/1.2){p=u.length>0&&p;let F=p;p=!1;for(let B of[...u]){if(B.show=Ln(1,Es(0,B.show+(B.leaving?-v:v)/.7)),B.leaving&&!B.show){_(B);continue}let z=B.buf,N=z.at(-1),Q=Wp(5.5,3,N?Ln(ws(N.x-C.x,N.z-C.z),ws(B.x-C.x,B.z-C.z)):99);B.lag+=Ln(.9*I,Es(-.9*I,B.wait*(1-Q)-.06*Q-B.lag));let H=d()-B.off-B.lag;for(;z.length>1&&z[1].t<=H;)z.shift(),z[0].f!==B.flag&&w(B,z[0].f,z[0].d);let J=z[0],V=z[1];if(!J)continue;let W=J.x,$=J.z,K=J.a;if(V&&H>J.t){let ve=V.t-J.t,we=Ln(1,(H-J.t)/ve),Fe=we*we,be=Fe*we,He=[2*be-3*Fe+1,(be-2*Fe+we)*ve,3*Fe-2*be,(be-Fe)*ve];W=He[0]*J.x+He[1]*J.vx+He[2]*V.x+He[3]*V.vx,$=He[0]*J.z+He[1]*J.vz+He[2]*V.z+He[3]*V.vz,K=J.a+K0(V.a-J.a)*we}else if(!V&&H>J.t){let ve=.45+.35*Q,we=Ln(ve,H-J.t),Fe=we-we*we/(2*ve)*(1-.6*Q);W+=J.vx*Fe,$+=J.vz*Fe}W=Ln(a.x,Es(-a.x,W)),$=Ln(a.z,Es(-a.z,$));let ne=ws(W-B.x,$-B.z),X=Ln(1,v*12),fe=B.x+(W-B.x)*X,ie=B.z+($-B.z)*X,te=ws(fe-B.x,ie-B.z),he=Ln(1,8*v/Es(te,1e-6)),_e=(fe-B.x)*he/Es(v,1e-4),le=(ie-B.z)*he/Es(v,1e-4),Xe=Ln(1,v*10);B.x+=(fe-B.x)*he,B.z+=(ie-B.z)*he,B.vx+=(_e-B.vx)*Xe,B.vz+=(le-B.vz)*Xe;{let ve=B.x-C.x,we=B.z-C.z,Fe=ws(ve,we);if(Fe<wi){let be=Fe>.01?wi/Fe:0;B.x=C.x+(be?ve*be:wi),B.z=C.z+we*be}}B.y+=(o(B.x,B.z)-B.y)*Ln(1,v*14),B.spinV||(B.a+=K0(K-B.a)*Ln(1,v*9));let ae=ws(B.vx,B.vz);if(B.ice+=((c(B.x,B.z)?1:0)-B.ice)*Ln(1,v*5),B.runK+=((B.ice<.5&&!B.fall?Wp(2.7,4.2,ae):0)-B.runK)*Ln(1,v*4),B.careK+=((B.ice>.5&&ae>.06&&ae<1.7&&!B.fall?1:0)-B.careK)*Ln(1,v*5),B.skid&&(B.skid+=v)>l.skid&&(B.skid=0),B.skidK+=((B.skid?1:0)-B.skidK)*Ln(1,v*9),B.fall&&(B.fall+=v)>l.fall&&(B.fall=0),B.spinV){B.spinT+=v/1.4;let ve=Ln(1,B.spinT);B.spin=(1-(1-ve)**2.4)*q0*2,ve>=1&&(B.spin=B.spinV=0)}B.give=Es(0,B.give-v),B.ph+=v*q0*2*ae*(B.fall?0:B.ice<.5?1/(1.4+1.2*B.runK):B.careK/.62)*(1-B.skidK),(ne>.003||ae>.015||B.fall||B.skid||B.spinV||B.give||B.show<1)&&(p=!0)}for(let B=0;B<u.length;B++)for(let z=0;z<B;z++){let N=u[B],Q=u[z],H=N.x-Q.x,J=N.z-Q.z,V=ws(H,J);if(V<wi&&V>.01){let W=(wi/V-1)/2;N.x+=H*W,N.z+=J*W,Q.x-=H*W,Q.z-=J*W}}p||=F&&u.some(B=>ws(B.vx,B.vz)>.01)}let T=v=>{let C=d();return v.show>=1&&!v.leaving&&C-v.came>BM&&C>v.calm&&C>v.same&&!v.fall&&!v.spinV&&!v.give},E=v=>v.show<.5||v.leaving?[]:v.dir!=null&&v.fall>.3&&v.fall<2?[0,.35,.7].map(C=>[v.x+Qp(v.dir)*C,v.z+Math.cos(v.dir)*C]):[[v.x,v.z]],m=v=>u.reduce((C,I)=>Ln(C,ws(I.x-v.x,I.z-v.z)),u.length?99:0),S=(v,C,I)=>{I&&v.buf.splice(0,v.buf.length-1),v.fell=-99,w(v,3,C),v.flag=3,v.same=d()+RM,p=!0},D=new k;function M(v,C,I){for(let F of u){let B=F.buf.length>0&&I(F);if(F.mesh.visible=F.light.visible=B,!B)continue;let z=Wp(0,1,F.show);r(F.P,F,{...h,breath:Qp(v*1.9+F.slot)}),F.P.root.scale.setScalar(1.06*Es(.001,z)),F.P.root.updateMatrixWorld(!0),n[F.slot].value.copy(F.P.root.matrixWorld).invert(),F.P.lantern.localToWorld(D.set(0,-.212,0)),F.light.position.copy(D),F.light.scale.setScalar(1.3*z*(1+.07*Qp(v*7.3+F.slot*2))*(1+.55*C))}}return{hear:x,leave:g,clear:()=>{for(let v of u)v.leaving=!0},step:y,draw:M,all:u,ready:T,body:E,nearest:m,knock:S,CALM:J0,get busy(){return p}}}var q0,Ln,Es,ws,MC,CM,Qp,La,Wp,K0,wi,J0,RM,BM,IM,Ef=_n(()=>{ri();Vp();Pa();({PI:q0,min:Ln,max:Es,hypot:ws,floor:MC,atan2:CM,sin:Qp}=Math),La=7,Wp=(i,e,t)=>(t=Ln(1,Es(0,(t-i)/(e-i))),t*t*(3-2*t)),K0=i=>CM(Math.sin(i),Math.cos(i)),wi=.6,J0=4.4,RM=6.5,BM=1.2,IM=7});function ax(i){let s=[],r=45,o=0,a=0,c=0,l=null,u=!1,f=h=>(i=h,s=[],o=a=0,r=10,h);return{get level(){return i},hold(h=10){s=[],o=0,r=Math.max(r,h)},note(h,d){if(r>0)return r--,null;if(s.push(h),s.length<30&&s.reduce((A,x)=>A+x)<2400)return null;let p=s.sort((A,x)=>A-x).slice(0,Math.ceil(s.length*.8)),_=p.reduce((A,x)=>A+x)/p.length;if(s=[],l?.down){let{from:A,was:x}=l;if(l=null,_>37&&_>x*.92)return c=A,u=!0,f(A)}return _>37?(a=0,l?.up?(c=i+1,l=null,f(c)):u||i>=VM||++o<2?null:(l={down:!0,from:i,was:_},f(i+1))):(o=0,l?.up&&a>=2&&(l=null),a=_<35?a+1:0,i>c&&a>=5&&d?(l={up:!0},f(i-1)):null)}}}var Yp,VM,lx=_n(()=>{Yp={fine:0,coarse:1},VM=2});function Kp(i,e){let t=e?1:1-hx(-i*8);Kn.busy=bf(Ci.yaw-Kn.yaw)+bf(Ci.pitch-Kn.pitch)+bf(Ci.zoom-Kn.zoom)>.004;for(let n of["yaw","pitch","zoom"])Kn[n]=Kn.busy?Kn[n]+(Ci[n]-Kn[n])*t:Ci[n]}function mx(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:c,z:l,yaw:u,pitch:f,high:h,shift:d,dt:p,fresh:_,pan:A=[0,0],free:x=1}){let g=_?1:1-hx(-p*2.4);t.x+=(o.x-t.x)*g,t.z+=(o.z-t.z)*g,fx=[i-f,e-f];let w=Kn.yaw*x,y=Kn.pitch*x,T=Ac(0,1,(XM(w,y*.8)+1.2*bf(WM(Kn.zoom)))/.55);T=T*T*(3-2*T);let E=33,m=u*(1-.6*T)+w,S=Ac(ux(i,f-.02),e,f+y),D=qp(a,t.x+A[0],T),M=qp(c,(o.y||0)+.85,T),v=qp(l,t.z+A[1]-.4,T),C=h/Kn.zoom,I=[C,d?T:0,r.aspect,d].join();return I!==n&&(n=I,d&&r.setViewOffset(d[0],d[1],d[2]*(1-T),d[3]*(1-T),d[0],d[1]),r.fov=2*YM(C/66)*180/qM,r.updateProjectionMatrix()),r.position.set(D+Tf(m)*mc(S)*E,M+Tf(S)*E,v+mc(m)*mc(S)*E),r.lookAt(D,M,v),r.updateMatrixWorld(),m},{move(s,r){t.x+=s,t.z+=r}})}var ux,QM,bf,Tf,mc,hx,WM,XM,YM,qM,Ac,qp,cx,KM,JM,Kn,Ci,fx,dx,px,Ax,Jp=_n(()=>{({min:ux,max:QM,abs:bf,sin:Tf,cos:mc,exp:hx,log:WM,hypot:XM,atan:YM,PI:qM}=Math),Ac=(i,e,t)=>ux(e,QM(i,t)),qp=(i,e,t)=>i+(e-i)*t,cx=1.05,KM=2.3,JM=.85,Kn={yaw:0,pitch:0,zoom:1,busy:!1},Ci={yaw:0,pitch:0,zoom:1},fx=[-.3,.5],dx=(i,e,t=1)=>{Ci.yaw=Ac(-cx,cx,Ci.yaw+i),Ci.pitch=Ac(...fx,Ci.pitch+e),Ci.zoom=Ac(JM,KM,Ci.zoom*t)},px=()=>{Ci.yaw=Ci.pitch=0,Ci.zoom=1};Ax=([i,e])=>[i*mc(Kn.yaw)+e*Tf(Kn.yaw),e*mc(Kn.yaw)-i*Tf(Kn.yaw)]});var gc,gx=_n(()=>{ri();gc=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ct(t.color):new ct(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new zi,f=new k,h=new k,d=new k,p=new ht,_=new k(0,0,-1),A=new Ct,x=new k,g=new k,w=new Ct,y=new ht,T=new mn(r,o,{samples:l,type:zn}),E=new $t({name:c.name!==void 0?c.name:"unspecified",uniforms:jh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(m,S,D){let M=this.getReflectionCamera(D);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(D.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),x.subVectors(h,d),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(h),p.extractRotation(D.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),g.subVectors(h,_),g.reflect(f).negate(),g.add(h),M.position.copy(x),M.up.set(0,1,0),M.up.applyMatrix4(p),M.up.reflect(f),M.lookAt(g),M.far=D.far,M.updateMatrixWorld(),M.projectionMatrix.copy(D.projectionMatrix),M.projectionMatrix.elements[8]*=-1,M.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(M.matrixWorldInverse),A.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=M.projectionMatrix;M.isOrthographicCamera?(w.x=(Math.sign(A.x)+C.elements[8])/C.elements[0],w.y=(Math.sign(A.y)+C.elements[9])/C.elements[5],w.z=-D.far,w.w=1):(w.x=(Math.sign(A.x)+C.elements[8])/C.elements[0],w.y=(Math.sign(A.y)+C.elements[9])/C.elements[5],w.z=-1,w.w=(1+C.elements[10])/C.elements[14]),A.multiplyScalar(2/A.dot(w)),C.elements[2]=A.x,C.elements[6]=A.y,M.isOrthographicCamera?(C.elements[10]=A.z-a,C.elements[14]=A.w-1):(C.elements[10]=A.z+1-a,C.elements[14]=A.w),n.visible=!1;let I=m.getRenderTarget(),F=m.xr.enabled,B=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(T),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(S,M),m.xr.enabled=F,m.shadowMap.autoUpdate=B,m.setRenderTarget(I);let z=D.viewport;z!==void 0&&m.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let S=this._reflectionCameras.get(m);return S===void 0&&(S=m.clone(),this._reflectionCameras.set(m,S)),S}}};gc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function os(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;xc.copy(e),xc[n]=0,xc.normalize();let l=.5*o/(o+a),u=1-xc.angleTo(i)/c;return Math.sign(xc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var xc,Mo,Zp=_n(()=>{ri();xc=new k;Mo=class i extends ii{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new k,A=.5/o;for(let x=0,g=0;x<f.length;x+=3,g+=2)switch(c.fromArray(f,x),l.copy(c),l.x-=Math.sign(l.x)*A,l.y-=Math.sign(l.y)*A,l.z-=Math.sign(l.z)*A,l.normalize(),f[x+0]=u.x*Math.sign(c.x)+l.x*r,f[x+1]=u.y*Math.sign(c.y)+l.y*r,f[x+2]=u.z*Math.sign(c.z)+l.z*r,h[x+0]=l.x,h[x+1]=l.y,h[x+2]=l.z,Math.floor(x/p)){case 0:_.set(1,0,0),d[g+0]=os(_,l,"z","y",r,n),d[g+1]=1-os(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[g+0]=1-os(_,l,"z","y",r,n),d[g+1]=1-os(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[g+0]=1-os(_,l,"x","z",r,e),d[g+1]=os(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[g+0]=1-os(_,l,"x","z",r,e),d[g+1]=1-os(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[g+0]=1-os(_,l,"x","y",r,e),d[g+1]=1-os(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[g+0]=os(_,l,"x","y",r,e),d[g+1]=1-os(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ft(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new qt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=xx(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);let p=xx(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function xx(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?di:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new pn(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function wx(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let E of n)s+=E.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),f=0;for(let E of n){let m=E.itemSize;for(let S=0;S<r;S++)for(let D=0;D<m;D++){let M=Math.trunc(E.getComponent(S,D)*c+l)+0;u[S*s+f+D]=M===M?M:.5}f+=m}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),_=new Uint32Array(r).fill(4294967295),A=new Uint32Array(r),x=new Uint32Array(o),g=0;for(let E=0;E<o;E++){let m=t?t.getX(E):E,S=_[m];if(S===4294967295){let D=m*s,M=-2128831035;for(let C=0;C<s;C++)_x[0]=u[D+C],M^=vx[0]^vx[1],M=Math.imul(M,2654435761),M^=M>>>16;M=Math.imul(M,2246822507),M^=M>>>13,M=Math.imul(M,3266489909),M^=M>>>16;let v=M&d;for(;;){let C=p[v];if(C===4294967295){A[g]=m,S=g++,p[v]=m;break}let I=C*s,F=!0;for(let B=0;B<s;B++)if(u[I+B]!==u[D+B]){F=!1;break}if(F){S=_[C];break}v=v+1&d}_[m]=S}x[E]=S}let w=A.subarray(0,g),y=new Map,T=i.clone();for(let E in i.attributes)T.setAttribute(E,yx(i.attributes[E],w,y));for(let E in i.morphAttributes)T.morphAttributes[E]=i.morphAttributes[E].map(m=>yx(m,w,y));return T.setIndex(g>65535?new ar(x.buffer,1):new or(x,1)),T}function yx(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var _x,vx,Ua=_n(()=>{ri();_x=new Float64Array(1),vx=new Int32Array(_x.buffer)});function as(i,e,t=10){let n=new ts(i.map(c=>Sx(...c))),s=14,r=new Ps(n,s,1,t),o=r.attributes.position,a=Sx();for(let c=0;c<=s;c++){let l=c/s,u=l*(e.length-1),f=Gs(e.length-2,Math.floor(u)),h=e[f]+(e[f+1]-e[f])*(u-f);n.getPointAt(l,a);for(let d=0;d<=t;d++){let p=c*(t+1)+d;o.setXYZ(p,a.x+(o.getX(p)-a.x)*h,a.y+(o.getY(p)-a.y)*h,a.z+(o.getZ(p)-a.z)*h)}}return r.computeVertexNormals(),r}function Mx({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:c,size:l=1,red:u=!1,horn:f=0,coat:h="#cf9163",lead:d=null}){let p=h,_="#6e4442",A="#ecd6c4",x="#d8ae84",g=(X,fe,ie,te)=>i(X,Ft(ie),e(fe,{own:r,vary:.5,...te})),w=(X,fe,ie,te)=>{let he=new yt;return he.position.set(fe,ie,te),X.add(he),he},y=new yt;y.scale.setScalar(l),t.add(y);let T=w(y,0,0,0);g(T,p,[sn(.225,.24,.42,0,.87,0),sn(.21,.25,.23,0,.89,.25,.2),sn(.215,.235,.22,0,.89,-.25)]),g(T,A,[sn(.13,.1,.32,0,.735,.02),sn(.055,.09,.05,0,.96,-.45,-.5)]);let E=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([X,fe],ie)=>{let te=w(T,X*.115,.76,fe),he=ie>1,_e=w(te,0,-.36,he?-.03:0);return g(te,p,[as([[0,.06,0],[0,-.14,he?.035:0],[0,-.37,he?-.03:0]],he?[.105,.08,.04]:[.085,.06,.04])]),g(_e,_,[as([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Gt(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:te,knee:_e,back:he,off:[0,.5,.75,.25][ie]}}),m=w(T,0,.98,.33);g(m,p,[as([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&g(m,"#c4433c",[new Xn(.128,.03,10,26).rotateX(Df/2+.5).translate(0,.06,.05)]),u&&g(m,"#f0c070",[sn(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let S=w(m,0,.39,.19);g(S,p,[sn(.115,.118,.145,0,.015,.01),sn(.077,.072,.12,0,-.035,.14,.12)]),g(S,A,[sn(.055,.045,.07,0,-.066,.165)]);let D=[-1,1].map(X=>{let fe=w(S,X*.085,.055,-.035);return g(fe,p,[new St(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ht().makeScale(X,1,1))]).material.side=On,fe});g(S,"#2a1c2a",[-1,1].map(X=>sn(.016,.024,.018,X*.094,.03,.08))),f&&g(S,x,[-1,1].flatMap(X=>[as([[X*.04,.08,-.03],[X*.13,.22,-.1],[X*.24,.36,-.1],[X*.23,.54,-.02]],[.021,.019,.016,.007],8),as([[X*.1,.17,-.08],[X*.12,.26,.02],[X*.11,.33,.07]],[.016,.013,.006],8),as([[X*.22,.33,-.1],[X*.31,.42,-.12],[X*.34,.52,-.1]],[.015,.012,.006],8)])),g(S,u?"#ff6a55":"#3a2632",[new St(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,f||g(S,p,[sn(.05,.035,.05,0,.12,-.03)]);let M=u&&n(.6);M&&M.material.color.set("#ff4a38");let v={x:c[0],z:c[1],y:0,a:c[2],v:0,busy:!0,root:y,size:l},C=null,I=Vr(1,6),F=0,B=0,z=0,N=0,Q=0,H=null,J=0,V=0,W=0,$=0,K=0,ne=(X,fe)=>{for(let ie=1;ie<=8;ie++)if(!o(v.x+(X-v.x)*ie/8,v.z+(fe-v.z)*ie/8,.3))return!1;return!0};return v.visit=(X,fe,ie)=>{H={x:X,z:fe},J=9,z=0;let te=v.x>X?1:-1;for(let he of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let _e=X+kn(he*te)*1.2,le=fe+dr(he*te)*1.2;if(Na(_e-ie.x,le-ie.z)>.85&&o(_e,le,.3)&&ne(_e,le)){C=[_e,le],$=0,J=20;return}}},v.notice=(X,fe)=>{!C&&Na(X-v.x,fe-v.z)<7&&(H={x:X,z:fe},J=Vr(4,8),z=0)},v.step=(X,fe,ie,te)=>{let he=Na(ie.x-v.x,ie.z-v.z);if(J=Qr(0,J-X),J||(H=null),K=Qr(0,K-X),!K&&ie.path.length&&he<.45+.5*l){let He=Wr(v.x-ie.x,v.z-ie.z);K=2;for(let Ye of[.9,-.9,.4,-.4,1.5,-1.5]){let st=v.x+kn(He+Ye)*1.5,ot=v.z+dr(He+Ye)*1.5;if(o(st,ot,.3)&&ne(st,ot)){C=[st,ot],$=0;break}}}if(C){let He=C[0]-v.x,Ye=C[1]-v.z,st=Na(He,Ye),ot=Cf(Wr(He,Ye)-v.a);$+=X,v.a+=Qr(-1.7*X,Gs(1.7*X,ot));let Mt=(st>3?1.15:.7)*Ex(1.5,.3,jp(ot))*Ex(0,.5,st+.12);v.v+=(Mt-v.v)*Gs(1,X*3),(st<.15||$>16||he<.8&&!K&&jp(Cf(Wr(ie.x-v.x,ie.z-v.z)-v.a))<.8)&&(C=null,I=Vr(4,9),$=0)}else{if(v.v+=(0-v.v)*Gs(1,X*4),I-=X,H&&v.v<.1&&(v.a+=Qr(-.9*X,Gs(.9*X,Cf(Wr(H.x-v.x,H.z-v.z)-v.a)*.6))),I<0&&!H)if(he>2.4&&!(d&&Na(d.x-v.x,d.z-v.z)>3)&&em()<.55&&!z)z=1,I=Vr(4,7);else{z=0,I=Vr(3,6);for(let He=0;He<12;He++){let Ye=d&&Na(d.x-v.x,d.z-v.z)>2.2,st=Ye?Wr(d.x-v.x,d.z-v.z)+Vr(-.7,.7):v.a+Vr(-2,2),ot=Vr(.8,3.2),Mt=v.x+kn(st)*ot,Y=v.z+dr(st)*ot;if(o(Mt,Y,.32)&&ne(Mt,Y)){C=[Mt,Y],$=0;break}}}he<2&&(z=0)}o(v.x+kn(v.a)*v.v*X,v.z+dr(v.a)*v.v*X,.2)?(v.x+=kn(v.a)*v.v*X,v.z+=dr(v.a)*v.v*X):C&&(C=null,I=1),v.y=a(v.x,v.z),F+=X*v.v/(.82*l);let _e=Math.floor(F*2);if(_e!==W){W=_e;let He=_e%2?.1*l:-.1*l;te(v.x+dr(v.a)*He,v.z-kn(v.a)*He,v.a,.72*l)}B+=((C?0:z)-B)*(1-$p(-X*1.7));let le=he<3.4&&!B.toFixed(1).startsWith("1")?ie:H,Xe=le?Qr(-1.1,Gs(1.1,Cf(Wr(le.x-v.x,le.z-v.z)-v.a))):.45*kn(fe*.37)*kn(fe*.23+1),ae=le&&le!==ie?.35:0;N+=(Xe*(1-B)-N)*(1-$p(-X*2.2)),Q+=(ae-Q)*(1-$p(-X*2)),V=em()<X*.35?1:Qr(0,V-X*3.5),v.busy=v.v>.03||B>.02&&B<.97||jp(Xe-N)>.1;let ve=Gs(1,v.v/.6),we=kn(F*Df*4)*ve;y.position.set(v.x,v.y,v.z),y.rotation.y=v.a;let Fe=a(v.x+kn(v.a)*.3*l,v.z+dr(v.a)*.3*l),be=a(v.x-kn(v.a)*.3*l,v.z-dr(v.a)*.3*l);T.rotation.x+=(-Wr(Fe-be,.6*l)*.45-T.rotation.x)*Gs(1,X*5),T.position.y=.012*we+.004*kn(fe*1.6);for(let He of E){let Ye=((F+He.off)%1+1)%1,st=Ye<.62,ot=st?Ye/.62:(Ye-.62)/.38,Mt=st?.42*(1-2*ot):.42*(2*ot*ot*(3-2*ot)-1),Y=st?0:kn(Df*ot);He.hip.rotation.x=-Mt*ve-(He.back?-.1:.55)*Y*ve+(He.back?0:.05*B),He.knee.rotation.x=(He.back?.55:.95)*Y*ve;let an=He.back?be:Fe,wt=-kn(T.rotation.x)*(He.back?-.29:.27);He.hip.position.y=.76+Qr(-.12,Gs(.12,(an-v.y)/l-wt))}m.rotation.set(1.5*B+.1*ve+.035*we+.25*Q,N*.55,0,"YXZ"),m.position.z=.33+.04*B,S.rotation.set(.28-.75*B+(B>.8?.1*kn(fe*5):0)+.5*Q,N*.5,.05*kn(fe*.5)),D.forEach((He,Ye)=>{He.rotation.z=(Ye?1:-1)*(.12*kn(fe*.7+Ye)+.6*(Ye===(W&1)?kn(V*Df):0))})},v.draw=(X,fe)=>{if(y.updateMatrixWorld(!0),s.value.copy(y.matrixWorld).invert(),!M)return;let ie=1+.12*kn(X*2.1);S.localToWorld(M.position.set(0,-.012,.28)),M.scale.setScalar((.62+.5*fe)*ie)},v}var Df,Gs,Qr,kn,dr,jp,Na,Wr,$p,em,Ex,Cf,Vr,Sx,sn,tm=_n(()=>{ri();Ua();({PI:Df,min:Gs,max:Qr,sin:kn,cos:dr,abs:jp,hypot:Na,atan2:Wr,exp:$p,random:em}=Math),Ex=(i,e,t)=>(t=Gs(1,Qr(0,(t-i)/(e-i))),t*t*(3-2*t)),Cf=i=>Wr(kn(i),dr(i)),Vr=(i,e)=>i+(e-i)*em(),Sx=(...i)=>new k(...i),sn=(i,e,t,n,s,r,o=0)=>new St(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function ZM(i,e,t){i(e,t,[sn(.135,.14,.2,0,.165,-.02,-.18),sn(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[sn(.06,.1,.115,s*.1,.115,-.1),sn(.042,.03,.1,s*.1,.03,-.03),sn(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[sn(.066,.066,.06,0,.2,-.235),sn(.07,.075,.05,0,.17,.215)]);let n=yc(e,0,.3,.2);return i(n,t,[sn(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new St(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new St(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),sn(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>sn(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function jM(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[sn(.13,.145,.29,0,.43,-.02),sn(.125,.15,.15,0,.45,.18,.3),as([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[sn(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([c,l],u)=>{let f=yc(e,c*.075,.4,l);return i(f,(u<2,s),[as([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(f,t,[as([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:f,off:[0,.5,.5,0][u]}}),o=yc(e,0,.66,.38);i(o,t,[sn(.115,.1,.115,0,.01,0),new xs(.066,.19,14).rotateX(vc/2).translate(0,-.022,.15),...[-1,1].map(c=>new xs(.052,.14,10).scale(1,1,.55).rotateZ(-c*.18).translate(c*.07,.12,-.02))]),i(o,n,[...[-1,1].map(c=>sn(.05,.05,.07,c*.06,-.035,.06)),sn(.04,.024,.08,0,-.055,.14)]),i(o,s,[sn(.022,.02,.02,0,-.018,.245),...[-1,1].map(c=>sn(.012,.019,.014,c*.062,.03,.1)),...[-1,1].map(c=>new xs(.026,.065,8).scale(1,1,.6).rotateZ(-c*.18).translate(c*.077,.162,-.02))]);let a=yc(e,0,.46,-.27);return i(a,t,[as([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[as([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function Cx({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:c,at:l,scale:u=1}){let f=new yt,h=yc(f,0,0,0),d=a==="rabbit",p=(N,Q,H)=>i(N,Ft(H),e(Q,{own:s,vary:.5}));f.scale.setScalar(u),t.add(f);let{head:_,legs:A,tail:x}=(d?ZM:jM)(p,h,c),g={x:l[0],z:l[1],y:o(l[0],l[1]),a:l[2],v:0,busy:!0,root:f,size:d?.3:.6},w=null,y=!1,T=bo(.5,4),E=0,m=0,S=0,D=0,M=0,v=0,C=0,I=null,F=0,B=(N,Q)=>{for(let H=1;H<=6;H++)if(!r(g.x+(N-g.x)*H/6,g.z+(Q-g.z)*H/6,.22))return!1;return!0},z=(N,Q,H,J)=>{for(let V=0;V<12;V++){let W=N+bo(-Q,Q),$=bo(H,J),K=g.x+qi(W)*$,ne=g.z+za(W)*$;if(r(K,ne,.3)&&B(K,ne))return w=[K,ne],v=0,!0}return!1};return g.notice=(N,Q)=>{!w&&im(N-g.x,Q-g.z)<6&&(I={x:N,z:Q},F=bo(3,6),D=0)},g.step=(N,Q,H,J)=>{let V=im(H.x-g.x,H.z-g.z);if(F=Oa(0,F-N),F||(I=null),C=Oa(0,C-N),!C&&V<(d?1.25:.8)&&(C=1.5,z(ka(g.x-H.x,g.z-H.z),1.3,1.6,3)&&(y=!0)),w){let le=w[0]-g.x,Xe=w[1]-g.z,ae=im(le,Xe),ve=sm(ka(le,Xe)-g.a);v+=N,g.a+=Oa(-4*N,Vs(4*N,ve)),g.v+=((y?d?2.4:2:d?1.1:.85)*Tx(1.6,.4,nm(ve))*Tx(0,.4,ae+.1)-g.v)*Vs(1,N*5),(ae<.15||v>9)&&(w=null,y=!1,T=d?bo(1,5):bo(2,6),D=Dx()<.6?1:0)}else g.v+=(0-g.v)*Vs(1,N*6),T-=N,I&&(g.a+=Oa(-1.5*N,Vs(1.5*N,sm(ka(I.x-g.x,I.z-g.z)-g.a)*.8))),T<0&&!I&&(T=bo(1,3),D=0,z(g.a,2.2,d?.7:1.4,d?2:4));let W=qi(g.a)*g.v*N,$=za(g.a)*g.v*N;r(g.x+W,g.z+$,.16)?(g.x+=W,g.z+=$):w&&(w=null,T=.6),g.y=o(g.x,g.z),E+=N*g.v/(d?.5:.62)/u;let K=bx(d?E:E*2);K!==M&&(M=K,J(g.x,g.z,g.a,.42*u));let ne=Vs(1,g.v/.4),X=E-bx(E),fe=d?qi(vc*Vs(1,X/.7))*ne:0;S+=((w||V<3?0:D)-S)*Vs(1,N*3);let ie=V<3.2?H:I,te=ie?Oa(-1,Vs(1,sm(ka(ie.x-g.x,ie.z-g.z)-g.a))):.5*qi(Q*.6+l[0])*qi(Q*.37);m+=(te*(1-S)-m)*Vs(1,N*4),g.busy=g.v>.03||S>.02&&S<.97||nm(te-m)>.1,f.position.set(g.x,g.y,g.z),f.rotation.y=g.a;let he=.16,_e=o(g.x+qi(g.a)*he,g.z+za(g.a)*he)-o(g.x-qi(g.a)*he,g.z-za(g.a)*he);h.position.y=d?.15*fe:.012*nm(qi(E*vc*2))*ne,h.rotation.x=-ka(_e,he*2)*.7+(d?.32*ne*(X<.7?za(vc*X/.7)*-1:1-(X-.7)/.15)*(X>.85?0:1):0),_.rotation.set((d?.3:.95)*S+(S>.8?.06*qi(Q*9):0),m*.8,.1*qi(Q*.7+l[1])*(1-ne)),d||(_.position.y=.66-.2*S,_.position.z=.38+.07*S);for(let le of A)le.g.rotation.x=.55*qi((E+le.off)*vc*2)*ne;x&&x.rotation.set(.12*ne-.25*(1-ne),.28*qi(Q*1.5+E*5),0)},g.draw=()=>{f.updateMatrixWorld(!0),n.value.copy(f.matrixWorld).invert()},g}var vc,Vs,Oa,qi,za,nm,im,ka,YC,Dx,bx,sm,bo,Tx,yc,Rx=_n(()=>{ri();Ua();tm();({PI:vc,min:Vs,max:Oa,sin:qi,cos:za,abs:nm,hypot:im,atan2:ka,exp:YC,random:Dx,floor:bx}=Math),sm=i=>ka(qi(i),za(i)),bo=(i,e)=>i+(e-i)*Dx(),Tx=(i,e,t)=>(t=Vs(1,Oa(0,(t-i)/(e-i))),t*t*(3-2*t)),yc=(i,e,t,n)=>{let s=new yt;return s.position.set(e,t,n),i.add(s),s}});function Bx(){let i=[],e=[],t=[],n=[],s=new rm,r=new rm,o=new rm;return{leaf(a,c,l,u,f,h,d,p,_=.3){let A=nb[a],x=a!=="plain",g=i.length/3,w=a==="petal"?-.25:.28;s.crossVectors(u,l).normalize(),r.crossVectors(l,s).normalize();let y=(T,E,m)=>{let S=(Math.abs(E)*w-T*T*.16)*h;o.copy(f).addScaledVector(r,_).addScaledVector(s,-E*_).normalize(),i.push(c.x+l.x*T*h+s.x*E*d+r.x*S,c.y+l.y*T*h+s.y*E*d+r.y*S,c.z+l.z*T*h+s.z*E*d+r.z*S),e.push(o.x,o.y,o.z),t.push(p[0]*m,p[1]*m,p[2]*m)};if(x){y(.5,0,.8),A.forEach(([E,m])=>y(E,m,1.05));let T=A.length;for(let E=0;E<T;E++)n.push(g,g+1+E,g+1+(E+1)%T)}else A.forEach(([T,E])=>y(T,E,1)),n.push(g,g+1,g+2,g,g+2,g+3)},done(){let a=new qt;a.setIndex(n);for(let[c,l]of[["position",i],["normal",e],["color",t]])a.setAttribute(c,new _t(l,3));return a}}}var $M,eb,tb,rm,nb,om,Ix=_n(()=>{ri();fc();({sin:$M,cos:eb,PI:tb}=Math),rm=k,nb={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*tb,n=e%2?.3:.56;return[.5-eb(t)*n,$M(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};om=new ps({colorWrite:!1,depthWrite:!1,side:On})});function Lx({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:c,screen:l,SNOW:u}){let f=(D,M,v,C)=>o(D,M,v,C,D*M>4?5:3),h=new yt,d=[],p=(D,M,v,C=0,I=1,F=.02)=>(D.position.set(M,n(M,v)-F,v),D.rotation.y=C,D.scale.setScalar(I),h.add(D),D.updateMatrixWorld(!0),D),_=(D,M,v,C=.03)=>new Mo(D,M,v,2,C),A=t(u,{vary:.25});function x(D){let M=new yt,v=3.3,C=2.9,I=1.95,F=1.6,B=.125,z=[],N=[];for(let X=0;X<8;X++){let fe=B+X*.245;for(let ie of[-1,1])z.push(new Gt(B,B,v+.34,9).rotateZ(Ri/2).translate(0,fe,ie*(C/2-B)),new Gt(B,B,C+.3,9).rotateX(Ri/2).translate(ie*(v/2-B),fe+.12,0)),N.push(new Gt(.085,.085,.02,9).rotateX(Ri/2).translate(ie*(v/2-B),fe+.12,C/2+.16))}for(let X=0;X<6;X++){let fe=I+.1+X*.245,ie=v*(1-(fe-I)/F)+.1;if(ie>.3)for(let te of[-1,1])z.push(new Gt(B,B,ie,9).rotateZ(Ri/2).translate(0,fe,te*(C/2-B)))}e(M,Ft(z),t(ob)),e(M,Ft(N),t("#d8a583"));let Q=sb(F,v/2),H=rb(F,v/2)+.5;for(let X of[-1,1]){let fe=new yt;fe.position.set(0,I+F+.06,0),fe.rotation.z=-X*Q,M.add(fe),e(fe,_(H,.1,C+.7),t(Ha),[X*H/2,0,0]),e(fe,f(H+.1,C+.86,.3,3+X),A,[X*H/2,.17,0])}e(M,new gs(.17,C+.5,6,12).rotateX(Ri/2),A,[0,I+F+.26,0]);let J=[];for(let X=0;X<7;X++)J.push(_(.5+.05*am(X*5),.21,.5+.05*ib(X*3),.05).rotateY(.12*am(X*7)).translate(.95,2.45+X*.2,-.55));e(M,Ft(J),t("#8c7aa8")),e(M,_(.62,.16,.62,.07),A,[.95,3.9,-.55]);let V=C/2+.02,W=t("#ffc56a",{glow:"#e08a26"}),$=t(To);e(M,_(.98,1.68,.1),$,[-.55,.86,V]),e(M,_(.8,1.54,.1),t(D),[-.55,.82,V+.05]),e(M,new St(.04,8,6),t(Qs),[-.27,.8,V+.13]);let K=r();K.position.set(-.55,1.2,V+.11),K.scale.setScalar(1.05),M.add(K);let ne=(X,fe,ie,te,he=.74,_e=.66)=>{let le=new yt;le.position.set(X,fe,ie),le.rotation.y=te,M.add(le),e(le,_(he+.16,_e+.16,.08),$),e(le,new ii(he,_e,.06),W,[0,0,.03]),e(le,new ii(.045,_e,.05),$,[0,0,.05]),e(le,new ii(he,.045,.05),$,[0,0,.05]),e(le,f(he+.3,.24,.13,X),A,[0,-_e/2-.08,.1])};ne(.78,1.1,V,0);for(let X of[-1,1])ne(X*(v/2+.02),1.1,.1,X*Ri/2);return e(M,new Gt(.3,.3,.1,18).rotateX(Ri/2),$,[0,2.62,V]),e(M,new Gt(.21,.21,.1,18).rotateX(Ri/2),W,[0,2.62,V+.03]),e(M,_(1.3,.14,.6),t(Ha),[-.55,.04,V+.3]),e(M,f(1.36,.3,.12,5),A,[-.55,.13,V+.5]),e(M,_(.13,.2,.13,.02),W,[.14,1.45,V+.14]),{g:M,eaves:[-1,1].map(X=>[Do(X*(v/2+.3),I+F-g(v/2+.3,F,v),C/2+.42),Do(0,I+F-.02,C/2+.42)]),W:v,D:C}}let g=(D,M,v)=>D*M/(v/2)+.02;function w(D){let M=new yt,v=60,C=10,I=_c([[0,0,0],[0,D*.4,0],[0,D*.76,0],[.05*D,D*.93,0],[.17*D,D,0],[.3*D,D*.92,0],[.33*D,D*.78,0]],.075,v,C).toNonIndexed(),F=I.attributes.position,B=I.attributes.normal,z=[[[],[]],[[],[]]];for(let N=0;N<F.count;N+=6){let Q=N/6,H=Px(Q/C),J=Q%C,V=Px((H/5+J/C)*1)%2;for(let W=N;W<N+6;W++)z[V][0].push(F.getX(W),F.getY(W),F.getZ(W)),z[V][1].push(B.getX(W),B.getY(W),B.getZ(W))}z.forEach(([N,Q],H)=>{let J=new qt;J.setAttribute("position",new _t(N,3)),J.setAttribute("normal",new _t(Q,3)),e(M,J,t(H?Ei:To,{vary:.3}))});for(let N of[-1,1])e(M,new St(1,10,8).scale(.13,.075,.05),t(wc),[N*.1,D*.6,.07],[0,0,N*.45]);return e(M,new St(.055,10,8),t(Qs),[0,D*.6,.1]),e(M,new St(1,14,8).scale(.26,.1,.24),A),M}function y(){let D=new yt,M=new Is;M.moveTo(-.95,.4),M.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),M.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),M.bezierCurveTo(-.45,.78,.3,.72,.55,.86),M.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),M.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),M.closePath();let v=(I,F)=>new lr(M,{depth:I,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,F);e(D,Ft([v(.05,.42),v(.05,-.47)]),t(Ei)),e(D,_(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(D,_(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(D,_(.1,.6,.88),t(Ei),[.9,.85,0],[0,0,-.25]);let C=[];for(let I of[-1,1]){C.push(_c([[-1.35,.1,I*.4],[-.6,.05,I*.4],[.7,.05,I*.4],[1.3,.16,I*.4],[1.58,.5,I*.4],[1.45,.78,I*.4],[1.28,.66,I*.4]],.038,40),_c([[-1.17,1.5,I*.46],[-.95,1.5,I*.46],[-.7,1.08,I*.46],[-.1,.8,I*.46],[.5,.88,I*.46],[.78,1.2,I*.46],[1.02,1.33,I*.46]],.034,40));for(let F of[-.65,.55])C.push(new Gt(.03,.03,.38,8).translate(F,.24,I*.4))}e(D,Ft(C),t("#e8b45a",{glow:"#4a2c08"})),e(D,new St(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(D,new Gt(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(D,new Xn(.12,.03,8,16).rotateX(Ri/2),t(Ei),[-.5,1.47,0]);for(let[I,F,B,z,N,Q,H,J]of[[.4,.32,wc,Qs,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",Ei,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",To,.16,.82,-.12,-.2]]){let V=s(I,F,B,z);V.position.set(N,Q,H),V.rotation.y=J,D.add(V)}return e(D,f(.3,.96,.12,2),A,[-1.08,1.5,0]),D}function T(D){let M=new yt,v=(I,F,B,z,N,Q=0)=>new Gt(I,F,B,14).translate(z,N,Q),C="#2f2748";return e(M,new Gt(.36,.4,.14,20),t(Ha),[0,.1,0]),e(M,Ft([v(.09,.1,.36,-.12,.34),v(.09,.1,.36,.12,.34),v(.29,.21,.36,0,1.92),v(.3,.3,.05,0,1.74)]),t(C)),e(M,Ft([v(.09,.09,.24,-.12,.62),v(.09,.09,.24,.12,.62)]),t(To)),e(M,Ft([v(.25,.29,.66,0,1.03),v(.075,.085,.56,-.34,1.08),v(.075,.085,.56,.34,1.08)]),t(D)),e(M,Ft([v(.295,.295,.07,0,.86),...[-1,1].map(I=>new St(1,12,8).scale(.14,.07,.13).translate(I*.33,1.38,0)),v(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(I=>new St(.034,8,6).translate(0,I,.27)),new St(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(M,v(.2,.2,.36,0,1.55),t("#f0b08c")),e(M,Ft([new St(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(I=>new St(1,10,8).scale(.07,.16,.1).translate(I*.2,1.56,-.02))]),t(u)),e(M,Ft([...[-1,1].map(I=>new St(.028,8,6).translate(I*.075,1.63,.19)),...[-1,1].map(I=>new St(1,8,6).scale(.08,.025,.03).rotateZ(-I*.3).translate(I*.065,1.52,.2))]),t(C)),e(M,new St(1,16,8).scale(.28,.09,.28),A,[0,2.11,0]),M}let E=(D,M)=>{let v=new yt;return e(v,new St(D,24,18),t(M,{vary:.3}),[0,D*.82,0]),e(v,new Xn(D*.985,D*.06,8,28).rotateX(Ri/2+.25),t(To),[0,D*.82,0]),e(v,new Gt(D*.22,D*.22,D*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,D*1.86,0]),e(v,new Xn(D*.13,D*.035,6,14),t(Qs),[0,D*2.08,0]),v},m=Do();for(let[D,M,v,C,I]of Ec){let{g:F,eaves:B}=x(I);p(F,D,M,v,C,.06),c.push([D,M,2.15*C]),l.push([D,M,2.1*C,-.5,5.2*C]);for(let[z,N]of B)for(let Q=0;Q<=9;Q++)F.localToWorld(m.copy(z).lerp(N,Q/9)),(Q<9||z.x<0)&&a(m.x,m.y-.05*am(Q/9*Ri*3)**2,m.z,1.5);d.push({x:D,z:M,lamp:F.localToWorld(Do(.3,1.35,2.3)),smoke:F.localToWorld(Do(.95,4.05,-.55))})}{let[D,M,v]=oi.sleigh;p(y(),D,M,v,1.12),c.push([D,M,1.15]),l.push([D,M,1.4,0,1.6])}oi.nut.forEach(([D,M],v)=>{p(T(v?"#3f6f8f":Ei),D,M,.5,.92,.05),c.push([D,M,.34])}),oi.cane.forEach(([D,M,v],C)=>{p(w(1.35+.15*(C%3)),D,M,v,1,.05),c.push([D,M,.16])});for(let[D,M,v,C]of oi.ball)p(E(v,C),D,M,D*3).rotateZ(.16),c.push([D,M,v]);oi.gifts.forEach(([D,M],v)=>{for(let[C,I,F,B,z,N,Q,H]of[[.52,.4,Ei,To,0,0,0,.3],[.4,.5,wc,Qs,.5,.14,0,-.4],[.34,.28,"#8a6cb0",Qs,.04,0,.4,.8],[.3,.24,"#f1e4dc",Ei,.3,.5,0,.2]]){let J=p(s(C,I,F,B),D+z,M+N,H+v);J.position.y=n(D,M)+Q-.01}c.push([D+.22,M+.15,.6])});{let[D,M,v]=oi.sled,C=new yt;for(let F of[-1,0,1])e(C,_(.15,.035,1.15),t("#c98a5e"),[F*.17,.24,0]);for(let F of[-1,1])e(C,_c([[F*.2,.04,-.6],[F*.2,.03,.4],[F*.2,.12,.72],[F*.2,.3,.72]],.026,20),t(Ei));for(let F of[-.35,.3])e(C,_(.5,.05,.07),t(Ha),[0,.2,F]);e(C,_c([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(To));let I=s(.36,.28,Qs,Ei);I.position.set(0,.25,-.2),C.add(I),p(C,D,M,v,1.1),c.push([D,M,.5])}{let[D,M,v]=oi.wood,C=new yt,I=[],F=[];for(let B=0;B<4;B++)for(let z=0;z<6-B;z++){let N=(z-(5-B)/2)*.24,Q=.13+B*.2;I.push(new Gt(.115,.115,.8,10).rotateX(Ri/2).translate(N,Q,0)),F.push(new Gt(.09,.09,.02,10).rotateX(Ri/2).translate(N,Q,.4))}e(C,Ft(I),t("#7a4a4a")),e(C,Ft(F),t("#d8a583")),e(C,f(1.1,.86,.18,4),A,[0,.86,0],[0,0,0]),p(C,D,M,v,1.1),c.push([D,M,.75])}for(let D of oi.posts){let M=D.map(([v,C])=>{let I=new yt;return e(I,new Gt(.045,.06,1.75,9),t(Ha),[0,.85,0]),e(I,new St(1,12,8).scale(.11,.075,.11),A,[0,1.75,0]),e(I,new Xn(.065,.024,6,14).rotateX(Ri/2),t(Ei),[0,1.4,0]),p(I,v,C,0,1,.04),c.push([v,C,.12]),Do(v,n(v,C)+1.62,C)});for(let v=1;v<M.length;v++){let C=M[v-1],I=M[v],F=Math.round(C.distanceTo(I)/.27),B=z=>C.clone().lerp(I,z).setY(C.y+(I.y-C.y)*z-.42*4*z*(1-z));e(h,new Ps(new ts(Array.from({length:9},(z,N)=>B(N/8))),24,.011,5),t(Ha));for(let z=1;z<F;z++){let N=B(z/F);a(N.x,N.y-.05,N.z,1.35)}}}h.updateMatrixWorld(!0);let S=new Map;h.traverse(D=>{if(!D.isMesh)return;let M=D.geometry.index?D.geometry.toNonIndexed():D.geometry.clone();for(let v of Object.keys(M.attributes))v!=="position"&&v!=="normal"&&M.deleteAttribute(v);M.applyMatrix4(D.matrixWorld),S.has(D.material)?S.get(D.material).push(M):S.set(D.material,[M])});for(let[D,M]of S)e(i,Ft(M),D);return d}var Ri,am,ib,sb,rb,Px,Do,_c,ob,Ha,Ei,Qs,To,wc,Ga,Si,Ec,ab,oi,Fx=_n(()=>{ri();Zp();Ua();({PI:Ri,sin:am,cos:ib,atan2:sb,hypot:rb,floor:Px}=Math),Do=(...i)=>new k(...i),_c=(i,e,t=20,n=8)=>new Ps(new ts(i.map(s=>Do(...s))),t,e,n),ob="#8f5550",Ha="#5a3440",Ei="#c4433c",Qs="#f0c070",To="#f6ead8",wc="#4f8572",Ga=1.304,Si=([i,e,...t])=>[i*Ga,e*Ga,...t],Ec=[[-10.2,-2.5,.6,1,Ei],[2.5,-9.3,-.12,1.08,wc],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,Ei]].map(Si),ab={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,Ei],[.75,-5.25,.22,Qs],[.3,-5.5,.3,wc],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,Qs],[-9.9,2.9,.3,Qs],[6.8,7.3,.28,Ei]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},oi=Object.fromEntries(Object.entries(ab).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(Si)):typeof e[0]=="number"?Si(e):e.map(Si)]))});function Ux(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,c=(f,h)=>fb(um(h.x-f.x,h.z-f.z)-f.a),l=(f,h)=>cb(h.x-f.x,h.z-f.z),u=(f,h)=>l(f,h)+lm(c(f,h));return e.step=(f,h,d,p,_)=>{s+=((p?0:_)-s)*Sc(1,f*(p?.22:.5)),n+=f*(1.55+2.6*s),e.breath=Mc(n)*(.75+.5*s),e.calm+=((p?1:0)-e.calm)*(1-ub(-f*(p?1.6:6))),e.sway=Mc(h*.43)*e.calm;let A=0,x=0;if(!p)e.what=null,t=1;else{if(t-=f,e.what&&(a=lm(c(d,e.what))>1.75||l(d,e.what)>(e.what.big||6.5)?a+f:0,a>.5&&(e.what=null,t=Sc(t,.4))),t<0){let y=i().filter(T=>T!==e.what&&l(d,T)<(T.big||5.5)&&l(d,T)>.5&&lm(c(d,T))<1.5).sort((T,E)=>u(d,T)-u(d,E));e.what=Rf()<.16?null:y[hb(Rf()**1.8*Sc(4,y.length))]||null,t=e.what?3+Rf()*3.5:1.4+Rf()*1.6,a=0}e.what?(A=cm(-1.05,Sc(1.05,c(d,e.what))),x=cm(-.32,Sc(.3,.7*um(1.4+(d.y||0)-e.what.y,l(d,e.what))))):(A=.3*Mc(h*.31),x=-.08*cm(0,Mc(h*.23)))}let g=p?13:40,w=p?7:12;r+=((A-e.yaw)*g-r*w)*f,e.yaw+=r*f,o+=((x-e.pitch)*g-o*w)*f,e.pitch+=o*f},e}var Mc,lb,lm,Sc,cm,cb,um,ub,Rf,hb,fb,Nx=_n(()=>{({sin:Mc,cos:lb,abs:lm,min:Sc,max:cm,hypot:cb,atan2:um,exp:ub,random:Rf,floor:hb}=Math),fb=i=>um(Mc(i),lb(i))});function kx({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:c,far:l}){let[u,f]=Co,h=n(u,f),d=t(c,{vary:.25}),p=(C,I,F,B=0)=>C.translate(u+I,n(u+I,f+F)+B,f+F);a.push(...hm),e(i,p(new Gt(.5,.56,.05,24),0,0,.01),t("#4a3550"));let _=[],A=[];for(let C=0;C<10;C++){let I=C/10*2*bc+.1*pr(C*5),F=.125+.025*pr(C*7),B=.6*Ox(I),z=.6*pr(I);_.push(p(new Pr(F,1).scale(1.15,.85,.95).rotateY(C*1.7),B,z,.06)),C%3!==1&&A.push(p(new St(F*.82,10,7).scale(1.1,.4,.95),B*1.05,z*1.05,.06+F*.68))}e(i,Ft(_),t("#7d6f9c")),e(i,Ft(A),d);let x=[],g=[];for(let C=0;C<6;C++){let I=C/6*2*bc+.3,F=.62+.06*pr(C*3),B=z=>z.rotateX(-F).translate(0,.3,.25).rotateY(I).translate(u,h+.02,f);x.push(B(new Gt(.052,.072,.86,9))),g.push(B(new Gt(.044,.044,.02,9).translate(0,.435,0)))}e(i,Ft(x),t("#6d3f3c",{glow:"#2a0a04"})),e(i,Ft(g),t("#d8a583")),e(i,new St(1,16,8).scale(.3,.1,.3).translate(u,h+.05,f),t("#ff7a2a",{glow:"#e0561a"}));let w=[],y=[],T=[];for(let[C,I,F]of zx){let B=z=>p(z.rotateY(F),C,I,.15);w.push(B(new Gt(.18,.19,1.15,12).rotateZ(bc/2)));for(let z of[-1,1])y.push(B(new Gt(.145,.145,.02,12).rotateZ(bc/2).translate(z*.578,0,0)));T.push(B(s(1.02,.3,.1,3+C).translate(0,.18,0)))}e(i,Ft(w),t("#7a4a4a")),e(i,Ft(y),t("#d8a583")),e(i,Ft(T),d);let E={depthWrite:!1,transparent:!0,blending:ns,blendSrcAlpha:is,blendDstAlpha:Tn},m={t:{value:0},at:{value:new k(u,h+.06,f)},size:{value:1}},S=new Ht(new bn(2,1).translate(0,.5,0),new $t({...E,uniforms:m,blendSrc:kr,blendDst:cr,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));S.frustumCulled=!1,S.renderOrder=3,i.add(S);let D=r(3),M=new Ht(new bn(2,2).rotateX(-bc/2).scale(2.7,1,2.7).translate(u,h+.05,f),new $t({...E,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:Tn,blendDst:Tn,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));M.renderOrder=2,M.layers.set(l),i.add(M),D.position.set(u,h+.55,f);let v=0;return{x:u,z:f,lamp:new k(u,h+.8,f+.15),power:1,draw(C,I){let F=this.power=1+.09*pr(C*7.1)+.06*pr(C*11.7+1)+.05*pr(C*17.3);m.t.value=C,m.size.value=.97+.06*pr(C*2.3),D.scale.setScalar(2.5*F*(1+.4*I)),D.material.opacity=.55+.4*I,M.material.uniforms.k.value=F*(.16+.34*I)},sparks(C,I){Math.random()<C*9&&I(1,[u,h+.55,f],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(v-=C)<0&&(v=.7,I(1,[u,h+1.35,f],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var bc,pr,Ox,Co,zx,hm,Hx=_n(()=>{ri();Ua();({PI:bc,sin:pr,cos:Ox}=Math),Co=[-1.3,-.75],zx=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],hm=[[...Co,.62],...zx.flatMap(([i,e,t])=>[-.32,.32].map(n=>[Co[0]+i+n*Ox(t),Co[1]+e-n*pr(t),.24]))]});function Gx(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new k(1,1,1)},lp:n,rch:Os},a=new $t({uniforms:o,vertexShader:Ab(e),fragmentShader:gb,transparent:!0,depthWrite:!1,blending:ns,blendSrc:Tn,blendDst:cr,blendSrcAlpha:is,blendDstAlpha:Tn}),c=new ct,l=(_,A)=>{let x=new xa,g=new bn(2,2);x.index=g.index,x.setAttribute("position",g.attributes.position),x.instanceCount=_.length;let w={};for(let[E,m]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let S=w[E]=new ms(new Float32Array(_.length*m),m);A&&(S.usage=Kh),x.setAttribute(E,S)}let y=(E,{at:m,color:S,light:D=1,move:M,shape:v,size:C,vel:I,when:F=0,seed:B=[Xr(),Xr(),Xr(),Xr()]})=>{c.set(S),w.base.set(m,E*3),w.tint.set([c.r*D,c.g*D,c.b*D],E*3),w.vel.set(I,E*4),w.look.set([mb[v],C,pb[M],F],E*4),w.seed.set(B,E*4)};_.forEach((E,m)=>y(m,E));let T=new Ht(x,a);return T.frustumCulled=!1,T.renderOrder=4,i.add(T),{put:y,at:w}},u=[];for(let{n:_,at:A,color:x,size:g,vel:w,...y}of s)for(let T=0;T<_;T++)u.push({...y,at:A?A():[Dn(-13,13),Dn(0,9),Dn(-7.5,5)],color:[].concat(x)[T%[].concat(x).length],size:Dn(...g),vel:w()});for(let _=0;_<t;_++)for(let A=0;A<r;A++)u.push({at:[0,0,0],color:A%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:Dn(.09,.15),vel:[_,0,0,0]});l(u);let f=96,h=l(Array.from({length:f},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),d=0,p=!1;return{toss(_,[A,x,g],[w,y,T],{color:E,shape:m="flake",size:S=[.03,.05],wide:D=.6,life:M=[.8,1.5],fall:v=1.2,light:C=1,spot:I=.16}){for(let F=0;F<_;F++)h.put(d,{at:[A+Dn(-I,I),x,g+Dn(-I,I)],color:[].concat(E)[db(Xr()*[].concat(E).length)],light:C,move:"toss",shape:m,size:Dn(...S),vel:[w+Dn(-D,D),y*Dn(.6,1.3),T+Dn(-D,D),o.t.value],seed:[Dn(...M),Xr(),Xr(),v]}),d=(d+1)%f;p=!0},draw(_,A){o.t.value=_,o.cx.value=A;let x=o.dark.value=wn.n,g=wn.red*.35;if(o.day.value.set(1-.8*x,1-.74*x-.12*g,1-.56*x-.3*g),p){p=!1;for(let w of Object.values(h.at))w.needsUpdate=!0}}}}var Xr,db,Dn,pb,mb,Ab,gb,Vx=_n(()=>{ri();Ca();({random:Xr,floor:db}=Math),Dn=(i,e)=>i+(e-i)*Xr(),pb={drift:0,hover:1,ember:2,toss:3},mb={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},Ab=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,gb=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var iv={};ko(iv,{make:()=>Lb});function Eb(i){let e=new mn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ss,wrapS:ki,wrapT:ki,anisotropy:4}),t=new $t({depthTest:!1,vertexShader:Am,fragmentShader:"varying vec2 v;"+Qa+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new bn(2,2),t);n.frustumCulled=!1;let s=new Ti;s.add(n),i.setRenderTarget(e),i.render(s,new Xi),i.setRenderTarget(null),_m.value=e.texture}function Ut(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(dm[r])return dm[r];let o=new Fr({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=Yr,a.uniforms.wv=mm,a.uniforms.wk=If,a.uniforms.edge=cc,a.uniforms.rch=Os,a.uniforms.wm=uf,a.uniforms.bk=ev,a.uniforms.dabs=_m,a.uniforms.own=s===!0||!s?tv:Pf[s-2],a.uniforms.fbt=ys,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Qa+ym+nv+$x).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),dm[r]=o}function Qt(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function Xx(i,e,t,n=0,s=6){let r=new Mo(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),u=o.getZ(a),f=it(cn(c)/i,cn(u)/e)*2;o.setY(a,l+(l>0?.12*t*vm(c*2+n,u*2):-.55*t*it(0,f-.72)*(1.1+ke(c*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function gm(i,e){Ys=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?jt(.25,.62):0,c=jt(-.2,.45)+(r?0:.3),l=jt(.42,.62),u=new Pr(l,e),f=u.attributes.position;for(let h=0;h<f.count;h++){let d=f.getX(h),p=f.getY(h),_=f.getZ(h),A=1+.09*vm(d*6+r,_*6+p*5);f.setXYZ(h,d*A,p*A,_*A)}t.push(u.translate(Zt(o)*a,1.25+c,ke(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+c)*.38+l*.47,0))}let s=r=>{let o=wx(Ft(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function Mb(i,e){let t=new yt,[n,s]=gm(e,4);return Qt(t,new Gt(.08,.12,.9,8),Ut("#6a3a3c"),[0,.4,0]),Qt(t,n,Ut("#5f68b8")),Qt(t,s,Ut(qr,{vary:.3})),t.scale.setScalar(i),t}function bb(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let c=a/(e-1),l=i*.345*(1-c*.7),u=i*(e>5?.25:.28),f=i*(.075+.665*c),h=jt(0,6.28),d=A=>new Lr(A.map(x=>new ye(...x)),t);n.push(r(d([[l*.5,.035*u],[l*.93,-.035*u],[l,.015*u],[l*.965,.075*u],[l*.5,.52*u],[.001,u]]).translate(0,f,0)));let p=d([[l*.72,.27*u],[l*.83,.215*u],[l*.82,.265*u],[l*.47,.62*u],[.001,1.05*u]]),_=p.attributes.position;for(let A=0;A<_.count;A++){let x=_.getX(A),g=_.getZ(A),w=Bc(g,x),y=kt(.45,.8,lt(x,g)/l),T=1+.055*y*(ke(w*5+h)+.7*ke(w*8+h*2));_.setX(A,x*T),_.setZ(A,g*T),_.setY(A,_.getY(A)-y*.05*u*ke(w*5+h))}p.computeVertexNormals(),s.push(r(p.translate(0,f,0))),o.push([l,f,u])}return o}function Tb(i,e){Ys=e;let t=new yt,n=[],s=[],r=[],o=i>3;bb(i,o?6:5,o?64:36,n,s).forEach(([l,u,f],h)=>{let d=(o?17:10)-h*(o?2:1);for(let p=0;p<d;p++){let _=p*6.283/d+h+jt(-.07,.07),A=l*jt(.74,.97);r.push([Zt(_)*A,u+(l-A)/l*f+.075*f+.02,ke(_)*A])}}),Qt(t,new Gt(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Ut("#6a3a3c")),Qt(t,Ft(n),Ut(Yx.green)),Qt(t,Ft(s),Ut(Yx.snow,{vary:1})).castShadow=!1;let c=new Is(Array.from({length:10},(l,u)=>{let f=u*en/5+en/2,h=(u%2?.42:1)*.085*i**.6;return new ye(Zt(f)*h,ke(f)*h)}));return Qt(t,new lr(c,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function Db(i,e){Ys=e;let t=Bx(),n=[],s=[],r=new vn,o=new vn,a=new vn,c=new vn,l=new vn,u=new vn,f=new yt,h=[],d=[],p=[],_=it(5,Math.round(i*1.9)),A=i*.33;for(let T=0;T<_;T++){let E=T/_,m=A*(1-E)**.85+.05,S=i*(.12+.8*E),D=i*.9/_*1.75,M=jt(0,6.28),v=22;{let F=new xs(m*.72,D,18,2,!0).translate(0,S+D*.5,0);h.push(F),d.push(new xs(m*.95,D*.7,14,1,!0).translate(0,S+D*.2,0))}let C=Math.round(4+m*9);for(let[F,B]of[[0,0],[1,.5]])for(let z=0;z<C;z++){let N=M+(z+.35*T+B)/C*6.283,Q=m*(F?.8:1+.1*ke(N*7+M)),H=S+D*(F?.52:.36),J=.16*i/3*(.6+m*.5),V=i>3?1:.6,W=ne=>r.set(Zt(N)*Q*ne,H-(J+D*.3)*ne+J*.75*ne*ne*ne,ke(N)*Q*ne),$=Math.round((5+Q*9)*V),K=(.09+.055*m)*(i>3?1:.8);if(!(ke(N)<-.45)){c.set(Zt(N),.75,ke(N)).normalize(),l.set(Zt(N),-.25,ke(N)).normalize(),u.set(-ke(N),0,Zt(N));for(let ne=0;ne<=$;ne++)for(let X of ne===$?[0]:[-1,1,.25]){let fe=.22+.78*ne/$,ie=(.55+.6*fe)*jt(.82,1.2);W(fe),o.copy(l).multiplyScalar(X===.25?.8:.75).addScaledVector(u,X===.25?jt(-.4,.4):X).add(a.set(0,X===.25?.55:jt(-.28,.08),0)).normalize();let te=K*jt(.85,1.3)*(1.25-.45*fe);t.leaf("plain",r,o,a.set(0,1,0),c,te*1.25,te*.36,[ie*.95,ie,ie*jt(.85,1.02)],.45)}if(Xs()<.85){let ne=jt(.3,.5),X=jt(.82,1),fe=4,ie=K*jt(.75,1.1),te=n.length/3;for(let he=0;he<=fe;he++){let _e=ne+(X-ne)*he/fe,le=ke(en*(.12+.82*he/fe))*ie*jt(.85,1.15);W(_e);for(let[Xe,ae]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Xe*le,r.y+.02+ae*le*.55,r.z+u.z*Xe*le)}for(let he=0;he<fe;he++)for(let _e=0;_e<3;_e++){let le=te+he*4+_e;s.push(le,le+1,le+4,le+1,le+5,le+4)}}}}let I=Math.round(4+m*9);for(let F=0;F<I;F++){let B=M+(F+.35*T)/I*6.283,z=1+.1*ke(B*7+M);p.push([Zt(B)*m*z*.97,S+D*.36-(.16*i/3*(.6+m*.5)*.25+D*.3)+.05*ke(F*2.4)-.02,ke(B)*m*z*.97])}}Qt(f,new Gt(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Ut("#5a3440"));let x=new qt().setAttribute("position",new _t(n,3));x.setIndex(s),x.computeVertexNormals(),Qt(f,Ft(h),Ut("#23483f",{vary:.8}));let g=Ut("#478270",{vary:.8});g.side=On,g.vertexColors=!0,Qt(f,t.done(),g).castShadow=!1,Qt(f,Ft(d),om);let w=Qt(f,x,Ut(qr,{vary:.31}));w.material.side=On,w.castShadow=!1;let y=new Is(Array.from({length:10},(T,E)=>{let m=E*en/5+en/2,S=(E%2?.42:1)*.085*i**.6;return new ye(Zt(m)*S,ke(m)*S)}));return Qt(f,new lr(y,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:f,bulbs:p}}function xm(i,e,t,n){let s=new yt;Qt(s,new Mo(i,e,i,2,.02),Ut(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])Qt(s,new ii(r,e*1.03,o),Ut(n),[0,e/2,0]);for(let r of[-1,1])Qt(s,new Xn(i*.15,i*.045,6,14),Ut(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function Cb(){let i=new yt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new ye(...n));Qt(i,new Lr(new co(e).getPoints(18),20),Ut("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Gt(.092,.104,.042,18).translate(0,.021,0),new Gt(.062,.086,.036,18).translate(0,.358,0),new Xn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new Ps(new ts(e.map(s=>new vn(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*en/3+.3));return Qt(i,Ft(t.map(n=>n.toNonIndexed())),Ut("#5a3440")),i}function Rb(){let i=xm(.3,.23,"#c97fae","#ffd9a0");return Qt(i,new St(.045,12,8),Ut("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function qx(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Vi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function Bb(){let i=new yt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+jt(-.03,.03);e.push(new St(1,6,5).scale(.055,.026,.03).rotateZ(s+jt(.4,1.6)).translate(Zt(s)*r,ke(s)*r,jt(-.02,.035))),n%7===0&&t.push(new St(.022,8,6).translate(Zt(s)*.17,ke(s)*.17,.05))}Qt(i,Ft(e),Ut("#3f7564")),Qt(i,Ft(t),Ut("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])Qt(i,new St(1,10,8).scale(.07,.04,.025),Ut("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function Kx(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=Zx(r),a=jx(r)+i;for(let c of[o-a,o+a])e.push(An.x+r*An.c+c*An.s,-(An.z-r*An.s+c*An.c),0);if(n){let c=(n-1)*2;t.push(c+1,c+3,c+2,c+1,c+2,c)}}let s=new qt;return s.setAttribute("position",new _t(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function Pb(i,e,t=12,n=6e3){let s=new Map,r=new vn,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let c=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(c.isMeshLambertMaterial||c===om)||c.transparent||a.matrixWorld.determinant()<=0)return;let l=[c.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(l);u||s.set(l,u=[]),u.push(a)});for(let a of s.values()){await e();let[c]=a,l=c.material.vertexColors,u=a.reduce((w,y)=>w+y.geometry.attributes.position.count,0),f=new Float32Array(u*3),h=new Float32Array(u*3),d=l&&new Float32Array(u*3).fill(1),p=new Map,_=0,A=a.reduce((w,y)=>w+(y.geometry.index||y.geometry.attributes.position).count,0),x=A>n*3;for(let w of a){let{position:y,normal:T,color:E}=w.geometry.attributes,m=w.geometry.index;o.getNormalMatrix(w.matrixWorld);for(let S=0;S<y.count;S++)r.fromBufferAttribute(y,S).applyMatrix4(w.matrixWorld).toArray(f,(_+S)*3),r.fromBufferAttribute(T,S).applyMatrix3(o).normalize().toArray(h,(_+S)*3),d&&E&&(d[(_+S)*3]=E.getX(S),d[(_+S)*3+1]=E.getY(S),d[(_+S)*3+2]=E.getZ(S));for(let S=0,D=(m||y).count;S<D;S+=3){let M=_+(m?m.getX(S):S),v=_+(m?m.getX(S+1):S+1),C=_+(m?m.getX(S+2):S+2),I=x?hn((f[M*3]+f[v*3]+f[C*3])/3/t)*1e3+hn((f[M*3+2]+f[v*3+2]+f[C*3+2])/3/t):0,F=p.get(I);F||p.set(I,F=[]),F.push(M,v,C)}_+=y.count,w.removeFromParent()}let g={position:new pn(f,3),normal:new pn(h,3),...d&&{color:new pn(d,3)}};for(let w of p.values()){let y=new qt,T=new Gi;for(let m in g)y.setAttribute(m,g[m]);y.setIndex(u>65535?new ar(w,1):new or(w,1));for(let m of w)T.expandByPoint(r.fromArray(f,m*3));y.boundingBox=T,y.boundingSphere=T.getBoundingSphere(new es);let E=new Ht(y,c.material);E.castShadow=c.castShadow,E.receiveShadow=c.receiveShadow,E.renderOrder=c.renderOrder,E.layers.mask=c.layers.mask,E.matrixAutoUpdate=!1,i.add(E)}}}async function Lb(i,e,t,n={}){let s=n.rest||(()=>{});Eb(i);let r=new Ti;r.background=new ct("#b48bb4"),r.fog=new Cl("#a585bd",35,56);let o=new ql("#fff",en*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new bn(2,2,260,194).rotateX(-en/2),c=a.attributes.position;await s();for(let L=0;L<c.count;L++){let U=c.getX(L),j=c.getZ(L),Z=44*U*(.4+.6*U*U),oe=34*j*(.33+.67*j*j);c.setX(L,Z),c.setZ(L,oe),c.setY(L,Gn(Z,oe))}await s(),a.computeVertexNormals();{let L=Qt(r,a,Ut(qr,{freq:.6,vary:.35}));L.castShadow=!1,L.renderOrder=1}let l=[[un[0],un[1]-1,2.9,0,7]],u=[],f=(L,U,j,Z=0,oe=1)=>(L.position.set(U,Gn(U,j)-.02,j),L.rotation.y=Z,L.scale.setScalar(oe),r.add(L),L),h=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([L,U,j,Z])=>[L,U,j*Ga,Z*Ga]),d=(L,U,j)=>Ws(L,U)>.9&&!hm.some(([Z,oe])=>lt(L-Z,U-oe)<1)&&lt(L-Co[0],U-Co[1])>2&&lt(L-Hn[0],U-Hn[1])>j&&lt(L-un[0],U-un[1])>4.6&&lt(L-fm[0],U-fm[1])>1.8&&!Ec.some(([Z,oe])=>lt(L-Z,U-oe)<3.1||U>oe&&U-oe<6&&cn(L-Z)<2.4)&&!h.some(([,,Z,oe])=>lt(L-Z,U-oe)<1.7)&&![oi.sleigh,oi.sled,oi.wood,...oi.nut,...oi.cane,...oi.gifts,...oi.ball,...oi.posts.flat()].some(([Z,oe])=>lt(L-Z,U-oe)<1.5),p=0;for(let[L,U,j]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let Z=L*Ga,oe=U*1.15,De=An.x+Z*An.c+oe*An.s,Oe=An.z-Z*An.s+oe*An.c;d(De,Oe,1.8)&&(await s(),f(Mb(j,16+p*3),De,Oe,p*1.7),u.push([De,Oe,.42*j]),l.push([De,Oe,1.05*j,.5*j,2.6*j]),p++)}{let L=[[],[],[]],U=[[],[],[]],j=[],Z=[];for(let oe=0;oe<5;oe++)await s(),Z.push([gm(301+oe*7,3),gm(301+oe*7,2)]);Ys=2718;for(let oe=0,De=0;oe<104&&De<9e3;De++){let Oe=jt(-31,31),ue=jt(-29,6),pe=1.5+2.9*Xs()**1.5,ze=pe*1.1,Je=jt(.55,.98);if(!(ue<-14.5||cn(Oe)>17.4)||Ws(Oe,ue)<.9+ze||!d(Oe,ue,3)||Ec.some(([Sn,Pn])=>lt(Oe-Sn,ue-Pn)<3.6+ze)||u.some(([Sn,Pn,Ot])=>lt(Oe-Sn,ue-Pn)<Ot+ze*.6)||j.some(([Sn,Pn,Ot])=>lt(Oe-Sn,ue-Pn)<(Ot+ze)*Je))continue;let We=ue<-19||cn(Oe)>23,rt=Gn(Oe,ue)-.16*pe,It=jt(0,6.28),Rt=jt(.92,1.2),Bt=Z[hn(Xs()*5)][We?1:0],Jt=Sn=>Sn.scale(pe,pe*Rt,pe).rotateY(It).translate(Oe,rt,ue),[gn,Zi,ui]=We?U:L;ui.push(Jt(new Gt(.08,.12,.9,7).translate(0,.4,0))),gn.push(Jt(Bt[0].clone())),Zi.push(Jt(Bt[1].clone())),j.push([Oe,ue,ze]),u.push([Oe,ue,.3+pe*.2]),oe++,oe%8===0&&await s()}for(let[oe,De,Oe]of[L,U])for(let ue of[Qt(r,Ft(Oe),Ut("#6a3a3c")),Qt(r,Ft(oe),Ut("#525aa8")),Qt(r,Ft(De),Ut(qr,{vary:.3}))])ue.castShadow=oe===L[0]&&ue.material!==Ut("#6a3a3c"),oe===U[0]&&ue.layers.set(Ro)}Ys=99,await s();{let L=[],U=new St(1,14,9);for(let j=0;j<300;j++){let Z=jt(-21,21),oe=jt(-13,14),De=jt(.08,.3),Oe=Xs()*3;Ws(Z,oe)>.75&&!Ec.some(([ue,pe])=>lt(Z-ue,oe-pe)<2.2)&&L.push(U.clone().scale(De*1.4,De*.7,De).rotateY(Oe).translate(Z,Gn(Z,oe)+De*.1,oe))}Qt(r,Ft(L),Ut(qr)).layers.set(Ro)}{let[L,U]=fm,j=Gn(L,U),Z=new yt;Z.position.set(L,j-.05,U),Z.rotation.y=.35,r.add(Z);for(let[oe,De]of[[.46,.4],[.33,1.03],[.23,1.5]])Qt(Z,Bf,Ut(qr,{vary:.25}),[0,De,0],[0,0,0],oe);for(let oe of[-1,1])Qt(Z,Bf,Ut("#2a2346"),[oe*.075,1.56,.2],[0,0,0],.028);for(let oe of[.95,1.1])Qt(Z,Bf,Ut("#2a2346"),[0,oe,.325],[0,0,0],.03);Qt(Z,new xs(.04,.2,10).rotateX(en/2),Ut("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),Qt(Z,new Xn(.25,.055,8,20).rotateX(en/2),Ut("#c4433c"),[0,1.3,0]),u.push([L,U,.5])}let _=pm.map(()=>[]),A=[],x=(L,U,j,Z=1)=>_[hn(Xs()*10)%7%4].push([L,U,j,Z]),g=new yt,w=pm.map(()=>[]),y=[];r.add(g),g.position.set(un[0],Gn(...un)-.04,un[1]),g.scale.setScalar(Dc),await s();for(let[L,U,j,Z]of[[5.9,7,...un],...h]){await s();let{g:oe,bulbs:De}=L>3?Db(L,U):Tb(L,U),Oe=Gn(j,Z)-.04;if(u.push([j,Z,L>3?3.1:L*.2]),L>3){g.add(oe);for(let ue of De)w[hn(Xs()*10)%7%4].push([...ue,1.55]);y.push([0,L*1.03,0,L]);continue}oe.position.set(j,Oe,Z),r.add(oe),l.push([j,Z,L*.36,0,L*1.1]);for(let ue of De)x(ue[0]+j,ue[1]+Oe,ue[2]+Z,1);A.push([j,Oe+L*1.03,Z,L])}await s();let T=Lx({scene:r,add:Qt,paint:Ut,height:Gn,present:xm,wreath:Bb,snowSlab:Xx,hang:x,block:u,screen:l,SNOW:qr}),E={value:0};await s();for(let[L,U,j]of[[r,_,A],[g,w,y]]){let Z=U.flatMap((We,rt)=>We.map(It=>[...It,...pm[rt]])),oe=Z.length,De=new Float32Array(oe+j.length).map(()=>Xs()),Oe="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",ue=new Vi(new St(1,8,6),new $t({uniforms:{t:E},vertexShader:Oe+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),oe),pe=new Vi(new bn(2,2),new $t({uniforms:{t:E},transparent:!0,depthWrite:!1,blending:ns,blendSrc:Tn,blendDst:Tn,blendSrcAlpha:is,blendDstAlpha:Tn,vertexShader:Oe+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),oe+j.length),ze=new ht,Je=new ct;Z.forEach(([We,rt,It,Rt,Bt,Jt],gn)=>{ue.setMatrixAt(gn,ze.makeScale(.042*Rt,.048*Rt,.042*Rt).setPosition(We,rt,It)),ue.setColorAt(gn,Je.set(Jt).lerp(new ct(Bt),.35)),pe.setMatrixAt(gn,ze.makeScale(.2*Rt,.2*Rt,.2*Rt).setPosition(We,rt,It)),pe.setColorAt(gn,Je.set(Jt))}),j.forEach(([We,rt,It,Rt],Bt)=>{let Jt=.19*Rt;pe.setMatrixAt(oe+Bt,ze.makeScale(Jt,Jt,Jt).setPosition(We,rt,It)),pe.setColorAt(oe+Bt,Je.set("#ffb848"))});for(let We of[ue,pe])We.geometry.setAttribute("ph",new ms(De,1)),We.frustumCulled=!1,L.add(We);pe.renderOrder=3}await s();for(let[L,U,j,Z,oe,De,Oe]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let ue=xm(L,U,j,Z);ue.position.set(oe,Gn(un[0]+oe,un[1]+De)-Gn(...un)+.02,De),ue.rotation.y=Oe,g.add(ue),u.push([un[0]+oe*Dc,un[1]+De*Dc,L*Dc*.75])}let m=320,S=new Vi(new St(1,10,5).scale(.058,.01,.115),Ut("#b3a6dc"),m),D=new ht,M=new Hi,v=new $n,C=new vn(1,1,1),I=new vn,F=new vn(0,0,0),B=new vn;for(let L=0;L<m;L++)S.setMatrixAt(L,D.compose(B.set(0,-9,0),v.identity(),F));S.frustumCulled=!1,S.layers.set(Ro),r.add(S);let z=0,N=new $n,Q=new vn(0,1,0),H=new vn,J=(L,U,j,Z=1)=>{if(Ws(L,U)<.26)return;let oe=Gn(L,U);H.set(oe-Gn(L+.1,U),.1,oe-Gn(L,U+.1)).normalize(),N.setFromUnitVectors(Q,H),S.setMatrixAt(z++%m,D.compose(B.set(L,oe+.001,U),v.setFromEuler(M.set(0,j,0)).premultiply(N),I.setScalar(Z))),S.instanceMatrix.needsUpdate=!0};await s();let V=new gc(Kx(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new vn(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ib}});V.rotation.x=-en/2,V.material.side=On,V.frustumCulled=!1,r.add(V);let W=V.material.uniforms;W.lp.value=Yr.value,W.bk.value=ev.value,W.dabs.value=_m.value,W.fbt.value=ys.value,W.moon.value=hf.value,W.edge.value=cc.value,W.wv.value=mm.value;let $=new Ht(Kx(.25),new Wl({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));$.rotation.x=-en/2,$.position.y=.005,$.receiveShadow=!0,$.frustumCulled=!1,r.add($),await s();let K=(()=>{let L=document.createElement("canvas");L.width=L.height=128;let U=L.getContext("2d"),j=U.createRadialGradient(64,64,0,64,64,64);j.addColorStop(0,"rgba(255,214,140,1)"),j.addColorStop(.12,"rgba(255,170,80,.55)"),j.addColorStop(.4,"rgba(255,120,60,.14)"),j.addColorStop(1,"rgba(255,100,60,0)"),U.fillStyle=j,U.fillRect(0,0,128,128);let Z=new Ll(L);return Z.colorSpace=gi,Z})(),ne=L=>{let U=new Il(new pa({map:K,blending:ns,blendSrc:kr,blendDst:Tn,blendSrcAlpha:is,blendDstAlpha:Tn,depthWrite:!1,transparent:!0,fog:!1}));return U.scale.setScalar(L),r.add(U),U};await s();let X=kx({scene:r,add:Qt,paint:Ut,height:Gn,snowSlab:Xx,glow:ne,glowTex:K,block:u,SNOW:qr,far:Ro}),fe=[...T,X];await s(),await Pb(r,s),await s();let ie=60,te=8,he={lamp:qx(r,Cb(),ie),gift:qx(r,Rb(),ie)},_e=new Vi(new bn(2,2),new $t({uniforms:{map:{value:K}},transparent:!0,depthWrite:!1,blending:ns,blendSrc:Tn,blendDst:Tn,blendSrcAlpha:is,blendDstAlpha:Tn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ie);_e.frustumCulled=!1,_e.renderOrder=3,_e.count=0,r.add(_e);let le=new Vi(new bn(2,2).rotateX(-en/2),new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:ns,blendSrc:Tn,blendDst:Tn,blendSrcAlpha:is,blendDstAlpha:Tn,uniforms:{map:{value:K}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ie);le.frustumCulled=!1,le.renderOrder=2,le.count=0,le.layers.set(Ro),r.add(le);let Xe=new Ht(new bn(1,1).rotateX(-en/2),new $t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:ns,blendSrc:kr,blendDst:cr,blendSrcAlpha:is,blendDstAlpha:Tn}));Xe.renderOrder=2,r.add(Xe),await s();let ae=wf({add:Qt,ball:Bf,capsule:Sb,paint:Ut},!1,dc());ae.root.scale.setScalar(1.06),r.add(ae.root);let ve=ne(1.25),we=[],Fe=L=>(U,j,Z)=>Ws(U,j)>.35&&cn(U)<Vn.x&&cn(j)<Vn.z&&!u.some(([oe,De,Oe])=>lt(U-oe,j-De)<Oe+Z)&&![...Wn,...we].some(oe=>{if(oe===L())return!1;let De=lt(U-oe.x,j-oe.z);return De<(oe.size?.95:.55)&&De<lt(L().x-oe.x,L().z-oe.z)});for(let[L,U]of[{at:Si([-.4,-2.3,.9]),red:!0,horn:1},{at:Si([-3.1,.9,1.7]),size:.9},{at:Si([-4.2,1.3,2.4]),size:.62,lead:1},{at:Si([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:Si([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:Si([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let j=Mx({add:Qt,paint:Ut,scene:r,glow:ne,tag:L+2,own:Pf[L],height:Ki,free:Fe(()=>j),...U,lead:U.lead&&we[U.lead]});we.push(j)}for(let L of[{kind:"rabbit",fur:"#a9785f",at:Si([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:Si([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:Si([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:Si([-.6,-6.3,.4]),scale:1.1}]){await s();let U=we.length,j=Cx({add:Qt,paint:Ut,scene:r,tag:U+2,own:Pf[U],height:Ki,free:Fe(()=>j),...L});we.push(j)}let be=we[0],He=9,Ye=40,st=Array.from({length:He},(L,U)=>new vn(Hn[0],Gn(...Hn)+1.4-U*.07,Hn[1])),ot=new Vi(new St(1,12,8),Ut("#f6ead8",{own:!0}),Ye);ot.castShadow=!0,ot.frustumCulled=!1,r.add(ot),Ys=5;let Mt=new ps({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let Y=Array.from({length:600},()=>[jt(-11,11),jt(0,11),jt(-11,11),.014+.034*Xs()**2.2,jt(.45,.95),jt(0,6)]),an=new Vi(new Pr(1,0),Mt,Y.length);an.frustumCulled=!1,an.layers.set(Ro),r.add(an);let wt=Array.from({length:60},()=>({p:new vn(0,-9,0),v:new vn,life:0})),rn=0,Re=new Vi(new St(1,6,4),new ps({color:"#e9e2ff",fog:!1}),wt.length);Re.frustumCulled=!1,r.add(Re);let bt=new xi(27,1,1,90);bt.layers.enable(Ro),V.getReflectionCamera(bt).layers.set(0);let Ke=new $t({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new ye},f:{value:33},size:{value:new ye},fbt:ys},vertexShader:Am,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Qa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),xt=new Ti,O=new Xi,R=new Ht(new bn(2,2),Ke);R.frustumCulled=!1,xt.add(R);let ee=L=>new mn(1,1,{type:zn,depthBuffer:!1,...L}),Se=ee(),xe=ee(),Be=ee(),Le=ee(),me=ee(),Ae=ee(),Ie=ee({type:si}),Ze=ee({minFilter:nn,magFilter:nn}),G=ee({minFilter:nn,magFilter:nn}),de=ee({type:si,minFilter:nn,magFilter:nn});Ke.uniforms.bl.value=Le.texture;let Me=me,Te=Ae,Ce=(L,U,j={})=>new $t({depthTest:!1,depthWrite:!1,defines:j,uniforms:U,vertexShader:Am,fragmentShader:L}),Pe=(L,U)=>{R.material=L,i.setRenderTarget(U),i.render(xt,O)},pt={value:Rc.look},Ee=Ce(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:Ke.uniforms.a,d:Ke.uniforms.d,px:Ke.uniforms.px,f:Ke.uniforms.f,bs:Ke.uniforms.bs},{BLUR:18}),ut={a:{value:Se.texture},d:Ke.uniforms.d,px:Ke.uniforms.px,size:Ke.uniforms.size,f:Ke.uniforms.f,bs:Ke.uniforms.bs,m:{value:null},look:pt,fbt:ys},$e="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Qa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `,Ve=Ce($e+`float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,ut),Et=Ce($e+"uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}",{...ut,dir:{value:new ye}}),yn=Ce("uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}",{m:ut.m,old:{value:null},shift:{value:new ye},k:{value:1}}),Mi=`vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`,$a=Ce($e+"void main(){"+Mi+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,ut,{TAPS:2}),Io=Ce($e+"void main(){"+Mi+" gl_FragColor=vec4(e,R,1.);}",ut),Oc=new Uint8Array(65536);Ys=19;for(let L=0;L<65536;L++)Oc[L]=Xs()*256;let Js=new Rr(Oc,256,256,Ea);Js.wrapS=Js.wrapT=ki,Js.magFilter=Js.minFilter=ni,Js.needsUpdate=!0;let Cn={c0:{value:Ie.texture},f0:{value:Ze.texture},b:{value:3},k:{value:Rc.power},gr:{value:Rc.stroke},ice:{value:new ye},body:{value:new ye},size:ut.size,px:ut.px,tx:{value:new ye},grit:{value:Js},look:pt,fbt:ys,st:{value:G.texture},fr:{value:de.texture},ice0:{value:new ye},body0:{value:new ye},ice1:{value:new ye},body1:{value:new ye}},cs="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Qa+`
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`,Po=Ce(cs+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,Cn),el=Ce(cs+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,Cn),tl=Ce(cs+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,Cn);function Lo(L,U,j){let Z=it(1,hn(L*Cc.pic)),oe=it(1,hn(U*Cc.pic));for(let De of[Se,Ie,Ze])De.setSize(Z,oe);Le.setSize(it(1,Z>>1),it(1,oe>>1));for(let De of[xe,Be,me,Ae])De.setSize(it(1,Z>>2),it(1,oe>>2));Ee.defines.BLUR!==j.blur&&(Ee.defines.BLUR=j.blur,Ee.needsUpdate=!0),Cn.tx.value.set(1/Z,1/oe),de.setSize(L,U),G.setSize(it(1,hn(Dt*j.marks)),it(1,hn(Bn*j.marks)))}let Fo=(L,U)=>(L.project(bt),U.set((L.x*.5+.5)*Dt,(L.y*.5+.5)*Bn)),Uo=new vn,Zs=new ye,$r=new vn(Hn[0],0,Hn[1]-3),xr=new ye,nl=new ye,zc=new ye,il=0,sl=0,kc=0,P=!1,q=null;function ce(L,U){let j=U||!L,Z=kc++%3;if(il+=L,sl+=L,Fo(Uo.copy($r),xr),lt($r.x-Vt.x,$r.z-Vt.z)>7&&(zc.copy(xr),$r.set(Vt.x,0,Vt.z-1.5),Fo(Uo.copy($r),xr),nl.add(zc).sub(xr)),Cn.ice.value.copy(xr).add(nl),Fo(Uo.set(b.x,b.y+.8,b.z),Cn.body.value),Pe(Ee,Le),Pe(Ke,Se),j||Z===0){Pe(Ve,xe),ut.m.value=xe.texture,Et.uniforms.dir.value.set(1,0),Pe(Et,Be),ut.m.value=Be.texture,Et.uniforms.dir.value.set(0,1),Pe(Et,xe),ut.m.value=xe.texture;let oe=yn.uniforms;oe.old.value=Te.texture,oe.k.value=U?1:1-Tc(-sl*5),oe.shift.value.set((Cn.ice.value.x-Zs.x)/Dt,(Cn.ice.value.y-Zs.y)/Bn),Pe(yn,Me),[Me,Te]=[Te,Me],Zs.copy(Cn.ice.value),sl=0,ut.m.value=Te.texture,Pe(Io,Ze)}ut.m.value=Te.texture,Pe($a,Ie),ut.m.value=null,(j||Z===1)&&(Cn.b.value+=il/Rc.period,il=0,Cn.ice0.value.copy(Cn.ice.value),Cn.body0.value.copy(Cn.body.value),Pe(Po,G)),(j||Z===2)&&(Cn.ice1.value.copy(Cn.ice.value),Cn.body1.value.copy(Cn.body.value),Pe(el,de)),Pe(tl,q)}let se=new mn(8,2,{depthBuffer:!1}),re=Ce("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Ie.texture},r:{value:new Ct}}),Ue=new Uint8Array(64),je=async(L,U,j,Z)=>(re.uniforms.r.value.set(L,U,j,Z),Pe(re,se),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(se,0,0,8,2,Ue),Ue),Ne=(L,U)=>{let j=Zt(Rn),Z=ke(Rn),oe=(Je,We)=>{let rt=Je*j-We*Z,It=33-(Je*Z+We*j);return[rt,It]},De=[Gn(...un)+6.35*Dc,un[1]],Oe=[b.y,it(b.z,1.5)],ue=0,pe=22;for(let Je=0;Je<12;Je++){let We=([Rt,Bt])=>{let[Jt,gn]=oe(Rt-.4,Bt-ue);return Jt/gn*66/pe},rt=We(De),It=We(Oe);pe*=(rt-It)/(L-U),pe=it(16,gt(40,pe)),ue-=((We(De)+We(Oe))/2-(L+U)/2)*pe/2/Z}let ze=Va(un[0],b.x,.5);return{x:ze,z:ue+1.4,size:it(pe,(it(cn(b.x-ze),cn(un[0]-ze)+1.6)+1.9+.45*it(0,cn(un[0]-ze)-6))*2/bt.aspect)}},Qe=t()?0:1,nt=null,at=null,Tt=!1,tt=!1,ft,ln=18,on=null,Yt=!1,Rn=.66,et=.1,Fn=0,Dt=0,Bn=0,Qn=()=>{let L=getComputedStyle(document.documentElement);return[L.scrollPaddingTop,L.scrollPaddingRight,L.scrollPaddingBottom,L.scrollPaddingLeft].map(U=>parseFloat(U)||0)},eo=[0,0,0,0];function Pi(L=Fn){Fn=L,eo=Qn(),Dt=at?540:it(1,e.clientWidth),Bn=at?960:it(1,e.clientHeight);let U=Wx[Fn],j=at?2:n.dpr||gt(Cc.dpr,it(1,devicePixelRatio||1)),Z=gt(j,Jx(26e5/(Dt*Bn))),oe=it(1,hn(Dt*Z)),De=it(1,hn(Bn*Z));(e.width!==oe||e.height!==De)&&i.setDrawingBufferSize(Dt,Bn,Z);let Oe=it(1,hn(oe*Cc.pic)),ue=it(1,hn(De*Cc.pic)),pe=!P&&ft&&ft.width===Oe&&ft.height===ue&&ft.samples===U.edge;P=!1,pe||(ft&&(ft.depthTexture.dispose(),ft.dispose()),ft=new mn(Oe,ue,{type:zn,samples:U.edge,depthTexture:new As(Oe,ue)})),V.getRenderTarget().setSize(it(1,hn(oe*U.mirror)),it(1,hn(De*U.mirror))),Ke.uniforms.a.value=ft.texture,Ke.uniforms.d.value=ft.depthTexture,Ke.uniforms.px.value.set(1/Dt,1/Bn),Ke.uniforms.size.value.set(Dt,Bn),Lo(oe,De,U),bt.aspect=Dt/Bn,Yt=bt.aspect>1.15;let ze=Yt?10:12*it(1,.6/bt.aspect);Rn=Yt?.6:.66,on=null,bt.clearViewOffset(),ln=ze,Ke.uniforms.bs.value=it(.55,gt(1,Bn/ze/85)),pe||(bi=!0),Fi=!0}let ci=Gx(r,{LAMP:ym,LAMPS:Ic,lamps:Yr,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[Dn(-14,14),Dn(.3,3.4),Dn(-10,8)],vel:()=>[Dn(.2,.5),Dn(.2,.5),Dn(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[Dn(1,2),Dn(-.06,.04),0,Dn(.7,1.3)]}]}),Nt=0,In=!1,Li=Bp(r),Kt=Ux(()=>[{x:X.x,z:X.z,y:X.lamp.y,big:7},{x:un[0],z:un[1],y:5.5,big:12},...Wn.map(L=>({x:L.x,z:L.z,y:L.y+.2+L.up})),...we.map(L=>({x:L.x,z:L.z,y:L.y+1.1*L.size,big:7})),...u.filter(([L,U])=>lt(L-b.x,U-b.z)<9).map(([L,U])=>({x:L,z:U,y:Gn(L,U)+1,big:9}))]),b={x:Hn[0],z:Hn[1],y:Gn(...Hn),vx:0,vz:0,a:en,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},dt=2,bi=!0,Vm=1,Fi=!0,Hc=!1,Gc=null,kv=new vn(0,1,0),Wn=[],Vc=Array.from({length:te},()=>({w:null,k:0})),Qm=(L,U,j,Z,oe)=>{let De=j-un[0],Oe=Z-un[1],ue=lt(De,Oe);ue<3.8&&ue>.01&&(j=un[0]+De/ue*3.8,Z=un[1]+Oe/ue*3.8);for(let[ze,Je,We,rt,It]of l){let Rt=Je-Z,Bt=j-ze;Rt>rt&&Rt<It&&cn(Bt)<We&&(j=ze+(Bt<0?-We:We))}[j,Z]=Qc(j,Z,.15);let pe={id:L,kind:U,x:j,z:Z,y:Ki(j,Z),turn:(j*7.3+Z*3.1)%.9,born:oe,mark:-9,lit:oe<0,up:0};if(U!=="gift"){let ze=cn(ke(j*12.9+Z*78.2)*437.5)%1,Je=.3;pe.tall=1.5+.45*ze,pe.beat=ze*6.283,pe.lean=new $n().setFromUnitVectors(kv,new vn(Ki(j-Je,Z)-Ki(j+Je,Z),2*Je,Ki(j,Z-Je)-Ki(j,Z+Je)).normalize())}return Wn.push(pe),Fi=!0,pe},Hv=L=>{for(let U=Wn.length-1;U>=0;U--)Wn[U].id!=null&&!L.some(j=>j.id===Wn[U].id)&&Wn.splice(U,1);for(let U of L.slice(-ie+1)){if(Wn.some(Z=>Z.id===U.id))continue;let j=Wn.find(Z=>Z.id==null&&lt(Z.x-U.x,Z.z-U.z)<.02);j?j.id=U.id:Qm(U.id,U.kind,U.x,U.z,U.fresh?dt:-9)}for(let U of Vc)U.w&&!Wn.includes(U.w)&&(U.w=null,U.k=0);Fi=!0,t()&&(dt+=2,_r(.03))},Qc=(L,U,j=.25)=>{[L,U]=wb(L,U);for(let[Z,oe,De]of u){let Oe=L-Z,ue=U-oe,pe=lt(Oe,ue),ze=De+j;if(pe<ze){let Je=pe>1e-4?ze/pe:1;L=Z+(pe>1e-4?Oe:ze)*Je,U=oe+(pe>1e-4?ue:0)*Je}}return[L,U]},No=.24,Ji=hn(Vn.x*2/No)+1,Wm=hn(Vn.z*2/No)+1,Hf=L=>[L%Ji*No-Vn.x,hn(L/Ji)*No-Vn.z],Oo=(L,U,j=.27)=>cn(L)<=Vn.x&&cn(U)<=Vn.z&&!u.some(([Z,oe,De])=>lt(L-Z,U-oe)<De+j),vr=Array.from({length:Ji*Wm},(L,U)=>Oo(...Hf(U)));{let L=new Uint8Array(vr.length),U=[hn((Hn[1]+Vn.z)/No)*Ji+hn((Hn[0]+Vn.x)/No)];for(L[U[0]]=1;U.length;){let j=U.pop(),Z=j%Ji;for(let oe of[Z&&j-1,Z<Ji-1&&j+1,j-Ji,j+Ji])oe!==!1&&vr[oe]&&!L[oe]&&(L[oe]=1,U.push(oe))}L.forEach((j,Z)=>{vr[Z]=!!j})}let rl=(L,U)=>!u.some(([j,Z,oe])=>{let De=U[0]-L[0],Oe=U[1]-L[1],ue=it(0,gt(1,((j-L[0])*De+(Z-L[1])*Oe)/(De*De+Oe*Oe||1)));return lt(L[0]+De*ue-j,L[1]+Oe*ue-Z)<oe+.27}),Xm=(L,U,j)=>{let Z=-1,oe=1e9;for(let De=0;De<vr.length;De++)if(j(De)){let[Oe,ue]=Hf(De),pe=lt(Oe-L,ue-U);pe<oe&&(oe=pe,Z=De)}return Z},Ym=(L,U)=>{let j=[b.x,b.z];if(Oo(L,U,.27)&&rl(j,[L,U]))return[[L,U]];let Z=Xm(...j,We=>vr[We]),oe=new Float32Array(vr.length).fill(1e9),De=new Int32Array(vr.length).fill(-1),Oe=[[Z]];oe[Z]=0;for(let We=0;We<Oe.length;We++)for(let rt of Oe[We]||[]){if(hn(oe[rt]*2)!==We)continue;let It=rt%Ji,Rt=hn(rt/Ji);for(let Bt=-1;Bt<=1;Bt++)for(let Jt=-1;Jt<=1;Jt++){let gn=It+Bt,Zi=Rt+Jt,ui=Zi*Ji+gn;if(gn<0||Zi<0||gn>=Ji||Zi>=Wm||!vr[ui])continue;let Sn=oe[rt]+(Bt&&Jt?1.414:1);Sn<oe[ui]-.001&&(oe[ui]=Sn,De[ui]=rt,(Oe[hn(Sn*2)]||=[]).push(ui))}}let ue=Xm(L,U,We=>oe[We]<1e9),pe=[];for(let We=ue;We>=0;We=De[We])pe.unshift(Hf(We));Oo(L,U,.27)&&rl(pe.at(-1),[L,U])&&pe.push([L,U]);let ze=[],Je=j;for(let We=0;We<pe.length;){let rt=pe.length-1;for(;rt>We&&!rl(Je,pe[rt]);)rt--;ze.push(Je=pe[rt]),We=rt+1}return ze},Gf=(L,U,j=!0)=>{[L,U]=Qc(L,U,.45),b.a=mr(b.a+b.spin),b.spin=b.spinV=0,b.run=lt(L-b.x,U-b.z)>Jn.far,b.path=Ym(L,U),b.best=99,b.stuck=b.tries=0,b.drop=Hc,Hc=!1,j&&Ws(L,U)<0&&W.rp.value.set(L,U,dt)},qm="lamp",yr=(L,U,j,Z,oe)=>{for(let De=0;De<L;De++){let Oe=wt[rn++%wt.length];Oe.p.set(U,b.y+.03,j),Oe.v.set(Z+(Math.random()-.5)*.7,.35+Math.random()*.7,oe+(Math.random()-.5)*.7),Oe.life=.5+Math.random()*.3}},Km=()=>{let L=ke(b.a),U=Zt(b.a),j=L>=-.2?1:-1,Z=Qm(null,qm,b.x+L*.28-U*j*.46,b.z+U*.28+L*j*.46,dt);Gc={x:Z.x,z:Z.z},be.visit(Z.x,Z.z,b);for(let oe of we)oe!==be&&oe.notice(Z.x,Z.z)},Jm=()=>{b.drop&&(qm=b.drop,b.drop=!1,Ws(b.x,b.z)<-.1?(b.spinV=b.yaw>=0?1:-1,b.spinT=0,b.spin=0,yr(8,b.x,b.z,b.vx*.6,b.vz*.6)):(b.give=Ia,Km()))};function Zm(L){let U=Ws(b.x,b.z)<-.1;b.ice+=((U?1:0)-b.ice)*gt(1,L*5);let j=0,Z=0;if(b.path.length&&!b.spinV&&!b.give&&!b.fall){let[ue,pe]=b.path[0],ze=ue-b.x,Je=pe-b.z,We=lt(ze,Je),rt=b.path.length===1,It=lt(b.vx,b.vz);if(We<(rt?U?.4:.12:rl([b.x,b.z],b.path[1])?it(U?.8:.3,It*.34):.3)&&(!rt||!U||It<.4))b.path.shift(),b.best=99,b.stuck=0,rt&&Jm();else{let Rt=U?b.glide?it(Jn.top,It):b.hurry?Jn.rush:Jn.careful:b.cap+=((b.run?Jn.run:Jn.walk)-b.cap)*gt(1,L*3.2),Bt=rt?gt(Rt,U?.15+We*.5:.16+We*1.55):Rt;j=ze/We*Bt,Z=Je/We*Bt}if(b.path.length){let Rt=lt(b.path[0][0]-b.x,b.path[0][1]-b.z);Rt<b.best-.05?(b.best=Rt,b.stuck=0):(b.stuck+=L)>1.2&&(b.stuck=0,b.best=99,++b.tries>6?(b.path=[],Jm()):b.path=Ym(...b.path.at(-1)))}ti.all.length&&([j,Z]=Qv(j,Z))}else b.stuck=0;if((!b.path.length||U)&&(b.cap=gt(Jn.run,lt(b.vx,b.vz))),b.hurry=b.fall?0:it(0,b.hurry-L),b.hurryK+=((U&&b.hurry?1:0)-b.hurryK)*gt(1,L*6),b.glide=U&&(!b.hurry||b.fall>0)&&(b.run||lt(b.vx,b.vz)>Jn.glide||b.fall>0),U&&!b.fall&&!b.spinV&&!b.give){let ue=lt(b.vx,b.vz),pe=(!b.wasIce&&ue>4?40:0)+it(0,ue-2.4)*.1;Math.random()<pe*L&&(b.fall=1e-4,b.glide=!0,yr(14,b.x,b.z,b.vx*.5,b.vz*.5))}if(U&&!b.wasIce&&(b.next=.8+Math.random()*.9),b.skid){let ue=b.skid;b.skid+=L,b.skid>Jn.skid?b.skid=0:ue<.42&&b.skid>=.42&&U&&!b.spinV&&!b.fall&&(b.doom||Math.random()<1/8)&&(b.fall=1e-4,b.glide=!0,b.doom=!1,yr(12,b.x,b.z,b.vx*.5,b.vz*.5));let pe=1+.5*kt(.3,0,b.skid)-.75*kt(.3,.6,b.skid)*kt(1.25,.85,b.skid);b.skid&&!b.glide&&(j*=pe,Z*=pe)}else if(U&&!b.fall&&!b.spinV&&!b.give&&b.path.length&&!b.hurry){let ue=lt(b.vx,b.vz),pe=b.path.at(-1),ze=hn(b.ph/en);if(b.next-=ue*L,b.next<0&&ue>.55&&lt(pe[0]-b.x,pe[1]-b.z)>1.4&&(b.glide||ze!==Nt)){b.skid=1e-4,b.next=2.8+Math.random()*2.4,b.foot=ze%2?1:0,b.glide||(b.vx*=1.4,b.vz*=1.4);let Je=b.foot?1:-1;yr(9,b.x+ke(b.a)*.3+Zt(b.a)*.09*Je,b.z+Zt(b.a)*.3-ke(b.a)*.09*Je,b.vx*.9,b.vz*.9)}}if(b.dash=U&&b.hurry&&!b.fall&&lt(b.vx,b.vz)>1.3?b.dash+L:0,b.dash>b.nerve&&!b.skid&&!b.spinV&&!b.give&&(b.skid=1e-4,b.doom=!0,b.dash=0,b.nerve=.8+Math.random()*.8,b.foot=hn(b.ph/en)%2?1:0,yr(10,b.x,b.z,b.vx*.8,b.vz*.8)),b.skid||(b.doom=!1),b.skidK=kt(0,.15,b.skid)*kt(.84,.42,b.skid),U&&!b.glide){let ue=1-Tc(-L*2.6);b.vx+=(j-b.vx)*ue,b.vz+=(Z-b.vz)*ue}else if(U){let ue=j-b.vx,pe=Z-b.vz,ze=lt(ue,pe),Je=b.path.length&&!b.spinV&&!b.fall?gt(ze,Jn.push*L):0;ze>1e-4&&(b.vx+=ue/ze*Je,b.vz+=pe/ze*Je);let We=Tc(-L*(b.fall?.9:Jn.slip));b.vx*=We,b.vz*=We}else{let ue=b.fall?3:5,pe=gt(1,L*15);b.ax+=((j-b.vx)*ue-b.ax)*pe,b.az+=((Z-b.vz)*ue-b.az)*pe,b.vx+=b.ax*L,b.vz+=b.az*L}if(U&&(b.ax=b.az=0),b.wasIce=U,b.dir!=null&&!b.thud&&b.fall>.4){b.thud=!0;let ue=b.x+ke(b.dir)*.3,pe=b.z+Zt(b.dir)*.3;U?yr(18,ue,pe,b.vx*.5,b.vz*.5):ci.toss(18,[ue,b.y+.1,pe],[0,1,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.075],life:[.5,1.1],fall:2.6,wide:1.5})}if(b.fall&&(b.fall+=L,b.fall>Jn.fall&&(b.fall=0,b.dir=null)),b.spinV){b.spinT+=L/1.4;let ue=gt(1,b.spinT),pe=1-(1-ue)**2.4;b.spin=b.spinV*pe*en*2,ue>=1&&(b.a=mr(b.a+b.spin),b.spin=b.spinV=0,b.give=Ia,Km())}let oe=lt(b.vx,b.vz),De=b.a;{let ue=oe>.08&&!b.spinV&&!b.fall?mr(Bc(b.vx,b.vz)-b.a)*(U?1.7:6.5):0;b.turn+=(ue-b.turn)*gt(1,L*14),b.a+=b.turn*L}b.yaw+=(mr(b.a-De)/it(L,1e-4)-b.yaw)*gt(1,L*4),b.x+=b.vx*L,b.z+=b.vz*L;{let[ue,pe]=Qc(b.x,b.z);if(b.tries<2)for(let ze of we){let Je=ue-ze.x,We=pe-ze.z,rt=lt(Je,We),It=.2+.42*ze.size;rt<It&&rt>.01&&(ue=ze.x+Je/rt*It,pe=ze.z+We/rt*It)}if(ti.all.length&&!(b.fall&&b.fall<.3)){let ze=Vv(ue,pe,L);ze?[ue,pe]=ze:(ue=b.x,pe=b.z)}{let ze=ue-b.x,Je=pe-b.z,We=lt(ze,Je);if(We>1e-6){let rt=gt(0,(b.vx*ze+b.vz*Je)/We);b.vx-=rt*ze/We,b.vz-=rt*Je/We}}b.x=ue,b.z=pe}b.y+=(Ki(b.x,b.z)-b.y)*gt(1,L*14),b.runK+=((b.ice<.5&&!b.fall?kt(2.7,4.2,oe):0)-b.runK)*gt(1,L*4);let Oe=(1-b.ice)*gt(1,oe/.5)*(b.fall?0:1);b.careK+=((b.ice>.5&&!b.glide&&oe>.06?1:0)-b.careK)*gt(1,L*5),b.ph+=L*en*2*oe*(b.fall?0:b.ice<.5?1/(1.4+1.2*b.runK):b.careK/(.62+.5*b.hurryK))*(1-b.skidK),b.give=it(0,b.give-L);{Kt.step(L,dt,b,oe<.08&&!b.spinV&&!b.give&&!b.fall&&!b.skid,gt(1,oe/Jn.walk));let ue=hn(b.ph/en),pe=b.a+b.spin;if(ue!==Nt&&b.careK>.5&&(Nt=ue,yr(2,b.x,b.z,0,0)),ue!==Nt&&(Nt=ue,Oe>.3)){let Je=ue%2?1:-1,We=b.x+Zt(pe)*.1*Je,rt=b.z-ke(pe)*.1*Je;J(We,rt,pe),ci.toss(3,[We,b.y+.04,rt],[-b.vx*.2,.5,-b.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let ze=Kt.breath<-.2;if(ze!==In&&(In=ze,ze&&Kt.calm>.5)){let Je=pe+Kt.yaw;ci.toss(3,[b.x+ke(Je)*.24,b.y+1.5,b.z+Zt(Je)*.24],[ke(Je)*.32,.1,Zt(Je)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}b.ice>.5&&oe>.7&&Math.random()<L*6*oe&&yr(1,b.x,b.z,b.vx*.5,b.vz*.5);for(let ue of we)ue.step(L,dt,b,J);lt(X.x-Vt.x,X.z-Vt.z)<14&&X.sparks(L,ci.toss);for(let ue of T)lt(ue.x-Vt.x,ue.z-Vt.z)<13&&Math.random()<L*2.2&&ci.toss(1,ue.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});tt||(Qe=it(0,Qe-L/(Tt?1.6:8))),eA(),ae.top.updateWorldMatrix(!0,!1),jm.copy(ae.top.matrixWorld).invert(),ae.top.localToWorld(st[0].copy(Gv));for(let ue=1;ue<He;ue++){let pe=st[ue],ze=ue/8;pe.x+=L*(.4+.3*ke(dt*1.7+ue*.5))*ze,pe.y+=L*(-2.3+.5*ke(dt*2.6-ue*.9)+gt(.6,oe*.45))*ze,pe.z+=L*.25*ke(dt*2.1-ue*.7)*ze;for(let Je=0;Je<2;Je++){pe.applyMatrix4(jm);let We=lt(pe.x,pe.z)||1,rt=pe.y>1.2?.15:.21+.1*kt(1.1,.5,pe.y);We<rt&&(pe.x*=rt/We,pe.z*=rt/We),pe.applyMatrix4(ae.top.matrixWorld),B.copy(pe).sub(st[ue-1]),pe.copy(st[ue-1]).addScaledVector(B,.085/(B.length()||1)),b.dir!=null&&(pe.y=it(pe.y,b.y+.05))}}for(let ue of wt)ue.life>0&&(ue.life-=L,ue.v.y-=3.2*L,ue.p.addScaledVector(ue.v,L),ue.p.y<b.y+.01&&(ue.life=0))}let Gv=new vn(0,1.29,-.115),jm=new ht,ei={x:Hn[0],z:Hn[1]},Vt={x:Hn[0],z:Hn[1]},Xt={px:0,pz:0,zoom:1},Vf=mx(.34,1.2);function $m(L,U,j){let Z=U.fall&&U.dir!=null?U.fall:0,oe=Z?mr(U.dir-U.a):0,De=Z?gt(1,Z/.42)**2*(1-.058*ke(gt(1,it(0,Z-.42)/.3)*en))*(1-kt(1.5,2.35,Z)):0,Oe=-Zt(oe),ue=ke(oe),pe=it(0,Oe),ze=it(0,-Oe),Je=Z?kt(1.35,2.1,Z)*(1-kt(2.45,3.3,Z)):0,We=De*ke(Z*13)*kt(1.5,.5,Z),rt=lt(U.vx,U.vz),It=Z?0:U.fall,Rt=U.ice*(1-De),Bt=U.runK,Jt=gt(1,rt/.5)*(1-Rt)*(U.fall?0:1),gn=ke(U.ph)*Jt,Zi=U.spinV?ke(gt(1,U.spinT)*en)**.5:0,ui=L.root,Sn=Y0(U.give),Pn=j.breath*j.calm,Ot=It?kt(.08,.5,It)*(1-kt(Jn.fall-1.1,Jn.fall-.15,It)):0,to=It?ke(gt(1,It/.55)*en):0,ge=It?ke(kt(Jn.fall-1.4,Jn.fall-.1,It)*en):0,Pt=Rt*(1-Ot)*(ke(dt*3.1)*.55+ke(dt*5.3)*.3)*gt(1,.25+rt/1.6+.5*U.careK),fn=Bt*Jt*(.035*cn(Zt(U.ph))-.045)+U.careK*(.012*cn(Zt(U.ph))-.05),Un=U.skid,js=U.skidK*(1-Ot),wr=U.foot?1:-1,Er=1-Ot,Sr=kt(0,.18,Un)*kt(.7,.36,Un)*Er,no=kt(.56,.84,Un)*kt(1.28,.92,Un)*Er,Ui=kt(0,.12,Un)*kt(Jn.skid,.9,Un)*Er,zo=Ui*ke(Un*8.5)*wr,Ss=U.hurryK*U.careK*(1-U.skidK)*Er;L.slide.k=js,L.slide.at[U.foot]=[.44,.035+.09*kt(0,.2,Un)*kt(.62,.3,Un),-.42,.1*wr],L.slide.at[1-U.foot]=[-.15,0,.3,-.08*wr],ui.position.set(U.x,U.y,U.z),ui.rotation.set((.06+.14*Bt)*Jt*gt(1,rt/1.5)-.04*Rt*gt(1,rt)*(1-Ot)-.35*to-.1*Sr+.05*no,U.a+U.spin,.05*Pt+.12*to*ke(It*9)+.13*zo),L.pelvis(-.06*Rt*(1-Ot)-.015*Jt+fn+Pn*.004-(Qx-.14)*Ot-.085*js-.03*no,.1*Ot-.05*js,.02*Jt+.03*Bt*Jt+.04*Rt*(1-Ot)+.01*Sn-Pn*.008-.58*Ot+.75*ge-.26*Sr+.16*no+.04*Ss,j.yaw*.2*j.calm-.3*wr*js,.018*j.sway+.03*Pt+.1*zo);let Jf=U.careK*(1-Ot),cA=ke(U.ph),Xc=Jt*(.13+.13*Bt+(.05+.03*Bt)*Zt(U.ph*2-.5))+Rt*(1-Ot)*(.17+.045*ke(dt*1.9))+.045*Jf*Zt(U.ph*2)+.26*Sn+.025*Pn+.045*j.calm*ke(dt*.37)+.22*Ot-.12*ge-.24*Sr+.22*no+.1*Ss,qv=-(.14+.08*Bt)*gn-.1*Jf*cA+j.yaw*.16*j.calm+.16*wr*js,uA=.055*gn-.08*j.sway-.06*Pt-.14*zo;if(L.bend(Xc,qv,uA),L.body.scale.set(1+.012*Pn,1+.009*Pn,1+.026*Pn),Ot>.02||ge>.02){let dn=.52*Ot*(1-.6*ge);L.foot(0,Va(.12,dn-.03,it(Ot,ge)),0,-.35*Ot,-.12*Ot),L.foot(1,Va(-.12,dn+.06,it(Ot,ge)),0,-.35*Ot,.12*Ot)}else if(Rt<.5)L.gait(U.ph,1.4+1.2*Bt,.15+.85*Bt,Jt/it(.5,1-Rt));else if(U.careK>.05&&!U.spinV)L.gait(U.ph,.62+.5*U.hurryK,.3*U.hurryK,U.careK);else{let dn=U.spinV?0:.25+.75*gt(1,rt/.9);L.foot(0,.13*dn,0,0,-.09),L.foot(1,-.13*dn,0,0,.09)}if(De>.01||Je>.01){let dn=De,$s=dn*pe,ll=.14*dn*(1-pe);L.pelvis(-.34*Je*(1-dn)-(Qx-.15)*$s-.2*dn*(1-pe),-.06*Je,.5*Je-.42*$s),L.foot(0,.1*Je+dn*(.5*pe-.16*ze+.06*We),ll*.55+.05*dn*cn(We),-.35*$s,-.1-.14*dn),L.foot(1,-.12*Je+dn*(.56*pe-.05*ze-.06*We),ll*.3,-.35*$s,.1+.14*dn)}let Kv=.38+.55*Bt,al=to*(1-Ot);if(L.arm[0].rotation.set(-.7*Xc+Kv*gn-2*al+.85*Ot-1.1*ge-Ui*(1.25+1.05*ke(Un*12.5))+.7*Ss*ke(U.ph),0,-.09-.7*Rt*(1-Ot)-.75*Zi-.022*Pn+.12*Pt-.5*al-.25*Ot-.75*Ui),L.elbow[0].rotation.x=-.25-.2*cn(gn)-.25*Rt*(1-Ot)-.9*Bt*Jt+.2*Ot+.3*Ui,L.arm[1].rotation.set(-.04-.85*Xc-.12*gn-.38*Sn-1.4*al+.7*Ot-.6*ge-Ui*(.95-.8*ke(Un*12.5))-.35*Ss*ke(U.ph),0,.13+.35*Rt*(1-Ot)+.6*Zi+.022*Pn-.08*Pt+.45*al+.3*Ot+.8*Ui),L.elbow[1].rotation.x=-.96+.4*Sn+.45*Zi+.5*al+.3*Ot+.6*Ui,L.hang(.12*gn+.1*gt(1,rt/2)+ke(dt*2)*.05+.4*to*ke(It*11)+.45*Ui*ke(Un*11),-.22*Zi+.1*Pt+.25*zo),L.head.rotation.x=.04-.6*Xc+.14*Sn+j.pitch-.02*Pn+.25*Ot-.2*to+.16*Sr-.2*no,L.head.rotation.y=j.yaw*(1-.36*j.calm)*(1-Ot)+(.12+.07*Bt)*gn+.08*Jf*cA,L.head.rotation.z=-.6*uA,Z){let dn=De,$s=it(dn,.8*ke(gt(1,Z/.4)*en));L.bend(.55*Je+(.16*pe-.12*ze)*dn,0,-.22*ue*dn),L.arm[0].rotation.set(-$s*(2.3*ze+.5*pe+.9*cn(ue))-.8*Je,0,-.1-$s*(.35+1.05*pe+.5*cn(ue))+.15*We),L.elbow[0].rotation.x=-.25-.3*ze*dn-.3*Je,L.arm[1].rotation.set(-$s*(2.2*ze+.7*pe+.9*cn(ue))-.6*Je,0,.13+$s*(.35+.95*pe+.5*cn(ue))-.15*We),L.elbow[1].rotation.x=-.6+.3*dn,L.head.rotation.set(.1+(.3*pe-.45*ze)*dn+.1*Je,0,-.2*ue*dn),ui.quaternion.premultiply(v.setFromAxisAngle(B.set(Zt(U.dir),0,-ke(U.dir)),dn*(1.52-1.36*pe)));let ll=.38*dn*(1-pe);ui.position.x-=ke(U.dir)*ll,ui.position.z-=Zt(U.dir)*ll,ui.position.y+=(.06*cn(ue)+.05*ze)*dn*(1-pe),L.hang(.3*We,0)}}let eA=()=>$m(ae,b,Kt),ti=Z0({scene:r,paint:Ut,glow:ne,owns:Pf.slice(10),tag:12,pose:$m,surface:Ki,field:Vn,icy:(L,U)=>Ws(L,U)<-.1,MOVE:Jn}),tA=-1;function _r(L){ci.draw(dt,Vt.x),Li(),r.background.copy(wn.sky),r.fog.color.copy(wn.fog),W.rch.value=Os.value,eA(),cn(wn.hour-tA)>.03&&(tA=wn.hour,Fi=!0);let U=wn.n,j=ae.root,Z=lt(b.vx,b.vz),oe=new ts(st);for(let ge=0;ge<Ye;ge++){let Pt=ge/(Ye-1);oe.getPoint(Pt,B),ot.setMatrixAt(ge,D.makeScale(.04+.012*Pt,.045,.04+.012*Pt).setPosition(B))}ot.instanceMatrix.needsUpdate=!0,j.updateMatrixWorld(!0),ae.lantern.localToWorld(B.set(0,-.212,0));let De=1+.07*ke(dt*7.3)+.05*ke(dt*11.9);ve.position.copy(B),ve.scale.setScalar(1.3*De*(1+.55*U)),Yr.value[0].set(B.x,B.y,B.z,.5*De*(1+.5*U));let Oe=gt(1,Z/.6);Xe.visible=!b.fall,Xe.position.set(b.x,b.y+.012,b.z),Xe.rotation.y=b.a+b.spin,Xe.scale.set(.62,1,.5+.3*Oe),Xe.material.uniforms.k.value=(.3+.3*b.ice)*(1-.4*U);let ue={lamp:0,gift:0},pe=0,ze=t();Wn.forEach((ge,Pt)=>{ge.lit||(ge.lit=!0,Fi=!0,ci.toss(ge.kind==="gift"?14:26,[ge.x,ge.y+.3,ge.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let fn=dt-ge.born,Un=fn>1.6?1:kt(0,.55,fn)*(1+.16*ke(gt(1,fn/1.6)*en)),js=dt-ge.mark,wr=js<3.2?ke(js/3.2*en)*(.75+.25*Zt(js*7)):0;fn<4.4&&(Fi=!0);let Er=0,Sr=0;if(ge.tall){let Ss=ze?1:kt(.5,4.2,fn);ge.up=Ss*(ge.tall+(ze?0:.07*ke(dt*.9+ge.beat))),ze||(Er=Ss*.05*ke(dt*.55+ge.beat*2),Sr=Ss*.06*ke(dt*.8+ge.beat*3))}let no=ge.kind==="gift"?.55:1,Ui=fn>=0&&fn<3?no*kt(.12,.5,fn)*kt(2.8,.6,fn):0;if(Ui>pe){pe=Ui;let Ss=gt(1,it(0,fn-.12)/2.4);mm.value.set(ge.x,ge.y+.3,ge.z,5.2*(1-(1-Ss)**2.2)),If.value=1.15*Ui}ge.glow=Un*(1+1.1*Ui)*(1+.9*wr)*(1+.06*ke(dt*2.7+ge.z*3)),he[ge.kind].set(ue[ge.kind]++,D.compose(B.set(ge.x+Er,ge.y-.012+ge.up,ge.z),v.setFromEuler(M.set(Sr,ge.turn,-Sr*.7)),I.setScalar(1.18*Un+.001)));let zo=(ge.kind==="gift"?.52:.62)*(1+.75*U)*gt(ge.glow,2);D.makeScale(zo,1,1).setPosition(ge.x+Er,ge.y+.25+ge.up,ge.z),D.elements[5]=(ge.kind==="gift"?.6:.8)+.5*wr,_e.setMatrixAt(Pt,D),ge.tall&&le.setMatrixAt(ue.lamp-1,D.compose(B.set(ge.x,ge.y+.02,ge.z),ge.lean,I.set(1.15,it(.001,.34*(.45+.75*U)*gt(ge.glow,1.8)*gt(1,ge.up)),1.15)))}),le.count=ue.lamp,le.visible=ue.lamp>0,le.instanceMatrix.needsUpdate=!0,pe||(If.value=0),W.wk.value=If.value;for(let ge in he)he[ge].done(ue[ge]);_e.count=Wn.length,_e.visible=Wn.length>0,_e.instanceMatrix.needsUpdate=!0;for(let ge of we)ge.root.visible=lt(ge.x-Vt.x,ge.z-Vt.z)<9+ln/Xt.zoom*(.6+.5*bt.aspect)||at||Qe>0,ge.draw(dt,U);ti.all.length&&ti.draw(dt,U,ge=>lt(ge.x-Vt.x,ge.z-Vt.z)<9+ln/Xt.zoom*(.6+.5*bt.aspect)||at||Qe>0);for(let ge=1;ge<Ic;ge++)Yr.value[ge].w=0;let Je=ge=>lt(ge.x-Vt.x,ge.z-Vt.z)-(Vc.some(Pt=>Pt.w===ge)?1:0),We=[...Wn].sort((ge,Pt)=>Je(ge)-Je(Pt)).slice(0,te),rt=We.filter(ge=>!Vc.some(Pt=>Pt.w===ge)),It=L?gt(1,L*1.6):1;Vc.forEach((ge,Pt)=>{ge.w&&!We.includes(ge.w)?(ge.k=it(0,ge.k-It),ge.k||(ge.w=null)):ge.w&&(ge.k=gt(1,ge.k+It)),!ge.w&&rt.length&&(ge.w=rt.shift(),ge.k=ge.w.born<0&&!bi&&L?0:1);let fn=Yr.value[Pt+1];ge.w?fn.set(ge.w.x,ge.w.y+.3+ge.w.up*.5,ge.w.z,it(1e-4,(ge.w.kind==="gift"?.3:.4)*(1+.9*U)*ge.k*ge.w.glow)):fn.set(0,-9,0,1e-4)}),Y.forEach((ge,Pt)=>{let fn=((ge[1]-dt*ge[4]*.7)%11+11)%11;an.setMatrixAt(Pt,D.makeScale(ge[3],ge[3],ge[3]).setPosition(Vt.x+ge[0]+ke(dt*.5+ge[5])*.4,b.y+fn,Vt.z+ge[2]+ke(dt*.37+ge[5]*2)*.3))}),an.instanceMatrix.needsUpdate=!0,wt.forEach((ge,Pt)=>{let fn=ge.life>0?.02*gt(1,ge.life*3):0;Re.setMatrixAt(Pt,D.makeScale(fn,fn,fn).setPosition(ge.p))}),Re.instanceMatrix.needsUpdate=!0;let Rt=bi?1:1-Tc(-L*1.5),Bt=b.path.at(-1),Jt=0,gn=0;if(Bt){Jt=Bt[0]-b.x,gn=Bt[1]-b.z;let ge=lt(Jt,gn),Pt=gt(1,3/it(ge,1e-4))*.35;Jt*=Pt,gn*=Pt}ei.x+=(b.x+Jt-ei.x)*Rt,ei.z+=(b.z+gn-ei.z)*Rt;let Zi=-.06+ke(dt*.17)*.06,ui=Rn+ke(dt*.13)*.02;if(nt){let ge=bi||!L?1:1-Tc(-L*2.6);Xt.px+=(nt.x-ei.x-Xt.px)*ge,Xt.pz+=(nt.z-ei.z-Xt.pz)*ge}Vt.x=ei.x+Xt.px,Vt.z=ei.z+Xt.pz;let Sn=ln/Xt.zoom,Pn=at?1:kt(0,1,Qe);if(Pn>0){let ge=at?Ne(.5,-.5):Ne(Yt?.62:.66,Yt?-.55:-.42);Vt.x=Va(Vt.x,ge.x,Pn),Vt.z=Va(Vt.z,ge.z,Pn),Sn=Sn*(ge.size/Sn)**Pn}Ke.uniforms.bs.value=it(.55,gt(1,Bn/Sn/85)),Vf(bt,{me:b,x:Vt.x,y:Ki(Vt.x,Vt.z)+.4,z:Vt.z-1.4,yaw:Zi,pitch:ui,high:Sn,shift:on,dt:L,fresh:bi,pan:[Xt.px,Xt.pz],free:1-Pn}),o.target.position.set(Vt.x,0,Vt.z),o.position.set(Vt.x,0,Vt.z).add(wn.sun),o.target.updateMatrixWorld(),Ke.uniforms.f.value=Va(bt.position.distanceTo(j.position),33,kt(1,4,lt(Xt.px,Xt.pz))),W.t.value=dt,E.value=dt,Yr.value[te+1].set(un[0],Gn(...un)+2.4,un[1]+3.2,2.2+.2*ke(dt*2.1)+.14*ke(dt*3.7)),X.draw(dt,U);{let ge=fe.map(Pt=>[lt(Pt.x-Vt.x,Pt.z-Vt.z),Pt]).sort((Pt,fn)=>Pt[0]-fn[0]);for(let Pt=0;Pt<2;Pt++){let[fn,Un]=ge[Pt];Yr.value[te+2+Pt].set(Un.lamp.x,Un.lamp.y,Un.lamp.z,(Un===X?1.5*X.power:1.5)*(1+.5*U)*kt(15,9,fn)*(Pt?kt(0,2.5,ge[2][0]-fn):1)*(1+.04*ke(dt*3.3+Pt*2))+1e-4)}}Wc=!Wc,V.onBeforeRender=bi||Wc||!L?Xv:()=>{},Vm=Z>.015||b.spinV||b.give||b.fall||b.skid||ti.busy||we.some(ge=>ge.busy&&lt(ge.x-Vt.x,ge.z-Vt.z)<14),Fi||=Vm;let Ot=bi||!L||Fi&&(Wx[Fn].shade<2||!Wc);i.shadowMap.needsUpdate=Ot,Ot&&(Fi=!1);let to=bi;bi=!1,tv.value.copy(j.matrixWorld).invert(),i.setRenderTarget(ft),i.render(r,bt),ce(L,to)}let nA=null,iA=performance.now()+2500;function sA(L,U,j){let Z=ke(U),oe=Zt(U);b.fall=1e-4,b.dir=U,b.skid=0,b.doom=!1,b.vx=Z*1.035,b.vz=oe*1.035,b.ax=b.az=0,b.cap=0,b.thud=!1,iA=performance.now()+ti.CALM*1e3,Fi=!0,ti.knock(L,mr(U+en),j),ci.toss(12,[(b.x+L.x)/2,b.y+.9,(b.z+L.z)/2],[0,.6,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.06],life:[.4,.8],fall:2.4,wide:1.1})}let Qf=()=>!self.writing?.()&&!b.fall&&!b.spinV&&!b.give&&performance.now()>iA;function Vv(L,U,j){for(let Z of ti.all)for(let[oe,De]of ti.body(Z)){let Oe=L-oe,ue=U-De,pe=lt(Oe,ue);if(!(pe>wi+.06)){if(pe<.01&&(Oe=.01,ue=0,pe=.01),Oe/=pe,ue/=pe,(Z.vx-b.vx)*Oe+(Z.vz-b.vz)*ue>.4&&ti.ready(Z)&&Qf())return b.x=L,b.z=U,sA(Z,Bc(Oe,ue)),nA?.(Z.id),null;if(pe<wi){let ze=gt(wi-pe,(lt(b.vx,b.vz)+.9)*j);L+=Oe*ze,U+=ue*ze}}}return Qc(L,U)}function Qv(L,U){let j=lt(L,U);if(j<.01)return[L,U];let Z=L/j,oe=U/j;for(let De of ti.all)for(let[Oe,ue]of ti.body(De)){let pe=Oe-b.x,ze=ue-b.z,Je=lt(pe,ze),We=pe*Z+ze*oe,rt=pe*oe-ze*Z;if(Je>1.5||We<0||cn(rt)>wi+.1||ti.ready(De)&&Qf())continue;let It=b.path.at(-1);if(Je<wi+.12&&b.path.length===1&&lt(It[0]-Oe,It[1]-ue)<wi)return b.path=[[b.x,b.z]],[0,0];let Rt=rt>.2?-1:1,Bt=kt(1.5,.75,Je);return[(Z*(1-Bt)+oe*Rt*Bt)*j,(oe*(1-Bt)-Z*Rt*Bt)*j]}return[L,U]}function Wv(L){let U=it(1,Math.round(L/.0167));for(let j=0;j<U;j++)dt+=L/U,Zm(L/U);ti.all.length&&ti.step(L,b),_r(L)}let Wc=!1,Xv=V.onBeforeRender;Pi(),Gf(5.1,6.5,!1),b.path.push([2.7,2.3]);let Wf=new ho,Xf=new ye,Yf=()=>{for(let L=0;L<1200&&(b.path.length||b.spinV||b.give||b.fall||b.skid);L++)dt+=.0167,Zm(.0167);dt+=2,bi=!0,_r(.03)},ol=[],Yv=L=>{let U=e.getBoundingClientRect();Xf.set((L.clientX-U.left)/U.width*2-1,1-(L.clientY-U.top)/U.height*2);let j=rA(L.clientX-U.left,L.clientY-U.top,U);if(j){if(b.fall)ol.length=0;else{for(ol.push(dt);ol[0]<dt-2.2;)ol.shift();ol.length>2&&(b.hurry=2)}oA(),Gf(...j),t()&&Yf()}},rA=(L,U,j=e.getBoundingClientRect())=>{Xf.set(L/j.width*2-1,1-U/j.height*2),Wf.setFromCamera(Xf,bt);let Z=Wf.ray.origin,oe=Wf.ray.direction;if(oe.y>-.001)return null;let De=-Z.y/oe.y;for(let Oe=0;Oe<4;Oe++)De=(Ki(Z.x+oe.x*De,Z.z+oe.z*De)-Z.y)/oe.y;return De>0?[Z.x+oe.x*De,Z.z+oe.z*De]:null},oA=()=>{nt=null,Tt=!0,ei.x+=Xt.px,ei.z+=Xt.pz,Vf.move(Xt.px,Xt.pz),Xt.px=Xt.pz=0},aA=()=>{let L=ei.x+Xt.px,U=ei.z+Xt.pz,j=Vn.x+2,Z=Vn.z+3;Xt.px+=it(-j,gt(j,L))-L,Xt.pz+=it(-Z,gt(Z,U))-U,Fi=!0,t()&&_r(.03)},qf=new vn,Kf=new vn,lA={show(L,U){Tt=!0,nt={x:L,z:U+.6},t()&&(Fi=!0,_r(.03))},pan(L,U){nt=null,Tt=!0,qf.setFromMatrixColumn(bt.matrixWorld,0).setY(0).normalize(),Kf.setFromMatrixColumn(bt.matrixWorld,1).setY(0).normalize();let j=ln/Xt.zoom/it(1,Bn),Z=1/it(.34,bt.matrixWorld.elements[9]);Xt.px+=-qf.x*L*j+Kf.x*U*j*Z,Xt.pz+=-qf.z*L*j+Kf.z*U*j*Z,aA()},zoom(L,U,j){nt=null,Tt=!0;let Z=e.getBoundingClientRect(),oe=U==null?null:rA(U-Z.left,j-Z.top,Z),De=Xt.zoom;Xt.zoom=it(.55,gt(2.6,De*L));let Oe=Xt.zoom/De;if(Oe!==1){if(oe){let ue=ei.x+Xt.px,pe=ei.z+Xt.pz;Xt.px+=oe[0]+(ue-oe[0])/Oe-ue,Xt.pz+=oe[1]+(pe-oe[1])/Oe-pe}aA()}},get zoomed(){return Xt.zoom}};return{ear:{get kind(){return b.ice>.5?"ice":"dry"},get x(){return(b.x-ei.x)/4},get speed(){return lt(b.vx,b.vz)},get push(){return b.careK},get spin(){return!!b.spinV||b.skidK>.5},step:()=>hn(b.ph/en),river:0,wind:.75,get fire(){let L=lt(b.x-X.x,b.z-X.z);return kt(9,1.2,L)**1.6},get fireX(){return(X.x-b.x)/5}},gaze:Kt,prepare:async()=>{let L=new Ti;for(let oe of[Ee,Ke,el,Ve,Et,yn,$a,Io,Po])L.add(new Ht(R.geometry,oe));i.setRenderTarget(ft);let U=i.compileAsync(r,bt),j=i.compileAsync(L,O);i.setRenderTarget(null);let Z=i.compileAsync(new Ti().add(new Ht(R.geometry,tl)),O);await Promise.all([U,j,Z]).catch(()=>{})},colorAt:je,deer:be,herd:we,get picture(){return ft},advance:Wv,draw:_r,settle:Yf,resize:Pi,sleep:()=>{P=!0;for(let L of[Se,xe,Be,Le,de,me,Ae,Ie,Ze,G])L.setSize(1,1);ft.dispose(),ft.depthTexture.dispose(),V.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:Yv,key:L=>{let U={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[L.key];U&&(L.preventDefault(),[U[0],U[1]]=Ax(U),oA(),Gf(b.x+U[0]*3,b.z+U[1]*3),t()&&Yf())},cam:lA,scene:r,camera:bt,me:b,wishes:Wn,show:Hv,mark(L){let U=Wn.find(j=>j.id===L);U&&(U.mark=dt,lA.show(U.x,U.z))},take(){let L=Gc;return Gc=null,L},cancel(){b.drop=Hc=!1,Gc=null},undo(){for(let L=Wn.length-1;L>=0;L--)Wn[L].id==null&&Wn.splice(L,1);Fi=!0},photo(L){at=!0;try{Pi(),_r(0),L(e)}finally{at=null,Pi(),_r(0)}},free:(L,U)=>Oo(...U)&&rl(L,U),guests:ti,here:()=>({x:b.x,z:b.z,a:mr(b.a+b.spin),vx:b.vx,vz:b.vz,f:b.fall?3:b.spinV?4:b.skid?1+b.foot:b.give?5:0,d:b.fall?b.dir:null}),set onBump(L){nA=L},bumped(L,U,j){let Z=ti.all.find(oe=>oe.id===L);if(Z){if(b.dir!=null&&b.fall&&b.fall<.5){j&&U!=null&&Z.fall&&(b.dir=mr(U+en),Z.dir=U);return}Qf()&&lt(Z.x-b.x,Z.z-b.z)<3.5&&sA(Z,U!=null?mr(U+en):Bc(b.x-Z.x,b.z-Z.z),!0)}},scatter(){for(let U=0;U<40;U++){let j=Hn[0]+(Math.random()*2-1)*2.4,Z=Hn[1]+(Math.random()*2-1)*1;if(Oo(j,Z)){ei.x=Vt.x=b.x=j,ei.z=Vt.z=b.z=Z,b.y=Ki(j,Z),Vf.move(j-Hn[0],Z-Hn[1]),bi=!0;break}}let L=b.path.at(-1);if(L)for(let U=0;U<20;U++){let j=L[0]+(Math.random()*2-1)*1.6,Z=L[1]+(Math.random()*2-1)*.9;if(Oo(j,Z)){b.path[b.path.length-1]=[j,Z];break}}},height:Ki,field:Vn,set drop(L){Hc=L},set shut(L){tt=L},stale:()=>Qn().join()!==eo.join(),set out(L){q=L}}}var ke,Zt,cn,gt,it,en,lt,Tc,hn,Jx,Bc,vn,Vn,Jn,Qx,Va,Hn,un,Dc,fm,xb,qr,Ro,Rc,Cc,Wx,Ys,Xs,jt,kt,mr,An,vb,Zx,yb,jx,Ws,_b,vm,Gn,Ki,wb,Qa,Ic,ym,mm,If,$x,Yr,Am,ev,_m,tv,Pf,nv,dm,Bf,Sb,Yx,pm,Ib,sv=_n(()=>{ri();gx();Zp();Ua();fc();Vp();Pa();tm();Rx();Ix();Fx();Ca();Nx();Hx();Vx();Jp();Ef();({sin:ke,cos:Zt,abs:cn,min:gt,max:it,PI:en,hypot:lt,exp:Tc,floor:hn,sqrt:Jx,atan2:Bc}=Math),vn=k,Vn={x:15.6,z:10.2},Jn={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},Qx=.7577,Va=(i,e,t)=>i+(e-i)*t,Hn=[5.7,9.2],un=[-6,-4.7],Dc=1.7,fm=[-8.7,3.3],xb=9,qr="#ece6f4",Ro=1,Rc={look:.4,power:.165,period:4,stroke:.1},Cc={dpr:2,pic:.72},Wx=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],Ys=7,Xs=()=>(Ys=Ys*16807%2147483647,Ys/2147483647),jt=(i,e)=>i+(e-i)*Xs(),kt=(i,e,t)=>(t=gt(1,it(0,(t-i)/(e-i))),t*t*(3-2*t)),mr=i=>Bc(ke(i),Zt(i)),An={x:3.82,z:2.74,c:Zt(.94),s:ke(.94)},vb=(i,e)=>[(i-An.x)*An.c-(e-An.z)*An.s,(i-An.x)*An.s+(e-An.z)*An.c],Zx=i=>-.2+.75*ke(i*.32+.6)+.3*ke(i*.8+1.3),yb=i=>.75*.32*Zt(i*.32+.6)+.3*.8*Zt(i*.8+1.3),jx=i=>2.6+.3*ke(i*.5+2),Ws=(i,e)=>{let[t,n]=vb(i,e);return(cn(n-Zx(t))-jx(t))/Jx(1+yb(t)**2)},_b=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${An.x},${An.z});vec2 p=vec2(w.x*${An.c.toFixed(5)}-w.y*${An.s.toFixed(5)},w.x*${An.s.toFixed(5)}+w.y*${An.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,vm=(i,e)=>ke(i*1.1+e*.7)*.5+ke(i*.43-e*1.3+2)*.6+ke(i*2.3+e*2.1)*.18,Gn=(i,e)=>{let t=Ws(i,e),n=kt(.3,1.6,t),s=it(cn(i)/Vn.x,cn(e)/Vn.z),r=kt(-13,-23,e);return-.5+kt(0,.22,t)*.6+n*(.14+.1*vm(i*1.6,e*1.6))+kt(1.5,5,t)*(.12+.1*ke(i*.5+e*.4))+kt(1,1.8,s)*(1.6+1.4*r)*kt(.2,4.5,t)},Ki=(i,e)=>it(0,Gn(i,e)),wb=(i,e)=>[it(-Vn.x,gt(Vn.x,i)),it(-Vn.z,gt(Vn.z,e))],Qa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Ic=xb+3,ym=`uniform vec4 lp[${Ic}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${Ic};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,mm={value:new Ct(0,-9,0,0)},If={value:0},$x=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,Yr={value:Array.from({length:Ic},()=>new Ct(0,-9,0,0))},Am="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ev={value:1.3*Rc.look},_m={value:null},tv={value:new ht},Pf=Array.from({length:10+La},()=>({value:new ht})),nv=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;dm={};Bf=new St(1,32,22),Sb=(i,e)=>new gs(i,e,8,20);Yx={green:"#4a4f98",snow:"#a9a3dc"};pm=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];Ib="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Qa+ym+nv+_b+$x+`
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
 gl_FragColor=vec4(col,1.);}`});var ov={};ko(ov,{start:()=>Ob});function Ob(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:c}={}){let l=new rf({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});l.shadowMap.enabled=!0,l.shadowMap.type=fo,l.shadowMap.autoUpdate=!1,Op(l);let u=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u.matches&&!n,h={},d={},p=t,_=null,A=!n&&matchMedia("(pointer: coarse)").matches?Yp.coarse:Yp.fine,x=i.clientWidth,g=i.clientHeight,w=0,y=0,T=0,E=t,m=ax(A),S=new $t({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new ye},fbt:ys},vertexShader:hc,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+_o+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),D=new Ht(new bn(2,2),S),M=new Ti().add(D),v=new Xi;D.frustumCulled=!1;let C=()=>{let te=l.getDrawingBufferSize(new ye);return new mn(te.x,te.y,{depthBuffer:!1})},I=()=>new Promise(te=>setTimeout(te,60)),F=()=>{let te=performance.now();return async()=>{let he=E!==p;performance.now()-te<(he?30:5)||(await new Promise(_e=>setTimeout(_e,he?0:24)),te=performance.now())}};async function B(te){let he=[],_e=new mn(16,16,{type:zn,samples:4});te.scene.traverse(le=>{(le.isMesh||le.isSprite)&&le.visible&&he.push([le,le.frustumCulled])});for(let[le]of he)le.visible=!1;for(let le=0;le<he.length;){let Xe=performance.now(),ae=[];for(;le<he.length&&ae.length<(E!==p?20:5);)ae.push(he[le++]);for(let[ve]of ae)ve.visible=!0,ve.frustumCulled=!1;l.shadowMap.needsUpdate=!1,l.setRenderTarget(_e),l.render(te.scene,te.camera),l.setRenderTarget(null);for(let[ve,we]of ae)ve.visible=!1,ve.frustumCulled=we;await new Promise(ve=>setTimeout(ve,E!==p?0:24))}for(let[le]of he)le.visible=!0;_e.dispose()}let z=Promise.resolve();function N(te){return d[te]||=z=z.catch(()=>{}).then(async()=>{T++;let he=await Fb[te](),_e=te!==t;_e&&await I();let le=await he(l,i,f,{dpr:s,rest:_e&&!n?F():null});if(_e&&await I(),le.resize(A),await le.prepare(),_e){if(n||await B(le),!_){let Xe=C();le.out=Xe,le.draw(0),le.out=null,Xe.dispose()}le.sleep()}return h[te]=le}).catch(he=>{throw delete d[te],he}).finally(()=>{T--})}let Q=0,H=()=>{clearTimeout(Q),n||(Q=setTimeout(()=>{if(_)return H();N(e[(e.indexOf(p)+1)%e.length]).catch(te=>console.error(te))},1500))};function J(){_&&(h[_.from].sleep(),h[p].out=null,_.a.dispose(),_.b.dispose(),_=null,m.hold(),H())}async function V(te,he=1){if(E=te,r?.(te),!h[te])try{await N(te)}catch(ve){console.error(ve),E===te&&(E=p,r?.(p));return}if(E!==te||(J(),te===p))return;let _e=p,le=h[te];if(f()){h[_e].sleep(),p=te,le.resize(A),le.settle(),H();return}let Xe=C(),ae=C();h[_e].out=Xe,h[_e].draw(0),h[_e].out=null,p=te,le.resize(A),le.out=ae,_={from:_e,a:Xe,b:ae,t:0},S.uniforms.a.value=Xe.texture,S.uniforms.b.value=ae.texture,S.uniforms.way.value=he,S.uniforms.size.value.set(x,g),y=performance.now(),n||(cancelAnimationFrame(w),w=requestAnimationFrame(ne))}function W(te){if(n||ff(te),Kp(te*rv),h[p].advance(te*rv),a?.(te,h[p],p,wn),_){if(_.t+=te/Nb,_.t>=1){J(),h[p].draw(0);return}let he=_.t;S.uniforms.turn.value=he*he*(3-2*he),l.setRenderTarget(null),l.render(M,v)}}function $(){h[p]&&(x=i.clientWidth,g=i.clientHeight,J(),h[p].resize(A),f()&&h[p].draw(.03))}let K=0;function ne(te){w=requestAnimationFrame(ne);let he=te-y;if(he<30)return;if(y=te,te-K>1e3&&(K=te,h[p].stale()&&$()),_||T||he>1500)m.hold();else{let le=m.note(he,!h[p].me.path.length&&!Kn.busy);le!=null&&(A=le,$())}let _e=c&&performance.now();W(Ub(.09,he/1e3)),c?.({gap:he,work:performance.now()-_e,season:p,level:A,busy:!!(_||T)})}let X=()=>{f()&&h[p]&&!_&&(Kp(0,!0),h[p].draw(.03))},fe={orbit:Kn,look(te,he,_e){dx(te,he,_e),X()},front(){px(),X()},go:V,step:te=>V(e[(e.indexOf(E)+te+e.length)%e.length],te),get season(){return p},world:()=>h[p],tap:te=>{_||h[p].tap(te)},key:te=>{_||h[p].key(te)}};if(n)return Object.assign(fe,{evening:wn,setHour:yo,passEvening:ff,worlds:h,renderer:l,frame:W,load:N,ready:N(t).then(()=>{h[t].draw(0)}),run(te,he=.033){for(let _e=0;_e<te;_e+=he)W(he)},quality(te){A=te,$()}});c&&Object.assign(fe,{renderer:l,frame:W,me:()=>h[p].me,hold:()=>cancelAnimationFrame(w),resume:()=>{y=performance.now(),m.hold(),w=requestAnimationFrame(ne)}});let ie=()=>{cancelAnimationFrame(w),y=performance.now(),m.hold(45),f()?(J(),h[p].settle()):w=requestAnimationFrame(ne)};return new ResizeObserver(()=>{(i.clientWidth!==x||i.clientHeight!==g)&&$()}).observe(i),u.addEventListener("change",ie),N(t).then(()=>{h[t].draw(0),o?.(),ie(),H()}).catch(te=>{console.error(te),o?.(te)}),fe}var Fb,Ub,MR,rv,Nb,av=_n(()=>{ri();fc();lx();Ca();Jp();Fb={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(sv(),iv))).make},{min:Ub,max:MR}=Math,rv=1.2,Nb=1.5});var lv={};ko(lv,{makeSound:()=>Hb});function Hb(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,c,l,u,f,h,d,p,_,A=null,x=0,g=1,w,y=0,T="",E=-1e9,m=0,S=-1,D=0,M=0,v=(W,$)=>{let K=t.createGain();return K.gain.value=W,K.connect($),K},C=(W,$,K,ne)=>{let X=t.createBiquadFilter();return X.type=W,X.frequency.value=$,X.Q.value=K,X.connect(ne),X},I=(W,$,K=1)=>{let ne=t.createBufferSource();return ne.buffer=W,ne.loop=!0,ne.playbackRate.value=K,ne.connect($),ne.start(0,qs()*3),ne},F=(W,$,K=.3)=>W.setTargetAtTime($,t.currentTime,K);function B(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=v(0,r);let W=$=>{let K=t.sampleRate*5,ne=t.sampleRate*.5|0,X=new Float32Array(K+ne),fe=0,ie=0,te=0;for(let le=0;le<K+ne;le++){let Xe=qs()*2-1;$?(fe=.997*fe+.03*Xe,ie=.97*ie+.06*Xe,te=.8*te+.09*Xe,X[le]=(fe+ie+te)*1.3):X[le]=Xe*.5}let he=t.createBuffer(1,K,t.sampleRate),_e=he.getChannelData(0);_e.set(X.subarray(0,K));for(let le=0;le<ne;le++){let Xe=le/ne;_e[le]=X[le]*Math.sqrt(Xe)+X[K+le]*Math.sqrt(1-Xe)}return he};c=[W(!1),W(!0)],l=v(0,o),u=C("bandpass",320,.7,l),I(c[1],u),f=v(0,o),_=C("bandpass",2400,.5,f),I(c[0],_,.8),h=v(0,o),I(c[1],C("bandpass",620,.6,v(1.5,h)),1.1),d=v(.2,h),I(c[0],C("bandpass",1900,.8,d),.7),w=v(0,o),I(c[1],C("lowpass",260,.5,w),.9),n=i?.(t,o),a=v(0,o),p=C("bandpass",2600,1.1,a),I(c[0],p)}function z({soft:W=0,type:$="bandpass",f:K,q:ne=.8,to:X=K,v:fe,up:ie=.006,len:te,at:he=0,pan:_e=0}){let le=t.currentTime+he,Xe=t.createBufferSource(),ae=t.createGain(),ve=t.createBiquadFilter();Xe.buffer=c[W],ve.type=$,ve.Q.value=ne,ve.frequency.setValueAtTime(K,le),ve.frequency.exponentialRampToValueAtTime(X,le+te),ae.gain.setValueAtTime(0,le),ae.gain.linearRampToValueAtTime(fe,le+ie),ae.gain.exponentialRampToValueAtTime(4e-4,le+ie+te),Xe.connect(ve),ve.connect(ae),N(ae,_e),Xe.start(le,qs()*4),Xe.stop(le+ie+te+.03)}function N(W,$){if(t.createStereoPanner){let K=t.createStereoPanner();K.pan.value=zb(-.7,Lf(.7,$)),W.connect(K),K.connect(o)}else W.connect(o)}function Q({f:W,to:$,v:K,len:ne,at:X=0,pan:fe=0}){let ie=t.currentTime+X,te=t.createOscillator(),he=t.createGain();te.frequency.setValueAtTime(W,ie),te.frequency.exponentialRampToValueAtTime($,ie+ne),he.gain.setValueAtTime(0,ie),he.gain.linearRampToValueAtTime(K,ie+.008),he.gain.exponentialRampToValueAtTime(4e-4,ie+ne),te.connect(he),N(he,fe),te.start(ie),te.stop(ie+ne+.02)}let H=(W,$,K,ne,X,fe)=>{for(let ie=0;ie<W;ie++)z({f:ls(ne,X),q:2.2,v:K*ls(.35,1),up:.002,len:ls(.012,.035),at:qs()**1.4*$,pan:fe})},J={grass(W,$){Q({f:105,to:52,v:.16*W,len:.09,pan:$}),z({soft:1,type:"lowpass",f:700,to:240,v:.34*W,len:.11,pan:$}),z({f:ls(2100,3e3),to:1500,q:.6,v:.1*W,up:.03,len:.13,at:.02,pan:$})},dry(W,$){J.grass(W*.85,$),H(7,.11,.17*W,2600,5600,$)},water(W,$){z({f:900,to:420,q:.7,v:.34*W,up:.015,len:.24,pan:$}),z({f:3200,to:1800,q:.6,v:.1*W,up:.03,len:.2,pan:$});for(let K=0;K<3;K++){let ne=ls(420,900);Q({f:ne,to:ne*1.7,v:.05*W,len:.07,at:.06+qs()*.18,pan:$})}},ice(W,$){z({soft:1,f:480,to:300,q:1,v:.7*W,up:.03,len:.17,pan:$}),H(16,.24,.36*W,1300,3400,$),z({f:3400,to:5200,q:1.4,v:.07*W,up:.06,len:.26,at:.04,pan:$})}},V={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-D>1500&&++M>2&&(t.close().catch(()=>{}),t=null),t||(B(),E=performance.now(),M=0),t.state==="running"&&(M=0),D=performance.now();let W=performance.now(),$=t.state==="running"&&W-m>800&&t.currentTime===S;W-m>800&&(m=W,S=t.currentTime),$&&t.suspend().catch(()=>{}),($||t.state!=="running")&&t.resume().catch(()=>{}),F(o.gain,kb,.8)},get fresh(){return performance.now()-E<1500},set(W){if(s=W,W)return V.wake();t&&(F(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(W){t&&(W?t.suspend().catch(()=>{}):V.wake())},frame(W,$,K){if(!t||!s||t.state!=="running")return;n?.step(),x+=W;let ne=$.x*.6,X=$.speed,fe=.5+.3*Kr(x*.37)+.2*Kr(x*.83+1.3),ie=.5+.5*Kr(x*.61+2)*Kr(x*.23);if(F(l.gain,$.wind*(.12+.3*fe*fe)),F(u.frequency,210+260*fe),F(f.gain,(K==="winter"?.012:.03)*$.wind*(.25+ie)),F(_.frequency,1700+1500*ie),F(h.gain,$.river*.25,.5),$.river&&(F(d.gain,.13+.07*Kr(x*1.9)*Kr(x*.7)),(g-=W)<0)){g=qs()**2*.5;let le=ls(380,1150);Q({f:le,to:le*ls(1.3,1.9),v:ls(.006,.026),len:ls(.04,.11),pan:ls(-.6,.6)})}let te=$.fire||0;if(F(w.gain,te*(.2+.06*Kr(x*5.3)*Kr(x*1.7)),.25),te>.02&&(y-=W)<0){y=qs()**2*.55+.04;let le=qs()**3,Xe=$.fireX*.6;z({f:ls(1100,3600),q:1.6,v:te*(.1+.4*le),up:.001,len:ls(.012,.04),pan:Xe}),le>.35&&H(4,.12,te*.22,1800,5200,Xe)}let he=$.kind==="ice";F(a.gain,he?Lf(.075,X*.035)+($.spin?.05:0):0,.08),he&&F(p.frequency,1900+620*X,.1);let _e=$.step();T!==K&&(T=K,A=_e),_e!==A&&(A=_e,(he?$.push>.12:X>.2)&&J[$.kind](1.5*(he?.5+.6*Lf(1,$.push):.5+.5*Lf(1,X/2.4)+qs()*.12),ne))}};return V}var Lf,zb,qs,Kr,bR,TR,ls,kb,cv=_n(()=>{({min:Lf,max:zb,random:qs,sin:Kr,exp:bR,PI:TR}=Math),ls=(i,e)=>i+(e-i)*qs(),kb=.95});var xv={};ko(xv,{makeCarol:()=>eT,notes:()=>tT});function jb({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],c=r.split("|").map(pv),l=o.split(" ").map(h=>h.split("+").map(d=>Jb[d])),u=0,f=s?pv(s):[];for(let[h,d]of f)a.push([u,e+h,d,.74]),u+=d;return c.forEach((h,d)=>{let p=u+d*n,_=l[d],A=d===c.length-1,x=0;for(let[g,w]of h)a.push([p+x,e+g,w+(A&&x+w>=n-.5?1:0),x===0?.9:.74]),x+=w;for(let g=0;g<n;g++){let w=_[g]||_[0],y=g===0||_[g]&&_[g]!==_[g-1];A&&g&&!y||a.push(y?[p+g,e-24+w[0],n-g,.46]:[p+g,e-12+w[g%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:c,chords:l,meter:n,list:a.sort((h,d)=>h[0]-d[0]),beats:u+c.length*n+1}}function $b(){let i=[],e=0;for(let[t,n,s]of[[uv,hv,0],[uv,hv,1],[Xb,Kb,1]]){let r=e;t.forEach(([o,a],c)=>{let l=c===t.length-1;i.push([r,Jr+o,a+(l?1:0),c&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let c=e+1+a*3,l=f=>Array.isArray(o[0])?o[f]:o,u=a===n.length-1;i.push([c,Jr-24+l(0)[0],3,.5]),u?i.push([c+.5,Jr-12+7,2,.2],[c+1,Jr-12+12,2,.2]):(i.push([c+1,Jr-12+l(1)[1],2,.24],[c+2,Jr-12+l(2)[2],1.5,.24]),s&&i.push([c+.5,Jr-12+l(0)[2],2,.15],[c+1.5,Jr-12+l(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function eT(i,e){let t=gv(),n=i.createGain();n.gain.value=Qb,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let h=0;h<2;h++){let d=o.getChannelData(h),p=0;for(let _=0;_<r;_++)p+=(wm()*2-1-p)*.35,d[_]=p*mv(1-_/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let c=(h,d,p,_)=>{let A=Wb(d),x=Gb(1,(d-50)/36),g=1.1+1.5*(1-x)+.35*p,w=i.createGain();w.connect(n),w.connect(a);for(let[y,T,E]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-x),.34],[5.42,.05,.09]]){if(A*y>9e3)continue;let m=i.createOscillator(),S=i.createGain();m.frequency.value=A*y,S.gain.setValueAtTime(0,h),S.gain.linearRampToValueAtTime(_*T*.2,h+.004),S.gain.exponentialRampToValueAtTime(8e-5,h+g*E),m.connect(S),S.connect(w),m.start(h),m.stop(h+g*E+.02),y===1&&(m.onended=()=>w.disconnect())}},l=null,u=0,f=0;return{step(){let h=i.currentTime;for(l==null&&(l=h+1.6);;){let{list:d,beats:p,beat:_}=t[u];if(f>=d.length){f=0,l+=p*_+Vb,u=(u+1)%t.length;continue}let[A,x,g,w]=d[f],y=A>p-7?(A-p+7)**2*.012:0,T=l+(A+y)*_;if(T>h+.35)return;f++,T>h-.25&&c(Math.max(h,T)+wm()*.008,x,g,w*(.93+.1*wm()))}}}}var Gb,wm,mv,Vb,Qb,Wb,Jr,uv,Xb,Bi,Yb,qb,Wa,Pc,Av,hv,Kb,Jb,Em,fv,dv,Zb,pv,gv,tT,vv=_n(()=>{({min:Gb,random:wm,pow:mv}=Math),Vb=5,Qb=.9,Wb=i=>440*mv(2,(i-69)/12),Jr=74,uv=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Xb=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Bi=[0,4,7],Yb=[2,5,9],qb=[4,7,11],Wa=[5,9,12],Pc=[7,11,14],Av=[9,12,16],hv=[Bi,Bi,Wa,Bi,Wa,[Bi,Wa,Pc],[Bi,Bi,Pc],Bi],Kb=[Bi,qb,Wa,Bi,Av,[Bi,Wa,Pc],[Bi,Bi,Pc],Bi],Jb={I:Bi,ii:Yb,II:[2,6,9],IV:Wa,V:Pc,vi:Av},Em="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",fv="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",dv="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",Zb=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${dv} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${dv} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${Em} -5:.5 | ${Em} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${Em}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${fv} | ${fv} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],pv=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));gv=()=>[$b(),...Zb.map(jb)];tT=gv});ri();var oc="https://vgkmoxogtehhzrncoaej.supabase.co",ac="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var bp=3e4,tM=6e4,Ta=!!(oc&&ac),xo=null,Tp=()=>{if(xo)return xo;try{xo=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(xo||"")){xo=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",xo)}catch{}}return xo};async function lf(i,e){let t=await fetch(`${oc}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:ac,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var nM=i=>lf("winter_read",{p_path:i}),E0=i=>lf("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:Tp()}),S0=i=>lf("winter_remove",{p_id:i,p_device:Tp()}),Dp=(i=null,e=null)=>lf("winter_admin",{p_pass:i,p_ticket:e,p_device:Tp()});function M0(i,e,t){let n=!0,s=0,r=!1,o="",a=bp,c=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await nM(i),f=JSON.stringify(u);a=f===o?Math.min(tM,a*1.4):bp,n&&f!==o&&(e(u),o=f)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(c,a))}},l=()=>{document.hidden||(a=bp,c())};return document.addEventListener("visibilitychange",l),c(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",l)}}function b0(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}Ef();Pa();var{PI:j0,cos:Sf,exp:$0,hypot:Fa,max:LM,min:Xp,random:pc,sin:Mf,atan2:nx}=Math,ex=i=>nx(Mf(i),Sf(i)),FM=1.7,UM=2.85,NM=220,tx=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function ix({look:i,me:e,hear:t,free:n,guests:s}){let r=_s.find(w=>w[0]===i),o=w=>Fa(...tx(w[1]).map((y,T)=>y-tx(r[1])[T])),a=_s.reduce((w,y)=>o(y)>o(w)?y:w),c="f0000001",l={x:0,z:0,a:0,vx:0,vz:0,f:0,d:void 0},u=null,f=1,h=0,d=0,p=0,_=0,A=(w,y,T)=>{for(let E=0;E<60;E++){let m=pc()*j0*2,S=y+pc()*(T-y),D=[w.x+Mf(m)*S,w.z+Sf(m)*S];if(n([l.x,l.z],D))return D}return null};function x(w){for(let y=0;y<80;y++){let T=pc()*j0*2,E=[w.x+Mf(T)*2.2,w.z+Sf(T)*2.2];if(n([w.x,w.z],E)){[l.x,l.z]=E;break}}!l.x&&!l.z&&(l.x=w.x+1,l.z=w.z)}function g(w){let y=w.x-l.x,T=w.z-l.z,E=Fa(y,T)||1;if(++d%3===0&&E>1.4)for(let m of[1.6,.8,0]){let S=[w.x+y/E*m,w.z+T/E*m];if(n([l.x,l.z],S)){u=S;return}}u=A(w,1.2,3.2)}return{id:c,bump(){h=UM,u=null,f=1.5+pc()*1.5;let w=s.all.find(y=>y.id===c)?.dir??0;l.d=w,l.f=3,l.vx=Mf(w)*1.24,l.vz=Sf(w)*1.24,_=0},tick(){let w=performance.now(),y=Xp(.1,(w-p)/1e3),T=e();if(!p){p=w,x(T);return}p=w;let E=0,m=0;if(h>0){h-=y;let F=$0(-y*3.4);E=l.vx*F,m=l.vz*F,h<=0&&(l.f=0,l.d=void 0)}else{if(!u&&(f-=y)<0&&(g(T),f=1+pc()*2.5),u){let B=u[0]-l.x,z=u[1]-l.z,N=Fa(B,z);if(N<.12)u=null;else{let Q=Xp(FM,.25+N*1.6);E=B/N*Q,m=z/N*Q}}let F=1-$0(-y*6);E=l.vx+(E-l.vx)*F,m=l.vz+(m-l.vz)*F}let S=l.x+E*y,D=l.z+m*y,M=S-T.x,v=D-T.z,C=Fa(M,v);if(C<wi){let F=s.all.find(B=>B.id===c);if(T.f||!F||!s.ready(F)){let B=wi/LM(C,.01);S=T.x+M*B,D=T.z+v*B,u&&Fa(S-l.x,D-l.z)<.3*y&&(u=null)}}!n([l.x,l.z],[S,D])&&n([l.x,l.z],[l.x,l.z])&&(S=l.x,D=l.z,E=m=0,u=null),l.x=S,l.z=D,l.vx=E,l.vz=m;let I=Fa(E,m);h<=0&&I>.1&&(l.a=ex(l.a+ex(nx(E,m)-l.a)*Xp(1,y*7))),w-_>NM&&(_=w,t({id:c,look:a[0],t:w/1e3,x:l.x,z:l.z,a:l.a,vx:I>.05?E:0,vz:I>.05?m:0,f:l.f,d:l.d}))}}}Ef();Pa();var PC=La+1,OM=2,sx=3e4,zM=7e4,kM=6e5,rx=3e5,HM=(i,e)=>e<5?Math.max(220,i*i*25):Math.max(400,i*i*30)*(e>16?3:1),GM=new Set(_s.map(i=>i[0])),Eo=(i,e)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=e,So=(i,e)=>+i.toFixed(e);function ox({look:i,state:e,hear:t,leave:n,clear:s,bumped:r,field:o,nearest:a}){let c=[...crypto.getRandomValues(new Uint8Array(4))].map(V=>V.toString(16).padStart(2,"0")).join(""),l=new Map,u="everyone",f=0,h=null,d=!1,p=0,_=0,A=0,x=0,g=0,w=0,y=0,T=null,E=performance.now(),m=!1,S=!0,D=0,M=!1,v=!1,C=()=>`realtime:winter-walk-${u}-${f}`,I=(V,W,$=C())=>{h?.readyState===1&&h.send(JSON.stringify({topic:$,event:V,payload:W,ref:String(++p),join_ref:"1"}))};function F(V){let W=e();!W||!d||(T=W,y=performance.now(),I("broadcast",{type:"broadcast",event:"p",payload:{i:c,l:i,t:So(y/1e3,2),x:So(W.x,2),z:So(W.z,2),a:So(W.a,2),u:So(W.vx,2),w:So(W.vz,2),f:W.f,...W.f===3&&W.d!=null&&{d:So(W.d,2)},...V}}))}function B(V){if(!V||typeof V!="object"||typeof V.i!="string"||!/^[a-f0-9]{8}$/.test(V.i)||V.i===c)return;if(V.q===1){M&&(v=!0);return}if(V.b===1){l.delete(V.i)&&n(V.i);return}if(!GM.has(V.l)||!Eo(V.t,1e8)||!Eo(V.x,o.x+.5)||!Eo(V.z,o.z+.5)||!Eo(V.a,7)||!Eo(V.u,12)||!Eo(V.w,12)||![0,1,2,3,4,5].includes(V.f)||V.d!==void 0&&!Eo(V.d,3.2))return;let W=performance.now(),$=l.get(V.i);if(!$&&l.size>=La){V.h===1&&c<[...l.keys()].sort()[0]&&W-D>1e3&&(D=W,I("broadcast",{type:"broadcast",event:"p",payload:{i:c,q:1}}));return}if($){if($.room=Math.min(6,$.room+(W-$.at)/180)-1,$.room<0){$.room=0;return}$.at=W}else l.set(V.i,{at:W,room:5});t({id:V.i,look:V.l,t:V.t,x:V.x,z:V.z,a:V.a,vx:V.u,vz:V.w,f:V.f,d:V.d}),V.f===3&&V.o===c&&r(V.i,V.d,V.i<c),V.h===1&&!w&&(w=setTimeout(()=>{w=0,F()},100+Math.random()*500))}function z(){for(let V of l.keys())n(V);l.clear(),s()}function N(V){clearTimeout(A),clearInterval(x),clearTimeout(g),clearTimeout(w),w=0;let W=h;if(h=null,W){if(W.onclose=W.onmessage=W.onerror=W.onopen=null,d&&!V&&W.readyState===1)try{W.send(JSON.stringify({topic:C(),event:"broadcast",payload:{type:"broadcast",event:"p",payload:{i:c,b:1}},ref:String(++p),join_ref:"1"}))}catch{}try{W.close()}catch{}}d=!1,z()}function Q(V){N(!0),!(m||!S)&&(A=setTimeout(H,V??Math.min(rx,2e3*2**_++)*(.7+Math.random()*.6)))}function H(){if(h||m||!S||document.hidden)return;try{h=new WebSocket(`${oc.replace("http","ws")}/realtime/v1/websocket?apikey=${ac}&vsn=1.0.0`)}catch{return Q()}g=setTimeout(Q,12e3);let V=!0;h.onopen=()=>I("phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}}),h.onclose=h.onerror=()=>Q(),h.onmessage=W=>{if(V=!0,typeof W.data!="string"||W.data.length>1e3)return;let $;try{$=JSON.parse(W.data)}catch{return}if($?.topic===C())if($.event==="broadcast")d&&$.payload?.event==="p"&&B($.payload.payload);else if($.event==="phx_reply"&&!d&&$.ref==="1"){if($.payload?.status!=="ok")return Q();clearTimeout(g),d=M=!0,v=!1,F({h:1}),g=setTimeout(()=>{_=0,M=!1,v&&(f+1<OM?(f++,Q(100)):(f=0,Q(rx)))},1800)}else($.event==="phx_error"||$.event==="phx_close")&&Q()},p=0,x=setInterval(()=>{if(!V)return Q();V=!1,I("heartbeat",{},"phoenix")},25e3)}let J=()=>{E=performance.now(),S||(S=!0,H())};for(let V of["pointerdown","keydown"])addEventListener(V,J,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?N():(_=0,H())}),addEventListener("pagehide",()=>N()),addEventListener("pageshow",V=>{V.persisted&&H()}),H(),{id:c,move(V){V!==u&&(N(),u=V,f=0,_=0,H())},bump(V){l.has(V)&&F({o:V})},stop(){m=!0,N()},tick(){if(!d)return;let V=performance.now();for(let[fe,ie]of l)V-ie.at>zM&&(l.delete(fe),n(fe));if(V-E>kM){S=!1,N();return}let W=e();if(!W||!T||!l.size&&V-y<sx)return;let $=Math.hypot(W.vx,W.vz)>.12,K=Math.hypot(T.vx,T.vz)>.12,ne=HM(l.size+1,a?.()??9),X=$&&K&&Math.abs(Math.atan2(W.vx*T.vz-W.vz*T.vx,W.vx*T.vx+W.vz*T.vz))>.5;(V-y>($?ne:sx)||V-y>ne*.45&&($!==K||X||W.f!==T.f))&&F()}}}Pa();var iT=location.origin+location.pathname,Sv="hello",Ks="everyone",Mv=40,Uf=200,Ge=i=>document.getElementById(i),ai=Ge("view"),sT=Ge("lamps"),jr={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},bv=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},Tv={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},zf=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,Uf),yv=0,mi=i=>{let e=Ge("toast");e.textContent=i,e.classList.add("show"),clearTimeout(yv),yv=setTimeout(()=>e.classList.remove("show"),2600)},Dv=i=>Uc.has(i.id)?"익명 (나)":"익명",Cv={lamp:"등불",gift:"선물 상자"},rT=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,Za=i=>{ja();let e=Ge(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},ja=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&ja()}));addEventListener("keydown",i=>{i.key==="Escape"&&(ja(),gr(),Hm())});var Zn=null,Sm=!0,En={id:Ks,name:""},Nf=!1,li=[],Uc=new Set(jr.get("mine",[])),Cm=()=>jr.get("myPath",null),Fm=()=>jr.get("local",[]),Bo=new Map;function kf(){let i=En.id!==Ks;Ge("title").hidden=!i,document.body.classList.toggle("named",i),Ge("name").textContent=i?En.name+"의 겨울 길":"";let e=li.length;Ge("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=Ge("ask"),n=En.id===Ks?Nf:Cm()?.id!==En.id;t.classList.toggle("show",n&&!li.some(s=>Uc.has(s.id))),Ge("askText").textContent=En.id===Ks?"친구가 소원을 남겨 달래요.":(En.name==="친구"?"친구가":En.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function Um(){let i=new Set(li.slice(-Mv).map(e=>e.id));for(let[e,t]of Bo)i.has(e)||(t.remove(),Bo.delete(e));for(let e of li){if(!i.has(e.id)||Bo.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(Cv[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),Rv(e)}),sT.append(t),Bo.set(e.id,t)}kf(),Nm(),Rm()}function Nm(){Zn?.world?.()?.show(li.slice(-Mv))}var Zr=new k;function Rm(){let i=Zn?.world?.();if(!i)return;let e=i.camera,t=ai.clientWidth,n=ai.clientHeight;for(let s of i.wishes){let r=Bo.get(s.id);if(!r)continue;Zr.set(s.x,s.y+.24+s.up,s.z).project(e);let o=Zr.z>1||Math.abs(Zr.x)>1.05||Math.abs(Zr.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(Zr.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));Zr.set(s.x,s.y+.24+s.up,s.z).project(e);let c=`translate(${((Zr.x+1)/2*t).toFixed(1)}px,${((1-Zr.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==c&&(r.style.transform=r.at=c)}}function Rv(i){Ge("cardWho").textContent=Dv(i),Ge("cardText").textContent=i.text,Ge("cardWhen").textContent=bv(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),Of=i,Nc=0,Fv(),Ge("card").classList.add("show"),Zn?.world?.()?.mark(i.id)}var gr=()=>Ge("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||gr()},!0);var Bv,oT=new Promise(i=>{Bv=i}),Mm=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),aT=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function bm(i){i&&(i.shut=!0,await Promise.all([Mm(oT,2500),Mm(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),Mm(aT(12),3e3)]),i.shut=!1),self.lift?.()}var Tm=null,qa=[];function lT(){Tm?.(),Tm=null,li=[];for(let n of Bo.values())n.remove();Bo.clear();let i=n=>{qa=qa.filter(r=>performance.now()-r.since<15e3);let s=[...Fm(),...qa].filter(r=>r.path===En.id);li=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),Um(),Bv()};if(!Ta){i([]);return}Ge("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:En.id,text:zf(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;Tm=M0(En.id,n=>{t=!0,n.name&&(En.name=n.name),i(e(n.wishes))},()=>{t||(i([]),Ge("tally").textContent="불빛을 아직 불러오지 못했어요")})}function Iv(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:Ks;if(Nf=i===Sv,En={id:e,name:""},e!==Ks){let t=Cm()?.id===e?Cm().name:null;En.name=t||"친구"}kf(),lT(),Ya?.move(En.id)}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?Nv(i):Iv(i)});var jn=Ge("wishText");jn.maxLength=Uf;var Om=()=>{Ge("wishCount").textContent=jn.value.length+" / "+Uf,Ge("wishCount").classList.toggle("near",jn.value.length>=Uf-20),Ge("send").setAttribute("aria-disabled",!zf(jn.value))};jn.addEventListener("input",Om);var Xa=window.visualViewport,zm=()=>{if(!Xa||Xa.scale>1.01)return;let i=Ge("write").style;i.setProperty("--top",Xa.offsetTop+"px"),i.setProperty("--tall",Xa.height+"px"),i.setProperty("--full",innerHeight+"px")};Xa?.addEventListener("resize",zm);Xa?.addEventListener("scroll",zm);Ge("leave").addEventListener("click",()=>{gr(),Ge("writeSub").textContent=Ta?En.id===Ks?"이름 없이 남아요.":(En.name==="친구"?"친구의":En.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",Ge("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",Om(),zm(),Za("write"),Ta||mi("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>jn.focus({preventScroll:!0}),300)});Ge("askGo").addEventListener("click",()=>Ge("leave").click());var Pv=()=>{Nf&&(Nf=!1,kf())};Ge("leave").addEventListener("click",Pv);ai.addEventListener("pointerdown",Pv);var Ii=null;function Ja(){let i=zf(jn.value);!i||!Ge("write").classList.contains("show")||(Zn?.world?.()?.take(),Ii={text:i,kind:Math.random()<.5?"lamp":"gift"},ja(),jn.blur(),Ge("hint").classList.add("show"),Ge("bar").style.visibility="hidden")}var cT=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),Bm=!1,Lv=0,km="";jn.addEventListener("keydown",i=>{km=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),Ja()):cT(jn.value.slice(0,jn.selectionEnd))&&(i.isComposing?Bm=!0:setTimeout(Ja)))});jn.addEventListener("compositionend",()=>{Bm&&setTimeout(Ja),Bm=!1});jn.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(Ja))});addEventListener("pointerdown",()=>{Lv=performance.now(),km=""},!0);jn.addEventListener("blur",()=>{performance.now()-Lv>600&&km!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&Ja()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,c=e()*6,l=0;return Array.from({length:r},(u,f)=>(l=e()<.05?1.6+e()*1.8:l*.45,[f/r*100,1.7+.8*Math.sin(f*o+a)+.5*Math.sin(f*o*2.7+c)+e()*1.1+l,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([c,l,u])=>{let f=(l+u*r).toFixed(2)+"px",h=`calc(100% - ${f})`,d=c.toFixed(2)+"%",p=(100-c).toFixed(2)+"%";return[`${d} ${f}`,`${h} ${d}`,`${p} ${h}`,`${f} ${p}`][a]}).join()).join()+")";Ge("paper").style.setProperty("--torn",s(0)),Ge("paper").style.setProperty("--face",s(1))}Ge("send").addEventListener("mousedown",i=>i.preventDefault());Ge("send").addEventListener("click",()=>zf(jn.value)?Ja():jn.focus({preventScroll:!0}));Ge("write").firstElementChild.addEventListener("click",i=>{i.target!==jn&&i.target!==Ge("send")&&jn.focus({preventScroll:!0})});function Hm(){Ii&&Zn?.world?.()?.cancel(),Ii=null,Ge("hint").classList.remove("show"),Ge("bar").style.visibility=""}Ge("unhint").addEventListener("click",Hm);function uT(i){if(!Ii)return;let e=Zn?.world?.();if(!e)return;Ii.at=performance.now(),Ge("hint").classList.remove("show");let t=ai.getBoundingClientRect(),n=new ho;n.setFromCamera(new ye((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Ii.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function hT(){if(!Ii?.at)return;let i=Zn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Ii.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Ii.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Ii.tapped[1]))],r={path:En.id,text:Ii.text,kind:Ii.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};Hm(),fT(r)}async function fT(i){let e=null,t="";if(Ta)try{e=await E0(i)}catch(s){t=Tv[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){Zn?.world?.()?.undo(),Nm(),mi(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};Uc.add(n.id),jr.set("mine",[...Uc].slice(-200)),jn.value="",Om(),e||jr.set("local",[...Fm(),n].slice(-60)),e&&qa.push({...n,since:performance.now()}),n.path===En.id&&!li.some(s=>s.id===n.id)&&(li.push(n),Um()),mi(e?(Cv[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),kf()}var Of=null,Nc=0,Im=!1;function Fv(){Ge("cardDo").hidden=!Im&&(Of.local||Uc.has(Of.id)),Ge("cardDo").textContent=Im?Nc?"정말 지우기":"지우기":Nc?"신고 보내기":"신고"}Ge("cardDo").addEventListener("click",async()=>{let i=Of;if(!i)return;if(!Nc){Nc=1,Fv();return}gr();let e="removed";if(!i.local)try{e=await S0(i.id)}catch(t){mi(Tv[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){mi("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&jr.set("local",Fm().filter(t=>t.id!==i.id)),qa=qa.filter(t=>t.id!==i.id),li=li.filter(t=>t.id!==i.id),Um(),mi("지웠어요")});var Ka=null,Uv=i=>{Im=i,jr.set("admin",i)};jr.get("admin",!1)&&Ta&&Dp().then(i=>Uv(i==="ok")).catch(()=>{});function Nv(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(Ka=e[1]||null,history.replaceState(null,"",location.pathname+location.search),Ge("adminSub").textContent=Ka?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",Ge("adminPass").autocomplete=Ka?"new-password":"current-password",Ge("adminPass").value="",Za("admin"))}Ge("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=Ge("adminPass").value,t=Ge("adminGo");if(e.length<8){mi("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{await Dp(e,Ka)==="ok"?(Uv(!0),Ka=null,Ge("adminPass").value="",Ge("adminPass").blur(),ja(),mi("이제 이 기기에서 소원을 지울 수 있어요")):mi(Ka?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){mi(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var Pm=null,Ar=null,_v=parseFloat(new URLSearchParams(location.search).get("hour")),Dm=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function Gm(i,e=!1){if(i===Ar&&i==null)return;Ar=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;Pm?.holdHour(i,e||t),t&&Zn?.world?.()?.draw(.03),Ov()}function Ov(){let i=new Date,e=Ar??i.getHours()+i.getMinutes()/60;Ge("timeNow").textContent=Ar==null?`실제 시간 ${Dm(e)}`:Dm(e),Ge("timeBar").value=e,Ge("timeBar").setAttribute("aria-valuetext",Dm(e)),Ge("timeBtn").classList.toggle("set",Ar!=null);for(let t of Ge("times").children)t.setAttribute("aria-pressed",String(t.value===""?Ar==null:Ar===+t.value))}Ge("timeBtn").addEventListener("click",()=>{gr(),Za("time"),Ov()});Ge("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&Gm(e.value===""?null:+e.value)});Ge("timeBar").addEventListener("input",i=>Gm(+i.target.value,!0));isFinite(_v)&&Gm(_v,!0);Ge("seeBtn").addEventListener("click",()=>{gr();let i=Ge("seeList");if(i.textContent="",Ge("seeH").textContent=En.id===Ks?"남겨진 소원":En.name+"님의 길에 남겨진 소원",Ge("seeSub").textContent=(li.length?`불빛 ${li.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!li.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(Ge("tally").textContent)?Ge("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...li].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=rT(e.kind),s.textContent=e.text,r.textContent=Dv(e)+" · "+bv(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{ja(),Rv(e)})}Za("see")});var Lm=iT+"#"+Sv,zv="겨울 들판에 소원 하나 남겨 줘";Ge("askBtn").addEventListener("click",async()=>{if(gr(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:zv,url:Lm});return}catch(i){if(i?.name==="AbortError")return}Ge("linkText").value=Lm,Za("share")});Ge("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(zv+`
`+Lm),mi("메시지와 링크를 복사했어요")}catch{let i=Ge("linkText");i.focus(),i.select(),mi("링크를 길게 눌러 복사해 주세요")}});var Fc=null,Lc="";async function dT(){let i=Zn?.world?.();if(!i){mi("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(s=>t.drawImage(s,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(En.id===Ks?"두고 가는 저녁":Ge("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(li.length?`불빛 ${li.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",En.id!==Ks&&t.fillText("두고 가는 저녁",540,1830),Fc=await new Promise(s=>e.toBlob(s,"image/png")),Lc&&URL.revokeObjectURL(Lc),Lc=Fc?URL.createObjectURL(Fc):e.toDataURL("image/png"),Ge("shotImg").src=Lc,Ge("shotSub").textContent="1080 × 1920 크기예요. 미리보기를 길게 눌러도 저장할 수 있어요.",Za("shot")}Ge("shotBtn").addEventListener("click",()=>{gr(),dT().catch(i=>{console.error(i),mi("장면을 담지 못했어요")})});Ge("saveShot").addEventListener("click",async()=>{if(!Fc)return;let i="두고가는저녁_겨울길.png",e=new File([Fc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=Lc,t.download=i,t.click()});var wv="",pT=i=>{let e=i.glass.toFixed(2);e!==wv&&document.documentElement.style.setProperty("--glass",wv=e)},mT=b0(),AT=new URLSearchParams(location.search).get("together")!=="0",Ya=null,Ev=new URLSearchParams(location.search).get("friend")==="1",Ff=null;function gT(i){if(Ev&&i&&!Ff&&(Ff=ix({look:dc()[0],me:i.here,hear:i.guests.hear,free:i.free,guests:i.guests}),i.onBump=Ff.bump),Ev||!AT||Ya||!i||matchMedia("(prefers-reduced-motion: reduce)").matches)return;i.scatter();let e=i.guests;Ya=ox({look:dc()[0],field:i.field,hear:e.hear,leave:e.leave,clear:e.clear,bumped:i.bumped,state:()=>{let t=i.here();return t.vx*=1.2,t.vz*=1.2,t},nearest:()=>e.nearest(i.here())}),i.onBump=t=>Ya.bump(t),Ya.move(En.id)}var xT=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=Ge("leave").getBoundingClientRect(),o=ai.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),c=document.documentElement,l=c.classList.contains("band")?.6:0,u=l?c.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],f=0;for(let h=0;h<64;h+=4){let d=p=>i((a[h+p]*(1-l)+(u[p]||0)*l)*.7+76.5);f+=(.2126*d(0)+.7152*d(1)+.0722*d(2))/16}Ge("leave").classList.toggle("day",f>(Ge("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(av(),ov)),Promise.resolve().then(()=>(cv(),lv)),Promise.resolve().then(()=>(vv(),xv)),Promise.resolve().then(()=>(Ca(),R0))]),s=e(t);Pm=n,Ar!=null&&Pm.holdHour(Ar,!0),Zn=i(ai,{seasons:["winter"],first:"winter",onFrame:(g,w,y,T)=>{Sm=!0,s?.frame(g,w.ear,y),pT(T),mT.frame(T.hour),Ya?.tick(),Ff?.tick(),xT(Zn?.world?.())},onReady:g=>{if(g){ai.remove(),bm();return}ai.classList.add("on"),gT(Zn.world()),Nm(),Rm(),bm(Zn.world())}});let r=Ge("sound");if(!s)r.remove();else{let g=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}g();for(let w of["touchend","pointerup","click","keydown"])addEventListener(w,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),g();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}mi(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&mi(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,c=0,l=null,u=0,f=0,h=()=>Zn.world?.()?.cam,d=(g,w,y=0)=>Zn.look(y-g*.0062,w*.005,1);for(let g of[ai,Ge("lamps")])g.addEventListener("pointerdown",w=>{if(o.set(w.pointerId,[w.clientX,w.clientY]),g===ai)try{ai.setPointerCapture(w.pointerId)}catch{}o.size===1?(a=[w.clientX,w.clientY],c=0,u=performance.now()):(c=2,l=null)});addEventListener("pointermove",g=>{let w=o.get(g.pointerId);if(!w)return;let y=[g.clientX,g.clientY],T=h();if(o.set(g.pointerId,y),!T)return;if(o.size>=2){let[D,M]=[...o.values()],v=(D[0]+M[0])/2,C=(D[1]+M[1])/2,I=Math.max(1,Math.hypot(D[0]-M[0],D[1]-M[1])),F=Math.atan2(M[1]-D[1],M[0]-D[0]);if(!l){l={x:v,y:C,gap:I,lean:F,x0:v,y0:C,gap0:I,spun:0,turning:!1,pinching:!1};return}let B=Math.atan2(Math.sin(F-l.lean),Math.cos(F-l.lean));l.spun+=B,!l.turning&&(Math.hypot(v-l.x0,C-l.y0)>12||Math.abs(l.spun)>.14)?l.turning=!0:l.turning&&d(v-l.x,C-l.y,B),!l.pinching&&Math.abs(Math.log(I/l.gap0))>.09?l.pinching=!0:l.pinching&&T.zoom(I/l.gap,v,C),Object.assign(l,{x:v,y:C,gap:I,lean:F});return}if(c===2)return;let E=!c;if(E&&Math.hypot(y[0]-a[0],y[1]-a[1])<=6)return;c=1;let[m,S]=E?[y[0]-a[0],y[1]-a[1]]:[y[0]-w[0],y[1]-w[1]];g.buttons&2?d(m,S):T.pan(m,S)});let p=g=>{o.has(g.pointerId)&&(f=performance.now(),o.delete(g.pointerId),o.size<2&&(l=null),!o.size&&c&&(c=performance.now()))};addEventListener("pointerup",p),addEventListener("pointercancel",p),ai.addEventListener("contextmenu",g=>g.preventDefault()),ai.addEventListener("wheel",g=>{g.preventDefault(),h()?.zoom(Math.exp(-g.deltaY*(g.ctrlKey?.01:.0015)),g.clientX,g.clientY)},{passive:!1});let _=()=>c>2&&performance.now()-c<400;Ge("lamps").addEventListener("click",g=>{_()&&(g.stopPropagation(),g.preventDefault())},!0),ai.addEventListener("click",g=>{if(_()||f-u>450&&g.pointerType!=="mouse")return;gr();let w=Zn.world?.();w&&(w.drop=Ii?Ii.kind:!1),uT(g),Zn.tap(g)}),ai.addEventListener("keydown",g=>Zn.key(g)),ai.addEventListener("webglcontextlost",()=>{let g=()=>{if(!(document.hidden||self.writing())){clearInterval(w);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},w=setInterval(g,1e3)});let A=matchMedia("(prefers-reduced-motion: reduce)"),x=()=>{requestAnimationFrame(x),!(!Sm&&!A.matches)&&(Sm=!1,Rm(),hT())};requestAnimationFrame(x)}catch(i){console.error(i),ai.remove(),bm()}})();Iv(location.hash.slice(1));Nv(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
