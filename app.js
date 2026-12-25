var Fv=Object.defineProperty;var yn=(i,e)=>()=>(i&&(e=i(i=0)),e);var zo=(i,e)=>{for(var t in e)Fv(i,t,{get:e[t],enumerable:!0})};function Uv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ov(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sg(){let i=wl("canvas");return i.style.display="block",i}function El(...i){let e="THREE."+i.shift();aa?aa("log",e,...i):console.log(e,...i)}function Mg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function At(...i){i=Mg(i);let e="THREE."+i.shift();if(aa)aa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Mg(i);let e="THREE."+i.shift();if(aa)aa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ts(...i){let e=i.join(" ");e in sA||(sA[e]=!0,At(...i))}function bg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function zv(i,e){return(i%e+e)%e}function Wf(i,e,t){return(1-t)*i+t*e}function Xh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function kv(){let i={enabled:!0,workingColorSpace:yl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cr?_l:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yl]:{primaries:e,whitePoint:n,transfer:_l,toXYZ:oA,fromXYZ:aA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ai},outputColorSpaceConfig:{drawingBufferColorSpace:Ai}},[Ai]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:oA,fromXYZ:aA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ai}}}),i}function ir(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function qf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}function $f(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function ad(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ro.fromArray(i,r);let a=s.x*Math.abs(ro.x)+s.y*Math.abs(ro.y)+s.z*Math.abs(ro.z),l=e.dot(ro),c=t.dot(ro),u=n.dot(ro);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function AA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ur()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function $c(i,e,t,n,s,r){$o.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ul.x=r*$o.x-s*$o.y,ul.y=s*$o.x+r*$o.y):ul.copy($o),i.copy(e),i.x+=ul.x,i.y+=ul.y,i.applyMatrix4(Bg)}function i1(i,e,t,n,s,r,o,a){let l;if(e.side===yi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Nr,a),l===null)return null;uu.copy(a),uu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uu);return c<t.near||c>t.far?null:{distance:c,point:uu.clone(),object:i}}function hu(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,iu),i.getVertexAttribute("position",l,su),i.getVertexAttribute("position",c,ru);let u=i1(i,e,t,n,iu,su,ru,SA);if(u){let f=new k;ha.getBarycoord(SA,iu,su,ru,f),s&&(i.getVertexAttribute("uv",a,ou),i.getVertexAttribute("uv",l,au),i.getVertexAttribute("uv",c,lu),u.uv=new ye().addScaledVector(ou,f.x).addScaledVector(au,f.y).addScaledVector(lu,f.z)),r&&(i.getVertexAttribute("uv1",a,ou),i.getVertexAttribute("uv1",l,au),i.getVertexAttribute("uv1",c,lu),u.uv1=new ye().addScaledVector(ou,f.x).addScaledVector(au,f.y).addScaledVector(lu,f.z)),o&&(i.getVertexAttribute("normal",a,_A),i.getVertexAttribute("normal",l,wA),i.getVertexAttribute("normal",c,EA),u.normal=new k().addScaledVector(_A,f.x).addScaledVector(wA,f.y).addScaledVector(EA,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new k,materialIndex:0};ha.getNormal(iu,su,ru,h.normal),u.face=h,u.barycoord=f}return u}function np(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function FA(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function a1(i,e){let t=1-i;return t*t*e}function l1(i,e){return 2*(1-i)*i*e}function c1(i,e){return i*i*e}function gl(i,e,t,n){return a1(i,e)+l1(i,t)+c1(i,n)}function u1(i,e){let t=1-i;return t*t*t*e}function h1(i,e){let t=1-i;return 3*t*t*i*e}function f1(i,e){return 3*(1-i)*i*i*e}function d1(i,e){return i*i*i*e}function xl(i,e,t,n,s){return u1(i,e)+h1(i,t)+f1(i,n)+d1(i,s)}function p1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ig(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=v1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ol(r,o,t,a,l,c,0),o}function Ig(i,e,t,n,s){let r;if(s===R1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=UA(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=UA(o/n|0,i[o],i[o+1],r);return r&&Aa(r,r.next)&&(kl(r),r=r.next),r}function uo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Aa(t,t.next)||Mn(t.prev,t,t.next)===0)){if(kl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ol(i,e,t,n,s,r,o){if(!i)return;!o&&r&&S1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?A1(i,n,s,r):m1(i)){e.push(l.i,i.i,c.i),kl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=g1(uo(i),e),Ol(i,e,t,n,s,r,2)):o===2&&x1(i,e,t,n,s,r):Ol(uo(i),e,t,n,s,r,1);break}}}function m1(i){let e=i.prev,t=i,n=i.next;if(Mn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Al(s,a,r,l,o,c,p.x,p.y)&&Mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function A1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),y=Math.max(a,l,c),m=Math.max(u,f,h),x=Md(d,p,e,t,n),g=Md(y,m,e,t,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=x&&_&&_.z<=g;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Al(a,u,l,f,c,h,M.x,M.y)&&Mn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Al(a,u,l,f,c,h,_.x,_.y)&&Mn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=x;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Al(a,u,l,f,c,h,M.x,M.y)&&Mn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=g;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Al(a,u,l,f,c,h,_.x,_.y)&&Mn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function g1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Aa(n,s)&&Lg(n,t,t.next,s)&&zl(n,s)&&zl(s,n)&&(e.push(n.i,t.i,s.i),kl(t),kl(t.next),t=i=s),t=t.next}while(t!==i);return uo(t)}function x1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T1(o,a)){let l=Fg(o,a);o=uo(o,o.next),l=uo(l,l.next),Ol(o,e,t,n,s,r,0),Ol(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function v1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ig(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(b1(c))}s.sort(y1);for(let r=0;r<s.length;r++)t=_1(s[r],t);return t}function y1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _1(i,e){let t=w1(i,e);if(!t)return e;let n=Fg(t,i);return uo(n,n.next),uo(t,t.next)}function w1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Aa(i,t))return t;do{if(Aa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);zl(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&E1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function E1(i,e){return Mn(i.prev,i,e.prev)<0&&Mn(e.next,i,i.next)<0}function S1(i,e,t,n){let s=i;do s.z===0&&(s.z=Md(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M1(s)}function M1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Md(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function b1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Al(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pg(i,e,t,n,s,r,o,a)}function T1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D1(i,e)&&(zl(i,e)&&zl(e,i)&&C1(i,e)&&(Mn(i.prev,i,e.prev)||Mn(i,e.prev,e))||Aa(i,e)&&Mn(i.prev,i,i.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Aa(i,e){return i.x===e.x&&i.y===e.y}function Lg(i,e,t,n){let s=Au(Mn(i,e,t)),r=Au(Mn(i,e,n)),o=Au(Mn(t,n,i)),a=Au(Mn(t,n,e));return!!(s!==r&&o!==a||s===0&&mu(i,t,e)||r===0&&mu(i,n,e)||o===0&&mu(t,i,n)||a===0&&mu(t,e,n))}function mu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Au(i){return i>0?1:i<0?-1:0}function D1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zl(i,e){return Mn(i.prev,i,i.next)<0?Mn(i,e,i.next)>=0&&Mn(i,i.prev,e)>=0:Mn(i,e,i.prev)<0||Mn(i,i.next,e)<0}function C1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fg(i,e){let t=bd(i.i,i.x,i.y),n=bd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function UA(i,e,t,n){let s=bd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function NA(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function OA(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function I1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function go(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zA(s))s.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zA(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function di(i){let e={};for(let t=0;t<i.length;t++){let n=go(i[t]);for(let s in n)e[s]=n[s]}return e}function zA(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function P1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ip(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}function ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ug(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function U1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function N1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ug(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=U1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function kA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function HA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function YA(i,e){return i.distance-e.distance}function Rd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Rd(r[o],e,t,!0)}}function op(i,e,t,n){let s=X1(n);switch(t){case Kd:return i*e;case wa:return i*e/s.components*s.byteLength;case hh:return i*e/s.components*s.byteLength;case kr:return i*e*2/s.components*s.byteLength;case fh:return i*e*2/s.components*s.byteLength;case Jd:return i*e*3/s.components*s.byteLength;case ss:return i*e*4/s.components*s.byteLength;case dh:return i*e*4/s.components*s.byteLength;case Yl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:case gh:return Math.max(i,16)*Math.max(e,8)/4;case ph:case Ah:return Math.max(i,8)*Math.max(e,8)/2;case xh:case vh:case _h:case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yh:case Zl:case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oh:case zh:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hh:case Gh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jl:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X1(i){switch(i){case si:case Wd:return{byteLength:1,components:1};case _a:case Xd:case zn:return{byteLength:2,components:1};case ch:case uh:return{byteLength:2,components:4};case vs:case lh:case fi:return{byteLength:4,components:1};case Yd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var qA,Id,KA,fo,JA,va,Nr,yi,On,po,ya,Pd,Ld,Fd,ts,mo,ZA,jA,$A,eg,ns,Tn,tg,ng,Or,ar,ig,sg,rg,og,ag,lg,cg,ug,hg,Eu,Su,Mu,ra,bu,Tu,Du,Cu,oh,fg,dg,Ps,Ud,Nd,Od,zd,kd,Hd,Gd,yd,pg,Vd,lr,zr,Wl,Xl,zi,bs,Ru,nn,ah,Qd,ni,mg,is,si,Wd,Xd,_a,lh,vs,fi,zn,ch,uh,Ao,Yd,qd,Kd,Jd,ss,Ds,Ls,wa,hh,kr,fh,dh,Yl,ql,Kl,Jl,ph,mh,Ah,gh,xh,vh,yh,_h,wh,Zl,Eh,Sh,Mh,bh,Th,Dh,Ch,Rh,Bh,Ih,Ph,Lh,Fh,Uh,Nh,Oh,zh,kh,Hh,Gh,jl,Vh,vl,Bu,_u,_d,wd,Ed,Sd,Ag,Qh,gg,cr,Ai,yl,_l,tn,wu,xg,vg,yg,_g,Zd,wg,Eg,jd,$d,ep,Wh,tp,ji,oa,Nv,sA,aa,Tg,Cs,ui,Qf,Iu,ye,$n,k,Xf,rA,vt,Yf,oA,aA,Wt,ko,Pu,Hv,la,Gv,Kf,xi,Ct,Lu,pn,Sl,Fu,ht,Ho,us,Vv,Qv,Er,Vc,Ui,lA,cA,ki,ca,Wv,uA,Go,js,Qc,rl,Xv,Yv,hA,fA,dA,pA,qv,Vo,Jf,Zf,jf,vi,yt,Kv,ua,Rg,hs,io,ct,hi,Ml,bi,fs,$s,ed,er,Qo,Wo,mA,td,nd,id,sd,rd,od,ha,Hi,tr,ds,Wc,Xo,Yo,qo,Sr,Mr,so,ol,Xc,Yc,ro,Jv,Nn,qc,Zv,dn,bl,sr,rr,_t,jv,al,ld,$i,$v,Zi,cd,Ko,Ni,ll,Ss,Kc,Jc,qt,Tl,mi,fa,ud,e1,t1,Oi,n1,Rs,da,Jo,cl,Zo,jo,$o,ul,Bg,Zc,hl,jc,gA,hd,xA,Dl,nr,fd,eu,tu,pa,ps,vA,oo,nu,yA,iu,su,ru,_A,wA,EA,ou,au,lu,dd,cu,SA,uu,Ht,fl,MA,bA,TA,dl,fu,pd,DA,md,Tr,Uu,Dr,CA,s1,Cr,ms,ea,RA,du,BA,r1,pl,ml,Gi,ao,o1,pu,Rr,IA,Nu,Cl,Rl,As,Bl,Il,ii,gs,Gt,xs,Ou,Vi,ma,zu,PA,LA,Ad,gd,xd,es,Pl,ku,Ll,Hu,Fl,Ul,co,Gu,Vu,Nl,Bs,Td,lo,or,B1,Br,Ir,bn,St,Xn,Is,Hl,qh,L1,F1,jt,Qu,Pr,Wu,Xu,Lr,Yu,qu,Ku,Ju,Qi,Fr,Zu,ju,$u,Gl,Ur,eh,th,Ng,nh,ih,vd,GA,VA,sh,xu,vu,Ms,Wi,br,QA,WA,gi,Vl,Dd,Ql,ga,na,ia,xa,rh,sp,O1,rp,z1,k1,H1,G1,V1,Q1,W1,yu,Cd,gn,oT,XA,ho,Bd,ap=yn(()=>{qA=0,Id=1,KA=2,fo=1,JA=2,va=3,Nr=0,yi=1,On=2,po=0,ya=1,Pd=2,Ld=3,Fd=4,ts=5,mo=100,ZA=101,jA=102,$A=103,eg=104,ns=200,Tn=201,tg=202,ng=203,Or=204,ar=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,ug=213,hg=214,Eu=0,Su=1,Mu=2,ra=3,bu=4,Tu=5,Du=6,Cu=7,oh=0,fg=1,dg=2,Ps=0,Ud=1,Nd=2,Od=3,zd=4,kd=5,Hd=6,Gd=7,yd="attached",pg="detached",Vd=300,lr=301,zr=302,Wl=303,Xl=304,zi=1e3,bs=1001,Ru=1002,nn=1003,ah=1004,Qd=1005,ni=1006,mg=1007,is=1008,si=1009,Wd=1010,Xd=1011,_a=1012,lh=1013,vs=1014,fi=1015,zn=1016,ch=1017,uh=1018,Ao=1020,Yd=35902,qd=35899,Kd=1021,Jd=1022,ss=1023,Ds=1026,Ls=1027,wa=1028,hh=1029,kr=1030,fh=1031,dh=1033,Yl=33776,ql=33777,Kl=33778,Jl=33779,ph=35840,mh=35841,Ah=35842,gh=35843,xh=36196,vh=37492,yh=37496,_h=37488,wh=37489,Zl=37490,Eh=37491,Sh=37808,Mh=37809,bh=37810,Th=37811,Dh=37812,Ch=37813,Rh=37814,Bh=37815,Ih=37816,Ph=37817,Lh=37818,Fh=37819,Uh=37820,Nh=37821,Oh=36492,zh=36494,kh=36495,Hh=36283,Gh=36284,jl=36285,Vh=36286,vl=2300,Bu=2301,_u=2302,_d=2303,wd=2400,Ed=2401,Sd=2402,Ag=3200,Qh=0,gg=1,cr="",Ai="srgb",yl="srgb-linear",_l="linear",tn="srgb",wu=7680,xg=519,vg=512,yg=513,_g=514,Zd=515,wg=516,Eg=517,jd=518,$d=519,ep=35044,Wh=35048,tp="300 es",ji=2e3,oa=2001;Nv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nv.Float16Array=Float16Array);sA={},aa=null;Tg={[Eu]:Eu,[Mu]:Du,[bu]:bu,[ra]:Tu,[Su]:Su,[Du]:Mu,[Cu]:Cu,[Tu]:ra},Cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=Math.PI/180,Iu=180/Math.PI;ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*y;m<0&&(h=-h,d=-d,p=-p,y=-y,m=-m);let x=1-a;if(m<.9995){let g=Math.acos(m),M=Math.sin(g);x=Math.sin(x*g)/M,a=Math.sin(a*g)/M,l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+y*a}else{l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+y*a;let g=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=g,c*=g,u*=g,f*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xf.copy(this).projectOnVector(e),this.sub(Xf)}reflect(e){return this.sub(Xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xf=new k,rA=new $n,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],y=s[0],m=s[3],x=s[6],g=s[1],M=s[4],_=s[7],D=s[2],S=s[5],A=s[8];return r[0]=o*y+a*g+l*D,r[3]=o*m+a*M+l*S,r[6]=o*x+a*_+l*A,r[1]=c*y+u*g+f*D,r[4]=c*m+u*M+f*S,r[7]=c*x+u*_+f*A,r[2]=h*y+d*g+p*D,r[5]=h*m+d*M+p*S,r[8]=h*x+d*_+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yf.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yf.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yf=new vt,oA=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),aA=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=kv();Pu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ko===void 0&&(ko=wl("canvas")),ko.width=e.width,ko.height=e.height;let s=ko.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ko}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ir(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ir(t[n]/255)*255):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hv=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qf(s[o].image)):r.push(qf(s[o]))}else r=qf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Gv=0,Kf=new k,xi=class i extends Cs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bs,s=bs,r=ni,o=is,a=ss,l=si,c=i.DEFAULT_ANISOTROPY,u=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=ur(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kf).x}get height(){return this.source.getSize(Kf).y}get depth(){return this.source.getSize(Kf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){At(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case Ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case Ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Vd;xi.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=zt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(d+1)/2,D=(x+1)/2,S=(u+h)/4,A=(f+y)/4,E=(p+m)/4;return M>_&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=E/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=E/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(m-p)/g,this.y=(f-y)/g,this.z=(h-u)/g,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lu=class extends Cs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Lu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sl=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fu=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ho.setFromMatrixColumn(e,0).length(),r=1/Ho.setFromMatrixColumn(e,1).length(),o=1/Ho.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Qv)}lookAt(e,t,n){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Er.crossVectors(n,Ui),Er.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Er.crossVectors(n,Ui)),Er.normalize(),Vc.crossVectors(Ui,Er),s[0]=Er.x,s[4]=Vc.x,s[8]=Ui.x,s[1]=Er.y,s[5]=Vc.y,s[9]=Ui.y,s[2]=Er.z,s[6]=Vc.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],y=n[6],m=n[10],x=n[14],g=n[3],M=n[7],_=n[11],D=n[15],S=s[0],A=s[4],E=s[8],T=s[12],w=s[1],v=s[5],C=s[9],B=s[13],F=s[2],P=s[6],z=s[10],N=s[14],Q=s[3],H=s[7],J=s[11],V=s[15];return r[0]=o*S+a*w+l*F+c*Q,r[4]=o*A+a*v+l*P+c*H,r[8]=o*E+a*C+l*z+c*J,r[12]=o*T+a*B+l*N+c*V,r[1]=u*S+f*w+h*F+d*Q,r[5]=u*A+f*v+h*P+d*H,r[9]=u*E+f*C+h*z+d*J,r[13]=u*T+f*B+h*N+d*V,r[2]=p*S+y*w+m*F+x*Q,r[6]=p*A+y*v+m*P+x*H,r[10]=p*E+y*C+m*z+x*J,r[14]=p*T+y*B+m*N+x*V,r[3]=g*S+M*w+_*F+D*Q,r[7]=g*A+M*v+_*P+D*H,r[11]=g*E+M*C+_*z+D*J,r[15]=g*T+M*B+_*N+D*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],y=e[7],m=e[11],x=e[15],g=l*d-c*h,M=a*d-c*f,_=a*h-l*f,D=o*d-c*u,S=o*h-l*u,A=o*f-a*u;return t*(y*g-m*M+x*_)-n*(p*g-m*D+x*S)+s*(p*M-y*D+x*A)-r*(p*_-y*S+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],y=e[13],m=e[14],x=e[15],g=t*a-n*o,M=t*l-s*o,_=t*c-r*o,D=n*l-s*a,S=n*c-r*a,A=s*c-r*l,E=u*y-f*p,T=u*m-h*p,w=u*x-d*p,v=f*m-h*y,C=f*x-d*y,B=h*x-d*m,F=g*B-M*C+_*v+D*w-S*T+A*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return e[0]=(a*B-l*C+c*v)*P,e[1]=(s*C-n*B-r*v)*P,e[2]=(y*A-m*S+x*D)*P,e[3]=(h*S-f*A-d*D)*P,e[4]=(l*w-o*B-c*T)*P,e[5]=(t*B-s*w+r*T)*P,e[6]=(m*_-p*A-x*M)*P,e[7]=(u*A-h*_+d*M)*P,e[8]=(o*C-a*w+c*E)*P,e[9]=(n*w-t*C-r*E)*P,e[10]=(p*S-y*_+x*g)*P,e[11]=(f*_-u*S-d*g)*P,e[12]=(a*T-o*v-l*E)*P,e[13]=(t*v-n*T+s*E)*P,e[14]=(y*M-p*D-m*g)*P,e[15]=(u*D-f*M+h*g)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,y=o*u,m=o*f,x=a*f,g=l*c,M=l*u,_=l*f,D=n.x,S=n.y,A=n.z;return s[0]=(1-(y+x))*D,s[1]=(d+_)*D,s[2]=(p-M)*D,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(h+x))*S,s[6]=(m+g)*S,s[7]=0,s[8]=(p+M)*A,s[9]=(m-g)*A,s[10]=(1-(h+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ho.set(s[0],s[1],s[2]).length(),a=Ho.set(s[4],s[5],s[6]).length(),l=Ho.set(s[8],s[9],s[10]).length();r<0&&(o=-o),us.copy(this);let c=1/o,u=1/a,f=1/l;return us.elements[0]*=c,us.elements[1]*=c,us.elements[2]*=c,us.elements[4]*=u,us.elements[5]*=u,us.elements[6]*=u,us.elements[8]*=f,us.elements[9]*=f,us.elements[10]*=f,t.setFromRotationMatrix(us),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ji,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===ji)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===oa)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ji,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===ji)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===oa)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ho=new k,us=new ht,Vv=new k(0,0,0),Qv=new k(1,1,1),Er=new k,Vc=new k,Ui=new k,lA=new ht,cA=new $n,ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cA.setFromEuler(this),this.setFromQuaternion(cA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wv=0,uA=new k,Go=new $n,js=new ht,Qc=new k,rl=new k,Xv=new k,Yv=new $n,hA=new k(1,0,0),fA=new k(0,1,0),dA=new k(0,0,1),pA={type:"added"},qv={type:"removed"},Vo={type:"childadded",child:null},Jf={type:"childremoved",child:null},Zf=!0,jf=!0,vi=class i extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ki,n=new $n,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new vt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Zf,this.matrixWorldAutoUpdate=jf,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.multiply(Go),this}rotateOnWorldAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.premultiply(Go),this}rotateX(e){return this.rotateOnAxis(hA,e)}rotateY(e){return this.rotateOnAxis(fA,e)}rotateZ(e){return this.rotateOnAxis(dA,e)}translateOnAxis(e,t){return uA.copy(e).applyQuaternion(this.quaternion),this.position.add(uA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hA,e)}translateY(e){return this.translateOnAxis(fA,e)}translateZ(e){return this.translateOnAxis(dA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(js.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qc.copy(e):Qc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?js.lookAt(rl,Qc,this.up):js.lookAt(Qc,rl,this.up),this.quaternion.setFromRotationMatrix(js),s&&(js.extractRotation(s.matrixWorld),Go.setFromRotationMatrix(js),this.quaternion.premultiply(Go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pA),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qv),Jf.child=e,this.dispatchEvent(Jf),Jf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),js.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),js.multiply(e.parent.matrixWorld)),e.applyMatrix4(js),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pA),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,e,Xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,Yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jf=e}};vi.DEFAULT_UP=new k(0,1,0);yt=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kv={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},io={h:0,s:0,l:0};ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=zv(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$f(o,r,e+1/3),this.g=$f(o,r,e),this.b=$f(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ai){function n(r){r!==void 0&&parseFloat(r)<1&&At("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:At("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);At("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ai){let n=Rg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):At("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ai){return Wt.workingToColorSpace(hi.copy(this),e),Math.round(zt(hi.r*255,0,255))*65536+Math.round(zt(hi.g*255,0,255))*256+Math.round(zt(hi.b*255,0,255))}getHexString(e=Ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(hi.copy(this),t);let n=hi.r,s=hi.g,r=hi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=Ai){Wt.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,s=hi.b;return e!==Ai?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(io),hs.s===0&&(hs.h=io.h),io.s===0&&(io.h=hs.h);let n=Wf(hs.h,io.h,t),s=Wf(hs.s,io.s,t),r=Wf(hs.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new ct;ct.NAMES=Rg;Ml=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bi=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fs=new k,$s=new k,ed=new k,er=new k,Qo=new k,Wo=new k,mA=new k,td=new k,nd=new k,id=new k,sd=new Ct,rd=new Ct,od=new Ct,ha=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fs.subVectors(e,t),s.cross(fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fs.subVectors(s,t),$s.subVectors(n,t),ed.subVectors(e,t);let o=fs.dot(fs),a=fs.dot($s),l=fs.dot(ed),c=$s.dot($s),u=$s.dot(ed),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return sd.setScalar(0),rd.setScalar(0),od.setScalar(0),sd.fromBufferAttribute(e,t),rd.fromBufferAttribute(e,n),od.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sd,r.x),o.addScaledVector(rd,r.y),o.addScaledVector(od,r.z),o}static isFrontFacing(e,t,n,s){return fs.subVectors(n,t),$s.subVectors(e,t),fs.cross($s).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),$s.subVectors(this.a,this.b),fs.cross($s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qo.subVectors(s,n),Wo.subVectors(r,n),td.subVectors(e,n);let l=Qo.dot(td),c=Wo.dot(td);if(l<=0&&c<=0)return t.copy(n);nd.subVectors(e,s);let u=Qo.dot(nd),f=Wo.dot(nd);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Qo,o);id.subVectors(e,r);let d=Qo.dot(id),p=Wo.dot(id);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Wo,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return mA.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(mA,a);let x=1/(m+y+h);return o=y*x,a=h*x,t.copy(n).addScaledVector(Qo,o).addScaledVector(Wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ds):ds.fromBufferAttribute(r,o),ds.applyMatrix4(e.matrixWorld),this.expandByPoint(ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wc.copy(n.boundingBox)),Wc.applyMatrix4(e.matrixWorld),this.union(Wc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ol),Xc.subVectors(this.max,ol),Xo.subVectors(e.a,ol),Yo.subVectors(e.b,ol),qo.subVectors(e.c,ol),!ad(Jv,Xo,Yo,qo,Xc)))return!1;Sr.subVectors(Yo,Xo),Mr.subVectors(qo,Yo),so.subVectors(Xo,qo);let t=[0,-Sr.z,Sr.y,0,-Mr.z,Mr.y,0,-so.z,so.y,Sr.z,0,-Sr.x,Mr.z,0,-Mr.x,so.z,0,-so.x,-Sr.y,Sr.x,0,-Mr.y,Mr.x,0,-so.y,so.x,0];return ad(t,Xo,Yo,qo,Xc)?(Yc.crossVectors(Sr,Mr),t=[Yc.x,Yc.y,Yc.z],ad(t,Xo,Yo,qo,Xc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new k,new k,new k,new k,new k,new k,new k,new k],ds=new k,Wc=new Hi,Xo=new k,Yo=new k,qo=new k,Sr=new k,Mr=new k,so=new k,ol=new k,Xc=new k,Yc=new k,ro=new k,Jv=[1,0,0,0,1,0,0,0,1];Nn=new k,qc=new ye,Zv=0,dn=class extends Cs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ep,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qc.fromBufferAttribute(this,t),qc.applyMatrix3(e),this.setXY(t,qc.x,qc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cg(e,this.array)}},bl=class extends dn{constructor(e,t,n){super(new Uint8Array(e),t,n)}},sr=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_t=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},jv=new Hi,al=new k,ld=new k,$i=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);let t=al.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(al,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(ld)),this.expandByPoint(al.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$v=0,Zi=new ht,cd=new vi,Ko=new k,Ni=new Hi,ll=new Hi,Ss=new k,Kc=new k,Jc=new k,qt=class i extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uv(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,n){return Zi.makeTranslation(e,t,n),this.applyMatrix4(Zi),this}scale(e,t,n){return Zi.makeScale(e,t,n),this.applyMatrix4(Zi),this}lookAt(e){return cd.lookAt(e),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Kc.addVectors(this.boundingBox.min,Ni.min),Jc.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Kc),this.boundingBox.expandByPoint(Jc)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ll.setFromBufferAttribute(a),this.morphTargetsRelative?(Kc.addVectors(Ni.min,ll.min),Jc.addVectors(Ni.max,ll.max),Ni.expandByPoint(Kc),Ni.expandByPoint(Jc)):(Ni.expandByPoint(ll.min),Ni.expandByPoint(ll.max))}Ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ss.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ss));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ss.fromBufferAttribute(a,c),l&&(Ko.fromBufferAttribute(e,c),Ss.add(Ko)),s=Math.max(s,n.distanceToSquared(Ss))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new k,l[T]=new k;let u=new k,f=new k,h=new k,d=new ye,p=new ye,y=new ye,m=new k,x=new k;function g(T,w,v){c[T]=c[w]=c[v]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),y.fromBufferAttribute(r,v),f.sub(u),h.sub(u),p.sub(d),y.sub(d);let C=1/(p.x*y.y-y.x*p.y);isFinite(C)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(C),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(C),a[T].add(m),a[w].add(m),a[v].add(m),l[T].add(x),l[w].add(x),l[v].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,w=M.length;T<w;++T){let v=M[T],C=v.start,B=v.count;for(let F=C,P=Math.min(e.count,C+B);F<P;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new k,D=new k,S=new k,A=new k;function E(T){S.fromBufferAttribute(s,T),A.copy(S);let w=a[T];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(A.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(A,_).normalize()),D.crossVectors(A,w);let C=D.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,w=n.count;T<w;++T)c[T]&&E(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ss.fromBufferAttribute(e,t),Ss.normalize(),e.setXYZ(t,Ss.x,Ss.y,Ss.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new dn(h,u,f)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ep,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=AA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=AA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};mi=new k,fa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix4(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyNormalMatrix(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.transformDirection(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){El("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){El("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cg(e,this.data.array)}},ud=new k,e1=new k,t1=new vt,Oi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ud.subVectors(n,t).cross(e1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ud),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t1.getNormalMatrix(e),s=this.coplanarPoint(ud).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n1=0,Rs=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=ya,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=ar,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wu,this.stencilZFail=wu,this.stencilZPass=wu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){At(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){At(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},da=class extends Rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cl=new k,Zo=new k,jo=new k,$o=new ye,ul=new ye,Bg=new ht,Zc=new k,hl=new k,jc=new k,gA=new ye,hd=new ye,xA=new ye,Dl=class extends vi{constructor(e=new da){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tl(t,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new fa(n,3,0,!1)),Jo.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=Jo,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zo.setFromMatrixScale(this.matrixWorld),Bg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zo.multiplyScalar(-jo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$c(Zc.set(-.5,-.5,0),jo,o,Zo,s,r),$c(hl.set(.5,-.5,0),jo,o,Zo,s,r),$c(jc.set(.5,.5,0),jo,o,Zo,s,r),gA.set(0,0),hd.set(1,0),xA.set(1,1);let a=e.ray.intersectTriangle(Zc,hl,jc,!1,cl);if(a===null&&($c(hl.set(-.5,.5,0),jo,o,Zo,s,r),hd.set(0,1),a=e.ray.intersectTriangle(Zc,jc,hl,!1,cl),a===null))return;let l=e.ray.origin.distanceTo(cl);l<e.near||l>e.far||t.push({distance:l,point:cl.clone(),uv:ha.getInterpolation(cl,Zc,hl,jc,gA,hd,xA,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};nr=new k,fd=new k,eu=new k,tu=new k,pa=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fd.copy(e).add(t).multiplyScalar(.5),eu.copy(t).sub(e).normalize(),tu.copy(this.origin).sub(fd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eu),a=tu.dot(this.direction),l=-tu.dot(eu),c=tu.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fd).addScaledVector(eu,h),d}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);let n=nr.dot(this.direction),s=nr.dot(nr)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,x=n.x-o.x,g=n.y-o.y,M=n.z-o.z,_=Math.abs(l),D=Math.abs(c),S=Math.abs(u),A,E,T,w,v,C,B,F,P,z,N,Q;if(_>=D&&_>=S?(T=l,C=f,P=p,Q=x,l>=0?(A=c,E=u,w=h,v=d,B=y,F=m,z=g,N=M):(A=u,E=c,w=d,v=h,B=m,F=y,z=M,N=g)):D>=S?(T=c,C=h,P=y,Q=g,c>=0?(A=u,E=l,w=d,v=f,B=m,F=p,z=M,N=x):(A=l,E=u,w=f,v=d,B=p,F=m,z=x,N=M)):(T=u,C=d,P=m,Q=M,u>=0?(A=l,E=c,w=f,v=h,B=p,F=y,z=x,N=g):(A=c,E=l,w=h,v=f,B=y,F=p,z=g,N=x)),T===0)return null;let H=A/T,J=E/T,V=1/T,W=w-H*C,$=v-J*C,K=B-H*P,ne=F-J*P,X=z-H*Q,fe=N-J*Q,ie=X*ne-fe*K,te=W*fe-$*X,he=K*$-ne*W;if(s){if(ie<0||te<0||he<0)return null}else if((ie<0||te<0||he<0)&&(ie>0||te>0||he>0))return null;let _e=ie+te+he;if(_e===0)return null;let le=V*(ie*C+te*P+he*Q);return(_e>0?le<0:le>0)?null:this.at(le/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vA=new ht,oo=new pa,nu=new $i,yA=new k,iu=new k,su=new k,ru=new k,_A=new k,wA=new k,EA=new k,ou=new ye,au=new ye,lu=new ye,dd=new Ct,cu=new Ct,SA=new k,uu=new k,Ht=class extends vi{constructor(e=new qt,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){cu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(dd.fromBufferAttribute(o[c],t),a?cu.addScaledVector(dd,f):cu.addScaledVector(dd.sub(n),f))}n.add(cu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(nu.containsPoint(oo.origin)===!1&&(oo.intersectSphere(nu,yA)===null||oo.origin.distanceToSquared(yA)>(e.far-e.near)**2))&&(vA.copy(r).invert(),oo.copy(e.ray).applyMatrix4(vA),!(n.boundingBox!==null&&oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],x=o[m.materialIndex],g=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=g,D=M;_<D;_+=3){let S=a.getX(_),A=a.getX(_+1),E=a.getX(_+2);s=hu(this,x,e,n,c,u,f,S,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,x=y;m<x;m+=3){let g=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=hu(this,o,e,n,c,u,f,g,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],x=o[m.materialIndex],g=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=g,D=M;_<D;_+=3){let S=_,A=_+1,E=_+2;s=hu(this,x,e,n,c,u,f,S,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,x=y;m<x;m+=3){let g=m,M=m+1,_=m+2;s=hu(this,o,e,n,c,u,f,g,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};fl=new Ct,MA=new Ct,bA=new Ct,TA=new Ct,dl=new Ct,fu=new k,pd=new $i,DA=new ht,md=new pa,Tr=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yd,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fu),this.boundingBox.expandByPoint(fu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fu),this.boundingSphere.expandByPoint(fu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pd.copy(this.boundingSphere),pd.applyMatrix4(s),e.ray.intersectsSphere(pd)!==!1&&(DA.copy(s).invert(),md.copy(e.ray).applyMatrix4(DA),!(this.boundingBox!==null&&md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,md)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(dl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,dl),n.x=dl.x,n.y=dl.y,n.z=dl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():At("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;MA.fromBufferAttribute(s.attributes.skinIndex,e),bA.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fl.copy(t),t.set(0,0,0,0)):(fl.set(t.x,t.y,t.z,1),t.set(0,0,0)),fl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bA.getComponent(r);if(o!==0){let a=MA.getComponent(r);TA.copy(fl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(TA,o)}}return t.isVector4&&(t.w=fl.w),t.applyMatrix4(this.bindMatrixInverse)}},Uu=class extends vi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dr=class extends xi{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,u=nn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},CA=new ht,s1=new ht,Cr=class i{constructor(e=[],t=[]){this.uuid=ur(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){At("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:s1;CA.multiplyMatrices(a,t[r]),CA.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dr(t,e,e,ss,fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(At("Skeleton: No bone found with UUID:",r),o=new Uu),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ms=class extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new ht,RA=new ht,du=[],BA=new Hi,r1=new ht,pl=new Ht,ml=new $i,Gi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),BA.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(BA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),ml.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),RA.multiplyMatrices(n,ea),pl.matrixWorld=RA,pl.raycast(e,du);for(let o=0,a=du.length;o<a;o++){let l=du[o];l.instanceId=r,l.object=this,t.push(l)}du.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,wa,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ao=new $i,o1=new ye(.5,.5),pu=new k,Rr=class{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ji,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],y=r[9],m=r[10],x=r[11],g=r[12],M=r[13],_=r[14],D=r[15];if(s[0].setComponents(c-o,d-u,x-p,D-g).normalize(),s[1].setComponents(c+o,d+u,x+p,D+g).normalize(),s[2].setComponents(c+a,d+f,x+y,D+M).normalize(),s[3].setComponents(c-a,d-f,x-y,D-M).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,d-h,x-m,D-_).normalize();else if(s[4].setComponents(c-l,d-h,x-m,D-_).normalize(),t===ji)s[5].setComponents(c+l,d+h,x+m,D+_).normalize();else if(t===oa)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=o1.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pu.x=s.normal.x>0?e.max.x:e.min.x,pu.y=s.normal.y>0?e.max.y:e.min.y,pu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},IA=new ht,Nu=class i{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];IA.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rr),n[s].setFromProjectionMatrix(IA,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Cl=class extends xi{constructor(e=[],t=lr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rl=class extends xi{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},As=class extends xi{constructor(e,t,n=vs,s,r,o,a=nn,l=nn,c,u=Ds,f=1){if(u!==Ds&&u!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bl=class extends As{constructor(e,t=vs,n=lr,s,r,o=nn,a=nn,l,c=Ds){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Il=class extends xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ii=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function p(y,m,x,g,M,_,D,S,A,E,T){let w=_/A,v=D/E,C=_/2,B=D/2,F=S/2,P=A+1,z=E+1,N=0,Q=0,H=new k;for(let J=0;J<z;J++){let V=J*v-B;for(let W=0;W<P;W++){let $=W*w-C;H[y]=$*g,H[m]=V*M,H[x]=F,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[x]=S>0?1:-1,u.push(H.x,H.y,H.z),f.push(W/A),f.push(1-J/E),N+=1}}for(let J=0;J<E;J++)for(let V=0;V<A;V++){let W=h+V+P*J,$=h+V+P*(J+1),K=h+(V+1)+P*(J+1),ne=h+(V+1)+P*J;l.push(W,$,ne),l.push($,K,ne),Q+=6}a.addGroup(d,Q,T),d+=Q,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gs=class i extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+r,y=s+1,m=new k,x=new k;for(let g=0;g<=p;g++){let M=0,_=0,D=0,S=0;if(g<=n){let T=g/n,w=T*Math.PI/2;_=-u-e*Math.cos(w),D=e*Math.sin(w),S=-e*Math.cos(w),M=T*f}else if(g<=n+r){let T=(g-n)/r;_=-u+T*t,D=e,S=0,M=f+T*h}else{let T=(g-n-r)/n,w=T*Math.PI/2;_=u+e*Math.sin(w),D=e*Math.cos(w),S=e*Math.sin(w),M=f+h+T*f}let A=Math.max(0,Math.min(1,M/d)),E=0;g===0?E=-.5/s:g===p&&(E=.5/s);for(let T=0;T<=s;T++){let w=T/s,v=w*Math.PI*2,C=Math.sin(v),B=Math.cos(v);x.x=-D*B,x.y=_,x.z=D*C,a.push(x.x,x.y,x.z),m.set(-D*B,S,D*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+E,A)}if(g>0){let T=(g-1)*y;for(let w=0;w<s;w++){let v=T+w,C=T+w+1,B=g*y+w,F=g*y+w+1;o.push(v,C,B),o.push(C,F,B)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gt=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,y=[],m=n/2,x=0;g(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(){let _=new k,D=new k,S=0,A=(t-e)/n;for(let E=0;E<=r;E++){let T=[],w=E/r,v=w*(t-e)+e;for(let C=0;C<=s;C++){let B=C/s,F=B*l+a,P=Math.sin(F),z=Math.cos(F);D.x=v*P,D.y=-w*n+m,D.z=v*z,f.push(D.x,D.y,D.z),_.set(P,A,z).normalize(),h.push(_.x,_.y,_.z),d.push(B,1-w),T.push(p++)}y.push(T)}for(let E=0;E<s;E++)for(let T=0;T<r;T++){let w=y[T][E],v=y[T+1][E],C=y[T+1][E+1],B=y[T][E+1];(e>0||T!==0)&&(u.push(w,v,B),S+=3),(t>0||T!==r-1)&&(u.push(v,C,B),S+=3)}c.addGroup(x,S,0),x+=S}function M(_){let D=p,S=new ye,A=new k,E=0,T=_===!0?e:t,w=_===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*w,0),h.push(0,w,0),d.push(.5,.5),p++;let v=p;for(let C=0;C<=s;C++){let F=C/s*l+a,P=Math.cos(F),z=Math.sin(F);A.x=T*z,A.y=m*w,A.z=T*P,f.push(A.x,A.y,A.z),h.push(0,w,0),S.x=P*.5+.5,S.y=z*.5*w+.5,d.push(S.x,S.y),p++}for(let C=0;C<s;C++){let B=D+C,F=v+C;_===!0?u.push(F,F+1,B):u.push(F+1,F,B),E+=3}c.addGroup(x,E,_===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ou=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let M=new k,_=new k,D=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],_),d(t[S+2],D),l(M,_,D,g)}function l(g,M,_,D){let S=D+1,A=[];for(let E=0;E<=S;E++){A[E]=[];let T=g.clone().lerp(_,E/S),w=M.clone().lerp(_,E/S),v=S-E;for(let C=0;C<=v;C++)C===0&&E===S?A[E][C]=T:A[E][C]=T.clone().lerp(w,C/v)}for(let E=0;E<S;E++)for(let T=0;T<2*(S-E)-1;T++){let w=Math.floor(T/2);T%2===0?(h(A[E][w+1]),h(A[E+1][w]),h(A[E][w])):(h(A[E][w+1]),h(A[E+1][w+1]),h(A[E+1][w]))}}function c(g){let M=new k;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(g),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let g=new k;for(let M=0;M<r.length;M+=3){g.x=r[M+0],g.y=r[M+1],g.z=r[M+2];let _=m(g)/2/Math.PI+.5,D=x(g)/Math.PI+.5;o.push(_,1-D)}p(),f()}function f(){for(let g=0;g<o.length;g+=6){let M=o[g+0],_=o[g+2],D=o[g+4],S=Math.max(M,_,D),A=Math.min(M,_,D);S>.9&&A<.1&&(M<.2&&(o[g+0]+=1),_<.2&&(o[g+2]+=1),D<.2&&(o[g+4]+=1))}}function h(g){r.push(g.x,g.y,g.z)}function d(g,M){let _=g*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let g=new k,M=new k,_=new k,D=new k,S=new ye,A=new ye,E=new ye;for(let T=0,w=0;T<r.length;T+=9,w+=6){g.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),S.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),D.copy(g).add(M).add(_).divideScalar(3);let v=m(D);y(S,w+0,g,v),y(A,w+2,M,v),y(E,w+4,_,v)}}function y(g,M,_,D){D<0&&g.x===1&&(o[M]=g.x-1),_.x===0&&_.z===0&&(o[M]=D/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function x(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new ht;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Vi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zu=class extends ma{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};PA=new k,LA=new k,Ad=new np,gd=new np,xd=new np,es=class extends Vi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(LA.subVectors(s[0],s[1]).add(s[0]),c=LA);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(PA.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=PA),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Ad.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,y,m),gd.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,y,m),xd.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),gd.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),xd.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Ad.calc(l),gd.calc(l),xd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Pl=class extends Vi{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xl(e,s.x,r.x,o.x,a.x),xl(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ku=class extends Vi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xl(e,s.x,r.x,o.x,a.x),xl(e,s.y,r.y,o.y,a.y),xl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Vi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hu=class extends Vi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Vi{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gl(e,s.x,r.x,o.x),gl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Vi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gl(e,s.x,r.x,o.x),gl(e,s.y,r.y,o.y),gl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(FA(a,l.x,c.x,u.x,f.x),FA(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Gu=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:es,CubicBezierCurve:Pl,CubicBezierCurve3:ku,EllipseCurve:ma,LineCurve:Ll,LineCurve3:Hu,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Ul,SplineCurve:co}),Vu=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Gu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Nl=class extends Vu{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ll(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fl(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Pl(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ma(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class extends Nl{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Nl().fromJSON(s))}return this}};Td=class{static triangulate(e,t,n=2){return p1(e,t,n)}},lo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];NA(e),OA(n,e);let o=e.length;t.forEach(NA);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,OA(n,t[l]);let a=Td.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};or=class i extends qt{constructor(e=new Bs([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:B1,M,_=!1,D,S,A,E;if(x){M=x.getSpacedPoints(u),_=!0,h=!1;let ae=x.isCatmullRomCurve3?x.closed:!1;D=x.computeFrenetFrames(u,ae),S=new k,A=new k,E=new k}h||(m=0,d=0,p=0,y=0);let T=a.extractPoints(c),w=T.shape,v=T.holes;!lo.isClockWise(w)&&(w=w.reverse());for(let ae=0,ve=v.length;ae<ve;ae++){let we=v[ae];lo.isClockWise(we)&&(v[ae]=we.reverse())}function B(ae){let we=10000000000000001e-36,Fe=ae[0];for(let be=1;be<=ae.length;be++){let ke=be%ae.length,Ye=ae[ke],st=Ye.x-Fe.x,ot=Ye.y-Fe.y,Mt=st*st+ot*ot,Y=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Fe.x),Math.abs(Fe.y)),an=we*Y*Y;if(Mt<=an){ae.splice(ke,1),be--;continue}Fe=Ye}}B(w),v.forEach(B);let F=v.length,P=w;for(let ae=0;ae<F;ae++){let ve=v[ae];w=w.concat(ve)}function z(ae,ve,we){return ve||mt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ve,we)}let N=w.length;function Q(ae,ve,we){let Fe,be,ke,Ye=ae.x-ve.x,st=ae.y-ve.y,ot=we.x-ae.x,Mt=we.y-ae.y,Y=Ye*Ye+st*st,an=Ye*Mt-st*ot;if(Math.abs(an)>Number.EPSILON){let wt=Math.sqrt(Y),rn=Math.sqrt(ot*ot+Mt*Mt),Re=ve.x-st/wt,bt=ve.y+Ye/wt,Ke=we.x-Mt/rn,xt=we.y+ot/rn,O=((Ke-Re)*Mt-(xt-bt)*ot)/(Ye*Mt-st*ot);Fe=Re+Ye*O-ae.x,be=bt+st*O-ae.y;let R=Fe*Fe+be*be;if(R<=2)return new ye(Fe,be);ke=Math.sqrt(R/2)}else{let wt=!1;Ye>Number.EPSILON?ot>Number.EPSILON&&(wt=!0):Ye<-Number.EPSILON?ot<-Number.EPSILON&&(wt=!0):Math.sign(st)===Math.sign(Mt)&&(wt=!0),wt?(Fe=-st,be=Ye,ke=Math.sqrt(Y)):(Fe=Ye,be=st,ke=Math.sqrt(Y/2))}return new ye(Fe/ke,be/ke)}let H=[];for(let ae=0,ve=P.length,we=ve-1,Fe=ae+1;ae<ve;ae++,we++,Fe++)we===ve&&(we=0),Fe===ve&&(Fe=0),H[ae]=Q(P[ae],P[we],P[Fe]);let J=[],V,W=H.concat();for(let ae=0,ve=F;ae<ve;ae++){let we=v[ae];V=[];for(let Fe=0,be=we.length,ke=be-1,Ye=Fe+1;Fe<be;Fe++,ke++,Ye++)ke===be&&(ke=0),Ye===be&&(Ye=0),V[Fe]=Q(we[Fe],we[ke],we[Ye]);J.push(V),W=W.concat(V)}let $;if(m===0)$=lo.triangulateShape(P,v);else{let ae=[],ve=[];for(let we=0;we<m;we++){let Fe=we/m,be=d*Math.cos(Fe*Math.PI/2),ke=p*Math.sin(Fe*Math.PI/2)+y;for(let Ye=0,st=P.length;Ye<st;Ye++){let ot=z(P[Ye],H[Ye],ke);te(ot.x,ot.y,-be),Fe===0&&ae.push(ot)}for(let Ye=0,st=F;Ye<st;Ye++){let ot=v[Ye];V=J[Ye];let Mt=[];for(let Y=0,an=ot.length;Y<an;Y++){let wt=z(ot[Y],V[Y],ke);te(wt.x,wt.y,-be),Fe===0&&Mt.push(wt)}Fe===0&&ve.push(Mt)}}$=lo.triangulateShape(ae,ve)}let K=$.length,ne=p+y;for(let ae=0;ae<N;ae++){let ve=h?z(w[ae],W[ae],ne):w[ae];_?(A.copy(D.normals[0]).multiplyScalar(ve.x),S.copy(D.binormals[0]).multiplyScalar(ve.y),E.copy(M[0]).add(A).add(S),te(E.x,E.y,E.z)):te(ve.x,ve.y,0)}for(let ae=1;ae<=u;ae++)for(let ve=0;ve<N;ve++){let we=h?z(w[ve],W[ve],ne):w[ve];_?(A.copy(D.normals[ae]).multiplyScalar(we.x),S.copy(D.binormals[ae]).multiplyScalar(we.y),E.copy(M[ae]).add(A).add(S),te(E.x,E.y,E.z)):te(we.x,we.y,f/u*ae)}for(let ae=m-1;ae>=0;ae--){let ve=ae/m,we=d*Math.cos(ve*Math.PI/2),Fe=p*Math.sin(ve*Math.PI/2)+y;for(let be=0,ke=P.length;be<ke;be++){let Ye=z(P[be],H[be],Fe);te(Ye.x,Ye.y,f+we)}for(let be=0,ke=v.length;be<ke;be++){let Ye=v[be];V=J[be];for(let st=0,ot=Ye.length;st<ot;st++){let Mt=z(Ye[st],V[st],Fe);_?te(Mt.x,Mt.y+M[u-1].y,M[u-1].x+we):te(Mt.x,Mt.y,f+we)}}}X(),fe();function X(){let ae=s.length/3;if(h){let ve=0,we=N*ve;for(let Fe=0;Fe<K;Fe++){let be=$[Fe];he(be[2]+we,be[1]+we,be[0]+we)}ve=u+m*2,we=N*ve;for(let Fe=0;Fe<K;Fe++){let be=$[Fe];he(be[0]+we,be[1]+we,be[2]+we)}}else{for(let ve=0;ve<K;ve++){let we=$[ve];he(we[2],we[1],we[0])}for(let ve=0;ve<K;ve++){let we=$[ve];he(we[0]+N*u,we[1]+N*u,we[2]+N*u)}}n.addGroup(ae,s.length/3-ae,0)}function fe(){let ae=s.length/3,ve=0;ie(P,ve),ve+=P.length;for(let we=0,Fe=v.length;we<Fe;we++){let be=v[we];ie(be,ve),ve+=be.length}n.addGroup(ae,s.length/3-ae,1)}function ie(ae,ve){let we=ae.length;for(;--we>=0;){let Fe=we,be=we-1;be<0&&(be=ae.length-1);for(let ke=0,Ye=u+m*2;ke<Ye;ke++){let st=N*ke,ot=N*(ke+1),Mt=ve+Fe+st,Y=ve+be+st,an=ve+be+ot,wt=ve+Fe+ot;_e(Mt,Y,an,wt)}}}function te(ae,ve,we){l.push(ae),l.push(ve),l.push(we)}function he(ae,ve,we){le(ae),le(ve),le(we);let Fe=s.length/3,be=g.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);Xe(be[0]),Xe(be[1]),Xe(be[2])}function _e(ae,ve,we,Fe){le(ae),le(ve),le(Fe),le(ve),le(we),le(Fe);let be=s.length/3,ke=g.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);Xe(ke[0]),Xe(ke[1]),Xe(ke[3]),Xe(ke[1]),Xe(ke[2]),Xe(ke[3])}function le(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Xe(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gu[s.type]().fromJSON(s)),new i(n,e.options)}},B1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ye(r,o),new ye(a,l),new ye(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-f),new ye(h,1-p),new ye(y,1-x)]:[new ye(a,1-l),new ye(u,1-f),new ye(d,1-p),new ye(m,1-x)]}};Br=class i extends Ou{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ir=class i extends qt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new k,h=new ye,d=new k,p=new k,y=new k,m=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-m,d.z=x*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(p)}for(let g=0;g<=t;g++){let M=n+g*u*s,_=Math.sin(M),D=Math.cos(M);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*_,f.y=e[S].y,f.z=e[S].x*D,o.push(f.x,f.y,f.z),h.x=g/t,h.y=S/(e.length-1),a.push(h.x,h.y);let A=l[3*S+0]*_,E=l[3*S+1],T=l[3*S+0]*D;c.push(A,E,T)}}for(let g=0;g<t;g++)for(let M=0;M<e.length-1;M++){let _=M+g*e.length,D=_,S=_+e.length,A=_+e.length+1,E=_+1;r.push(D,S,E),r.push(A,E,S)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},bn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],y=[],m=[];for(let x=0;x<u;x++){let g=x*h-o;for(let M=0;M<c;M++){let _=M*f-r;p.push(_,-g,0),y.push(0,0,1),m.push(M/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let g=0;g<a;g++){let M=g+c*x,_=g+c*(x+1),D=g+1+c*(x+1),S=g+1+c*x;d.push(M,_,S),d.push(_,D,S)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},St=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new k,h=new k,d=[],p=[],y=[],m=[];for(let x=0;x<=n;x++){let g=[],M=x/n,_=o+M*a,D=e*Math.cos(_),S=Math.sqrt(e*e-D*D),A=0;x===0&&o===0?A=.5/t:x===n&&l===Math.PI&&(A=-.5/t);for(let E=0;E<=t;E++){let T=E/t,w=s+T*r;f.x=-S*Math.cos(w),f.y=D,f.z=S*Math.sin(w),p.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(T+A,1-M),g.push(c++)}u.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let M=u[x][g+1],_=u[x][g],D=u[x+1][g],S=u[x+1][g+1];(x!==0||o>0)&&d.push(M,_,S),(x!==n-1||l<Math.PI)&&d.push(_,D,S)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new k,d=new k,p=new k;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let x=0;x<=s;x++){let g=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,g=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(x,g,_),l.push(g,M,_)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Is=class i extends qt{constructor(e=new Ul(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new ye,u=new k,f=[],h=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),g(),x()}function m(M){u=e.getPointAt(M/t,u);let _=o.normals[M],D=o.binormals[M];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,E=Math.sin(A),T=-Math.cos(A);l.x=T*_.x+E*D.x,l.y=T*_.y+E*D.y,l.z=T*_.z+E*D.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let D=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),A=(s+1)*M+_,E=(s+1)*(M-1)+_;p.push(D,S,E),p.push(S,A,E)}}function g(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Gu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Hl=class extends Rs{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ct(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};qh={clone:go,merge:di},L1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=P1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qu=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pr=class extends Rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wu=class extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xu=class extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Lr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yu=class extends Lr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wd,endingEnd:wd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ed:r=e,a=2*t-n;break;case Sd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ed:o=e,l=2*n-t;break;case Sd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,x=-h*m+2*h*y-h*p,g=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*y+.5*p,_=d*m-d*y;for(let D=0;D!==a;++D)r[D]=x*o[u+D]+g*o[c+D]+M*o[l+D]+_*o[f+D];return r}},qu=class extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Ku=class extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ju=class extends Lr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],x=d*h+p*2,g=f[x],M=f[x+1],_=e*h+p*2,D=u[_],S=u[_+1],A=N1(n,t,g,D,s);r[p]=Ug(A,y,M,S,m)}return r}};Qi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gu(e.settings)&&(n.settings={inTangents:ta(e.settings.inTangents,Array),outTangents:ta(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ju(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vl:t=this.InterpolantFactoryMethodDiscrete;break;case Bu:t=this.InterpolantFactoryMethodLinear;break;case _u:t=this.InterpolantFactoryMethodSmooth;break;case _d:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return At("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vl;case this.InterpolantFactoryMethodLinear:return Bu;case this.InterpolantFactoryMethodSmooth:return _u;case this.InterpolantFactoryMethodBezier:return _d}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;gu(this.settings)&&(kA(this.settings.inTangents,e),kA(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gu(this.settings)&&(HA(this.settings.inTangents,e),HA(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){mt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ov(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_u,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[h+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=Bu;Fr=class extends Qi{constructor(e,t,n){super(e,t,n)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=vl;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;Zu=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}};Zu.prototype.ValueTypeName="color";ju=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}};ju.prototype.ValueTypeName="number";$u=class extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)$n.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;Ur=class extends Qi{constructor(e,t,n){super(e,t,n)}};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=vl;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;eh=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}};eh.prototype.ValueTypeName="vector";th=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ng=new th,nh=class{constructor(e){this.manager=e!==void 0?e:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";ih=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vd=new ht,GA=new k,VA=new k,sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;GA.setFromMatrixPosition(e.matrixWorld),t.position.copy(GA),VA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(VA),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xu=new k,vu=new $n,Ms=new k,Wi=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xu,vu,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,vu,Ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xu,vu,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,vu,Ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},br=new k,QA=new ye,WA=new ye,gi=class extends Wi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Iu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Iu*2*Math.atan(Math.tan(Qf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,QA,WA),t.subVectors(WA,QA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vl=class extends Wi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dd=class extends sh{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ql=class extends ih{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new Dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ga=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},na=-90,ia=1,xa=class extends vi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(na,ia,e,t);s.layers=this.layers,this.add(s);let r=new gi(na,ia,e,t);r.layers=this.layers,this.add(r);let o=new gi(na,ia,e,t);o.layers=this.layers,this.add(o);let a=new gi(na,ia,e,t);a.layers=this.layers,this.add(a);let l=new gi(na,ia,e,t);l.layers=this.layers,this.add(l);let c=new gi(na,ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rh=class extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sp="\\[\\]\\.:\\/",O1=new RegExp("["+sp+"]","g"),rp="[^"+sp+"]",z1="[^"+sp.replace("\\.","")+"]",k1=/((?:WC+[\/:])*)/.source.replace("WC",rp),H1=/(WCOD+)?/.source.replace("WCOD",z1),G1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rp),V1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rp),Q1=new RegExp("^"+k1+H1+G1+V1+"$"),W1=["material","materials","bones","map"],yu=["__proto__","constructor","prototype"],Cd=class{constructor(e,t,n){let s=n||gn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O1,"")}static parseTrackName(e){let t=Q1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){At("PropertyBinding: No target node found for track: "+this.path+".");return}if(yu.includes(n)||yu.includes(t.objectIndex)||yu.includes(s)||yu.includes(r)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Cd;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];oT=new Float32Array(1),XA=new ht,ho=class{constructor(e,t,n=0,s=1/0){this.ray=new pa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return XA.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(XA),this}intersectObject(e,t=!0,n=[]){return Rd(e,this,n,t),n.sort(YA),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Rd(e[s],this,n,t);return n.sort(YA),n}};Bd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function r0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function j1(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let y=h[d],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function jh(i,e,t){return new tc(i,{minFilter:is,generateMipmaps:e,type:zn,colorSpace:yl,depthBuffer:t})}function Sa(i,e,t){return new jt({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:yi,blending:po,depthTest:!1,depthWrite:!1})}function Og(i){return Sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zg(i){return Sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Lw(){return Sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Uw(i,e,t,n,s,r){let o=new ct(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function y(D){let S=D.isScene===!0?D.background:null;if(S&&S.isTexture){let A=S.mapping;(A===lr||A===zr||A===Wl||A===Xl)&&D.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(D):S=e.get(S)}return S}function m(D){let S=D.background,A=d.get(D);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},d.set(D,A));let E=D.backgroundBlurriness;if(A.texture!==S||A.version!==S.pmremVersion||A.blurriness!==E){let T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new up(i)),A.renderTarget=p.fromTexture(S,E,A.renderTarget),A.texture!==S&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),S.addEventListener("dispose",A.onTextureDispose),A.texture=S),A.version=S.pmremVersion,A.blurriness=E}return A.renderTarget.texture}function x(D){let S=!1,A=y(D);A===null?M(o,a):A&&A.isColor&&(M(A,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(D,S){let A=y(S);A&&A.isCubeTexture?(c===void 0&&(c=new Ht(new ii(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:go(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fw.makeRotationFromEuler(S.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o0),c.material.toneMapped=Wt.getTransfer(A.colorSpace)!==tn,(u!==A||f!==A.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ht(new bn(2,2),new jt({name:"BackgroundMaterial",uniforms:go(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(A.colorSpace)!==tn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function M(D,S){D.getRGB(Kh,ip(i)),t.buffers.color.setClear(Kh.r,Kh.g,Kh.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,S=1){o.set(D),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,M(o,a)},render:x,addToRenderList:g,dispose:_}}function Nw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(v,C,B,F,P){let z=!1,N=f(v,F,B,C);r!==N&&(r=N,c(r.object)),z=d(v,F,B,P),z&&p(v,F,B,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(v,C,B,F),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,C,B,F){let P=F.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let N=v.isInstancedMesh===!0?v.id:0,Q=z[N];Q===void 0&&(Q={},z[N]=Q);let H=Q[B.id];H===void 0&&(H={},Q[B.id]=H);let J=H[P];return J===void 0&&(J=h(l()),H[P]=J),J}function h(v){let C=[],B=[],F=[];for(let P=0;P<t;P++)C[P]=0,B[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:F,object:v,attributes:{},index:null}}function d(v,C,B,F){let P=r.attributes,z=C.attributes,N=0,Q=B.getAttributes();for(let H in Q)if(Q[H].location>=0){let V=P[H],W=z[H];if(W===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function p(v,C,B,F){let P={},z=C.attributes,N=0,Q=B.getAttributes();for(let H in Q)if(Q[H].location>=0){let V=z[H];V===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),P[H]=W,N++}r.attributes=P,r.attributesNum=N,r.index=F}function y(){let v=r.newAttributes;for(let C=0,B=v.length;C<B;C++)v[C]=0}function m(v){x(v,0)}function x(v,C){let B=r.newAttributes,F=r.enabledAttributes,P=r.attributeDivisors;B[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),P[v]!==C&&(i.vertexAttribDivisor(v,C),P[v]=C)}function g(){let v=r.newAttributes,C=r.enabledAttributes;for(let B=0,F=C.length;B<F;B++)C[B]!==v[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function M(v,C,B,F,P,z,N){N===!0?i.vertexAttribIPointer(v,C,B,P,z):i.vertexAttribPointer(v,C,B,F,P,z)}function _(v,C,B,F){y();let P=F.attributes,z=B.getAttributes(),N=C.defaultAttributeValues;for(let Q in z){let H=z[Q];if(H.location>=0){let J=P[Q];if(J===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let V=J.normalized,W=J.itemSize,$=e.get(J);if($===void 0)continue;let K=$.buffer,ne=$.type,X=$.bytesPerElement,fe=ne===i.INT||ne===i.UNSIGNED_INT||J.gpuType===lh;if(J.isInterleavedBufferAttribute){let ie=J.data,te=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,he=J.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)x(H.location+_e,ie.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let _e=0;_e<H.locationSize;_e++)m(H.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<H.locationSize;_e++)M(H.location+_e,W/H.locationSize,ne,V,te*X,(he+W/H.locationSize*_e)*X,fe)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)x(H.location+ie,J.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ie=0;ie<H.locationSize;ie++)M(H.location+ie,W/H.locationSize,ne,V,W*X,W/H.locationSize*ie*X,fe)}}else if(N!==void 0){let V=N[Q];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(H.location,V);break;case 3:i.vertexAttrib3fv(H.location,V);break;case 4:i.vertexAttrib4fv(H.location,V);break;default:i.vertexAttrib1fv(H.location,V)}}}}g()}function D(){T();for(let v in n){let C=n[v];for(let B in C){let F=C[B];for(let P in F){let z=F[P];for(let N in z)u(z[N].object),delete z[N];delete F[P]}}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let B in C){let F=C[B];for(let P in F){let z=F[P];for(let N in z)u(z[N].object),delete z[N];delete F[P]}}delete n[v.id]}function A(v){for(let C in n){let B=n[C];for(let F in B){let P=B[F];if(P[v.id]===void 0)continue;let z=P[v.id];for(let N in z)u(z[N].object),delete z[N];delete P[v.id]}}}function E(v){for(let C in n){let B=n[C],F=v.isInstancedMesh===!0?v.id:0,P=B[F];if(P!==void 0){for(let z in P){let N=P[z];for(let Q in N)u(N[Q].object),delete N[Q];delete P[z]}delete B[F],Object.keys(B).length===0&&delete n[C]}}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:g}}function Ow(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ss&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==si&&A!==fi&&!E&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(At("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:_,maxSamples:D,samples:S}}function kw(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Oi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let g=r?0:n,M=g*4,_=x.clippingState||null;l.value=_,_=u(p,h,M,d);for(let D=0;D!==M;++D)_[D]=t[D];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let x=d+y*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<x)&&(m=new Float32Array(x));for(let M=0,_=d;M!==y;++M,_+=4)o.copy(f[M]).applyMatrix4(g,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Xw(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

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
	`)}function Yw(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function qw(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gw}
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
	`)}function Kw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Wl||d===Xl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new tc(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Wl||d===Xl,y=d===lr||d===zr;if(p||y){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new $h(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let g=h.image;return p&&g&&g.height>0||y&&g&&l(g)?(n===null&&(n=new $h(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Wl?h.mapping=lr:d===Xl&&(h.mapping=zr),h}function l(h){let d=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function Zw(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(p){let y=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let g=y!==null?y.count:m.count-1,M=m.count>=65535?rr:sr,_=new M(Math.ceil(g/3)*6,1),D=_.array;if(y!==null){let A=y.array;x=y.version;for(let E=0,T=0;E<g;E+=3){let w=A[E+0],v=A[E+1],C=A[E+2];D[T++]=w,D[T++]=v,D[T++]=v,D[T++]=C,D[T++]=C,D[T++]=w}}else{x=m.version;for(let A=0,E=0;A<g;A+=3){let T=A+0,w=A+1,v=A+2;D[E++]=T,D[E++]=w,D[E++]=w,D[E++]=v,D[E++]=v,D[E++]=T}}_.version=x;let S=r.get(p);S&&e.remove(S),r.set(p,_)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function jw(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $w(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eE(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let T=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*D*4*f),A=new Sl(S,_,D,f);A.type=fi,A.needsUpdate=!0;let E=M*4;for(let w=0;w<f;w++){let v=m[w],C=x[w],B=g[w],F=_*D*4*w;for(let P=0;P<v.count;P++){let z=P*E;d===!0&&(s.fromBufferAttribute(v,P),S[F+z+0]=s.x,S[F+z+1]=s.y,S[F+z+2]=s.z,S[F+z+3]=0),p===!0&&(s.fromBufferAttribute(C,P),S[F+z+4]=s.x,S[F+z+5]=s.y,S[F+z+6]=s.z,S[F+z+7]=0),y===!0&&(s.fromBufferAttribute(B,P),S[F+z+8]=s.x,S[F+z+9]=s.y,S[F+z+10]=s.z,S[F+z+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new ye(_,D)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function tE(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function iE(i,e,t,n,s,r){let o=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new Qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ht(u,f),d=new Vl(-1,1,1,-1,0,1),p=null,y=null,m=!1,x,g=null,M=[],_=!1,D=performance.now();this.setSize=function(S,A){o.setSize(S,A),a!==null&&a.setSize(S,A),l!==null&&l.setSize(S,A);for(let E=0;E<M.length;E++){let T=M[E];T.setSize&&T.setSize(S,A)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let A=o.width,E=o.height;M.length>0&&a===null&&(a=new pn(A,E,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(A,E,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(w=>w.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new As(A,E),r===!0&&(c.format=Ls,c.type=Ao)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let w=0;w<M.length;w++){let v=M[w];v.setSize&&v.setSize(A,E),T&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(c)}},this.begin=function(S,A){if(m||S.toneMapping===Ps&&M.length===0)return!1;if(g=A,A!==null){let E=A.width,T=A.height;(o.width!==E||o.height!==T)&&this.setSize(E,T)}return _===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Ps,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=x,m=!0;let A=performance.now(),E=(A-D)/1e3;D=A;let T=o,w=a;for(let v=0;v<M.length;v++){let C=M[v];C.enabled!==!1&&(C.render(S,w,T,E),C.needsSwap!==!1&&(T=w,w=w===a?l:a))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,f.defines={},Wt.getTransfer(p)===tn&&(f.defines.SRGB_TRANSFER="");let v=nE[y];v&&(f.defines[v]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(g),S.render(h,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function Ma(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gg[s];if(r===void 0&&(r=new Float32Array(s),Gg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tf(i,e){let t=Vg[e];t===void 0&&(t=new Int32Array(e),Vg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;i.uniform2fv(this.addr,e),qn(t,e)}}function oE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yn(t,e))return;i.uniform3fv(this.addr,e),qn(t,e)}}function aE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;i.uniform4fv(this.addr,e),qn(t,e)}}function lE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;Xg.set(n),i.uniformMatrix2fv(this.addr,!1,Xg),qn(t,n)}}function cE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;Wg.set(n),i.uniformMatrix3fv(this.addr,!1,Wg),qn(t,n)}}function uE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;Qg.set(n),i.uniformMatrix4fv(this.addr,!1,Qg),qn(t,n)}}function hE(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;i.uniform2iv(this.addr,e),qn(t,e)}}function dE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;i.uniform3iv(this.addr,e),qn(t,e)}}function pE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;i.uniform4iv(this.addr,e),qn(t,e)}}function mE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function AE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;i.uniform2uiv(this.addr,e),qn(t,e)}}function gE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;i.uniform3uiv(this.addr,e),qn(t,e)}}function xE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;i.uniform4uiv(this.addr,e),qn(t,e)}}function nf(i){return i.version===0&&(i.compareFunction=$d,i.needsUpdate=!0),i}function vE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nf(u0):r=c0,t.setTexture2D(e||r,s)}function yE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||d0,s)}function _E(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nf(h0):r=p0,t.setTextureCube(e||r,s)}function wE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||f0,s)}function EE(i){switch(i){case 5126:return sE;case 35664:return rE;case 35665:return oE;case 35666:return aE;case 35674:return lE;case 35675:return cE;case 35676:return uE;case 5124:case 35670:return hE;case 35667:case 35671:return fE;case 35668:case 35672:return dE;case 35669:case 35673:return pE;case 5125:return mE;case 36294:return AE;case 36295:return gE;case 36296:return xE;case 35678:case 36198:case 36298:case 36306:case 35682:return vE;case 35679:case 36299:case 36307:return yE;case 35680:case 36300:case 36308:case 36293:return _E;case 36289:case 36303:case 36311:case 36292:return wE}}function SE(i,e){i.uniform1fv(this.addr,e)}function ME(i,e){let t=Ma(e,this.size,2);i.uniform2fv(this.addr,t)}function bE(i,e){let t=Ma(e,this.size,3);i.uniform3fv(this.addr,t)}function TE(i,e){let t=Ma(e,this.size,4);i.uniform4fv(this.addr,t)}function DE(i,e){let t=Ma(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function CE(i,e){let t=Ma(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function RE(i,e){let t=Ma(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function BE(i,e){i.uniform1iv(this.addr,e)}function IE(i,e){i.uniform2iv(this.addr,e)}function PE(i,e){i.uniform3iv(this.addr,e)}function LE(i,e){i.uniform4iv(this.addr,e)}function FE(i,e){i.uniform1uiv(this.addr,e)}function UE(i,e){i.uniform2uiv(this.addr,e)}function NE(i,e){i.uniform3uiv(this.addr,e)}function OE(i,e){i.uniform4uiv(this.addr,e)}function zE(i,e,t){let n=this.cache,s=e.length,r=tf(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nf(u0):o=c0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function kE(i,e,t){let n=this.cache,s=e.length,r=tf(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||d0,r[o])}function HE(i,e,t){let n=this.cache,s=e.length,r=tf(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nf(h0):o=p0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function GE(i,e,t){let n=this.cache,s=e.length,r=tf(t,s);Yn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||f0,r[o])}function VE(i){switch(i){case 5126:return SE;case 35664:return ME;case 35665:return bE;case 35666:return TE;case 35674:return DE;case 35675:return CE;case 35676:return RE;case 5124:case 35670:return BE;case 35667:case 35671:return IE;case 35668:case 35672:return PE;case 35669:case 35673:return LE;case 5125:return FE;case 36294:return UE;case 36295:return NE;case 36296:return OE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return kE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return GE}}function Yg(i,e){i.seq.push(e),i.map[e.id]=e}function QE(i,e,t){let n=i.name,s=n.length;for(lp.lastIndex=0;;){let r=lp.exec(n),o=lp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yg(t,c===void 0?new hp(a,i,e):new fp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new dp(a),Yg(t,f)),t=f}}}function qg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function YE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function qE(i){Wt._getMatrix(Kg,Wt.workingColorSpace,i);let e=`mat3( ${Kg.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case _l:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+YE(i.getShaderSource(e),a)}else return r}function KE(i,e){let t=qE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ZE(i,e){let t=JE[e];return t===void 0?(At("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function jE(){Wt.getLuminanceCoefficients(Jh);let i=Jh.x.toFixed(4),e=Jh.y.toFixed(4),t=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $E(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function eS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ec(i){return i!==""}function Zg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function pp(i){return i.replace(nS,iS)}function iS(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pp(t)}function $g(i){return i.replace(sS,rS)}function rS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function aS(i){return oS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function cS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function hS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uS[i.combine]||"ENVMAP_BLENDING_NONE"}function fS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=aS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cS(t),f=hS(t),h=$E(t),d=eS(r),p=s.createProgram(),y,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ec).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ec).join(`
`),m.length>0&&(m+=`
`)):(y=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),m=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ps?ZE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,KE("linearToOutputTexel",t.outputColorSpace),jE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ec).join(`
`)),o=pp(o),o=Zg(o,t),o=jg(o,t),a=pp(a),a=Zg(a,t),a=jg(a,t),o=$g(o),a=$g(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=x+y+o,M=x+m+a,_=qg(s,s.VERTEX_SHADER,g),D=qg(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(D)||"",F=v.trim(),P=C.trim(),z=B.trim(),N=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,D);else{let H=Jg(s,_,"vertex"),J=Jg(s,D,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+H+`
`+J)}else F!==""?At("WebGLProgram: Program Info Log:",F):(P===""||z==="")&&(Q=!1);Q&&(w.diagnostics={runnable:N,programLog:F,vertexShader:{log:P,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(_),s.deleteShader(D),A=new Ea(s,p),E=tS(s,p)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,WE)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=D,this}function pS(i){return i===kr||i===Zl||i===jl}function mS(i,e,t,n,s,r){let o=new ca,a=new mp,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,E,T,w,v,C){let B=w.fog,F=v.geometry,P=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?w.environment:null,z=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,N=e.get(A.envMap||P,z),Q=h[A.type],H=n.precision;A.precision!==null&&(H=n.getMaxPrecision(A.precision),H!==A.precision&&At("WebGLProgram.getParameters:",A.precision,"not supported, using",H,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=J!==void 0?J.length:0,W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let $,K,ne,X;if(Q){let Qe=Us[Q];$=Qe.vertexShader,K=Qe.fragmentShader}else{$=A.vertexShader,K=A.fragmentShader;let Qe=a.getVertexShaderStage(A),Et=a.getFragmentShaderStage(A);a.update(A,Qe,Et),ne=Qe.id,X=Et.id}let fe=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),te=v.isInstancedMesh===!0,he=v.isBatchedMesh===!0,_e=!!A.map,le=!!A.matcap,Xe=!!N,ae=Xe&&N.isPMREMTexture===!0,ve=!!A.aoMap,we=!!A.lightMap,Fe=!!A.bumpMap&&A.wireframe===!1,be=!!A.normalMap,ke=!!A.displacementMap,Ye=!!A.emissiveMap,st=!!A.metalnessMap,ot=!!A.roughnessMap,Mt=A.anisotropy>0,Y=A.clearcoat>0,an=A.diffuseRoughness>0,wt=A.dispersion>0,rn=A.retroreflectivity>0,Re=A.iridescence>0,bt=A.sheen>0,Ke=A.transmission>0,xt=Mt&&!!A.anisotropyMap,O=Y&&!!A.clearcoatMap,R=Y&&!!A.clearcoatNormalMap,ee=Y&&!!A.clearcoatRoughnessMap,Se=an&&!!A.diffuseRoughnessMap,xe=Re&&!!A.iridescenceMap,Be=Re&&!!A.iridescenceThicknessMap,Le=bt&&!!A.sheenColorMap,pe=bt&&!!A.sheenRoughnessMap,me=!!A.specularMap,Ie=!!A.specularColorMap,Ze=!!A.specularIntensityMap,G=Ke&&!!A.transmissionMap,de=Ke&&!!A.thicknessMap,Me=!!A.gradientMap,Te=!!A.alphaMap,Ce=A.alphaTest>0,Pe=!!A.alphaHash,pt=!!A.extensions,Ee=Ps;A.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ut=ae?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$e={shaderID:Q,shaderType:A.type,shaderName:A.name,vertexShader:$,fragmentShader:K,defines:A.defines,customVertexShaderID:ne,customFragmentShaderID:X,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:H,batching:he,batchingColor:he&&v._colorsTexture!==null,instancing:te,instancingColor:te&&v.instanceColor!==null,instancingMorph:te&&v.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:_e,matcap:le,envMap:Xe,envMapMode:Xe&&N.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:ve,lightMap:we,bumpMap:Fe,normalMap:be,displacementMap:ke,emissiveMap:Ye,normalMapObjectSpace:be&&A.normalMapType===gg,normalMapTangentSpace:be&&A.normalMapType===Qh,packedNormalMap:be&&A.normalMapType===Qh&&pS(A.normalMap.format),metalnessMap:st,roughnessMap:ot,anisotropy:Mt,anisotropyMap:xt,clearcoat:Y,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:ee,diffuseRoughness:an,diffuseRoughnessMap:Se,dispersion:wt,retroreflection:rn,iridescence:Re,iridescenceMap:xe,iridescenceThicknessMap:Be,sheen:bt,sheenColorMap:Le,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Ie,specularIntensityMap:Ze,transmission:Ke,transmissionMap:G,thicknessMap:de,gradientMap:Me,opaque:A.transparent===!1&&A.blending===ya&&A.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Pe,combine:A.combine,mapUv:_e&&d(A.map.channel),aoMapUv:ve&&d(A.aoMap.channel),lightMapUv:we&&d(A.lightMap.channel),bumpMapUv:Fe&&d(A.bumpMap.channel),normalMapUv:be&&d(A.normalMap.channel),displacementMapUv:ke&&d(A.displacementMap.channel),emissiveMapUv:Ye&&d(A.emissiveMap.channel),metalnessMapUv:st&&d(A.metalnessMap.channel),roughnessMapUv:ot&&d(A.roughnessMap.channel),anisotropyMapUv:xt&&d(A.anisotropyMap.channel),clearcoatMapUv:O&&d(A.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(A.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&d(A.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&d(A.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(A.sheenColorMap.channel),sheenRoughnessMapUv:pe&&d(A.sheenRoughnessMap.channel),specularMapUv:me&&d(A.specularMap.channel),specularColorMapUv:Ie&&d(A.specularColorMap.channel),specularIntensityMapUv:Ze&&d(A.specularIntensityMap.channel),transmissionMapUv:G&&d(A.transmissionMap.channel),thicknessMapUv:de&&d(A.thicknessMap.channel),alphaMapUv:Te&&d(A.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Mt),vertexNormals:!!F.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!F.attributes.uv&&(_e||Te),fog:!!B,useFog:A.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||F.attributes.normal===void 0&&be===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:W,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Qe=>Qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:_e&&A.map.isVideoTexture===!0&&Wt.getTransfer(A.map.colorSpace)===tn,decodeVideoTextureEmissive:Ye&&A.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(A.emissiveMap.colorSpace)===tn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===On,flipSided:A.side===yi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:pt&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&A.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function y(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let T in A.defines)E.push(T),E.push(A.defines[T]);return A.isRawShaderMaterial===!1&&(m(E,A),x(E,A)),E.push(A.customProgramCacheKey),E.join()}function m(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapPMREM),A.push(E.envMapMaxLod),A.push(E.envMapSize),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.diffuseRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.numSunLights),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numSunLightShadows),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbeGrids),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function x(A,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function g(A){let E=h[A.type],T;if(E){let w=Us[E];T=qh.clone(w.uniforms)}else T=A.uniforms;return T}function M(A,E){let T=u.get(E);return T!==void 0?++T.usedTimes:(T=new fS(i,E,A,s),c.push(T),u.set(E,T)),T}function _(A){if(--A.usedTimes===0){let E=c.indexOf(A);c[E]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function D(A){a.remove(A)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:g,acquireProgram:M,releaseProgram:_,releaseShaderCache:D,programs:c,dispose:S}}function AS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function t0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function n0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,y,m,x){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:x},i[e]=g):(g.id=h.id,g.object=h,g.geometry=d,g.material=p,g.materialVariant=o(h),g.groupOrder=y,g.renderOrder=h.renderOrder,g.z=m,g.group=x),e++,g}function l(h,d,p,y,m,x,g){g.reversedDepth===!0&&(m=-m);let M=a(h,d,p,y,m,x);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(h,d,p,y,m,x){let g=a(h,d,p,y,m,x);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function u(h,d){t.length>1&&t.sort(h||gS),n.length>1&&n.sort(d||t0),s.length>1&&s.sort(d||t0)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function xS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new n0,i.set(n,[o])):s>=r.length?(o=new n0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function vS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ct};break;case"SpotLight":t={position:new k,direction:new k,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function yS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function wS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ES(i){let e=new vS,t=yS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ht,o=new ht;function a(c){let u=0,f=0,h=0,d=0,p=0,y=0,m=0,x=0,g=0,M=0,_=0,D=0,S=0,A=0,E=0,T=0;c.sort(wS);for(let v=0,C=c.length;v<C;v++){let B=c[v],F=B.color,P=B.intensity,z=B.distance,N=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===kr?N=B.shadow.map.texture:N=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=F.r*P,f+=F.g*P,h+=F.b*P;else if(B.isSunLight){let Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,J=t.get(B);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=N;let V=H.getViewportCount();for(let W=0;W<V;W++)n.sunShadowMatrix[y+W]=H.getMatrix(W),n.sunShadowCascade[y+W]=H._cascadeData[W];y+=V,p++}n.sun[d]=Q,d++}else if(B.isDirectionalLight){let Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,J=t.get(B);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=B.shadow.matrix,D++}n.directional[m]=Q,m++}else if(B.isSpotLight){let Q=e.get(B);Q.position.setFromMatrixPosition(B.matrixWorld),Q.color.copy(F).multiplyScalar(P),Q.distance=z,Q.coneCos=Math.cos(B.angle),Q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Q.decay=B.decay,n.spot[g]=Q;let H=B.shadow;if(B.map&&(n.spotLightMap[E]=B.map,E++,H.updateMatrices(B),B.castShadow&&T++),n.spotLightMatrix[g]=H.matrix,B.castShadow){let J=t.get(B);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.spotShadow[g]=J,n.spotShadowMap[g]=N,A++}g++}else if(B.isRectAreaLight){let Q=e.get(B);Q.color.copy(F).multiplyScalar(P),Q.halfWidth.set(B.width*.5,0,0),Q.halfHeight.set(0,B.height*.5,0),n.rectArea[M]=Q,M++}else if(B.isPointLight){let Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),Q.distance=B.distance,Q.decay=B.decay,B.castShadow){let H=B.shadow,J=t.get(B);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=B.shadow.matrix,S++}n.point[x]=Q,x++}else if(B.isHemisphereLight){let Q=e.get(B);Q.skyColor.copy(B.color).multiplyScalar(P),Q.groundColor.copy(B.groundColor).multiplyScalar(P),n.hemi[_]=Q,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==x||w.spotLength!==g||w.rectAreaLength!==M||w.hemiLength!==_||w.numSunShadows!==p||w.numDirectionalShadows!==D||w.numPointShadows!==S||w.numSpotShadows!==A||w.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=g,n.rectArea.length=M,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,w.sunLength=d,w.directionalLength=m,w.pointLength=x,w.spotLength=g,w.rectAreaLength=M,w.hemiLength=_,w.numSunShadows=p,w.numDirectionalShadows=D,w.numPointShadows=S,w.numSpotShadows=A,w.numSpotMaps=E,n.version=_S++)}function l(c,u){let f=0,h=0,d=0,p=0,y=0,m=0,x=u.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){let _=c[g];if(_.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(_.matrixWorld),D.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),h++}else if(_.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(_.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let D=n.rectArea[y];D.position.setFromMatrixPosition(_.matrixWorld),D.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),D.halfWidth.set(_.width*.5,0,0),D.halfHeight.set(0,_.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(_.matrixWorld),D.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(_.matrixWorld),D.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function i0(i){let e=new ES(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function SS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new i0(i),e.set(s,[a])):r>=o.length?(a=new i0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function CS(i,e,t){let n=new Rr,s=new ye,r=new ye,o=new Ct,a=new Wu,l=new Xu,c={},u=t.maxTextureSize,f={[Nr]:yi,[yi]:Nr,[On]:On},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:MS,fragmentShader:bS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ht(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let x=this.type;this.render=function(S,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===JA&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let T=i.getRenderTarget(),w=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),C=i.state;C.setBlending(po),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=x!==this.type;B&&A.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=S.length;F<P;F++){let z=S[F],N=z.shadow;if(N===void 0){At("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Q=N.getFrameExtents();s.multiply(Q),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||B===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===va){if(z.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new pn(s.x,s.y,{format:kr,type:zn,minFilter:ni,magFilter:ni,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new As(s.x,s.y,fi),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Ds,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn}else z.isPointLight?(N.map=new tc(s.x),N.map.depthTexture=new Bl(s.x,vs)):(N.map=new pn(s.x,s.y),N.map.depthTexture=new As(s.x,s.y,vs)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Ds,this.type===fo?(N.map.depthTexture.compareFunction=H?jd:Zd,N.map.depthTexture.minFilter=ni,N.map.depthTexture.magFilter=ni):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let J=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,E);let V=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let W=0;W<J;W++){let $=N.getCamera(W);if(z.isPointLight){let K=N.camera,ne=N.matrix,X=z.distance||K.far;X!==K.far&&(K.far=X,K.updateProjectionMatrix()),$l.setFromMatrixPosition(z.matrixWorld),K.position.copy($l),cp.copy(K.position),cp.add(TS[W]),K.up.copy(DS[W]),K.lookAt(cp),K.updateMatrixWorld(),ne.makeTranslation(-$l.x,-$l.y,-$l.z),s0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(s0,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,W),i.clear();else{W===0&&(i.setRenderTarget(N.map),i.clear());let K=N.getViewport(W);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(o)}n=N.getFrustum(W),_(A,E,$,z,V,this.type)}N.isPointLightShadow!==!0&&this.type===va&&g(N,E),N.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(T,w,v)};function g(S,A){let E=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:kr,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,E,h,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,E,d,y,null)}function M(S,A,E,T){let w=null,v=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(v!==void 0)w=v;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=w.uuid,B=A.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let P=F[B];P===void 0&&(P=w.clone(),F[B]=P,A.addEventListener("dispose",D)),w=P}if(w.visible=A.visible,w.wireframe=A.wireframe,T===va?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=i.properties.get(w);C.light=E}return w}function _(S,A,E,T,w,v){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===va)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let F=e.update(S),P=S.material;if(Array.isArray(P)){let z=F.groups;for(let N=0,Q=z.length;N<Q;N++){let H=z[N],J=P[H.materialIndex];if(J&&J.visible){let V=M(S,J,T,v);S.onBeforeShadow(i,S,A,E,F,V,H),i.renderBufferDirect(E,null,F,V,S,H),S.onAfterShadow(i,S,A,E,F,V,H)}}}else if(P.visible){let z=M(S,P,T,v);S.onBeforeShadow(i,S,A,E,F,z,null),i.renderBufferDirect(E,null,F,z,S,null),S.onAfterShadow(i,S,A,E,F,z,null)}}let B=S.children;for(let F=0,P=B.length;F<P;F++)_(B[F],A,E,T,w,v)}function D(S){S.target.removeEventListener("dispose",D);for(let E in c){let T=c[E],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function RS(i,e){function t(){let G=!1,de=new Ct,Me=null,Te=new Ct(0,0,0,0);return{setMask:function(Ce){Me!==Ce&&!G&&(i.colorMask(Ce,Ce,Ce,Ce),Me=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,Pe,pt,Ee,ut){ut===!0&&(Ce*=Ee,Pe*=Ee,pt*=Ee),de.set(Ce,Pe,pt,Ee),Te.equals(de)===!1&&(i.clearColor(Ce,Pe,pt,Ee),Te.copy(de))},reset:function(){G=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let G=!1,de=!1,Me=null,Te=null,Ce=null;return{setReversed:function(Pe){if(de!==Pe){let pt=e.get("EXT_clip_control");Pe?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),de=Pe;let Ee=Ce;Ce=null,this.setClear(Ee)}},getReversed:function(){return de},setTest:function(Pe){Pe?ie(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Pe){Me!==Pe&&!G&&(i.depthMask(Pe),Me=Pe)},setFunc:function(Pe){if(de&&(Pe=Tg[Pe]),Te!==Pe){switch(Pe){case Eu:i.depthFunc(i.NEVER);break;case Su:i.depthFunc(i.ALWAYS);break;case Mu:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case bu:i.depthFunc(i.EQUAL);break;case Tu:i.depthFunc(i.GEQUAL);break;case Du:i.depthFunc(i.GREATER);break;case Cu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Pe}},setLocked:function(Pe){G=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,de&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){G=!1,Me=null,Te=null,Ce=null,de=!1}}}function s(){let G=!1,de=null,Me=null,Te=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null;return{setTest:function($e){G||($e?ie(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!G&&(i.stencilMask($e),de=$e)},setFunc:function($e,Qe,Et){(Me!==$e||Te!==Qe||Ce!==Et)&&(i.stencilFunc($e,Qe,Et),Me=$e,Te=Qe,Ce=Et)},setOp:function($e,Qe,Et){(Pe!==$e||pt!==Qe||Ee!==Et)&&(i.stencilOp($e,Qe,Et),Pe=$e,pt=Qe,Ee=Et)},setLocked:function($e){G=$e},setClear:function($e){ut!==$e&&(i.clearStencil($e),ut=$e)},reset:function(){G=!1,de=null,Me=null,Te=null,Ce=null,Pe=null,pt=null,Ee=null,ut=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],y=null,m=!1,x=null,g=null,M=null,_=null,D=null,S=null,A=null,E=new ct(0,0,0),T=0,w=!1,v=null,C=null,B=null,F=null,P=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=Q>=2);let J=null,V={},W=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),K=new Ct().fromArray(W),ne=new Ct().fromArray($);function X(G,de,Me,Te){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(G,Pe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Me;pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(de+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let fe={};fe[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(ra),be(!1),ke(Id),ie(i.CULL_FACE),we(po);function ie(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function te(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function he(G,de){return G===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===de&&h[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),h[i.DRAW_FRAMEBUFFER]=de,h[i.READ_FRAMEBUFFER]=de,!0):h[G]===de?!1:(i.bindFramebuffer(G,de),h[G]=de,!0)}function _e(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),h[G]||null}function le(G,de){let Me=p,Te=!1;if(G){Me=d.get(de),Me===void 0&&(Me=[],d.set(de,Me));let Ce=G.textures;if(Me.length!==Ce.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,pt=Ce.length;Pe<pt;Pe++)Me[Pe]=i.COLOR_ATTACHMENT0+Pe;Me.length=Ce.length,Te=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Me)}function Xe(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let ae={[mo]:i.FUNC_ADD,[ZA]:i.FUNC_SUBTRACT,[jA]:i.FUNC_REVERSE_SUBTRACT};ae[$A]=i.MIN,ae[eg]=i.MAX;let ve={[ns]:i.ZERO,[Tn]:i.ONE,[tg]:i.SRC_COLOR,[Or]:i.SRC_ALPHA,[ag]:i.SRC_ALPHA_SATURATE,[rg]:i.DST_COLOR,[ig]:i.DST_ALPHA,[ng]:i.ONE_MINUS_SRC_COLOR,[ar]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[cg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[hg]:i.ONE_MINUS_CONSTANT_ALPHA};function we(G,de,Me,Te,Ce,Pe,pt,Ee,ut,$e){if(G===po){m===!0&&(te(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),G!==ts){if(G!==x||$e!==w){if((g!==mo||D!==mo)&&(i.blendEquation(i.FUNC_ADD),g=mo,D=mo),$e)switch(G){case ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pd:i.blendFunc(i.ONE,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",G);break}else switch(G){case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ld:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",G);break}M=null,_=null,S=null,A=null,E.set(0,0,0),T=0,x=G,w=$e}return}Ce=Ce||de,Pe=Pe||Me,pt=pt||Te,(de!==g||Ce!==D)&&(i.blendEquationSeparate(ae[de],ae[Ce]),g=de,D=Ce),(Me!==M||Te!==_||Pe!==S||pt!==A)&&(i.blendFuncSeparate(ve[Me],ve[Te],ve[Pe],ve[pt]),M=Me,_=Te,S=Pe,A=pt),(Ee.equals(E)===!1||ut!==T)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ut),E.copy(Ee),T=ut),x=G,w=!1}function Fe(G,de){G.side===On?te(i.CULL_FACE):ie(i.CULL_FACE);let Me=G.side===yi;de&&(Me=!Me),be(Me),G.blending===ya&&G.transparent===!1?we(po):we(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Te=G.stencilWrite;a.setTest(Te),Te&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),st(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(G){v!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),v=G)}function ke(G){G!==qA?(ie(i.CULL_FACE),G!==C&&(G===Id?i.cullFace(i.BACK):G===KA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),C=G}function Ye(G){G!==B&&(N&&i.lineWidth(G),B=G)}function st(G,de,Me){G?(ie(i.POLYGON_OFFSET_FILL),(F!==de||P!==Me)&&(F=de,P=Me,o.getReversed()&&(de=-de,Me=-Me),i.polygonOffset(de,Me))):te(i.POLYGON_OFFSET_FILL)}function ot(G){G?ie(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Mt(G){G===void 0&&(G=i.TEXTURE0+z-1),J!==G&&(i.activeTexture(G),J=G)}function Y(G,de,Me){Me===void 0&&(J===null?Me=i.TEXTURE0+z-1:Me=J);let Te=V[Me];Te===void 0&&(Te={type:void 0,texture:void 0},V[Me]=Te),(Te.type!==G||Te.texture!==de)&&(J!==Me&&(i.activeTexture(Me),J=Me),i.bindTexture(G,de||fe[G]),Te.type=G,Te.texture=de)}function an(){let G=V[J];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function rn(){try{i.compressedTexImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function Re(){try{i.texSubImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function bt(){try{i.texSubImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function O(){try{i.texStorage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function R(){try{i.texStorage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function ee(){try{i.texImage2D(...arguments)}catch(G){mt("WebGLState:",G)}}function Se(){try{i.texImage3D(...arguments)}catch(G){mt("WebGLState:",G)}}function xe(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function Be(G,de){f[G]!==de&&(i.pixelStorei(G,de),f[G]=de)}function Le(G){K.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),K.copy(G))}function pe(G){ne.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ne.copy(G))}function me(G,de){let Me=c.get(de);Me===void 0&&(Me=new WeakMap,c.set(de,Me));let Te=Me.get(G);Te===void 0&&(Te=i.getUniformBlockIndex(de,G.name),i.uniformBlockBinding(de,Te,Te),Me.set(G,Te))}function Ie(G,de,Me){let Ce=c.get(de).get(G);l[Ce]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Me),l[Ce]=Me)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,V={},h={},l={},d=new WeakMap,p=[],y=null,m=!1,x=null,g=null,M=null,_=null,D=null,S=null,A=null,E=new ct(0,0,0),T=0,w=!1,v=null,C=null,B=null,F=null,P=null,K.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:te,bindFramebuffer:he,getBoundFramebuffer:_e,drawBuffers:le,useProgram:Xe,setBlending:we,setMaterial:Fe,setFlipSided:be,setCullFace:ke,setLineWidth:Ye,setPolygonOffset:st,setScissorTest:ot,activeTexture:Mt,bindTexture:Y,unbindTexture:an,compressedTexImage2D:wt,compressedTexImage3D:rn,texImage2D:ee,texImage3D:Se,pixelStorei:Be,getParameter:xe,updateUBOMapping:me,uniformBlockBinding:Ie,texStorage2D:O,texStorage3D:R,texSubImage2D:Re,texSubImage3D:bt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:xt,scissor:Le,viewport:pe,reset:Ze}}function BS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,y=new FinalizationRegistry(O=>p.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,R){return m?new OffscreenCanvas(O,R):wl("canvas")}function g(O,R,ee){let Se=1,xe=xt(O);if((xe.width>ee||xe.height>ee)&&(Se=ee/Math.max(xe.width,xe.height)),Se<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Be=Math.floor(Se*xe.width),Le=Math.floor(Se*xe.height);h===void 0&&(h=x(Be,Le));let pe=R?x(Be,Le):h;return pe.width=Be,pe.height=Le,pe.getContext("2d").drawImage(O,0,0,Be,Le),At("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Be+"x"+Le+")."),pe}else return"data"in O&&At("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),O;return O}function M(O){return O.type===fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function _(O){i.generateMipmap(O)}function D(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(O,R,ee,Se,xe,Be=!1){if(O!==null){if(i[O]!==void 0)return i[O];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Le;Se&&(Le=e.get("EXT_texture_norm16"),Le||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=R;if(R===i.RED&&(ee===i.FLOAT&&(pe=i.R32F),ee===i.HALF_FLOAT&&(pe=i.R16F),ee===i.UNSIGNED_BYTE&&(pe=i.R8),ee===i.UNSIGNED_SHORT&&Le&&(pe=Le.R16_EXT),ee===i.SHORT&&Le&&(pe=Le.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.R8UI),ee===i.UNSIGNED_SHORT&&(pe=i.R16UI),ee===i.UNSIGNED_INT&&(pe=i.R32UI),ee===i.BYTE&&(pe=i.R8I),ee===i.SHORT&&(pe=i.R16I),ee===i.INT&&(pe=i.R32I)),R===i.RG&&(ee===i.FLOAT&&(pe=i.RG32F),ee===i.HALF_FLOAT&&(pe=i.RG16F),ee===i.UNSIGNED_BYTE&&(pe=i.RG8),ee===i.UNSIGNED_SHORT&&Le&&(pe=Le.RG16_EXT),ee===i.SHORT&&Le&&(pe=Le.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.RG8UI),ee===i.UNSIGNED_SHORT&&(pe=i.RG16UI),ee===i.UNSIGNED_INT&&(pe=i.RG32UI),ee===i.BYTE&&(pe=i.RG8I),ee===i.SHORT&&(pe=i.RG16I),ee===i.INT&&(pe=i.RG32I)),R===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),ee===i.UNSIGNED_INT&&(pe=i.RGB32UI),ee===i.BYTE&&(pe=i.RGB8I),ee===i.SHORT&&(pe=i.RGB16I),ee===i.INT&&(pe=i.RGB32I)),R===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),ee===i.UNSIGNED_INT&&(pe=i.RGBA32UI),ee===i.BYTE&&(pe=i.RGBA8I),ee===i.SHORT&&(pe=i.RGBA16I),ee===i.INT&&(pe=i.RGBA32I)),R===i.RGB&&(ee===i.UNSIGNED_SHORT&&Le&&(pe=Le.RGB16_EXT),ee===i.SHORT&&Le&&(pe=Le.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),R===i.RGBA){let me=Be?_l:Wt.getTransfer(xe);ee===i.FLOAT&&(pe=i.RGBA32F),ee===i.HALF_FLOAT&&(pe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(pe=me===tn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Le&&(pe=Le.RGBA16_EXT),ee===i.SHORT&&Le&&(pe=Le.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function A(O,R){let ee;return O?R===null||R===vs||R===Ao?ee=i.DEPTH24_STENCIL8:R===fi?ee=i.DEPTH32F_STENCIL8:R===_a&&(ee=i.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vs||R===Ao?ee=i.DEPTH_COMPONENT24:R===fi?ee=i.DEPTH_COMPONENT32F:R===_a&&(ee=i.DEPTH_COMPONENT16),ee}function E(O,R){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==nn&&O.minFilter!==ni?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function T(O){let R=new WeakRef(O);n.get(O).__ref=R,p.add(R),y.register(O,R,R)}function w(O){let R=n.get(O).__ref;R!==void 0&&(p.delete(R),y.unregister(R))}function v(O){B(O.target)}function C(O){F(O.target)}function B(O){O.removeEventListener("dispose",v),w(O),z(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&f.delete(O)}function F(O){O.removeEventListener("dispose",C),w(O),Q(O)}function P(){for(let O of p){let R=O.deref();R!==void 0&&(R.isRenderTarget===!0?F(R):B(R))}p.clear(),f.clear()}function z(O){let R=n.get(O);if(R.__webglInit===void 0)return;let ee=O.source,Se=d.get(ee);if(Se){let xe=Se[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&N(O),Object.keys(Se).length===0&&d.delete(ee)}n.remove(O)}function N(O){let R=n.get(O);i.deleteTexture(R.__webglTexture);let ee=O.source,Se=d.get(ee);delete Se[R.__cacheKey],o.memory.textures--}function Q(O){let R=n.get(O);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ee=O.depthTexture;if(ee&&ee.renderTarget===O&&B(ee),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(R.__webglFramebuffer[xe]))for(let Be=0;Be<R.__webglFramebuffer[xe].length;Be++)i.deleteFramebuffer(R.__webglFramebuffer[xe][Be]);else i.deleteFramebuffer(R.__webglFramebuffer[xe]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[xe])}else{if(Array.isArray(R.__webglFramebuffer))for(let xe=0;xe<R.__webglFramebuffer.length;xe++)i.deleteFramebuffer(R.__webglFramebuffer[xe]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let xe=0;xe<R.__webglColorRenderbuffer.length;xe++)R.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[xe]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Se=O.textures;for(let xe=0,Be=Se.length;xe<Be;xe++){let Le=n.get(Se[xe]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(Se[xe])}n.remove(O)}let H=0;function J(){H=0}function V(){return H}function W(O){H=O}function $(){let O=H;return O>=s.maxTextures&&At("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,O}function K(O){let R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function ne(O,R){let ee=n.get(O);if(O.isVideoTexture&&bt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ee.__version!==O.version){let Se=O.image;if(Se===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{we(ee,O,R);return}}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+R)}function X(O,R){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){we(ee,O,R);return}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+R)}function fe(O,R){let ee=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){we(ee,O,R);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+R)}function ie(O,R){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){Fe(ee,O,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+R)}let te={[zi]:i.REPEAT,[bs]:i.CLAMP_TO_EDGE,[Ru]:i.MIRRORED_REPEAT},he={[nn]:i.NEAREST,[ah]:i.NEAREST_MIPMAP_NEAREST,[Qd]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[mg]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},_e={[vg]:i.NEVER,[$d]:i.ALWAYS,[yg]:i.LESS,[Zd]:i.LEQUAL,[_g]:i.EQUAL,[jd]:i.GEQUAL,[wg]:i.GREATER,[Eg]:i.NOTEQUAL};function le(O,R){let ee=R.magFilter,Se=R.minFilter;if(R.type===fi&&R.format!==Ds&&R.format!==Ls&&e.has("OES_texture_float_linear")===!1&&((ee!==nn||Se!==nn&&Se!==ah)&&Ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=nn,Se=Se!==nn&&Se!==ni&&R.mipmaps.length>0?ah:nn),i.texParameteri(O,i.TEXTURE_WRAP_S,te[R.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,te[R.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,te[R.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,he[ee]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,he[Se]),R.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,_e[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==Qd&&R.minFilter!==is||R.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let xe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Xe(O,R){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",v),T(R));let Se=R.source,xe=d.get(Se);xe===void 0&&(xe={},d.set(Se,xe));let Be=K(R);if(Be!==O.__cacheKey){xe[Be]===void 0&&(xe[Be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),xe[Be].usedTimes++;let Le=xe[O.__cacheKey];Le!==void 0&&(xe[O.__cacheKey].usedTimes--,Le.usedTimes===0&&N(R)),O.__cacheKey=Be,O.__webglTexture=xe[Be].texture}return ee}function ae(O,R,ee){return Math.floor(Math.floor(O/ee)/R)}function ve(O,R,ee,Se){let Be=O.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ee,Se,R.data);else{Be.sort((Ze,G)=>Ze.start-G.start);let Le=0;for(let Ze=1;Ze<Be.length;Ze++){let G=Be[Le],de=Be[Ze],Me=G.start+G.count,Te=ae(de.start,R.width,4),Ce=ae(G.start,R.width,4);de.start<=Me+1&&Te===Ce&&ae(de.start+de.count-1,R.width,4)===Te?G.count=Math.max(G.count,de.start+de.count-G.start):(++Le,Be[Le]=de)}Be.length=Le+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ze=0,G=Be.length;Ze<G;Ze++){let de=Be[Ze],Me=Math.floor(de.start/4),Te=Math.ceil(de.count/4),Ce=Me%R.width,Pe=Math.floor(Me/R.width),pt=Te,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,pt,Ee,ee,Se,R.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function we(O,R,ee){let Se=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Se=i.TEXTURE_3D);let xe=Xe(O,R),Be=R.source;t.bindTexture(Se,O.__webglTexture,i.TEXTURE0+ee);let Le=n.get(Be);if(Be.version!==Le.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ee=Wt.getPrimaries(Wt.workingColorSpace),ut=R.colorSpace===cr?null:Wt.getPrimaries(R.colorSpace),$e=R.colorSpace===cr||Ee===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let me=g(R.image,!1,s.maxTextureSize);me=Ke(R,me);let Ie=r.convert(R.format,R.colorSpace),Ze=r.convert(R.type),G=S(R.internalFormat,Ie,Ze,R.normalized,R.colorSpace,R.isVideoTexture);le(Se,R);let de,Me=R.mipmaps,Te=R.isVideoTexture!==!0,Ce=Le.__version===void 0||xe===!0,Pe=Be.dataReady,pt=E(R,me);if(R.isDepthTexture)G=A(R.format===Ls,R.type),Ce&&(Te?t.texStorage2D(i.TEXTURE_2D,1,G,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,G,me.width,me.height,0,Ie,Ze,null));else if(R.isDataTexture)if(Me.length>0){Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,G,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,G,de.width,de.height,0,Ie,Ze,de.data);R.generateMipmaps=!1}else Te?(Ce&&t.texStorage2D(i.TEXTURE_2D,pt,G,me.width,me.height),Pe&&ve(R,me,Ie,Ze)):t.texImage2D(i.TEXTURE_2D,0,G,me.width,me.height,0,Ie,Ze,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Te&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,G,Me[0].width,Me[0].height,me.depth);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)if(de=Me[Ee],R.format!==ss)if(Ie!==null)if(Te){if(Pe)if(R.layerUpdates.size>0){let $e=op(de.width,de.height,R.format,R.type);for(let Qe of R.layerUpdates){let Et=de.data.subarray(Qe*$e/de.data.BYTES_PER_ELEMENT,(Qe+1)*$e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Qe,de.width,de.height,1,Ie,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,me.depth,Ie,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,G,de.width,de.height,me.depth,0,de.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,me.depth,Ie,Ze,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,G,de.width,de.height,me.depth,0,Ie,Ze,de.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,pt,G,Me[0].width,Me[0].height);for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],R.format!==ss?Ie!==null?Te?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,G,de.width,de.height,0,de.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Ie,Ze,de.data):t.texImage2D(i.TEXTURE_2D,Ee,G,de.width,de.height,0,Ie,Ze,de.data)}else if(R.isDataArrayTexture)if(Te){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,G,me.width,me.height,me.depth),Pe)if(R.layerUpdates.size>0){let Ee=op(me.width,me.height,R.format,R.type);for(let ut of R.layerUpdates){let $e=me.data.subarray(ut*Ee/me.data.BYTES_PER_ELEMENT,(ut+1)*Ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,me.width,me.height,1,Ie,Ze,$e)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,Ze,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,me.width,me.height,me.depth,0,Ie,Ze,me.data);else if(R.isData3DTexture)Te?(Ce&&t.texStorage3D(i.TEXTURE_3D,pt,G,me.width,me.height,me.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,Ze,me.data)):t.texImage3D(i.TEXTURE_3D,0,G,me.width,me.height,me.depth,0,Ie,Ze,me.data);else if(R.isFramebufferTexture){if(Ce)if(Te)t.texStorage2D(i.TEXTURE_2D,pt,G,me.width,me.height);else{let Ee=me.width,ut=me.height;for(let $e=0;$e<pt;$e++)t.texImage2D(i.TEXTURE_2D,$e,G,Ee,ut,0,Ie,Ze,null),Ee>>=1,ut>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==Ee){Ee.appendChild(me),f.add(R),Ee.onpaint=Et=>{let vn=Et.changedElements;for(let Ei of f)vn.includes(Ei.image)&&(Ei.needsUpdate=!0)},Ee.requestPaint();return}let ut;try{ut=Ee.getElementImageDefaultSize(me)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;Ee.requestPaint();return}let $e=Math.ceil(ut.width),Qe=Math.ceil(ut.height);if($e===0||Qe===0)return;(Ce||O.__width!==$e||O.__height!==Qe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Qe,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=$e,O.__height=Qe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,me,{width:$e,height:Qe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Te&&Ce){let Ee=xt(Me[0]);t.texStorage2D(i.TEXTURE_2D,pt,G,Ee.width,Ee.height)}for(let Ee=0,ut=Me.length;Ee<ut;Ee++)de=Me[Ee],Te?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ie,Ze,de):t.texImage2D(i.TEXTURE_2D,Ee,G,Ie,Ze,de);R.generateMipmaps=!1}else if(Te){if(Ce){let Ee=xt(me);t.texStorage2D(i.TEXTURE_2D,pt,G,Ee.width,Ee.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ze,me)}else t.texImage2D(i.TEXTURE_2D,0,G,Ie,Ze,me);M(R)&&R.mipmapsAutoUpdate===!0&&_(Se),Le.__version=Be.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Fe(O,R,ee){if(R.image.length!==6)return;let Se=Xe(O,R),xe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ee);let Be=n.get(xe);if(xe.version!==Be.__version||Se===!0){t.activeTexture(i.TEXTURE0+ee);let Le=Wt.getPrimaries(Wt.workingColorSpace),pe=R.colorSpace===cr?null:Wt.getPrimaries(R.colorSpace),me=R.colorSpace===cr||Le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Ie=R.isCompressedTexture||R.image[0].isCompressedTexture,Ze=R.image[0]&&R.image[0].isDataTexture,G=[];for(let Qe=0;Qe<6;Qe++)!Ie&&!Ze?G[Qe]=g(R.image[Qe],!0,s.maxCubemapSize):G[Qe]=Ze?R.image[Qe].image:R.image[Qe],G[Qe]=Ke(R,G[Qe]);let de=G[0],Me=r.convert(R.format,R.colorSpace),Te=r.convert(R.type),Ce=S(R.internalFormat,Me,Te,R.normalized,R.colorSpace),Pe=R.isVideoTexture!==!0,pt=Be.__version===void 0||Se===!0,Ee=xe.dataReady,ut=E(R,de);le(i.TEXTURE_CUBE_MAP,R);let $e;if(R.isDepthTexture){if(Ce=A(R.format===Ls,R.type),pt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,de.width,de.height);else for(let Qe=0;Qe<6;Qe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Ce,de.width,de.height,0,Me,Te,null)}else if(Ie){Pe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,de.width,de.height);for(let Qe=0;Qe<6;Qe++){$e=G[Qe].mipmaps;for(let Et=0;Et<$e.length;Et++){let vn=$e[Et];R.format!==ss?Me!==null?Pe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,0,0,vn.width,vn.height,Me,vn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,Ce,vn.width,vn.height,0,vn.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,0,0,vn.width,vn.height,Me,Te,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,Ce,vn.width,vn.height,0,Me,Te,vn.data)}}}else{if($e=R.mipmaps,Pe&&pt){$e.length>0&&ut++;let Qe=xt(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,Qe.width,Qe.height)}for(let Qe=0;Qe<6;Qe++)if(Ze){Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,G[Qe].width,G[Qe].height,Me,Te,G[Qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Ce,G[Qe].width,G[Qe].height,0,Me,Te,G[Qe].data);for(let Et=0;Et<$e.length;Et++){let Ei=$e[Et].image[Qe].image;Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,0,0,Ei.width,Ei.height,Me,Te,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,Ce,Ei.width,Ei.height,0,Me,Te,Ei.data)}}else{Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,Me,Te,G[Qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Ce,Me,Te,G[Qe]);for(let Et=0;Et<$e.length;Et++){let vn=$e[Et];Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,0,0,Me,Te,vn.image[Qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,Ce,Me,Te,vn.image[Qe])}}}M(R)&&R.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Be.__version=xe.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function be(O,R,ee,Se,xe,Be){let Le=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),me=S(ee.internalFormat,Le,pe,ee.normalized,ee.colorSpace),Ie=n.get(R),Ze=n.get(ee);if(Ze.__renderTarget=R,!Ie.__hasExternalTextures){let G=Math.max(1,R.width>>Be),de=Math.max(1,R.height>>Be);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,Be,me,G,de,R.depth,0,Le,pe,null):t.texImage2D(xe,Be,me,G,de,0,Le,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Re(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,xe,Ze.__webglTexture,0,rn(R)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,xe,Ze.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(O,R,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,O),R.depthBuffer){let Se=R.depthTexture,xe=Se&&Se.isDepthTexture?Se.type:null,Be=A(R.stencilBuffer,xe),Le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rn(R),Be,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rn(R),Be,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,O)}else{let Se=R.textures;for(let xe=0;xe<Se.length;xe++){let Be=Se[xe],Le=r.convert(Be.format,Be.colorSpace),pe=r.convert(Be.type),me=S(Be.internalFormat,Le,pe,Be.normalized,Be.colorSpace);Re(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rn(R),me,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rn(R),me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,me,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(O,R,ee){let Se=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(R.depthTexture);xe.__renderTarget=R;let Be=Se?R.depthTexture.image[0]:R.depthTexture.image;(!xe.__webglTexture||Be.width!==R.width||Be.height!==R.height)&&(Be.width=R.width,Be.height=R.height,R.depthTexture.needsUpdate=!0),Se?ie(R.depthTexture,0):ne(R.depthTexture,0);let Le=xe.__webglTexture,pe=rn(R),me=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ie=R.depthTexture.format===Ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ds)Re(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,me,Le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,me,Le,0);else if(R.depthTexture.format===Ls)Re(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,me,Le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,me,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(O){let R=n.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){let Se=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Se){let xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Se.removeEventListener("dispose",xe)};Se.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=Se}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(ee)for(let Se=0;Se<6;Se++)Ye(R.__webglFramebuffer[Se],O,Se);else O.texture.mipmaps.length>0?Ye(R.__webglFramebuffer[0],O,0):Ye(R.__webglFramebuffer,O,0);else if(ee){R.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Se]),R.__webglDepthbuffer[Se]===void 0)R.__webglDepthbuffer[Se]=i.createRenderbuffer(),ke(R.__webglDepthbuffer[Se],O,!1);else{let xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=R.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Be)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ke(R.__webglDepthbuffer,O,!1);else{let xe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(O,R,ee){let Se=n.get(O);R!==void 0&&be(Se.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&st(O)}function Mt(O){let R=O.texture,ee=n.get(O),Se=n.get(R);O.addEventListener("dispose",C),T(O);let xe=O.textures,Be=O.isWebGLCubeRenderTarget===!0,Le=xe.length>1;if(Le||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=R.version,o.memory.textures++),Be){ee.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0){ee.__webglFramebuffer[pe]=[];for(let me=0;me<R.mipmaps.length;me++)ee.__webglFramebuffer[pe][me]=i.createFramebuffer()}else ee.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ee.__webglFramebuffer=[];for(let pe=0;pe<R.mipmaps.length;pe++)ee.__webglFramebuffer[pe]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Le)for(let pe=0,me=xe.length;pe<me;pe++){let Ie=n.get(xe[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Re(O)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let pe=0;pe<xe.length;pe++){let me=xe[pe];ee.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[pe]);let Ie=r.convert(me.format,me.colorSpace),Ze=r.convert(me.type),G=S(me.internalFormat,Ie,Ze,me.normalized,me.colorSpace,O.isXRRenderTarget===!0),de=rn(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,G,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),le(i.TEXTURE_CUBE_MAP,R);for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)be(ee.__webglFramebuffer[pe][me],O,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else be(ee.__webglFramebuffer[pe],O,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);M(R)?_(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let pe=0,me=xe.length;pe<me;pe++){let Ie=xe[pe],Ze=n.get(Ie),G=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(G=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,Ze.__webglTexture),le(G,Ie),be(ee.__webglFramebuffer,O,Ie,i.COLOR_ATTACHMENT0+pe,G,0),M(Ie)&&_(G)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Se.__webglTexture),le(pe,R),R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)be(ee.__webglFramebuffer[me],O,R,i.COLOR_ATTACHMENT0,pe,me);else be(ee.__webglFramebuffer,O,R,i.COLOR_ATTACHMENT0,pe,0);M(R)?_(pe):R.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&st(O)}function Y(O){let R=O.textures;for(let ee=0,Se=R.length;ee<Se;ee++){let xe=R[ee];if(M(xe)&&xe.mipmapsAutoUpdate===!0){let Be=D(O),Le=n.get(xe).__webglTexture;t.bindTexture(Be,Le),_(Be),t.unbindTexture()}}}let an=[];function wt(O){if(O.samples>0){if(Re(O)===!1){let R=O.textures,ee=O.width,Se=O.height,xe=i.COLOR_BUFFER_BIT,Be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(O),pe=R.length>1;if(pe)for(let Ie=0;Ie<R.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let Ze=n.get(R[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,ee,Se,0,0,ee,Se,xe,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+Ie),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&an.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<R.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let Ze=n.get(R[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let R=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function rn(O){return Math.min(s.maxSamples,O.samples)}function Re(O){let R=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function bt(O){let R=o.render.frame;u.get(O)!==R&&(u.set(O,R),O.update())}function Ke(O,R){let ee=O.colorSpace,Se=O.format,xe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==yl&&ee!==cr&&(Wt.getTransfer(ee)===tn?(Se!==ss||xe!==si)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",ee)),R}function xt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=V,this.setTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=X,this.setTexture3D=fe,this.setTextureCube=ie,this.rebindTextures=ot,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Re,this.dispose=P}function IS(i,e){function t(n,s=cr){let r,o=Wt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Kd)return i.ALPHA;if(n===Jd)return i.RGB;if(n===ss)return i.RGBA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===kr)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===Yl||n===ql||n===Kl||n===Jl)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ph||n===mh||n===Ah||n===gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xh||n===vh||n===yh||n===_h||n===wh||n===Zl||n===Eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xh||n===vh)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_h)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zl)return r.COMPRESSED_RG11_EAC;if(n===Eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sh||n===Mh||n===bh||n===Th||n===Dh||n===Ch||n===Rh||n===Bh||n===Ih||n===Ph||n===Lh||n===Fh||n===Uh||n===Nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ph)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oh||n===zh||n===kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oh)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Gh||n===jl||n===Vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function US(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ip(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,g,M,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,g,M):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===yi&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===yi&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let g=e.get(x),M=g.envMap,_=g.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(FS.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,g,M){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*g,m.scale.value=M*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,g){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yi&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let g=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NS(i,e,t,n){let s={},r={};function o(g,M){let _=M.program;n.uniformBlockBinding(g,_,s[g.id])}function a(g,M){let _=s[g.id];_===void 0&&(p(g),_=l(g),s[g.id]=_,g.addEventListener("dispose",m));let D=M.program;n.updateUBOMapping(g,D);let S=e.render.frame;r[g.id]!==S&&(c(g),r[g.id]=S)}function l(g){let M=i.createBuffer(),_=g.__size,D=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,D),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(g){let M=s[g.id],_=g.uniforms,D=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=_.length;S<A;S++){let E=_[S];if(Array.isArray(E))for(let T=0,w=E.length;T<w;T++)u(E[T],S,T,D);else u(E,S,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,M,_,D){if(h(g,M,_,D)===!0){let S=g.__offset,A=g.value;if(Array.isArray(A)){let E=0;for(let T=0;T<A.length;T++){let w=A[T],v=y(w,!0);f(w,g.__data,E),E+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,g.__data)}}function f(g,M,_){typeof g=="number"||typeof g=="boolean"?M[_]=g:g.isMatrix3?(M[_]=g.elements[0],M[_+1]=g.elements[1],M[_+2]=g.elements[2],M[_+3]=0,M[_+4]=g.elements[3],M[_+5]=g.elements[4],M[_+6]=g.elements[5],M[_+7]=0,M[_+8]=g.elements[6],M[_+9]=g.elements[7],M[_+10]=g.elements[8],M[_+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-_),_):g.toArray(M,_)}function h(g,M,_,D){let S=g.value,A=M+"_"+_;if(Array.isArray(S)){D[A]===void 0&&(D[A]=[]);let E=D[A],T=!1;for(let w=0;w<S.length;w++)d(S[w],E,w)===!0&&(T=!0);return T}return d(S,D,A)}function d(g,M,_){if(M[_]===void 0)return typeof g=="number"||typeof g=="boolean"?M[_]=g:ArrayBuffer.isView(g)?M[_]=g.slice():M[_]=g.clone(),!0;{let D=M[_];if(typeof g=="number"||typeof g=="boolean"){if(D!==g)return M[_]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(D.equals(g)===!1)return D.copy(g),!0}}return!1}function p(g){let M=g.uniforms,_=0,D=16;for(let A=0,E=M.length;A<E;A++){let T=Array.isArray(M[A])?M[A]:[M[A]];for(let w=0,v=T.length;w<v;w++){let C=T[w],B=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(M[A])||Array.isArray(C.value),P=_;for(let N=0,Q=B.length;N<Q;N++){let H=B[N],J=y(H,F),V=_%D,W=V%J.boundary,$=V+W;_+=W,$!==0&&D-$<J.storage&&(_+=D-$),N===0&&(P=_),_+=J.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-P)/Float32Array.BYTES_PER_ELEMENT),C.__offset=P}}let S=_%D;return S>0&&(_+=D-S),g.__size=_,g.__cache={},this}function y(g,M){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=16,_.storage=48):g.isMatrix4?(_.boundary=16,_.storage=64):g.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):At("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(g){let M=g.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:x}}function zS(){return Fs===null&&(Fs=new Dr(OS,16,16,kr,zn),Fs.name="DFG_LUT",Fs.minFilter=ni,Fs.magFilter=ni,Fs.wrapS=bs,Fs.wrapT=bs,Fs.generateMipmaps=!1,Fs.needsUpdate=!0),Fs}var $1,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,uy,hy,fy,dy,py,my,Ay,gy,xy,vy,yy,_y,wy,Ey,Sy,My,by,Ty,Dy,Cy,Ry,By,Iy,Py,Ly,Fy,Uy,Ny,Oy,zy,ky,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Ky,Jy,Zy,jy,$y,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,C_,R_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,G_,V_,Q_,W_,X_,Y_,q_,K_,J_,Z_,j_,$_,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,Aw,gw,xw,vw,yw,_w,ww,Ew,Sw,Mw,bw,Tw,Dw,Cw,Rw,Bw,Lt,tc,Zh,Iw,kg,Pw,up,qe,Us,Kh,Fw,o0,Hg,Hw,Gw,a0,l0,Vw,Qw,Ww,$h,nE,c0,u0,h0,f0,d0,p0,Gg,Vg,Qg,Wg,Xg,hp,fp,dp,lp,Ea,WE,XE,Kg,JE,Jh,nS,sS,oS,lS,uS,dS,mp,Ap,_S,MS,bS,TS,DS,s0,$l,cp,PS,LS,gp,xp,FS,m0,OS,Fs,ef,ri=yn(()=>{ap();ap();$1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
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
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ry=`#ifdef USE_AOMAP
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
#endif`,oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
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
#endif`,ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fy=`#ifdef USE_IRIDESCENCE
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
#endif`,dy=`#ifdef USE_BUMPMAP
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wy=`#define PI 3.141592653589793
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
} // validated`,Ey=`vec3 transformedNormal = objectNormal;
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
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zy=`#ifdef USE_GRADIENTMAP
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
}`,ky=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qy=`#ifdef USE_ANISOTROPY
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
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ky=`PhysicalMaterial material;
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
#endif`,Jy=`uniform sampler2D dfgLUT;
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
}`,Zy=`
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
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
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N_=`float getShadowMask() {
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tw=`uniform float backgroundBlurriness;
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
}`,nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sw=`#include <common>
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
}`,rw=`#if DEPTH_PACKING == 3200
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
}`,ow=`#define DISTANCE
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
}`,aw=`#define DISTANCE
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
}`,lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`uniform float scale;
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
}`,hw=`uniform vec3 diffuse;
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
}`,fw=`#include <common>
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
}`,dw=`uniform vec3 diffuse;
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
}`,pw=`#define LAMBERT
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
}`,mw=`#define LAMBERT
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
}`,Aw=`#define MATCAP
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
}`,gw=`#define MATCAP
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
}`,xw=`#define NORMAL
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
}`,vw=`#define NORMAL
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
}`,yw=`#define PHONG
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
}`,_w=`#define PHONG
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
}`,ww=`#define STANDARD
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
}`,Ew=`#define STANDARD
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
}`,Sw=`#define TOON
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
}`,Mw=`#define TOON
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
}`,bw=`uniform float size;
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
}`,Tw=`uniform vec3 diffuse;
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
}`,Dw=`#include <common>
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
}`,Cw=`uniform vec3 color;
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
}`,Rw=`uniform float rotation;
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
}`,Bw=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:$1,alphahash_pars_fragment:ey,alphamap_fragment:ty,alphamap_pars_fragment:ny,alphatest_fragment:iy,alphatest_pars_fragment:sy,aomap_fragment:ry,aomap_pars_fragment:oy,batching_pars_vertex:ay,batching_vertex:ly,begin_vertex:cy,beginnormal_vertex:uy,bsdfs:hy,iridescence_fragment:fy,bumpmap_pars_fragment:dy,clipping_planes_fragment:py,clipping_planes_pars_fragment:my,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:gy,color_fragment:xy,color_pars_fragment:vy,color_pars_vertex:yy,color_vertex:_y,common:wy,defaultnormal_vertex:Ey,displacementmap_pars_vertex:Sy,displacementmap_vertex:My,emissivemap_fragment:by,emissivemap_pars_fragment:Ty,colorspace_fragment:Dy,colorspace_pars_fragment:Cy,envmap_fragment:Ry,envmap_common_pars_fragment:By,envmap_pars_fragment:Iy,envmap_pars_vertex:Py,envmap_physical_pars_fragment:Qy,envmap_vertex:Ly,fog_vertex:Fy,fog_pars_vertex:Uy,fog_fragment:Ny,fog_pars_fragment:Oy,gradientmap_pars_fragment:zy,lightmap_pars_fragment:ky,lights_lambert_fragment:Hy,lights_lambert_pars_fragment:Gy,lights_pars_begin:Vy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Xy,lights_phong_fragment:Yy,lights_phong_pars_fragment:qy,lights_physical_fragment:Ky,lights_physical_pars_fragment:Jy,lights_fragment_begin:Zy,lights_fragment_maps:jy,lights_fragment_end:$y,lightprobes_pars_fragment:e_,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:u_,morphinstance_vertex:h_,morphcolor_vertex:f_,morphnormal_vertex:d_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:A_,normal_fragment_maps:g_,normal_pars_fragment:x_,normal_pars_vertex:v_,normal_vertex:y_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:M_,opaque_fragment:b_,packing:T_,premultiplied_alpha_fragment:D_,project_vertex:C_,dithering_fragment:R_,dithering_pars_fragment:B_,roughnessmap_fragment:I_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:L_,shadowmap_pars_vertex:F_,shadowmap_vertex:U_,shadowmask_pars_fragment:N_,skinbase_vertex:O_,skinning_pars_vertex:z_,skinning_vertex:k_,skinnormal_vertex:H_,specularmap_fragment:G_,specularmap_pars_fragment:V_,tonemapping_fragment:Q_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:Y_,uv_pars_fragment:q_,uv_pars_vertex:K_,uv_vertex:J_,worldpos_vertex:Z_,background_vert:j_,background_frag:$_,backgroundCube_vert:ew,backgroundCube_frag:tw,cube_vert:nw,cube_frag:iw,depth_vert:sw,depth_frag:rw,distance_vert:ow,distance_frag:aw,equirect_vert:lw,equirect_frag:cw,linedashed_vert:uw,linedashed_frag:hw,meshbasic_vert:fw,meshbasic_frag:dw,meshlambert_vert:pw,meshlambert_frag:mw,meshmatcap_vert:Aw,meshmatcap_frag:gw,meshnormal_vert:xw,meshnormal_frag:vw,meshphong_vert:yw,meshphong_frag:_w,meshphysical_vert:ww,meshphysical_frag:Ew,meshtoon_vert:Sw,meshtoon_frag:Mw,points_vert:bw,points_frag:Tw,shadow_vert:Dw,shadow_frag:Cw,sprite_vert:Rw,sprite_frag:Bw},tc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yi,blending:po});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=ni),new xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Zh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xa(1,10,null),this._boxMesh=new Ht(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===lr||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Og(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Og(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Iw=256,kg=256,Pw=512,up=class{constructor(e){this._cubeMapGenerator=new Zh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xh(6/r),16),Iw),a=Math.min(2*o,kg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=jh(o,!1,!1),n.texture.minFilter=ni);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Lw());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===lr||e.mapping===zr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xh(s),kg),Pw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};qe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Us={basic:{uniforms:di([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:di([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:di([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:di([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:di([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ct(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:di([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:di([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:di([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:di([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:di([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:di([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:di([qe.common,qe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:di([qe.lights,qe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Us.physical={uniforms:di([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};Kh={r:0,b:0,g:0},Fw=new ht,o0=new vt;o0.set(-1,0,0,0,1,0,0,0,1);Hg=256,Hw=3,Gw=20,a0=256,l0=16,Vw=3,Qw=new k,Ww=new ct,$h=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Ww));let m=new xa(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hg,Xh(e))}_fromTexture(e,t){e.mapping===lr||e.mapping===zr?this._setSize(e.image.length===0?Hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jh(e,!1,!1),n=Math.log2(e)-Hw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xw(),this._integrationMaterial=Yw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/l0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Vw)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(a0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};nE={[Ud]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[zd]:"ACES_FILMIC_TONE_MAPPING",[Hd]:"AGX_TONE_MAPPING",[Gd]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};c0=new xi,u0=new As(1,1),h0=new Bl(1),f0=new Sl,d0=new Fu,p0=new Cl,Gg=[],Vg=[],Qg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);hp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=EE(t.type)}},fp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VE(t.type)}},dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lp=/(\w+)(\])?(\[|\.)?/g;Ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);QE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};WE=37297,XE=0;Kg=new vt;JE={[Ud]:"Linear",[Nd]:"Reinhard",[Od]:"Cineon",[zd]:"ACESFilmic",[Hd]:"AgX",[Gd]:"Neutral",[kd]:"Custom"};Jh=new k;nS=/^[ \t]*#include +<([\w\d./]+)>/gm;sS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;oS={[fo]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};lS={[zr]:"ENVMAP_MODE_REFRACTION"};uS={[oh]:"ENVMAP_BLENDING_MULTIPLY",[fg]:"ENVMAP_BLENDING_MIX",[dg]:"ENVMAP_BLENDING_ADD"};dS=0,mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ap(e),t.set(e,n)),n}},Ap=class{constructor(e){this.id=dS++,this.code=e,this.usedTimes=0}};_S=0;MS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bS=`uniform sampler2D shadow_pass;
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
}`,TS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],DS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],s0=new ht,$l=new k,cp=new k;PS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LS=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:PS,fragmentShader:LS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends Cs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new gp,x={},g=t.getContextAttributes(),M=null,_=null,D=[],S=[],A=new ye,E=null,T=null,w=new gi;w.viewport=new Ct;let v=new gi;v.viewport=new Ct;let C=[w,v],B=new rh,F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=D[K];return ne===void 0&&(ne=new ua,D[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=D[K];return ne===void 0&&(ne=new ua,D[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=D[K];return ne===void 0&&(ne=new ua,D[K]=ne),ne.getHandSpace()};function z(K){let ne=S.indexOf(K.inputSource);if(ne===-1)return;let X=D[ne];X!==void 0&&(X.update(K.inputSource,K.frame,c||o),X.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<D.length;K++){let ne=S[K];ne!==null&&(S[K]=null,D[K].disconnect(ne))}F=null,P=null,m.reset();for(let K in x)delete x[K];if(e.setRenderTarget(M),d=null,h=null,f=null,s=null,_=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),T!==null){let K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,fe=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?Ls:Ds,fe=g.stencil?Ao:vs);let te={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new pn(h.textureWidth,h.textureHeight,{format:ss,type:si,depthTexture:new As(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new pn(d.framebufferWidth,d.framebufferHeight,{format:ss,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let ne=0;ne<K.removed.length;ne++){let X=K.removed[ne],fe=S.indexOf(X);fe>=0&&(S[fe]=null,D[fe].disconnect(X))}for(let ne=0;ne<K.added.length;ne++){let X=K.added[ne],fe=S.indexOf(X);if(fe===-1){for(let te=0;te<D.length;te++)if(te>=S.length){S.push(X),fe=te;break}else if(S[te]===null){S[te]=X,fe=te;break}if(fe===-1)break}let ie=D[fe];ie&&ie.connect(X)}}function H(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ne=K.near,X=K.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(X=m.depthFar)),B.near=v.near=w.near=ne,B.far=v.far=w.far=X,(F!==B.near||P!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),F=B.near,P=B.far),B.layers.mask=K.layers.mask|6,w.layers.mask=B.layers.mask&-5,v.layers.mask=B.layers.mask&-3;let fe=K.parent,ie=B.cameras;H(B,fe);for(let te=0;te<ie.length;te++)H(ie[te],fe);B.projectionMatrix.copy(w.projectionMatrix),B.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),J(K,B,fe)};function J(K,ne,X){X===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(X.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Iu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return x[K]};let V=null;function W(K,ne){if(u=ne.getViewerPose(c||o),p=ne,u!==null){let X=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let fe=!1;X.length!==B.cameras.length&&(B.cameras.length=0,fe=!0);for(let _e=0;_e<X.length;_e++){let le=X[_e],Xe=null;if(d!==null)Xe=d.getViewport(le);else{let ve=f.getViewSubImage(h,le);Xe=ve.viewport,_e===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let ae=C[_e];ae===void 0&&(ae=new gi,ae.layers.enable(_e),ae.viewport=new Ct,C[_e]=ae),ae.matrix.fromArray(le.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(le.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),_e===0&&(B.matrix.copy(ae.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),fe===!0&&B.cameras.push(ae)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let _e=f.getDepthInformation(X[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,s.renderState)}if(ie&&ie.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<X.length;_e++){let le=X[_e].camera;if(le){let Xe=x[le];Xe||(Xe=new Il,x[le]=Xe);let ae=f.getCameraImage(le);Xe.sourceTexture=ae}}}}for(let X=0;X<D.length;X++){let fe=S[X],ie=D[X];fe!==null&&ie!==void 0&&ie.update(fe,ne,c||o)}V&&V(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let $=new r0;$.setAnimationLoop(W),this.setAnimationLoop=function(K){V=K},this.dispose=function(){}}},FS=new ht,m0=new vt;m0.set(-1,0,0,0,1,0,0,0,1);OS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fs=null;ef=class{constructor(e={}){let{canvas:t=Sg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([dh,fh,hh]),x=new Set([si,vs,_a,Ao,ch,uh]),g=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,S=null,A=[],E=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,v=!1,C=null,B=null,F=null,P=null;this._outputColorSpace=Ai;let z=0,N=0,Q=null,H=-1,J=null,V=new Ct,W=new Ct,$=null,K=new ct(0),ne=0,X=t.width,fe=t.height,ie=1,te=null,he=null,_e=new Ct(0,0,X,fe),le=new Ct(0,0,X,fe),Xe=!1,ae=new Rr,ve=new Nu,we=!1,Fe=!1,be=new ht,ke=new k,Ye=new Ct,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Mt(){return Q===null?ie:1}let Y=n;function an(I,q){return t.getContext(I,q)}let wt,rn,Re,bt,Ke,xt,O,R,ee,Se,xe,Be,Le,pe,me,Ie,Ze,G,de,Me,Te,Ce,Pe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),Y===null){let q="webgl2";if(Y=an(q,I),Y===null)throw an(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(I){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),mt("WebGLRenderer: "+I.message),I}function pt(){wt=new Jw(Y),wt.init(),Te=new IS(Y,wt),rn=new zw(Y,wt,e,Te),Re=new RS(Y,wt),rn.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),B=Y.createFramebuffer(),F=Y.createFramebuffer(),P=Y.createFramebuffer(),bt=new $w(Y),Ke=new AS,xt=new BS(Y,wt,Re,Ke,rn,Te,bt),O=new Kw(w),R=new j1(Y),Ce=new Nw(Y,R),ee=new Zw(Y,R,bt,Ce),Se=new tE(Y,ee,R,Ce,bt),G=new eE(Y,rn,xt),me=new kw(Ke),xe=new mS(w,O,wt,rn,Ce,me),Be=new US(w,Ke),Le=new xS,pe=new SS(wt),Ze=new Uw(w,O,Re,Se,p,l),Ie=new CS(w,Se,rn),Pe=new NS(Y,bt,rn,Re),de=new Ow(Y,wt,bt),Me=new jw(Y,wt,bt),bt.programs=xe.programs,w.capabilities=rn,w.extensions=wt,w.properties=Ke,w.renderLists=Le,w.shadowMap=Ie,w.state=Re,w.info=bt}y!==si&&(T=new iE(y,t.width,t.height,a,s,r));let Ee=new xp(w,Y);this.xr=Ee,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let I=wt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=wt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(I){I===void 0||I===ie||(ie=I,this.setSize(X,fe,!1))},this.getSize=function(I){return I.set(X,fe)},this.setSize=function(I,q,ce=!0){if(Ee.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}X=I,fe=q,t.width=Math.floor(I*ie),t.height=Math.floor(q*ie),ce===!0&&(t.style.width=I+"px",t.style.height=q+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(X*ie,fe*ie).floor()},this.setDrawingBufferSize=function(I,q,ce){X=I,fe=q,ie=ce,t.width=Math.floor(I*ce),t.height=Math.floor(q*ce),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(y===si){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(V)},this.getViewport=function(I){return I.copy(_e)},this.setViewport=function(I,q,ce,se){I.isVector4?_e.set(I.x,I.y,I.z,I.w):_e.set(I,q,ce,se),Re.viewport(V.copy(_e).multiplyScalar(Mt()).round())},this.getScissor=function(I){return I.copy(le)},this.setScissor=function(I,q,ce,se){I.isVector4?le.set(I.x,I.y,I.z,I.w):le.set(I,q,ce,se),Re.scissor(W.copy(le).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(I){Re.setScissorTest(Xe=I)},this.setOpaqueSort=function(I){te=I},this.setTransparentSort=function(I){he=I},this.getClearColor=function(I){return I.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,ce=!0){let se=0;if(I){let re=!1;if(Q!==null){let Ue=Q.texture.format;re=m.has(Ue)}if(re){let Ue=Q.texture.type,je=x.has(Ue),Ne=Ze.getClearColor(),We=Ze.getClearAlpha(),nt=Ne.r,at=Ne.g,Tt=Ne.b;je?(g[0]=nt,g[1]=at,g[2]=Tt,g[3]=We,Y.clearBufferuiv(Y.COLOR,0,g)):(M[0]=nt,M[1]=at,M[2]=Tt,M[3]=We,Y.clearBufferiv(Y.COLOR,0,M))}else se|=Y.COLOR_BUFFER_BIT}q&&(se|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(se|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&Y.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),T!==null&&T.dispose(),Ze.dispose(),Le.dispose(),pe.dispose(),xt.dispose(),Ke.dispose(),O.dispose(),Se.dispose(),ee.dispose(),Ce.dispose(),Pe.dispose(),xe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Ks),Ee.removeEventListener("sessionend",Cn),cs.stop()};function ut(I){I.preventDefault(),El("WebGLRenderer: Context Lost."),v=!0}function $e(){El("WebGLRenderer: Context Restored."),v=!1;let I=bt.autoReset,q=Ie.enabled,ce=Ie.autoUpdate,se=Ie.needsUpdate,re=Ie.type;pt(),bt.autoReset=I,Ie.enabled=q,Ie.autoUpdate=ce,Ie.needsUpdate=se,Ie.type=re}function Qe(I){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Et(I){let q=I.target;q.removeEventListener("dispose",Et),vn(q)}function vn(I){Ei(I),Ke.remove(I)}function Ei(I){let q=Ke.get(I).programs;q!==void 0&&(q.forEach(function(ce){xe.releaseProgram(ce)}),(I.isShaderMaterial||I.isNodeMaterial)&&xe.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,ce,se,re,Ue){q===null&&(q=st);let je=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ne=Lc(I,q,ce,se,re);Re.setMaterial(se,je);let We=ce.index,nt=1;if(se.wireframe===!0){if(We=ee.getWireframeAttribute(ce),We===void 0)return;nt=2}let at=ce.drawRange,Tt=ce.attributes.position,tt=at.start*nt,ft=(at.start+at.count)*nt;Ue!==null&&(tt=Math.max(tt,Ue.start*nt),ft=Math.min(ft,(Ue.start+Ue.count)*nt)),We!==null?(tt=Math.max(tt,0),ft=Math.min(ft,We.count)):Tt!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Tt.count));let ln=ft-tt;if(ln<0||ln===1/0)return;Ce.setup(re,se,Ne,ce,We);let on,Yt=de;if(We!==null&&(on=R.get(We),Yt=Me,Yt.setIndex(on)),re.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Mt()),Yt.setMode(Y.LINES)):Yt.setMode(Y.TRIANGLES);else if(re.isLine){let Rn=se.linewidth;Rn===void 0&&(Rn=1),Re.setLineWidth(Rn*Mt()),re.isLineSegments?Yt.setMode(Y.LINES):re.isLineLoop?Yt.setMode(Y.LINE_LOOP):Yt.setMode(Y.LINE_STRIP)}else re.isPoints?Yt.setMode(Y.POINTS):re.isSprite&&Yt.setMode(Y.TRIANGLES);if(re.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Rn=re._multiDrawStarts,et=re._multiDrawCounts,Fn=re._multiDrawCount,Dt=We?R.get(We).bytesPerElement:1,Bn=Ke.get(se).currentProgram.getUniforms();for(let Qn=0;Qn<Fn;Qn++)Bn.setValue(Y,"_gl_DrawID",Qn),Yt.render(Rn[Qn]/Dt,et[Qn])}else if(re.isInstancedMesh)Yt.renderInstances(tt,ln,re.count);else if(ce.isInstancedBufferGeometry){let Rn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,et=Math.min(ce.instanceCount,Rn);Yt.renderInstances(tt,ln,et)}else Yt.render(tt,ln)};function Ja(I,q,ce,se){C!==null&&I.isNodeMaterial&&C.setObject(se,I),we===!0&&me.setState(I,ce,!1),I.transparent===!0&&I.side===On&&I.forceSinglePass===!1?(I.side=yi,I.needsUpdate=!0,Js(I,q,se),I.side=Nr,I.needsUpdate=!0,Js(I,q,se),I.side=On):Js(I,q,se)}this.compile=function(I,q,ce=null){ce===null&&(ce=I),C!==null&&C.renderStart(I,q,ce),S=pe.get(ce),S.init(q),E.push(S),ce.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),I!==ce&&I.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),Fe=this.localClippingEnabled,we=me.init(this.clippingPlanes,Fe),we===!0&&me.setGlobalState(this.clippingPlanes,q),C!==null&&Ie.render(S.state.shadowsArray,ce,q);let se=new Set;return I.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ue=re.material;if(Ue)if(Array.isArray(Ue))for(let je=0;je<Ue.length;je++){let Ne=Ue[je];Ja(Ne,ce,q,re),se.add(Ne)}else Ja(Ue,ce,q,re),se.add(Ue)}),S=E.pop(),C!==null&&C.renderEnd(),se},this.compileAsync=function(I,q,ce=null){let se=this.compile(I,q,ce);return new Promise(re=>{function Ue(){if(se.forEach(function(je){let We=Ke.get(je).currentProgram;(We===void 0||We.isReady())&&se.delete(je)}),se.size===0){re(I);return}setTimeout(Ue,10)}wt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Io=null;function Pc(I){Io&&Io(I)}function Ks(){cs.stop()}function Cn(){cs.start()}let cs=new r0;cs.setAnimationLoop(Pc),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(I){Io=I,Ee.setAnimationLoop(I),I===null?cs.stop():cs.start()},Ee.addEventListener("sessionstart",Ks),Ee.addEventListener("sessionend",Cn),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;C!==null&&C.renderStart(I,q);let ce=Ee.enabled===!0&&Ee.isPresenting===!0,se=T!==null&&(Q===null||ce)&&T.begin(w,Q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(q),q=Ee.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,q,Q),S=pe.get(I,E.length),S.init(q),S.state.textureUnits=xt.getTextureUnits(),E.push(S),be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ve.setFromArrayCamera(q):ae.setFromProjectionMatrix(be,ji,q.reversedDepth),Fe=this.localClippingEnabled,we=me.init(this.clippingPlanes,Fe),D=Le.get(I,A.length),D.init(),A.push(D),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let je=w.xr.getDepthSensingMesh();je!==null&&Po(je,q,-1/0,w.sortObjects)}Po(I,q,0,w.sortObjects),D.finish(),C!==null&&C.updateLights(S.state.lightsArray),w.sortObjects===!0&&D.sort(te,he),ot=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ot&&Ze.addToRenderList(D,I),this.info.autoReset===!0&&this.info.reset(),we===!0&&me.beginShadows();let re=S.state.shadowsArray;if(Ie.render(re,I,q),we===!0&&me.endShadows(),(se&&T.hasRenderPass())===!1){let je=D.opaque,Ne=D.transmissive;if(S.setupLights(),q.isArrayCamera){let We=q.cameras;if(Ne.length>0)for(let nt=0,at=We.length;nt<at;nt++){let Tt=We[nt];ja(je,Ne,I,Tt)}ot&&Ze.render(I);for(let nt=0,at=We.length;nt<at;nt++){let Tt=We[nt];Za(D,I,Tt,Tt.viewport)}}else Ne.length>0&&ja(je,Ne,I,q),ot&&Ze.render(I),Za(D,I,q)}Q!==null&&N===0&&(xt.updateMultisampleRenderTarget(Q),xt.updateRenderTargetMipmap(Q)),se&&T.end(w),I.isScene===!0&&I.onAfterRender(w,I,q),Ce.resetDefaultState(),H=-1,J=null,E.pop(),E.length>0?(S=E[E.length-1],xt.setTextureUnits(S.state.textureUnits),we===!0&&me.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?D=A[A.length-1]:D=null,C!==null&&C.renderEnd()};function Po(I,q,ce,se){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let je=q.isArrayCamera?ve:ae;if(!I.frustumCulled||I.intersectsFrustum(je)){se&&Ye.setFromMatrixPosition(I.matrixWorld).applyMatrix4(be);let Ne=Se.update(I),We=I.material;We.visible&&D.push(I,Ne,We,ce,Ye.z,null,q)}}else if(I.isMesh||I.isLine||I.isPoints){let je=q.isArrayCamera?ve:ae;if(!I.frustumCulled||I.intersectsFrustum(je)){let Ne=Se.update(I),We=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ye.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ye.copy(Ne.boundingSphere.center)),Ye.applyMatrix4(I.matrixWorld).applyMatrix4(be)),Array.isArray(We)){let nt=Ne.groups;for(let at=0,Tt=nt.length;at<Tt;at++){let tt=nt[at],ft=We[tt.materialIndex];ft&&ft.visible&&D.push(I,Ne,ft,ce,Ye.z,tt,q)}}else We.visible&&D.push(I,Ne,We,ce,Ye.z,null,q)}}}let Ue=I.children;for(let je=0,Ne=Ue.length;je<Ne;je++)Po(Ue[je],q,ce,se)}function Za(I,q,ce,se){let{opaque:re,transmissive:Ue,transparent:je}=I;S.setupLightsView(ce),we===!0&&me.setGlobalState(w.clippingPlanes,ce),se&&Re.viewport(V.copy(se)),re.length>0&&Lo(re,q,ce),Ue.length>0&&Lo(Ue,q,ce),je.length>0&&Lo(je,q,ce),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ja(I,q,ce,se){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[se.id]===void 0){let tt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[se.id]=new pn(1,1,{generateMipmaps:!0,type:tt?zn:si,minFilter:is,samples:Math.max(4,rn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let Ue=S.state.transmissionRenderTarget[se.id],je=se.viewport||V;Ue.setSize(je.z*w.transmissionResolutionScale,je.w*w.transmissionResolutionScale);let Ne=w.getRenderTarget(),We=w.getActiveCubeFace(),nt=w.getActiveMipmapLevel();w.setRenderTarget(Ue),w.getClearColor(K),ne=w.getClearAlpha(),ne<1&&w.setClearColor(16777215,.5),w.clear(),ot&&Ze.render(ce);let at=w.toneMapping;w.toneMapping=Ps;let Tt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),S.setupLightsView(se),we===!0&&me.setGlobalState(w.clippingPlanes,se),Lo(I,ce,se),xt.updateMultisampleRenderTarget(Ue),xt.updateRenderTargetMipmap(Ue),wt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,ln=q.length;ft<ln;ft++){let on=q[ft],{object:Yt,geometry:Rn,material:et,group:Fn}=on;if(et.side===On&&Yt.layers.test(se.layers)){let Dt=et.side;et.side=yi,et.needsUpdate=!0,Fo(Yt,ce,se,Rn,et,Fn),et.side=Dt,et.needsUpdate=!0,tt=!0}}tt===!0&&(xt.updateMultisampleRenderTarget(Ue),xt.updateRenderTargetMipmap(Ue))}w.setRenderTarget(Ne,We,nt),w.setClearColor(K,ne),Tt!==void 0&&(se.viewport=Tt),w.toneMapping=at}function Lo(I,q,ce){let se=q.isScene===!0?q.overrideMaterial:null;for(let re=0,Ue=I.length;re<Ue;re++){let je=I[re],{object:Ne,geometry:We,group:nt}=je,at=je.material;at.allowOverride===!0&&se!==null&&(at=se),Ne.layers.test(ce.layers)&&Fo(Ne,q,ce,We,at,nt)}}function Fo(I,q,ce,se,re,Ue){C!==null&&re.isNodeMaterial&&C.setObject(I,re),I.onBeforeRender(w,q,ce,se,re,Ue),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(w,q,ce,se,I,Ue),re.transparent===!0&&re.side===On&&re.forceSinglePass===!1?(re.side=yi,re.needsUpdate=!0,w.renderBufferDirect(ce,q,se,re,I,Ue),re.side=Nr,re.needsUpdate=!0,w.renderBufferDirect(ce,q,se,re,I,Ue),re.side=On):w.renderBufferDirect(ce,q,se,re,I,Ue),I.onAfterRender(w,q,ce,se,re,Ue)}function Uo(I){let q=0;for(let ce of I)ce.texture!==null&&q++;return q}function Js(I,q,ce){q.isScene!==!0&&(q=st);let se=Ke.get(I),re=S.state.lights,Ue=S.state.shadowsArray,je=re.state.version,Ne=xe.getParameters(I,re.state,Ue,q,ce,S.state.lightProbeGridArray),We=xe.getProgramCacheKey(Ne),nt=se.programs;se.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,se.fog=q.fog;let at=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;se.envMap=O.get(I.envMap||se.environment,at),se.envMapRotation=se.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",Et),nt=new Map,se.programs=nt,se.programVariants=new Map);let Tt=nt.get(We);if(Tt!==void 0){if(se.currentProgram===Tt&&se.lightsStateVersion===je)return $a(I,Ne),Tt}else Ne.uniforms=xe.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ce,Ne),I.onBeforeCompile(Ne,w),Tt=xe.acquireProgram(Ne,We),nt.set(We,Tt),se.uniforms=Ne.uniforms;let tt=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=me.uniform),$a(I,Ne),se.needsLights=tl(I),se.lightsStateVersion=je,se.needsLights&&(tt.ambientLightColor.value=re.state.ambient,tt.sunLights.value=re.state.sun,tt.sunLightShadows.value=re.state.sunShadow,tt.directionalLights.value=re.state.directional,tt.directionalLightShadows.value=re.state.directionalShadow,tt.spotLights.value=re.state.spot,tt.spotLightShadows.value=re.state.spotShadow,tt.rectAreaLights.value=re.state.rectArea,tt.ltc_1.value=re.state.rectAreaLTC1,tt.ltc_2.value=re.state.rectAreaLTC2,tt.pointLights.value=re.state.point,tt.pointLightShadows.value=re.state.pointShadow,tt.hemisphereLights.value=re.state.hemi,tt.sunShadowMatrix.value=re.state.sunShadowMatrix,tt.sunShadowCascade.value=re.state.sunShadowCascade,tt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,tt.spotLightMatrix.value=re.state.spotLightMatrix,tt.spotLightMap.value=re.state.spotLightMap,tt.pointShadowMatrix.value=re.state.pointShadowMatrix),se.numLightProbeGrids=Uo(S.state.lightProbeGridArray),se.currentProgram=Tt,se.uniformsList=null,Tt}function jr(I,q,ce,se,re){let Ue=Ke.get(I),je=Ue.currentProgram.id+","+se+","+re,Ne=Ue.programVariants.get(je);return Ne===void 0?(Ne=Js(I,q,ce),Ue.programVariants.set(je,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=se,Ue.toneMapping=re),Ne}function Ar(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=Ea.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function $a(I,q){let ce=Ke.get(I);ce.outputColorSpace=q.outputColorSpace,ce.batching=q.batching,ce.batchingColor=q.batchingColor,ce.instancing=q.instancing,ce.instancingColor=q.instancingColor,ce.instancingMorph=q.instancingMorph,ce.skinning=q.skinning,ce.morphTargets=q.morphTargets,ce.morphNormals=q.morphNormals,ce.morphColors=q.morphColors,ce.morphTargetsCount=q.morphTargetsCount,ce.numClippingPlanes=q.numClippingPlanes,ce.numIntersection=q.numClipIntersection,ce.vertexAlphas=q.vertexAlphas,ce.vertexTangents=q.vertexTangents,ce.toneMapping=q.toneMapping}function Lc(I,q,ce,se,re){q.isScene!==!0&&(q=st),xt.resetTextureUnits();let Ue=q.fog,je=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?q.environment:null,Ne=Q===null?w.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wt.workingColorSpace,We=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,nt=O.get(se.envMap||je,We),at=se.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Tt=!!ce.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ce.morphAttributes.position,ft=!!ce.morphAttributes.normal,ln=!!ce.morphAttributes.color,on=Ps;se.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(on=w.toneMapping);let Yt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Rn=Yt!==void 0?Yt.length:0,et=Ke.get(se),Fn=S.state.lights;if(we===!0&&(Fe===!0||I!==J)){let Kt=I===J&&se.id===H;me.setState(se,I,Kt)}let Dt=!1,Bn=!1;se.version===et.__version?et.needsLights&&et.lightsStateVersion!==Fn.state.version||re.isBatchedMesh&&et.batching===!1||!re.isBatchedMesh&&et.batching===!0||re.isBatchedMesh&&et.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&et.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&et.instancing===!1||!re.isInstancedMesh&&et.instancing===!0||re.isSkinnedMesh&&et.skinning===!1||!re.isSkinnedMesh&&et.skinning===!0||re.isInstancedMesh&&et.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&et.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&et.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&et.instancingMorph===!1&&re.morphTexture!==null||et.envMap!==nt||se.fog===!0&&et.fog!==Ue||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==me.numPlanes||et.numIntersection!==me.numIntersection)||et.vertexAlphas!==at||et.vertexTangents!==Tt||et.morphTargets!==tt||et.morphNormals!==ft||et.morphColors!==ln||et.morphTargetsCount!==Rn||et.numLightProbeGrids!==Uo(S.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==Ne||et.toneMapping!==on)&&(Bn=!0):(Dt=!0,et.__version=se.version);let Qn=et.currentProgram;(Dt===!0||Bn===!0)&&(Qn=Bn===!0?jr(se,q,re,Ne,on):Js(se,q,re),C&&se.isNodeMaterial&&C.onUpdateProgram(se,Qn,et));let $r=!1,Ii=!1,ci=!1,Nt=Qn.getUniforms(),In=et.uniforms;if(Re.useProgram(Qn.program)&&($r=!0,Ii=!0,ci=!0),se.id!==H&&(H=se.id,Ii=!0),$r||J!==I){Re.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Nt.setValue(Y,"projectionMatrix",I.projectionMatrix),Nt.setValue(Y,"viewMatrix",I.matrixWorldInverse);let b=Nt.map.cameraPosition;b!==void 0&&b.setValue(Y,ke.setFromMatrixPosition(I.matrixWorld)),rn.logarithmicDepthBuffer&&Nt.setValue(Y,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Nt.setValue(Y,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,Ii=!0,ci=!0)}if(et.needsLights&&(Fn.state.sunShadowMap.length>0&&Nt.setValue(Y,"sunShadowMap",Fn.state.sunShadowMap,xt),Fn.state.directionalShadowMap.length>0&&Nt.setValue(Y,"directionalShadowMap",Fn.state.directionalShadowMap,xt),Fn.state.spotShadowMap.length>0&&Nt.setValue(Y,"spotShadowMap",Fn.state.spotShadowMap,xt),Fn.state.pointShadowMap.length>0&&Nt.setValue(Y,"pointShadowMap",Fn.state.pointShadowMap,xt)),re.isSkinnedMesh){Nt.setOptional(Y,re,"bindMatrix"),Nt.setOptional(Y,re,"bindMatrixInverse");let Kt=re.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Nt.setValue(Y,"boneTexture",Kt.boneTexture,xt))}re.isBatchedMesh&&(Nt.setOptional(Y,re,"batchingTexture"),Nt.setValue(Y,"batchingTexture",re._matricesTexture,xt),Nt.setOptional(Y,re,"batchingIdTexture"),Nt.setValue(Y,"batchingIdTexture",re._indirectTexture,xt),Nt.setOptional(Y,re,"batchingColorTexture"),re._colorsTexture!==null&&Nt.setValue(Y,"batchingColorTexture",re._colorsTexture,xt));let Pi=ce.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&G.update(re,ce,Qn),(Ii||et.receiveShadow!==re.receiveShadow)&&(et.receiveShadow=re.receiveShadow,Nt.setValue(Y,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&q.environment!==null&&(In.envMapIntensity.value=q.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=zS()),Ii){if(Nt.setValue(Y,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&el(In,ci),Ue&&se.fog===!0&&Be.refreshFogUniforms(In,Ue),Be.refreshMaterialUniforms(In,se,ie,fe,S.state.transmissionRenderTarget[I.id]),et.needsLights&&et.numLightProbeGrids>0){let Kt=_,b=0;for(let dt of S.state.lightProbeGridArray)dt.texture!==null&&(Kt.textures[b]=dt.texture,Kt.min[b]=dt.boundingBox.min,Kt.max[b]=dt.boundingBox.max,Kt.resolution[b]=dt.resolution,Kt.intensity[b]=dt.intensity,b++);for(let dt in Kt)Kt[dt].length=b;In.probesSH.value=Kt.textures,In.probesMin.value=Kt.min,In.probesMax.value=Kt.max,In.probesResolution.value=Kt.resolution,In.probesIntensity.value=Kt.intensity}Ea.upload(Y,Ar(et),In,xt)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ea.upload(Y,Ar(et),In,xt),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Nt.setValue(Y,"center",re.center),Nt.setValue(Y,"modelViewMatrix",re.modelViewMatrix),Nt.setValue(Y,"normalMatrix",re.normalMatrix),Nt.setValue(Y,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){let Kt=se.uniformsGroups;for(let b=0,dt=Kt.length;b<dt;b++){let Si=Kt[b];Pe.update(Si,Qn),Pe.bind(Si,Qn)}}return Qn}function el(I,q){I.ambientLightColor.needsUpdate=q,I.sunLights.needsUpdate=q,I.sunLightShadows.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function tl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(I,q,ce){let se=Ke.get(I);se.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ke.get(I.texture).__webglTexture=q,Ke.get(I.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ce,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let ce=Ke.get(I);ce.__webglFramebuffer=q,ce.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,ce=0){Q=I,z=q,N=ce;let se=null,re=!1,Ue=!1;if(I){let Ne=Ke.get(I);if(Ne.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(Y.FRAMEBUFFER,Ne.__webglFramebuffer),V.copy(I.viewport),W.copy(I.scissor),$=I.scissorTest,Re.viewport(V),Re.scissor(W),Re.setScissorTest($),H=-1;return}else if(Ne.__webglFramebuffer===void 0)xt.setupRenderTarget(I);else if(Ne.__hasExternalTextures)xt.rebindTextures(I,Ke.get(I.texture).__webglTexture,Ke.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let at=I.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&Ke.has(at)&&(I.width!==at.image.width||I.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(I)}}let We=I.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ue=!0);let nt=Ke.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?se=nt[q][ce]:se=nt[q],re=!0):I.samples>0&&xt.useMultisampledRTT(I)===!1?se=Ke.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?se=nt[ce]:se=nt,V.copy(I.viewport),W.copy(I.scissor),$=I.scissorTest}else V.copy(_e).multiplyScalar(ie).round(),W.copy(le).multiplyScalar(ie).round(),$=Xe;if(ce!==0&&(se=B),Re.bindFramebuffer(Y.FRAMEBUFFER,se)&&Re.drawBuffers(I,se),Re.viewport(V),Re.scissor(W),Re.setScissorTest($),re){let Ne=Ke.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ne.__webglTexture,ce)}else if(Ue){let Ne=q;for(let We=0;We<I.textures.length;We++){let nt=Ke.get(I.textures[We]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+We,nt.__webglTexture,ce,Ne)}}else if(I!==null&&ce!==0){let Ne=Ke.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ne.__webglTexture,ce)}H=-1};function Fc(I){let q=Ke.get(I);return(q.__readFormat!==I.format||q.__readType!==I.type)&&(q.__readFormat=I.format,q.__readType=I.type,q.__formatReadable=rn.textureFormatReadable(I.format),q.__typeReadable=rn.textureTypeReadable(I.type)),q}this.readRenderTargetPixels=function(I,q,ce,se,re,Ue,je,Ne=0){if(!(I&&I.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We){let nt=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,We);try{let at=I.textures[Ne],Tt=at.format,tt=at.type;I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);let ft=Fc(at);if(ft.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-se&&ce>=0&&ce<=I.height-re&&Y.readPixels(q,ce,se,re,Te.convert(Tt),Te.convert(tt),Ue)}finally{Re.bindFramebuffer(Y.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,q,ce,se,re,Ue,je,Ne=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We)if(q>=0&&q<=I.width-se&&ce>=0&&ce<=I.height-re){let nt=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,We);let at=I.textures[Ne],Tt=at.format,tt=at.type;I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);let ft=Fc(at);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ln),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ue.byteLength,Y.STREAM_READ),Y.readPixels(q,ce,se,re,Te.convert(Tt),Te.convert(tt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(Y.READ_FRAMEBUFFER,nt);let on=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await bg(Y,on,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ln),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ue),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ln),Y.deleteSync(on),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,ce=0){let se=Math.pow(2,-ce),re=Math.floor(I.image.width*se),Ue=Math.floor(I.image.height*se),je=q!==null?q.x:0,Ne=q!==null?q.y:0;xt.setTexture2D(I,0),Re.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ce,0,0,je,Ne,re,Ue),Re.unbindTexture()},this.copyTextureToTexture=function(I,q,ce=null,se=null,re=0,Ue=0){let je,Ne,We,nt,at,Tt,tt,ft,ln,on=I.isCompressedTexture?I.mipmaps[Ue]:I.image;if(ce!==null)je=ce.max.x-ce.min.x,Ne=ce.max.y-ce.min.y,We=ce.isBox3?ce.max.z-ce.min.z:1,nt=ce.min.x,at=ce.min.y,Tt=ce.isBox3?ce.min.z:0;else{let Nt=Math.pow(2,-re);je=Math.floor(I.width*Nt),Ne=Math.floor(I.height*Nt),I.isDataArrayTexture?We=on.depth:I.isData3DTexture?We=Math.floor(on.depth*Nt):We=1,nt=0,at=0,Tt=0}se!==null?(tt=se.x,ft=se.y,ln=se.z):(tt=0,ft=0,ln=0);let Yt=Te.convert(q.format),Rn=Te.convert(q.type),et;q.isData3DTexture?(xt.setTexture3D(q,0),et=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(xt.setTexture2DArray(q,0),et=Y.TEXTURE_2D_ARRAY):(xt.setTexture2D(q,0),et=Y.TEXTURE_2D),Re.activeTexture(Y.TEXTURE0),Re.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),Re.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Re.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let Fn=Re.getParameter(Y.UNPACK_ROW_LENGTH),Dt=Re.getParameter(Y.UNPACK_IMAGE_HEIGHT),Bn=Re.getParameter(Y.UNPACK_SKIP_PIXELS),Qn=Re.getParameter(Y.UNPACK_SKIP_ROWS),$r=Re.getParameter(Y.UNPACK_SKIP_IMAGES);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,on.width),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,on.height),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,nt),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,at),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tt);let Ii=I.isDataArrayTexture||I.isData3DTexture,ci=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let Nt=Ke.get(I),In=Ke.get(q),Pi=Ke.get(Nt.__renderTarget),Kt=Ke.get(In.__renderTarget);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let b=0;b<We;b++)Ii&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(I).__webglTexture,re,Tt+b),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(q).__webglTexture,Ue,ln+b)),Y.blitFramebuffer(nt,at,nt+je,at+Ne,tt,ft,tt+je,ft+Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(re!==0||I.isRenderTargetTexture||Ke.has(I)){let Nt=Ke.get(I),In=Ke.get(q);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,F),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,P);for(let Pi=0;Pi<We;Pi++)Ii?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Nt.__webglTexture,re,Tt+Pi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Nt.__webglTexture,re),ci?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,In.__webglTexture,Ue,ln+Pi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,In.__webglTexture,Ue),re!==0?Y.blitFramebuffer(nt,at,nt+je,at+Ne,tt,ft,tt+je,ft+Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):ci?Y.copyTexSubImage3D(et,Ue,tt,ft,ln+Pi,nt,at,je,Ne):Y.copyTexSubImage2D(et,Ue,tt,ft,nt,at,je,Ne);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ci?I.isDataTexture||I.isData3DTexture?Y.texSubImage3D(et,Ue,tt,ft,ln,je,Ne,We,Yt,Rn,on.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(et,Ue,tt,ft,ln,on.width,on.height,We,Yt,on.data):Y.texSubImage3D(et,Ue,tt,ft,ln,je,Ne,We,Yt,Rn,on):I.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ue,tt,ft,je,Ne,Yt,Rn,on.data):I.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ue,tt,ft,on.width,on.height,Yt,on.data):Y.texSubImage2D(Y.TEXTURE_2D,Ue,tt,ft,je,Ne,Yt,Rn,on);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,Fn),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,Bn),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,Qn),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,$r),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(et),Re.unbindTexture()},this.initRenderTarget=function(I){Ke.get(I).__webglFramebuffer===void 0&&xt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?xt.setTextureCube(I,0):I.isData3DTexture?xt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?xt.setTexture2DArray(I,0):xt.setTexture2D(I,0),Re.unbindTexture()},this.resetState=function(){z=0,N=0,Q=null,Re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}});var E0={};zo(E0,{EDGE:()=>rc,GLIM:()=>of,HOURS:()=>vo,MOON:()=>af,dimmer:()=>Sp,evening:()=>_n,holdHour:()=>XS,passEvening:()=>lf,reach:()=>Ns,setHour:()=>yo});function yo(i){i=(i%24+24)%24;let e=0;for(;vo[e+1][0]<=i;)e++;let t=wp[vo[e][1]],n=wp[vo[e+1][1]],s=WS((i-vo[e][0])/(vo[e+1][0]-vo[e][0])),r=(o,a,l)=>o.set(Ta(a[0],l[0],s),Ta(a[1],l[1],s),Ta(a[2],l[2],s));of.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(af.value,t.ice,n.ice),r(rc.value,t.edge,n.edge),r(_n.dim,t.dim,n.dim),r(_n.sun,t.sun,n.sun),_n.sky.setRGB(...t.sky.map((o,a)=>Ta(o,n.sky[a],s))),_n.fog.setRGB(...t.fog.map((o,a)=>Ta(o,n.fog[a],s)));for(let o of["n","red","glass"])_n[o]=Ta(t[o],n[o],s);_n.hour=i,Ns.value=3.4+4.6*_n.n}function XS(i,e){w0=i,rf=!e,e&&yo(i??Ep())}function lf(i){let e=w0??Ep();if(rf){let t=((e-_n.hour)%24+36)%24-12;rf=Math.abs(t)>.01,yo(rf?_n.hour+t*(1-Math.exp(-i*5)):e);return}(_0+=i)>2&&(_0=0,yo(e))}function Sp(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=_n.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var VS,QS,WS,Ta,wp,vo,y0,sc,_n,Ns,of,af,rc,Ep,_0,w0,rf,Da=yn(()=>{ri();({min:VS,max:QS}=Math),WS=i=>(i=VS(1,QS(0,i)),i*i*(3-2*i)),Ta=(i,e,t)=>i+(e-i)*t,wp={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},vo=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],y0=i=>new ct(i).toArray();for(let i of Object.values(wp))i.sky=y0(i.sky),i.fog=y0(i.fog);sc=()=>new k,_n={hour:0,n:0,red:0,glass:.69,sky:new ct,fog:new ct,dim:sc(),sun:sc()},Ns={value:3.4},of={value:Array.from({length:5},sc)},af={value:sc()},rc={value:sc()};Ep=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},_0=0,w0=null,rf=!1;yo(Ep())});var Ip={};zo(Ip,{BK:()=>D0,BRUSH:()=>M0,DABS:()=>Rp,FBT:()=>ys,FIELD:()=>uf,FULL_QUAD:()=>ac,LAMP:()=>Dp,LAMPS:()=>ff,MAX_LIGHTS:()=>S0,NOISE:()=>_o,OWN:()=>C0,SUNBEAM:()=>hf,add:()=>B0,bakeDabs:()=>tM,bakeNoise:()=>Bp,ball:()=>nM,between:()=>T0,capsule:()=>iM,grassPaint:()=>sM,lamps:()=>Cp,mood:()=>Tp,paint:()=>R0,reseed:()=>b0,rnd:()=>bp,smooth:()=>jS,wind:()=>oc,wrap:()=>$S});function Bp(i){let e=new pn(1024,1024,{type:zn,depthBuffer:!1,generateMipmaps:!0,minFilter:is,wrapS:zi,wrapT:zi}),t=new Ht(new bn(2,2),new jt({depthTest:!1,vertexShader:ac,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new bi;n.add(t),i.setRenderTarget(e),i.render(n,new Wi),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),ys.value=e.texture}function tM(i){let e=new pn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:is,wrapS:zi,wrapT:zi,anisotropy:4}),t=new jt({depthTest:!1,vertexShader:ac,fragmentShader:"varying vec2 v;"+_o+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new bn(2,2),t);n.frustumCulled=!1;let s=new bi;s.add(n),i.setRenderTarget(e),i.render(s,new Wi),i.setRenderTarget(null),Rp.value=e.texture}function R0(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if(Mp[a])return Mp[a];let l=new Pr({color:i,emissive:e});return l.onBeforeCompile=c=>{c.uniforms.lp=Cp,c.uniforms.rch=Ns,c.uniforms.bk=D0,c.uniforms.dabs=Rp,c.uniforms.own=C0,c.uniforms.wt=oc.time,c.uniforms.fbt=ys,c.uniforms.md=Tp,c.uniforms.fq={value:t},c.uniforms.vy={value:n},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+_o+hf+Dp+eM).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},l.customProgramCacheKey=()=>"paint"+s+r+o,Mp[a]=l}function B0(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function sM(i,{tip:e=.4,stiff:t=1}={}){let n=new Pr({color:i,side:On});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:Cp,rch:Ns,md:Tp,wt:oc.time,press:oc.press,ring:oc.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${_o}${hf}${Dp}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${uf.x.toFixed(2)},${uf.z.toFixed(2)}))/${uf.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+_o+hf).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var YS,qS,KS,JS,ZS,S0,M0,cf,b0,bp,T0,jS,$S,_o,Tp,hf,oc,ff,Dp,Cp,ac,D0,Rp,C0,eM,ys,Mp,nM,iM,uf,lc=yn(()=>{ri();Da();({sin:YS,cos:qS,min:KS,max:JS,atan2:ZS}=Math),S0=9,M0={look:.4,power:.165,period:4,stroke:.1},cf=7,b0=i=>{cf=i},bp=()=>(cf=cf*16807%2147483647,cf/2147483647),T0=(i,e)=>i+(e-i)*bp(),jS=(i,e,t)=>(t=KS(1,JS(0,(t-i)/(e-i))),t*t*(3-2*t)),$S=i=>ZS(YS(i),qS(i)),_o=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Tp={value:Array.from({length:9},()=>new k)},hf=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,oc={time:{value:0},press:{value:null},ring:{value:new k(0,0,-9)}},ff=S0+2,Dp=`uniform vec4 lp[${ff}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${ff};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,Cp={value:Array.from({length:ff},()=>new Ct(0,-9,0,0))},ac="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",D0={value:1.3*M0.look},Rp={value:null},C0={value:new ht},eM=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,ys={value:null};Mp={};nM=new St(1,32,22),iM=(i,e)=>new gs(i,e,8,20);uf={x:0,z:-.5,size:27,n:128}});var I0,P0,L0,F0=yn(()=>{I0="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",P0="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",L0="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function cM(){let i=new Int16Array(Pp(I0)),e=new Uint8Array(Pp(L0)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,l,c]=[0,1,2].map(p=>i[o*3+p]/2e4),u=Ti(.74,.51,l)*Ti(0,.16,Math.abs(c)),f=Ti(-.12,.12,a),h=c>0?5:7,d=Ti(gf-.17,gf+.15,l);for(let p of[0,1])!n[o*4+p]&&d&&(s[o*4+2]+=s[o*4+p]*d,s[o*4+p]*=1-d,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,h,h+1,0],o*4),s.set([1-u,u*(1-f),u*f,0],o*4))}let r=new qt().setIndex(new dn(new Uint16Array(Pp(P0)),1));return r.setAttribute("position",new dn(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new dn(n,4)),r.setAttribute("skinWeight",new dn(s,4)),r.computeVertexNormals(),r}function Af(i,e=26){let t=[],n=[],s=e+1;for(let[a,l,c,u]of i)for(let f=0;f<=e;f++){let h=f/e*2*ks,d=Ra(h),p=wo(h);t.push(Math.sign(p)*Math.abs(p)**.9*u*(1+.1*d*Ti(.08,.12,l)),a,c+d*l)}for(let a=0;a+1<i.length;a++)for(let l=0;l<e;l++){let c=a*s+l,u=c+s;n.push(c,c+1,u,c+1,u+1,u)}let r=new qt().setIndex(n);r.setAttribute("position",new _t(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let l=a*s,c=l+e,u=new k().fromBufferAttribute(o,l).add(new k().fromBufferAttribute(o,c)).normalize();o.setXYZ(l,u.x,u.y,u.z),o.setXYZ(c,u.x,u.y,u.z)}return r}function uM(){let i=[];for(let r=0;r+1<df.length;r++)for(let o of r<9?[0,.5]:[0])i.push(df[r].map((a,l)=>zs(a,df[r+1][l],o)));i.push(df.at(-1));let e=Af(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=Ti(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new dn(n,4)),e.setAttribute("skinWeight",new dn(s,4)),e}function hM(){let i=Af([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-mf,.125,.036,.065],[-mf,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-mf+.013*Ti(-.035,-.022,n)*(1-Ti(.02,.06,n)))}return i.computeVertexNormals(),i}function xf({add:i,ball:e,capsule:t,paint:n}=Ip,s=!1,r=null){let o=mf+(s?.034:0),a=Ca-Os-o,l=new yt,c=new yt,u={root:l,body:c};l.rotation.order="YXZ",l.add(c);let f=(z,N)=>"#"+new ct(z).multiplyScalar(N).getHexString(),h=r?r[1]:"#c58a55",d="#3a2530",p="#f6ead8",y="#f0c4a4",m=(z,N,Q,H=c,J=e,V,W)=>i(H,J,n(Q,{...W,own:!0}),z,V,N);u.knee=[],u.ankle=[];let x=[];u.leg=[-1,1].map((z,N)=>{let Q=new yt,H=u.knee[N]=new yt,J=u.ankle[N]=new yt;Q.rotation.order="ZYX",Q.position.set(z*.085,Ca,0),l.add(Q),H.position.y=-Os,Q.add(H),J.position.y=-a,H.add(J),m([0,0,0],1,"#2e2747",Q,z0(Os,.078,.056)),m([0,0,0],1,"#2e2747",H,z0(a*.75,.056,.05));let[V,W,$]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new ct(r[2]).lerp(new ct("#ffffff"),.14).getHexString(),f(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],K=X=>-a+X,ne=new Tr(uM(),n(V,{own:!0}));if(ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,l.add(ne),x.push([ne,H,J]),m([0,0,0],1,$,J,hM()),m([0,K(.171),-.004],1,W,H,Af([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let X=0;X<5;X++){let fe=.02+X*.028,ie=[.088,.074,.064,.06,.06][X];m([0,K(fe),ie],[.026,.006,.008],$,H)}for(let X of[-.05,.1])m([0,-.112,X],1,"#8f93c4",J,new Gt(.011,.011,.03,8));m([0,-.124,.03],1,"#8f93c4",J,new ii(.014,.03,.29))}else m([0,K(.068),-.004],1,$,H,Af([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),m([z*.061,K(.068),.012],[.006,.014,.014],"#d8b06a",H);return Q}),l.updateMatrixWorld(!0);for(let[z,N,Q]of x){let H=Q.matrixWorld.clone(),J=H.clone().invert();z.applyMatrix4(H),z.updateMatrixWorld(!0),z.bind(new Cr([N,Q],[N,Q].map(V=>V.matrixWorld.clone().invert())),z.matrixWorld.clone())}c.position.y=Lp;let g=u.waist=new yt,M=u.top=new yt,_=new yt;g.rotation.order="YXZ",g.position.y=_.position.y=gf,M.position.y=-gf,g.add(M),c.add(g,_),u.bend=(z,N=0,Q=0)=>{g.rotation.set(z,N,Q),_.quaternion.identity().slerp(g.quaternion,.5)},m([0,0,0],[1,1,.87],r?f(h,.45):"#8a5438",_,new Xn(.17,.017,8,36).rotateX(ks/2)),u.elbow=[],u.arm=[-1,1].map((z,N)=>{let Q=new yt,H=u.elbow[N]=new yt;return Q.position.set(z*.175,1.17,0),M.add(Q),H.position.set(z*.03,-.2,0),H.rotation.order="ZYX",H.rotation.z=z*O0,Q.add(H),m([z*.0053,-.2128,0],.045,y,H),Q});let D=[0,1,2,3].map(z=>{let N=new yt;return N.position.set(z%2?.085:-.085,Ca-Lp,0),c.add(N),N}),S=[c,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...D,M];u.arm.forEach((z,N)=>{z.rotation.z=(N?1:-1)*(lM-O0)}),l.updateMatrixWorld(!0);let A=c.matrixWorld.clone().invert(),E=S.map(z=>A.clone().multiply(z.matrixWorld).invert()),T=u.coat=new Tr(cM(),n(h,{own:!0}));T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,c.add(T),T.bind(new Cr(S,E),new ht),m([0,1.28,0],1,p,M,new Xn(.105,.058,14,30),[ks/2,0,0]),m([0,1.33,0],1,p,M,new Xn(.095,.045,14,30),[ks/2+.12,0,0]);let w=u.head=new yt;w.position.set(0,1.49,0),M.add(w),m([0,0,.012],[.135,.152,.138],y,w),m([0,.035,-.028],[.162,.16,.158],d,w),m([0,-.06,-.05],[.166,.115,.128],d,w);for(let z of[-1,1])m([z*.125,-.045,.03],[.045,.115,.08],d,w),m([z*.05,-.005,.143],[.0115,.017,.008],"#33202a",w),m([z*.078,-.045,.125],[.026,.016,.012],"#e88f7d",w);m([0,.095,.085],[.128,.062,.078],d,w,e,[.35,0,0]);let v=u.lantern=new yt;v.position.set(.0124,-.2341,.02),u.elbow[1].add(v),m([0,-.09,0],1,"#3a2a35",v,new Xn(.05,.006,6,20));for(let z of[-.135,-.29])m([0,z,0],1,"#3a2a35",v,new Gt(.062,.062,.018,20));m([0,-.212,0],[.05,.068,.05],"#ffe0bd",v,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let C=new $n,B=new $n,F=new ki;u.hang=(z,N=0)=>{B.setFromEuler(F.set(l.rotation.x,0,l.rotation.z,"YXZ")).multiply(c.quaternion).multiply(g.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),v.quaternion.copy(B.invert()).multiply(C.setFromEuler(F.set(z,0,N,"XYZ")))};let P=new k;return u.pelvis=(z,N,Q,H=0,J=0)=>{for(let V of u.leg)V.position.y=Ca+z,V.position.z=N;c.rotation.set(Q,H,J),c.position.set(0,Ca+z,N).sub(P.set(0,Ca-Lp,0).applyEuler(c.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(z,N,Q=0,H=0,J=0)=>{if(u.slide.k){let te=u.slide.k,he=u.slide.at[z];N=zs(N,he[0],te),Q=zs(Q,he[1],te),H=zs(H,he[2],te),J=zs(J,he[3],te)}let V=u.leg[z],W=H>0?fM:dM,$=(V.position.y-Q-o*Ra(H)-W*wo(H))/Ra(J),K=N+W*(1-Ra(H))+o*wo(H)-V.position.z,ne=pf(Os+a-.002,Fp(.12,oM($,K))),X=-aM(K,$)-N0((Os*Os+ne*ne-a*a)/(2*Os*ne)),fe=ks-N0((Os*Os+a*a-ne*ne)/(2*Os*a));V.rotation.set(X,0,J),u.knee[z].rotation.x=fe,u.ankle[z].rotation.x=H-X-fe;let ie=X-c.rotation.x;D[z].rotation.set(pf(0,ie+.4),0,J*.6),D[z+2].rotation.set(Fp(0,ie)*.8,0,J*.8)},u.gait=(z,N,Q,H)=>{let J=zs(.6,.37,Q),V=J*N,W=zs(.01,-.07,Q);for(let $=0;$<2;$++){let K=((z/(2*ks)+$/2)%1+1)%1,ne=zs(.55,.75,Q),X=zs(.3,.12,Q),fe,ie=0,te;if(K<J){let he=K/J;fe=V*(.5-he),te=ne*Ti(.48,1.05,he)-X*(1-Ti(0,.22,he))}else{let he=(K-J)/(1-J),_e=-V*(1-J)/J*.7,le=he*he*(3-2*he);fe=V*(le-.5)+_e*(he*(1-he)*(1-he)-he*he*(1-he)),ie=zs(.06,.2,Q)*wo(ks*he**.8),te=ne*.985*(1-Ti(.1,.75,he))+.5*Q*wo(ks*pf(1,he/.75))-X*Ti(.6,1,he)}u.foot($,(W+fe)*H+($?.012:-.012)*(1-H),ie*H,te*H)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var ks,pf,Fp,wo,Ra,oM,N0,aM,Ti,zs,lM,O0,Pp,z0,df,Ba,k0,Ca,Os,mf,fM,dM,gf,Lp,Up=yn(()=>{ri();lc();F0();({PI:ks,min:pf,max:Fp,sin:wo,cos:Ra,hypot:oM,acos:N0,atan2:aM}=Math),Ti=(i,e,t)=>(t=pf(1,Fp(0,(t-i)/(e-i))),t*t*(3-2*t)),zs=(i,e,t)=>i+(e-i)*t,lM=.62,O0=.14,Pp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;z0=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=ks/2*s/6;n.push(new ye(t*wo(r),-i-t*Ra(r)))}for(let s=0;s<=6;s++){let r=ks/2*s/6;n.push(new ye(e*Ra(r),e*wo(r)))}return new Ir(n,20)},df=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];Ba=1.5,k0=i=>i&&Ti(0,.45,Ba-i)*Ti(0,.8,i),Ca=.7577,Os=.372,mf=.105,fM=.145,dM=-.08,gf=.92,Lp=.086});function vf(){let i=Hr.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=Hr.find(n=>n[0]===t)}catch{}if(!e){e=Hr[Math.floor(Math.random()*Hr.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var Hr,cc=yn(()=>{Hr=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function xM(i,e){let t=(_,D)=>{let S=new ps({color:_});return D?.glow&&S.color.set(D.glow).multiplyScalar(2.2),S},s=xf({add:(_,D,S,A=[0,0,0],E=[0,0,0],T=1)=>{let w=new Ht(D,S);return w.position.set(...A),w.rotation.set(...E),typeof T=="number"?w.scale.setScalar(T):w.scale.set(...T),_.add(w),w},ball:new St(1,16,12),capsule:(_,D)=>new gs(_,D,4,10),paint:t},!1,i),r=[],o=[],a=[],l=[],c=[],u=[],f=[],h=[],d=[],p=new ht,y=new Map,m=new k,x=new vt;s.root.traverse(_=>{_.isMesh&&r.push(_)});for(let _ of r){let D=_.geometry,S=D.attributes,A=l.length/3,E=_.material.color,T,w;_.isSkinnedMesh?(T=_.bindMatrix,w=o.length,o.push(..._.skeleton.bones),a.push(..._.skeleton.boneInverses)):(_.updateMatrix(),T=_.matrix,w=y.get(_.parent),w==null&&(y.set(_.parent,w=o.length),o.push(_.parent),a.push(p))),x.getNormalMatrix(T);for(let v=0;v<S.position.count;v++){m.fromBufferAttribute(S.position,v).applyMatrix4(T),l.push(m.x,m.y,m.z),m.fromBufferAttribute(S.normal,v).applyMatrix3(x).normalize(),c.push(m.x,m.y,m.z),u.push(E.r,E.g,E.b);for(let C=0;C<4;C++){let B=_.isSkinnedMesh?S.skinWeight.array[v*4+C]:C?0:1;h.push(B),f.push(B?w+(_.isSkinnedMesh?S.skinIndex.array[v*4+C]:0):0)}}if(D.index)for(let v of D.index.array)d.push(A+v);else for(let v=0;v<S.position.count;v++)d.push(A+v)}for(let _ of r)_.removeFromParent(),_.geometry.dispose();let g=new qt().setIndex(d);for(let[_,D,S]of[["position",l,3],["normal",c,3],["color",u,3],["skinWeight",h,4]])g.setAttribute(_,new _t(D,S));g.setAttribute("skinIndex",new bl(f,4));let M=new Tr(g,e);return M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,M.bind(new Cr(o,a),p),{P:s,mesh:M}}function Q0({scene:i,paint:e,glow:t,owns:n,tag:s,pose:r,surface:o,field:a,icy:l,MOVE:c}){let u=[],f=Array.from({length:Ia},(v,C)=>C),h={breath:0,calm:0,yaw:0,pitch:0,sway:0},d=()=>performance.now()/1e3,p=!1,y=v=>{i.remove(v.P.root,v.mesh),v.light.removeFromParent(),v.light.material.dispose(),v.mesh.geometry.dispose(),v.mesh.skeleton.dispose(),f.push(v.slot),u.splice(u.indexOf(v),1),p=!0};function m(v,C){let B=f.pop();if(B==null)return null;let F=e("#ffffff",{own:s+B});F.vertexColors=!0;let{P,mesh:z}=xM(Hr.find(H=>H[0]===C),F),N=t(1.25);P.root.scale.setScalar(1.06),i.add(P.root,z);let Q={id:v,slot:B,P,mesh:z,light:N,came:d(),calm:0,same:0,fell:-99,dir:null,lag:.5,buf:[],at:0,off:null,wait:.5,show:0,leaving:!1,flag:0,x:0,y:0,z:0,vx:0,vz:0,a:0,spin:0,spinV:0,spinT:0,give:0,ice:0,runK:0,fall:0,ph:0,careK:0,skid:0,skidK:0,foot:0,hurryK:0};return u.push(Q),Q}function x(v){let C=u.find(N=>N.id===v.id);if(C?.leaving&&(y(C),C=null),C||=m(v.id,v.look),!C)return;let B=d(),F=B-v.t;(C.off==null||Math.abs(F-C.off)>4)&&(C.off=F,C.buf.length=0),C.off=Ln(C.off+.004,F);let P=C.buf.at(-1),z={t:v.t,x:v.x,z:v.z,a:v.a,vx:v.vx,vz:v.vz,f:v.f,d:v.d};if(!(P&&z.t<=P.t)){if(P){let N=z.t-P.t;N<3&&_s(P.vx,P.vz)>.12&&(C.wait+=(Ln(2,ws(.36,N*1.05+.1))-C.wait)*.35),N>3&&C.buf.push({...P,t:z.t-.4,vx:0,vz:0,f:0})}(!P||_s(z.x-P.x,z.z-P.z)>gM)&&(C.buf.length=0,C.show=0,Object.assign(C,{x:z.x,z:z.z,y:o(z.x,z.z),a:z.a,vx:0,vz:0,ice:l(z.x,z.z)?1:0})),C.buf.push(z),C.buf.length>24&&C.buf.shift()}}let g=v=>{let C=u.find(B=>B.id===v);C&&(C.leaving=!0)};function M(v,C,B){v.flag=C,C===1||C===2?(v.skid=1e-4,v.foot=C-1):C===3?d()-v.fell>2.7&&(v.fall=1e-4,v.dir=B??null,v.skid=0,v.fell=d(),v.calm=v.fell+V0):C===4?(v.spinV=1,v.spinT=0):C===5&&(v.give=Ba)}function _(v,C,B=v/1.2){p=u.length>0&&p;let F=p;p=!1;for(let P of[...u]){if(P.show=Ln(1,ws(0,P.show+(P.leaving?-v:v)/.7)),P.leaving&&!P.show){y(P);continue}let z=P.buf,N=z.at(-1),Q=Op(5.5,3,N?Ln(_s(N.x-C.x,N.z-C.z),_s(P.x-C.x,P.z-C.z)):99);P.lag+=Ln(.9*B,ws(-.9*B,P.wait*(1-Q)-.06*Q-P.lag));let H=d()-P.off-P.lag;for(;z.length>1&&z[1].t<=H;)z.shift(),z[0].f!==P.flag&&M(P,z[0].f,z[0].d);let J=z[0],V=z[1];if(!J)continue;let W=J.x,$=J.z,K=J.a;if(V&&H>J.t){let ve=V.t-J.t,we=Ln(1,(H-J.t)/ve),Fe=we*we,be=Fe*we,ke=[2*be-3*Fe+1,(be-2*Fe+we)*ve,3*Fe-2*be,(be-Fe)*ve];W=ke[0]*J.x+ke[1]*J.vx+ke[2]*V.x+ke[3]*V.vx,$=ke[0]*J.z+ke[1]*J.vz+ke[2]*V.z+ke[3]*V.vz,K=J.a+G0(V.a-J.a)*we}else if(!V&&H>J.t){let ve=.45+.35*Q,we=Ln(ve,H-J.t),Fe=we-we*we/(2*ve)*(1-.6*Q);W+=J.vx*Fe,$+=J.vz*Fe}W=Ln(a.x,ws(-a.x,W)),$=Ln(a.z,ws(-a.z,$));let ne=_s(W-P.x,$-P.z),X=Ln(1,v*12),fe=P.x+(W-P.x)*X,ie=P.z+($-P.z)*X,te=_s(fe-P.x,ie-P.z),he=Ln(1,8*v/ws(te,1e-6)),_e=(fe-P.x)*he/ws(v,1e-4),le=(ie-P.z)*he/ws(v,1e-4),Xe=Ln(1,v*10);P.x+=(fe-P.x)*he,P.z+=(ie-P.z)*he,P.vx+=(_e-P.vx)*Xe,P.vz+=(le-P.vz)*Xe;{let ve=P.x-C.x,we=P.z-C.z,Fe=_s(ve,we);if(Fe<rs){let be=Fe>.01?rs/Fe:0;P.x=C.x+(be?ve*be:rs),P.z=C.z+we*be}}P.y+=(o(P.x,P.z)-P.y)*Ln(1,v*14),P.spinV||(P.a+=G0(K-P.a)*Ln(1,v*9));let ae=_s(P.vx,P.vz);if(P.ice+=((l(P.x,P.z)?1:0)-P.ice)*Ln(1,v*5),P.runK+=((P.ice<.5&&!P.fall?Op(2.7,4.2,ae):0)-P.runK)*Ln(1,v*4),P.careK+=((P.ice>.5&&ae>.06&&ae<1.7&&!P.fall?1:0)-P.careK)*Ln(1,v*5),P.skid&&(P.skid+=v)>c.skid&&(P.skid=0),P.skidK+=((P.skid?1:0)-P.skidK)*Ln(1,v*9),P.fall&&(P.fall+=v)>c.fall&&(P.fall=0),P.spinV){P.spinT+=v/1.4;let ve=Ln(1,P.spinT);P.spin=(1-(1-ve)**2.4)*H0*2,ve>=1&&(P.spin=P.spinV=0)}P.give=ws(0,P.give-v),P.ph+=v*H0*2*ae*(P.fall?0:P.ice<.5?1/(1.4+1.2*P.runK):P.careK/.62)*(1-P.skidK),(ne>.003||ae>.015||P.fall||P.skid||P.spinV||P.give||P.show<1)&&(p=!0)}for(let P=0;P<u.length;P++)for(let z=0;z<P;z++){let N=u[P],Q=u[z],H=N.x-Q.x,J=N.z-Q.z,V=_s(H,J);if(V<rs&&V>.01){let W=(rs/V-1)/2;N.x+=H*W,N.z+=J*W,Q.x-=H*W,Q.z-=J*W}}p||=F&&u.some(P=>_s(P.vx,P.vz)>.01)}let D=v=>{let C=d();return v.show>=1&&!v.leaving&&C-v.came>AM&&C>v.calm&&C>v.same&&!v.fall&&!v.spinV&&!v.give},S=v=>v.show<.5||v.leaving?[]:v.dir!=null&&v.fall>.3&&v.fall<2?[0,.55,1.1].map(C=>[v.x+Np(v.dir)*C,v.z+Math.cos(v.dir)*C]):[[v.x,v.z]],A=v=>u.reduce((C,B)=>Ln(C,_s(B.x-v.x,B.z-v.z)),u.length?99:0),E=(v,C,B)=>{B&&v.buf.splice(0,v.buf.length-1),v.fell=-99,M(v,3,C),v.flag=3,v.same=d()+mM,p=!0},T=new k;function w(v,C,B){for(let F of u){let P=F.buf.length>0&&B(F);if(F.mesh.visible=F.light.visible=P,!P)continue;let z=Op(0,1,F.show);r(F.P,F,{...h,breath:Np(v*1.9+F.slot)}),F.P.root.scale.setScalar(1.06*ws(.001,z)),F.P.root.updateMatrixWorld(!0),n[F.slot].value.copy(F.P.root.matrixWorld).invert(),F.P.lantern.localToWorld(T.set(0,-.212,0)),F.light.position.copy(T),F.light.scale.setScalar(1.3*z*(1+.07*Np(v*7.3+F.slot*2))*(1+.55*C))}}return{hear:x,leave:g,clear:()=>{for(let v of u)v.leaving=!0},step:_,draw:w,all:u,ready:D,body:S,nearest:A,knock:E,CALM:V0,get busy(){return p}}}var H0,Ln,ws,_s,aC,pM,Np,Ia,Op,G0,rs,V0,mM,AM,gM,zp=yn(()=>{ri();Up();cc();({PI:H0,min:Ln,max:ws,hypot:_s,floor:aC,atan2:pM,sin:Np}=Math),Ia=7,Op=(i,e,t)=>(t=Ln(1,ws(0,(t-i)/(e-i))),t*t*(3-2*t)),G0=i=>pM(Math.sin(i),Math.cos(i)),rs=.6,V0=4.4,mM=6.5,AM=1.2,gM=7});function q0(i){let s=[],r=45,o=0,a=0,l=0,c=null,u=!1,f=h=>(i=h,s=[],o=a=0,r=10,h);return{get level(){return i},hold(h=10){s=[],o=0,r=Math.max(r,h)},note(h,d){if(r>0)return r--,null;if(s.push(h),s.length<30&&s.reduce((m,x)=>m+x)<2400)return null;let p=s.sort((m,x)=>m-x).slice(0,Math.ceil(s.length*.8)),y=p.reduce((m,x)=>m+x)/p.length;if(s=[],c?.down){let{from:m,was:x}=c;if(c=null,y>37&&y>x*.92)return l=m,u=!0,f(m)}return y>37?(a=0,c?.up?(l=i+1,c=null,f(l)):u||i>=SM||++o<2?null:(c={down:!0,from:i,was:y},f(i+1))):(o=0,c?.up&&a>=2&&(c=null),a=y<35?a+1:0,i>l&&a>=5&&d?(c={up:!0},f(i-1)):null)}}}var kp,SM,K0=yn(()=>{kp={fine:0,coarse:1},SM=2});function Gp(i,e){let t=e?1:1-j0(-i*8);Kn.busy=yf(Di.yaw-Kn.yaw)+yf(Di.pitch-Kn.pitch)+yf(Di.zoom-Kn.zoom)>.004;for(let n of["yaw","pitch","zoom"])Kn[n]=Kn.busy?Kn[n]+(Di[n]-Kn[n])*t:Di[n]}function nx(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:l,z:c,yaw:u,pitch:f,high:h,shift:d,dt:p,fresh:y,pan:m=[0,0],free:x=1}){let g=y?1:1-j0(-p*2.4);t.x+=(o.x-t.x)*g,t.z+=(o.z-t.z)*g,$0=[i-f,e-f];let M=Kn.yaw*x,_=Kn.pitch*x,D=hc(0,1,(TM(M,_*.8)+1.2*yf(bM(Kn.zoom)))/.55);D=D*D*(3-2*D);let S=33,A=u*(1-.6*D)+M,E=hc(Z0(i,f-.02),e,f+_),T=Hp(a,t.x+m[0],D),w=Hp(l,(o.y||0)+.85,D),v=Hp(c,t.z+m[1]-.4,D),C=h/Kn.zoom,B=[C,d?D:0,r.aspect,d].join();return B!==n&&(n=B,d&&r.setViewOffset(d[0],d[1],d[2]*(1-D),d[3]*(1-D),d[0],d[1]),r.fov=2*DM(C/66)*180/CM,r.updateProjectionMatrix()),r.position.set(T+_f(A)*uc(E)*S,w+_f(E)*S,v+uc(A)*uc(E)*S),r.lookAt(T,w,v),r.updateMatrixWorld(),A},{move(s,r){t.x+=s,t.z+=r}})}var Z0,MM,yf,_f,uc,j0,bM,TM,DM,CM,hc,Hp,J0,RM,BM,Kn,Di,$0,ex,tx,ix,Vp=yn(()=>{({min:Z0,max:MM,abs:yf,sin:_f,cos:uc,exp:j0,log:bM,hypot:TM,atan:DM,PI:CM}=Math),hc=(i,e,t)=>Z0(e,MM(i,t)),Hp=(i,e,t)=>i+(e-i)*t,J0=1.05,RM=2.3,BM=.85,Kn={yaw:0,pitch:0,zoom:1,busy:!1},Di={yaw:0,pitch:0,zoom:1},$0=[-.3,.5],ex=(i,e,t=1)=>{Di.yaw=hc(-J0,J0,Di.yaw+i),Di.pitch=hc(...$0,Di.pitch+e),Di.zoom=hc(BM,RM,Di.zoom*t)},tx=()=>{Di.yaw=Di.pitch=0,Di.zoom=1};ix=([i,e])=>[i*uc(Kn.yaw)+e*_f(Kn.yaw),e*uc(Kn.yaw)-i*_f(Kn.yaw)]});var fc,sx=yn(()=>{ri();fc=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ct(t.color):new ct(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Oi,f=new k,h=new k,d=new k,p=new ht,y=new k(0,0,-1),m=new Ct,x=new k,g=new k,M=new Ct,_=new ht,D=new pn(r,o,{samples:c,type:zn}),S=new jt({name:l.name!==void 0?l.name:"unspecified",uniforms:qh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=D.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=_,this.material=S,this.onBeforeRender=function(A,E,T){let w=this.getReflectionCamera(T);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),x.subVectors(h,d),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(h),p.extractRotation(T.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(d),g.subVectors(h,y),g.reflect(f).negate(),g.add(h),w.position.copy(x),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(f),w.lookAt(g),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(w.projectionMatrix),_.multiply(w.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=w.projectionMatrix;w.isOrthographicCamera?(M.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],M.z=-T.far,M.w=1):(M.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14]),m.multiplyScalar(2/m.dot(M)),C.elements[2]=m.x,C.elements[6]=m.y,w.isOrthographicCamera?(C.elements[10]=m.z-a,C.elements[14]=m.w-1):(C.elements[10]=m.z+1-a,C.elements[14]=m.w),n.visible=!1;let B=A.getRenderTarget(),F=A.xr.enabled,P=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(D),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(E,w),A.xr.enabled=F,A.shadowMap.autoUpdate=P,A.setRenderTarget(B);let z=T.viewport;z!==void 0&&A.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=()=>{super.dispose(),D.dispose(),n.material.dispose()},this.getReflectionCamera=function(A){let E=this._reflectionCameras.get(A);return E===void 0&&(E=A.clone(),this._reflectionCameras.set(A,E)),E}}};fc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function os(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;dc.copy(e),dc[n]=0,dc.normalize();let c=.5*o/(o+a),u=1-dc.angleTo(i)/l;return Math.sign(dc[t])===1?u*c:a/(o+a)+c+c*(1-u)}var dc,Mo,Qp=yn(()=>{ri();dc=new k;Mo=class i extends ii{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,y=new k,m=.5/o;for(let x=0,g=0;x<f.length;x+=3,g+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*r,f[x+1]=u.y*Math.sign(l.y)+c.y*r,f[x+2]=u.z*Math.sign(l.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/p)){case 0:y.set(1,0,0),d[g+0]=os(y,c,"z","y",r,n),d[g+1]=1-os(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[g+0]=1-os(y,c,"z","y",r,n),d[g+1]=1-os(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[g+0]=1-os(y,c,"x","z",r,e),d[g+1]=os(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[g+0]=1-os(y,c,"x","z",r,e),d[g+1]=1-os(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[g+0]=1-os(y,c,"x","y",r,e),d[g+1]=1-os(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[g+0]=os(y,c,"x","y",r,e),d[g+1]=1-os(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ft(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=rx(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][h]);let p=rx(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function rx(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?fi:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new dn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let y=u.getComponent(h,p);a.setComponent(h+f,p,y)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function cx(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),f=0;for(let S of n){let A=S.itemSize;for(let E=0;E<r;E++)for(let T=0;T<A;T++){let w=Math.trunc(S.getComponent(E,T)*l+c)+0;u[E*s+f+T]=w===w?w:.5}f+=A}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),y=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(o),g=0;for(let S=0;S<o;S++){let A=t?t.getX(S):S,E=y[A];if(E===4294967295){let T=A*s,w=-2128831035;for(let C=0;C<s;C++)lx[0]=u[T+C],w^=ox[0]^ox[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let v=w&d;for(;;){let C=p[v];if(C===4294967295){m[g]=A,E=g++,p[v]=A;break}let B=C*s,F=!0;for(let P=0;P<s;P++)if(u[B+P]!==u[T+P]){F=!1;break}if(F){E=y[C];break}v=v+1&d}y[A]=E}x[S]=E}let M=m.subarray(0,g),_=new Map,D=i.clone();for(let S in i.attributes)D.setAttribute(S,ax(i.attributes[S],M,_));for(let S in i.morphAttributes)D.morphAttributes[S]=i.morphAttributes[S].map(A=>ax(A,M,_));return D.setIndex(g>65535?new rr(x.buffer,1):new sr(x,1)),D}function ax(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var lx,ox,Pa=yn(()=>{ri();lx=new Float64Array(1),ox=new Int32Array(lx.buffer)});function as(i,e,t=10){let n=new es(i.map(l=>hx(...l))),s=14,r=new Is(n,s,1,t),o=r.attributes.position,a=hx();for(let l=0;l<=s;l++){let c=l/s,u=c*(e.length-1),f=Hs(e.length-2,Math.floor(u)),h=e[f]+(e[f+1]-e[f])*(u-f);n.getPointAt(c,a);for(let d=0;d<=t;d++){let p=l*(t+1)+d;o.setXYZ(p,a.x+(o.getX(p)-a.x)*h,a.y+(o.getY(p)-a.y)*h,a.z+(o.getZ(p)-a.z)*h)}}return r.computeVertexNormals(),r}function fx({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:l,size:c=1,red:u=!1,horn:f=0,coat:h="#cf9163",lead:d=null}){let p=h,y="#6e4442",m="#ecd6c4",x="#d8ae84",g=(X,fe,ie,te)=>i(X,Ft(ie),e(fe,{own:r,vary:.5,...te})),M=(X,fe,ie,te)=>{let he=new yt;return he.position.set(fe,ie,te),X.add(he),he},_=new yt;_.scale.setScalar(c),t.add(_);let D=M(_,0,0,0);g(D,p,[sn(.225,.24,.42,0,.87,0),sn(.21,.25,.23,0,.89,.25,.2),sn(.215,.235,.22,0,.89,-.25)]),g(D,m,[sn(.13,.1,.32,0,.735,.02),sn(.055,.09,.05,0,.96,-.45,-.5)]);let S=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([X,fe],ie)=>{let te=M(D,X*.115,.76,fe),he=ie>1,_e=M(te,0,-.36,he?-.03:0);return g(te,p,[as([[0,.06,0],[0,-.14,he?.035:0],[0,-.37,he?-.03:0]],he?[.105,.08,.04]:[.085,.06,.04])]),g(_e,y,[as([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Gt(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:te,knee:_e,back:he,off:[0,.5,.75,.25][ie]}}),A=M(D,0,.98,.33);g(A,p,[as([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&g(A,"#c4433c",[new Xn(.128,.03,10,26).rotateX(wf/2+.5).translate(0,.06,.05)]),u&&g(A,"#f0c070",[sn(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let E=M(A,0,.39,.19);g(E,p,[sn(.115,.118,.145,0,.015,.01),sn(.077,.072,.12,0,-.035,.14,.12)]),g(E,m,[sn(.055,.045,.07,0,-.066,.165)]);let T=[-1,1].map(X=>{let fe=M(E,X*.085,.055,-.035);return g(fe,p,[new St(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ht().makeScale(X,1,1))]).material.side=On,fe});g(E,"#2a1c2a",[-1,1].map(X=>sn(.016,.024,.018,X*.094,.03,.08))),f&&g(E,x,[-1,1].flatMap(X=>[as([[X*.04,.08,-.03],[X*.13,.22,-.1],[X*.24,.36,-.1],[X*.23,.54,-.02]],[.021,.019,.016,.007],8),as([[X*.1,.17,-.08],[X*.12,.26,.02],[X*.11,.33,.07]],[.016,.013,.006],8),as([[X*.22,.33,-.1],[X*.31,.42,-.12],[X*.34,.52,-.1]],[.015,.012,.006],8)])),g(E,u?"#ff6a55":"#3a2632",[new St(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,f||g(E,p,[sn(.05,.035,.05,0,.12,-.03)]);let w=u&&n(.6);w&&w.material.color.set("#ff4a38");let v={x:l[0],z:l[1],y:0,a:l[2],v:0,busy:!0,root:_,size:c},C=null,B=Gr(1,6),F=0,P=0,z=0,N=0,Q=0,H=null,J=0,V=0,W=0,$=0,K=0,ne=(X,fe)=>{for(let ie=1;ie<=8;ie++)if(!o(v.x+(X-v.x)*ie/8,v.z+(fe-v.z)*ie/8,.3))return!1;return!0};return v.visit=(X,fe,ie)=>{H={x:X,z:fe},J=9,z=0;let te=v.x>X?1:-1;for(let he of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let _e=X+kn(he*te)*1.2,le=fe+hr(he*te)*1.2;if(La(_e-ie.x,le-ie.z)>.85&&o(_e,le,.3)&&ne(_e,le)){C=[_e,le],$=0,J=20;return}}},v.notice=(X,fe)=>{!C&&La(X-v.x,fe-v.z)<7&&(H={x:X,z:fe},J=Gr(4,8),z=0)},v.step=(X,fe,ie,te)=>{let he=La(ie.x-v.x,ie.z-v.z);if(J=Vr(0,J-X),J||(H=null),K=Vr(0,K-X),!K&&ie.path.length&&he<.45+.5*c){let ke=Qr(v.x-ie.x,v.z-ie.z);K=2;for(let Ye of[.9,-.9,.4,-.4,1.5,-1.5]){let st=v.x+kn(ke+Ye)*1.5,ot=v.z+hr(ke+Ye)*1.5;if(o(st,ot,.3)&&ne(st,ot)){C=[st,ot],$=0;break}}}if(C){let ke=C[0]-v.x,Ye=C[1]-v.z,st=La(ke,Ye),ot=Ef(Qr(ke,Ye)-v.a);$+=X,v.a+=Vr(-1.7*X,Hs(1.7*X,ot));let Mt=(st>3?1.15:.7)*ux(1.5,.3,Wp(ot))*ux(0,.5,st+.12);v.v+=(Mt-v.v)*Hs(1,X*3),(st<.15||$>16||he<.8&&!K&&Wp(Ef(Qr(ie.x-v.x,ie.z-v.z)-v.a))<.8)&&(C=null,B=Gr(4,9),$=0)}else{if(v.v+=(0-v.v)*Hs(1,X*4),B-=X,H&&v.v<.1&&(v.a+=Vr(-.9*X,Hs(.9*X,Ef(Qr(H.x-v.x,H.z-v.z)-v.a)*.6))),B<0&&!H)if(he>2.4&&!(d&&La(d.x-v.x,d.z-v.z)>3)&&Yp()<.55&&!z)z=1,B=Gr(4,7);else{z=0,B=Gr(3,6);for(let ke=0;ke<12;ke++){let Ye=d&&La(d.x-v.x,d.z-v.z)>2.2,st=Ye?Qr(d.x-v.x,d.z-v.z)+Gr(-.7,.7):v.a+Gr(-2,2),ot=Gr(.8,3.2),Mt=v.x+kn(st)*ot,Y=v.z+hr(st)*ot;if(o(Mt,Y,.32)&&ne(Mt,Y)){C=[Mt,Y],$=0;break}}}he<2&&(z=0)}o(v.x+kn(v.a)*v.v*X,v.z+hr(v.a)*v.v*X,.2)?(v.x+=kn(v.a)*v.v*X,v.z+=hr(v.a)*v.v*X):C&&(C=null,B=1),v.y=a(v.x,v.z),F+=X*v.v/(.82*c);let _e=Math.floor(F*2);if(_e!==W){W=_e;let ke=_e%2?.1*c:-.1*c;te(v.x+hr(v.a)*ke,v.z-kn(v.a)*ke,v.a,.72*c)}P+=((C?0:z)-P)*(1-Xp(-X*1.7));let le=he<3.4&&!P.toFixed(1).startsWith("1")?ie:H,Xe=le?Vr(-1.1,Hs(1.1,Ef(Qr(le.x-v.x,le.z-v.z)-v.a))):.45*kn(fe*.37)*kn(fe*.23+1),ae=le&&le!==ie?.35:0;N+=(Xe*(1-P)-N)*(1-Xp(-X*2.2)),Q+=(ae-Q)*(1-Xp(-X*2)),V=Yp()<X*.35?1:Vr(0,V-X*3.5),v.busy=v.v>.03||P>.02&&P<.97||Wp(Xe-N)>.1;let ve=Hs(1,v.v/.6),we=kn(F*wf*4)*ve;_.position.set(v.x,v.y,v.z),_.rotation.y=v.a;let Fe=a(v.x+kn(v.a)*.3*c,v.z+hr(v.a)*.3*c),be=a(v.x-kn(v.a)*.3*c,v.z-hr(v.a)*.3*c);D.rotation.x+=(-Qr(Fe-be,.6*c)*.45-D.rotation.x)*Hs(1,X*5),D.position.y=.012*we+.004*kn(fe*1.6);for(let ke of S){let Ye=((F+ke.off)%1+1)%1,st=Ye<.62,ot=st?Ye/.62:(Ye-.62)/.38,Mt=st?.42*(1-2*ot):.42*(2*ot*ot*(3-2*ot)-1),Y=st?0:kn(wf*ot);ke.hip.rotation.x=-Mt*ve-(ke.back?-.1:.55)*Y*ve+(ke.back?0:.05*P),ke.knee.rotation.x=(ke.back?.55:.95)*Y*ve;let an=ke.back?be:Fe,wt=-kn(D.rotation.x)*(ke.back?-.29:.27);ke.hip.position.y=.76+Vr(-.12,Hs(.12,(an-v.y)/c-wt))}A.rotation.set(1.5*P+.1*ve+.035*we+.25*Q,N*.55,0,"YXZ"),A.position.z=.33+.04*P,E.rotation.set(.28-.75*P+(P>.8?.1*kn(fe*5):0)+.5*Q,N*.5,.05*kn(fe*.5)),T.forEach((ke,Ye)=>{ke.rotation.z=(Ye?1:-1)*(.12*kn(fe*.7+Ye)+.6*(Ye===(W&1)?kn(V*wf):0))})},v.draw=(X,fe)=>{if(_.updateMatrixWorld(!0),s.value.copy(_.matrixWorld).invert(),!w)return;let ie=1+.12*kn(X*2.1);E.localToWorld(w.position.set(0,-.012,.28)),w.scale.setScalar((.62+.5*fe)*ie)},v}var wf,Hs,Vr,kn,hr,Wp,La,Qr,Xp,Yp,ux,Ef,Gr,hx,sn,qp=yn(()=>{ri();Pa();({PI:wf,min:Hs,max:Vr,sin:kn,cos:hr,abs:Wp,hypot:La,atan2:Qr,exp:Xp,random:Yp}=Math),ux=(i,e,t)=>(t=Hs(1,Vr(0,(t-i)/(e-i))),t*t*(3-2*t)),Ef=i=>Qr(kn(i),hr(i)),Gr=(i,e)=>i+(e-i)*Yp(),hx=(...i)=>new k(...i),sn=(i,e,t,n,s,r,o=0)=>new St(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function IM(i,e,t){i(e,t,[sn(.135,.14,.2,0,.165,-.02,-.18),sn(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[sn(.06,.1,.115,s*.1,.115,-.1),sn(.042,.03,.1,s*.1,.03,-.03),sn(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[sn(.066,.066,.06,0,.2,-.235),sn(.07,.075,.05,0,.17,.215)]);let n=mc(e,0,.3,.2);return i(n,t,[sn(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new St(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new St(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),sn(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>sn(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function PM(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[sn(.13,.145,.29,0,.43,-.02),sn(.125,.15,.15,0,.45,.18,.3),as([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[sn(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([l,c],u)=>{let f=mc(e,l*.075,.4,c);return i(f,(u<2,s),[as([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(f,t,[as([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:f,off:[0,.5,.5,0][u]}}),o=mc(e,0,.66,.38);i(o,t,[sn(.115,.1,.115,0,.01,0),new xs(.066,.19,14).rotateX(pc/2).translate(0,-.022,.15),...[-1,1].map(l=>new xs(.052,.14,10).scale(1,1,.55).rotateZ(-l*.18).translate(l*.07,.12,-.02))]),i(o,n,[...[-1,1].map(l=>sn(.05,.05,.07,l*.06,-.035,.06)),sn(.04,.024,.08,0,-.055,.14)]),i(o,s,[sn(.022,.02,.02,0,-.018,.245),...[-1,1].map(l=>sn(.012,.019,.014,l*.062,.03,.1)),...[-1,1].map(l=>new xs(.026,.065,8).scale(1,1,.6).rotateZ(-l*.18).translate(l*.077,.162,-.02))]);let a=mc(e,0,.46,-.27);return i(a,t,[as([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[as([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function Ax({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:l,at:c,scale:u=1}){let f=new yt,h=mc(f,0,0,0),d=a==="rabbit",p=(N,Q,H)=>i(N,Ft(H),e(Q,{own:s,vary:.5}));f.scale.setScalar(u),t.add(f);let{head:y,legs:m,tail:x}=(d?IM:PM)(p,h,l),g={x:c[0],z:c[1],y:o(c[0],c[1]),a:c[2],v:0,busy:!0,root:f,size:d?.3:.6},M=null,_=!1,D=bo(.5,4),S=0,A=0,E=0,T=0,w=0,v=0,C=0,B=null,F=0,P=(N,Q)=>{for(let H=1;H<=6;H++)if(!r(g.x+(N-g.x)*H/6,g.z+(Q-g.z)*H/6,.22))return!1;return!0},z=(N,Q,H,J)=>{for(let V=0;V<12;V++){let W=N+bo(-Q,Q),$=bo(H,J),K=g.x+Yi(W)*$,ne=g.z+Ua(W)*$;if(r(K,ne,.3)&&P(K,ne))return M=[K,ne],v=0,!0}return!1};return g.notice=(N,Q)=>{!M&&Jp(N-g.x,Q-g.z)<6&&(B={x:N,z:Q},F=bo(3,6),T=0)},g.step=(N,Q,H,J)=>{let V=Jp(H.x-g.x,H.z-g.z);if(F=Fa(0,F-N),F||(B=null),C=Fa(0,C-N),!C&&V<(d?1.25:.8)&&(C=1.5,z(Na(g.x-H.x,g.z-H.z),1.3,1.6,3)&&(_=!0)),M){let le=M[0]-g.x,Xe=M[1]-g.z,ae=Jp(le,Xe),ve=Zp(Na(le,Xe)-g.a);v+=N,g.a+=Fa(-4*N,Gs(4*N,ve)),g.v+=((_?d?2.4:2:d?1.1:.85)*px(1.6,.4,Kp(ve))*px(0,.4,ae+.1)-g.v)*Gs(1,N*5),(ae<.15||v>9)&&(M=null,_=!1,D=d?bo(1,5):bo(2,6),T=mx()<.6?1:0)}else g.v+=(0-g.v)*Gs(1,N*6),D-=N,B&&(g.a+=Fa(-1.5*N,Gs(1.5*N,Zp(Na(B.x-g.x,B.z-g.z)-g.a)*.8))),D<0&&!B&&(D=bo(1,3),T=0,z(g.a,2.2,d?.7:1.4,d?2:4));let W=Yi(g.a)*g.v*N,$=Ua(g.a)*g.v*N;r(g.x+W,g.z+$,.16)?(g.x+=W,g.z+=$):M&&(M=null,D=.6),g.y=o(g.x,g.z),S+=N*g.v/(d?.5:.62)/u;let K=dx(d?S:S*2);K!==w&&(w=K,J(g.x,g.z,g.a,.42*u));let ne=Gs(1,g.v/.4),X=S-dx(S),fe=d?Yi(pc*Gs(1,X/.7))*ne:0;E+=((M||V<3?0:T)-E)*Gs(1,N*3);let ie=V<3.2?H:B,te=ie?Fa(-1,Gs(1,Zp(Na(ie.x-g.x,ie.z-g.z)-g.a))):.5*Yi(Q*.6+c[0])*Yi(Q*.37);A+=(te*(1-E)-A)*Gs(1,N*4),g.busy=g.v>.03||E>.02&&E<.97||Kp(te-A)>.1,f.position.set(g.x,g.y,g.z),f.rotation.y=g.a;let he=.16,_e=o(g.x+Yi(g.a)*he,g.z+Ua(g.a)*he)-o(g.x-Yi(g.a)*he,g.z-Ua(g.a)*he);h.position.y=d?.15*fe:.012*Kp(Yi(S*pc*2))*ne,h.rotation.x=-Na(_e,he*2)*.7+(d?.32*ne*(X<.7?Ua(pc*X/.7)*-1:1-(X-.7)/.15)*(X>.85?0:1):0),y.rotation.set((d?.3:.95)*E+(E>.8?.06*Yi(Q*9):0),A*.8,.1*Yi(Q*.7+c[1])*(1-ne)),d||(y.position.y=.66-.2*E,y.position.z=.38+.07*E);for(let le of m)le.g.rotation.x=.55*Yi((S+le.off)*pc*2)*ne;x&&x.rotation.set(.12*ne-.25*(1-ne),.28*Yi(Q*1.5+S*5),0)},g.draw=()=>{f.updateMatrixWorld(!0),n.value.copy(f.matrixWorld).invert()},g}var pc,Gs,Fa,Yi,Ua,Kp,Jp,Na,bC,mx,dx,Zp,bo,px,mc,gx=yn(()=>{ri();Pa();qp();({PI:pc,min:Gs,max:Fa,sin:Yi,cos:Ua,abs:Kp,hypot:Jp,atan2:Na,exp:bC,random:mx,floor:dx}=Math),Zp=i=>Na(Yi(i),Ua(i)),bo=(i,e)=>i+(e-i)*mx(),px=(i,e,t)=>(t=Gs(1,Fa(0,(t-i)/(e-i))),t*t*(3-2*t)),mc=(i,e,t,n)=>{let s=new yt;return s.position.set(e,t,n),i.add(s),s}});function xx(){let i=[],e=[],t=[],n=[],s=new jp,r=new jp,o=new jp;return{leaf(a,l,c,u,f,h,d,p,y=.3){let m=NM[a],x=a!=="plain",g=i.length/3,M=a==="petal"?-.25:.28;s.crossVectors(u,c).normalize(),r.crossVectors(c,s).normalize();let _=(D,S,A)=>{let E=(Math.abs(S)*M-D*D*.16)*h;o.copy(f).addScaledVector(r,y).addScaledVector(s,-S*y).normalize(),i.push(l.x+c.x*D*h+s.x*S*d+r.x*E,l.y+c.y*D*h+s.y*S*d+r.y*E,l.z+c.z*D*h+s.z*S*d+r.z*E),e.push(o.x,o.y,o.z),t.push(p[0]*A,p[1]*A,p[2]*A)};if(x){_(.5,0,.8),m.forEach(([S,A])=>_(S,A,1.05));let D=m.length;for(let S=0;S<D;S++)n.push(g,g+1+S,g+1+(S+1)%D)}else m.forEach(([D,S])=>_(D,S,1)),n.push(g,g+1,g+2,g,g+2,g+3)},done(){let a=new qt;a.setIndex(n);for(let[l,c]of[["position",i],["normal",e],["color",t]])a.setAttribute(l,new _t(c,3));return a}}}var LM,FM,UM,jp,NM,$p,vx=yn(()=>{ri();lc();({sin:LM,cos:FM,PI:UM}=Math),jp=k,NM={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*UM,n=e%2?.3:.56;return[.5-FM(t)*n,LM(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};$p=new ps({colorWrite:!1,depthWrite:!1,side:On})});function _x({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:l,screen:c,SNOW:u}){let f=(T,w,v,C)=>o(T,w,v,C,T*w>4?5:3),h=new yt,d=[],p=(T,w,v,C=0,B=1,F=.02)=>(T.position.set(w,n(w,v)-F,v),T.rotation.y=C,T.scale.setScalar(B),h.add(T),T.updateMatrixWorld(!0),T),y=(T,w,v,C=.03)=>new Mo(T,w,v,2,C),m=t(u,{vary:.25});function x(T){let w=new yt,v=3.3,C=2.9,B=1.95,F=1.6,P=.125,z=[],N=[];for(let X=0;X<8;X++){let fe=P+X*.245;for(let ie of[-1,1])z.push(new Gt(P,P,v+.34,9).rotateZ(Ci/2).translate(0,fe,ie*(C/2-P)),new Gt(P,P,C+.3,9).rotateX(Ci/2).translate(ie*(v/2-P),fe+.12,0)),N.push(new Gt(.085,.085,.02,9).rotateX(Ci/2).translate(ie*(v/2-P),fe+.12,C/2+.16))}for(let X=0;X<6;X++){let fe=B+.1+X*.245,ie=v*(1-(fe-B)/F)+.1;if(ie>.3)for(let te of[-1,1])z.push(new Gt(P,P,ie,9).rotateZ(Ci/2).translate(0,fe,te*(C/2-P)))}e(w,Ft(z),t(HM)),e(w,Ft(N),t("#d8a583"));let Q=zM(F,v/2),H=kM(F,v/2)+.5;for(let X of[-1,1]){let fe=new yt;fe.position.set(0,B+F+.06,0),fe.rotation.z=-X*Q,w.add(fe),e(fe,y(H,.1,C+.7),t(Oa),[X*H/2,0,0]),e(fe,f(H+.1,C+.86,.3,3+X),m,[X*H/2,.17,0])}e(w,new gs(.17,C+.5,6,12).rotateX(Ci/2),m,[0,B+F+.26,0]);let J=[];for(let X=0;X<7;X++)J.push(y(.5+.05*em(X*5),.21,.5+.05*OM(X*3),.05).rotateY(.12*em(X*7)).translate(.95,2.45+X*.2,-.55));e(w,Ft(J),t("#8c7aa8")),e(w,y(.62,.16,.62,.07),m,[.95,3.9,-.55]);let V=C/2+.02,W=t("#ffc56a",{glow:"#e08a26"}),$=t(To);e(w,y(.98,1.68,.1),$,[-.55,.86,V]),e(w,y(.8,1.54,.1),t(T),[-.55,.82,V+.05]),e(w,new St(.04,8,6),t(Vs),[-.27,.8,V+.13]);let K=r();K.position.set(-.55,1.2,V+.11),K.scale.setScalar(1.05),w.add(K);let ne=(X,fe,ie,te,he=.74,_e=.66)=>{let le=new yt;le.position.set(X,fe,ie),le.rotation.y=te,w.add(le),e(le,y(he+.16,_e+.16,.08),$),e(le,new ii(he,_e,.06),W,[0,0,.03]),e(le,new ii(.045,_e,.05),$,[0,0,.05]),e(le,new ii(he,.045,.05),$,[0,0,.05]),e(le,f(he+.3,.24,.13,X),m,[0,-_e/2-.08,.1])};ne(.78,1.1,V,0);for(let X of[-1,1])ne(X*(v/2+.02),1.1,.1,X*Ci/2);return e(w,new Gt(.3,.3,.1,18).rotateX(Ci/2),$,[0,2.62,V]),e(w,new Gt(.21,.21,.1,18).rotateX(Ci/2),W,[0,2.62,V+.03]),e(w,y(1.3,.14,.6),t(Oa),[-.55,.04,V+.3]),e(w,f(1.36,.3,.12,5),m,[-.55,.13,V+.5]),e(w,y(.13,.2,.13,.02),W,[.14,1.45,V+.14]),{g:w,eaves:[-1,1].map(X=>[Do(X*(v/2+.3),B+F-g(v/2+.3,F,v),C/2+.42),Do(0,B+F-.02,C/2+.42)]),W:v,D:C}}let g=(T,w,v)=>T*w/(v/2)+.02;function M(T){let w=new yt,v=60,C=10,B=Ac([[0,0,0],[0,T*.4,0],[0,T*.76,0],[.05*T,T*.93,0],[.17*T,T,0],[.3*T,T*.92,0],[.33*T,T*.78,0]],.075,v,C).toNonIndexed(),F=B.attributes.position,P=B.attributes.normal,z=[[[],[]],[[],[]]];for(let N=0;N<F.count;N+=6){let Q=N/6,H=yx(Q/C),J=Q%C,V=yx((H/5+J/C)*1)%2;for(let W=N;W<N+6;W++)z[V][0].push(F.getX(W),F.getY(W),F.getZ(W)),z[V][1].push(P.getX(W),P.getY(W),P.getZ(W))}z.forEach(([N,Q],H)=>{let J=new qt;J.setAttribute("position",new _t(N,3)),J.setAttribute("normal",new _t(Q,3)),e(w,J,t(H?_i:To,{vary:.3}))});for(let N of[-1,1])e(w,new St(1,10,8).scale(.13,.075,.05),t(gc),[N*.1,T*.6,.07],[0,0,N*.45]);return e(w,new St(.055,10,8),t(Vs),[0,T*.6,.1]),e(w,new St(1,14,8).scale(.26,.1,.24),m),w}function _(){let T=new yt,w=new Bs;w.moveTo(-.95,.4),w.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),w.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),w.bezierCurveTo(-.45,.78,.3,.72,.55,.86),w.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),w.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),w.closePath();let v=(B,F)=>new or(w,{depth:B,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,F);e(T,Ft([v(.05,.42),v(.05,-.47)]),t(_i)),e(T,y(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(T,y(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(T,y(.1,.6,.88),t(_i),[.9,.85,0],[0,0,-.25]);let C=[];for(let B of[-1,1]){C.push(Ac([[-1.35,.1,B*.4],[-.6,.05,B*.4],[.7,.05,B*.4],[1.3,.16,B*.4],[1.58,.5,B*.4],[1.45,.78,B*.4],[1.28,.66,B*.4]],.038,40),Ac([[-1.17,1.5,B*.46],[-.95,1.5,B*.46],[-.7,1.08,B*.46],[-.1,.8,B*.46],[.5,.88,B*.46],[.78,1.2,B*.46],[1.02,1.33,B*.46]],.034,40));for(let F of[-.65,.55])C.push(new Gt(.03,.03,.38,8).translate(F,.24,B*.4))}e(T,Ft(C),t("#e8b45a",{glow:"#4a2c08"})),e(T,new St(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(T,new Gt(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(T,new Xn(.12,.03,8,16).rotateX(Ci/2),t(_i),[-.5,1.47,0]);for(let[B,F,P,z,N,Q,H,J]of[[.4,.32,gc,Vs,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",_i,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",To,.16,.82,-.12,-.2]]){let V=s(B,F,P,z);V.position.set(N,Q,H),V.rotation.y=J,T.add(V)}return e(T,f(.3,.96,.12,2),m,[-1.08,1.5,0]),T}function D(T){let w=new yt,v=(B,F,P,z,N,Q=0)=>new Gt(B,F,P,14).translate(z,N,Q),C="#2f2748";return e(w,new Gt(.36,.4,.14,20),t(Oa),[0,.1,0]),e(w,Ft([v(.09,.1,.36,-.12,.34),v(.09,.1,.36,.12,.34),v(.29,.21,.36,0,1.92),v(.3,.3,.05,0,1.74)]),t(C)),e(w,Ft([v(.09,.09,.24,-.12,.62),v(.09,.09,.24,.12,.62)]),t(To)),e(w,Ft([v(.25,.29,.66,0,1.03),v(.075,.085,.56,-.34,1.08),v(.075,.085,.56,.34,1.08)]),t(T)),e(w,Ft([v(.295,.295,.07,0,.86),...[-1,1].map(B=>new St(1,12,8).scale(.14,.07,.13).translate(B*.33,1.38,0)),v(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(B=>new St(.034,8,6).translate(0,B,.27)),new St(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(w,v(.2,.2,.36,0,1.55),t("#f0b08c")),e(w,Ft([new St(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(B=>new St(1,10,8).scale(.07,.16,.1).translate(B*.2,1.56,-.02))]),t(u)),e(w,Ft([...[-1,1].map(B=>new St(.028,8,6).translate(B*.075,1.63,.19)),...[-1,1].map(B=>new St(1,8,6).scale(.08,.025,.03).rotateZ(-B*.3).translate(B*.065,1.52,.2))]),t(C)),e(w,new St(1,16,8).scale(.28,.09,.28),m,[0,2.11,0]),w}let S=(T,w)=>{let v=new yt;return e(v,new St(T,24,18),t(w,{vary:.3}),[0,T*.82,0]),e(v,new Xn(T*.985,T*.06,8,28).rotateX(Ci/2+.25),t(To),[0,T*.82,0]),e(v,new Gt(T*.22,T*.22,T*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,T*1.86,0]),e(v,new Xn(T*.13,T*.035,6,14),t(Vs),[0,T*2.08,0]),v},A=Do();for(let[T,w,v,C,B]of xc){let{g:F,eaves:P}=x(B);p(F,T,w,v,C,.06),l.push([T,w,2.15*C]),c.push([T,w,2.1*C,-.5,5.2*C]);for(let[z,N]of P)for(let Q=0;Q<=9;Q++)F.localToWorld(A.copy(z).lerp(N,Q/9)),(Q<9||z.x<0)&&a(A.x,A.y-.05*em(Q/9*Ci*3)**2,A.z,1.5);d.push({x:T,z:w,lamp:F.localToWorld(Do(.3,1.35,2.3)),smoke:F.localToWorld(Do(.95,4.05,-.55))})}{let[T,w,v]=oi.sleigh;p(_(),T,w,v,1.12),l.push([T,w,1.15]),c.push([T,w,1.4,0,1.6])}oi.nut.forEach(([T,w],v)=>{p(D(v?"#3f6f8f":_i),T,w,.5,.92,.05),l.push([T,w,.34])}),oi.cane.forEach(([T,w,v],C)=>{p(M(1.35+.15*(C%3)),T,w,v,1,.05),l.push([T,w,.16])});for(let[T,w,v,C]of oi.ball)p(S(v,C),T,w,T*3).rotateZ(.16),l.push([T,w,v]);oi.gifts.forEach(([T,w],v)=>{for(let[C,B,F,P,z,N,Q,H]of[[.52,.4,_i,To,0,0,0,.3],[.4,.5,gc,Vs,.5,.14,0,-.4],[.34,.28,"#8a6cb0",Vs,.04,0,.4,.8],[.3,.24,"#f1e4dc",_i,.3,.5,0,.2]]){let J=p(s(C,B,F,P),T+z,w+N,H+v);J.position.y=n(T,w)+Q-.01}l.push([T+.22,w+.15,.6])});{let[T,w,v]=oi.sled,C=new yt;for(let F of[-1,0,1])e(C,y(.15,.035,1.15),t("#c98a5e"),[F*.17,.24,0]);for(let F of[-1,1])e(C,Ac([[F*.2,.04,-.6],[F*.2,.03,.4],[F*.2,.12,.72],[F*.2,.3,.72]],.026,20),t(_i));for(let F of[-.35,.3])e(C,y(.5,.05,.07),t(Oa),[0,.2,F]);e(C,Ac([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(To));let B=s(.36,.28,Vs,_i);B.position.set(0,.25,-.2),C.add(B),p(C,T,w,v,1.1),l.push([T,w,.5])}{let[T,w,v]=oi.wood,C=new yt,B=[],F=[];for(let P=0;P<4;P++)for(let z=0;z<6-P;z++){let N=(z-(5-P)/2)*.24,Q=.13+P*.2;B.push(new Gt(.115,.115,.8,10).rotateX(Ci/2).translate(N,Q,0)),F.push(new Gt(.09,.09,.02,10).rotateX(Ci/2).translate(N,Q,.4))}e(C,Ft(B),t("#7a4a4a")),e(C,Ft(F),t("#d8a583")),e(C,f(1.1,.86,.18,4),m,[0,.86,0],[0,0,0]),p(C,T,w,v,1.1),l.push([T,w,.75])}for(let T of oi.posts){let w=T.map(([v,C])=>{let B=new yt;return e(B,new Gt(.045,.06,1.75,9),t(Oa),[0,.85,0]),e(B,new St(1,12,8).scale(.11,.075,.11),m,[0,1.75,0]),e(B,new Xn(.065,.024,6,14).rotateX(Ci/2),t(_i),[0,1.4,0]),p(B,v,C,0,1,.04),l.push([v,C,.12]),Do(v,n(v,C)+1.62,C)});for(let v=1;v<w.length;v++){let C=w[v-1],B=w[v],F=Math.round(C.distanceTo(B)/.27),P=z=>C.clone().lerp(B,z).setY(C.y+(B.y-C.y)*z-.42*4*z*(1-z));e(h,new Is(new es(Array.from({length:9},(z,N)=>P(N/8))),24,.011,5),t(Oa));for(let z=1;z<F;z++){let N=P(z/F);a(N.x,N.y-.05,N.z,1.35)}}}h.updateMatrixWorld(!0);let E=new Map;h.traverse(T=>{if(!T.isMesh)return;let w=T.geometry.index?T.geometry.toNonIndexed():T.geometry.clone();for(let v of Object.keys(w.attributes))v!=="position"&&v!=="normal"&&w.deleteAttribute(v);w.applyMatrix4(T.matrixWorld),E.has(T.material)?E.get(T.material).push(w):E.set(T.material,[w])});for(let[T,w]of E)e(i,Ft(w),T);return d}var Ci,em,OM,zM,kM,yx,Do,Ac,HM,Oa,_i,Vs,To,gc,za,wi,xc,GM,oi,wx=yn(()=>{ri();Qp();Pa();({PI:Ci,sin:em,cos:OM,atan2:zM,hypot:kM,floor:yx}=Math),Do=(...i)=>new k(...i),Ac=(i,e,t=20,n=8)=>new Is(new es(i.map(s=>Do(...s))),t,e,n),HM="#8f5550",Oa="#5a3440",_i="#c4433c",Vs="#f0c070",To="#f6ead8",gc="#4f8572",za=1.304,wi=([i,e,...t])=>[i*za,e*za,...t],xc=[[-10.2,-2.5,.6,1,_i],[2.5,-9.3,-.12,1.08,gc],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,_i]].map(wi),GM={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,_i],[.75,-5.25,.22,Vs],[.3,-5.5,.3,gc],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,Vs],[-9.9,2.9,.3,Vs],[6.8,7.3,.28,_i]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},oi=Object.fromEntries(Object.entries(GM).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(wi)):typeof e[0]=="number"?wi(e):e.map(wi)]))});function Ex(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,l=(f,h)=>YM(im(h.x-f.x,h.z-f.z)-f.a),c=(f,h)=>QM(h.x-f.x,h.z-f.z),u=(f,h)=>c(f,h)+tm(l(f,h));return e.step=(f,h,d,p,y)=>{s+=((p?0:y)-s)*vc(1,f*(p?.22:.5)),n+=f*(1.55+2.6*s),e.breath=yc(n)*(.75+.5*s),e.calm+=((p?1:0)-e.calm)*(1-WM(-f*(p?1.6:6))),e.sway=yc(h*.43)*e.calm;let m=0,x=0;if(!p)e.what=null,t=1;else{if(t-=f,e.what&&(a=tm(l(d,e.what))>1.75||c(d,e.what)>(e.what.big||6.5)?a+f:0,a>.5&&(e.what=null,t=vc(t,.4))),t<0){let _=i().filter(D=>D!==e.what&&c(d,D)<(D.big||5.5)&&c(d,D)>.5&&tm(l(d,D))<1.5).sort((D,S)=>u(d,D)-u(d,S));e.what=Sf()<.16?null:_[XM(Sf()**1.8*vc(4,_.length))]||null,t=e.what?3+Sf()*3.5:1.4+Sf()*1.6,a=0}e.what?(m=nm(-1.05,vc(1.05,l(d,e.what))),x=nm(-.32,vc(.3,.7*im(1.4+(d.y||0)-e.what.y,c(d,e.what))))):(m=.3*yc(h*.31),x=-.08*nm(0,yc(h*.23)))}let g=p?13:40,M=p?7:12;r+=((m-e.yaw)*g-r*M)*f,e.yaw+=r*f,o+=((x-e.pitch)*g-o*M)*f,e.pitch+=o*f},e}var yc,VM,tm,vc,nm,QM,im,WM,Sf,XM,YM,Sx=yn(()=>{({sin:yc,cos:VM,abs:tm,min:vc,max:nm,hypot:QM,atan2:im,exp:WM,random:Sf,floor:XM}=Math),YM=i=>im(yc(i),VM(i))});function Tx({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:l,far:c}){let[u,f]=Co,h=n(u,f),d=t(l,{vary:.25}),p=(C,B,F,P=0)=>C.translate(u+B,n(u+B,f+F)+P,f+F);a.push(...sm),e(i,p(new Gt(.5,.56,.05,24),0,0,.01),t("#4a3550"));let y=[],m=[];for(let C=0;C<10;C++){let B=C/10*2*_c+.1*fr(C*5),F=.125+.025*fr(C*7),P=.6*Mx(B),z=.6*fr(B);y.push(p(new Br(F,1).scale(1.15,.85,.95).rotateY(C*1.7),P,z,.06)),C%3!==1&&m.push(p(new St(F*.82,10,7).scale(1.1,.4,.95),P*1.05,z*1.05,.06+F*.68))}e(i,Ft(y),t("#7d6f9c")),e(i,Ft(m),d);let x=[],g=[];for(let C=0;C<6;C++){let B=C/6*2*_c+.3,F=.62+.06*fr(C*3),P=z=>z.rotateX(-F).translate(0,.3,.25).rotateY(B).translate(u,h+.02,f);x.push(P(new Gt(.052,.072,.86,9))),g.push(P(new Gt(.044,.044,.02,9).translate(0,.435,0)))}e(i,Ft(x),t("#6d3f3c",{glow:"#2a0a04"})),e(i,Ft(g),t("#d8a583")),e(i,new St(1,16,8).scale(.3,.1,.3).translate(u,h+.05,f),t("#ff7a2a",{glow:"#e0561a"}));let M=[],_=[],D=[];for(let[C,B,F]of bx){let P=z=>p(z.rotateY(F),C,B,.15);M.push(P(new Gt(.18,.19,1.15,12).rotateZ(_c/2)));for(let z of[-1,1])_.push(P(new Gt(.145,.145,.02,12).rotateZ(_c/2).translate(z*.578,0,0)));D.push(P(s(1.02,.3,.1,3+C).translate(0,.18,0)))}e(i,Ft(M),t("#7a4a4a")),e(i,Ft(_),t("#d8a583")),e(i,Ft(D),d);let S={depthWrite:!1,transparent:!0,blending:ts,blendSrcAlpha:ns,blendDstAlpha:Tn},A={t:{value:0},at:{value:new k(u,h+.06,f)},size:{value:1}},E=new Ht(new bn(2,1).translate(0,.5,0),new jt({...S,uniforms:A,blendSrc:Or,blendDst:ar,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));E.frustumCulled=!1,E.renderOrder=3,i.add(E);let T=r(3),w=new Ht(new bn(2,2).rotateX(-_c/2).scale(2.7,1,2.7).translate(u,h+.05,f),new jt({...S,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:Tn,blendDst:Tn,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));w.renderOrder=2,w.layers.set(c),i.add(w),T.position.set(u,h+.55,f);let v=0;return{x:u,z:f,lamp:new k(u,h+.8,f+.15),power:1,draw(C,B){let F=this.power=1+.09*fr(C*7.1)+.06*fr(C*11.7+1)+.05*fr(C*17.3);A.t.value=C,A.size.value=.97+.06*fr(C*2.3),T.scale.setScalar(2.5*F*(1+.4*B)),T.material.opacity=.55+.4*B,w.material.uniforms.k.value=F*(.16+.34*B)},sparks(C,B){Math.random()<C*9&&B(1,[u,h+.55,f],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(v-=C)<0&&(v=.7,B(1,[u,h+1.35,f],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var _c,fr,Mx,Co,bx,sm,Dx=yn(()=>{ri();Pa();({PI:_c,sin:fr,cos:Mx}=Math),Co=[-1.3,-.75],bx=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],sm=[[...Co,.62],...bx.flatMap(([i,e,t])=>[-.32,.32].map(n=>[Co[0]+i+n*Mx(t),Co[1]+e-n*fr(t),.24]))]});function Cx(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new k(1,1,1)},lp:n,rch:Ns},a=new jt({uniforms:o,vertexShader:ZM(e),fragmentShader:jM,transparent:!0,depthWrite:!1,blending:ts,blendSrc:Tn,blendDst:ar,blendSrcAlpha:ns,blendDstAlpha:Tn}),l=new ct,c=(y,m)=>{let x=new ga,g=new bn(2,2);x.index=g.index,x.setAttribute("position",g.attributes.position),x.instanceCount=y.length;let M={};for(let[S,A]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let E=M[S]=new ms(new Float32Array(y.length*A),A);m&&(E.usage=Wh),x.setAttribute(S,E)}let _=(S,{at:A,color:E,light:T=1,move:w,shape:v,size:C,vel:B,when:F=0,seed:P=[Wr(),Wr(),Wr(),Wr()]})=>{l.set(E),M.base.set(A,S*3),M.tint.set([l.r*T,l.g*T,l.b*T],S*3),M.vel.set(B,S*4),M.look.set([JM[v],C,KM[w],F],S*4),M.seed.set(P,S*4)};y.forEach((S,A)=>_(A,S));let D=new Ht(x,a);return D.frustumCulled=!1,D.renderOrder=4,i.add(D),{put:_,at:M}},u=[];for(let{n:y,at:m,color:x,size:g,vel:M,..._}of s)for(let D=0;D<y;D++)u.push({..._,at:m?m():[Dn(-13,13),Dn(0,9),Dn(-7.5,5)],color:[].concat(x)[D%[].concat(x).length],size:Dn(...g),vel:M()});for(let y=0;y<t;y++)for(let m=0;m<r;m++)u.push({at:[0,0,0],color:m%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:Dn(.09,.15),vel:[y,0,0,0]});c(u);let f=96,h=c(Array.from({length:f},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),d=0,p=!1;return{toss(y,[m,x,g],[M,_,D],{color:S,shape:A="flake",size:E=[.03,.05],wide:T=.6,life:w=[.8,1.5],fall:v=1.2,light:C=1,spot:B=.16}){for(let F=0;F<y;F++)h.put(d,{at:[m+Dn(-B,B),x,g+Dn(-B,B)],color:[].concat(S)[qM(Wr()*[].concat(S).length)],light:C,move:"toss",shape:A,size:Dn(...E),vel:[M+Dn(-T,T),_*Dn(.6,1.3),D+Dn(-T,T),o.t.value],seed:[Dn(...w),Wr(),Wr(),v]}),d=(d+1)%f;p=!0},draw(y,m){o.t.value=y,o.cx.value=m;let x=o.dark.value=_n.n,g=_n.red*.35;if(o.day.value.set(1-.8*x,1-.74*x-.12*g,1-.56*x-.3*g),p){p=!1;for(let M of Object.values(h.at))M.needsUpdate=!0}}}}var Wr,qM,Dn,KM,JM,ZM,jM,Rx=yn(()=>{ri();Da();({random:Wr,floor:qM}=Math),Dn=(i,e)=>i+(e-i)*Wr(),KM={drift:0,hover:1,ember:2,toss:3},JM={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},ZM=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,jM=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var Vx={};zo(Vx,{make:()=>Ab});function rb(i){let e=new pn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:is,wrapS:zi,wrapT:zi,anisotropy:4}),t=new jt({depthTest:!1,vertexShader:cm,fragmentShader:"varying vec2 v;"+Ha+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new bn(2,2),t);n.frustumCulled=!1;let s=new bi;s.add(n),i.setRenderTarget(e),i.render(s,new Wi),i.setRenderTarget(null),pm.value=e.texture}function Ut(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(om[r])return om[r];let o=new Pr({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=Xr,a.uniforms.wv=lm,a.uniforms.wk=bf,a.uniforms.edge=rc,a.uniforms.rch=Ns,a.uniforms.wm=of,a.uniforms.bk=kx,a.uniforms.dabs=pm,a.uniforms.own=s===!0||!s?Hx:Tf[s-2],a.uniforms.fbt=ys,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Ha+dm+Gx+zx).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),om[r]=o}function Qt(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function Ix(i,e,t,n=0,s=6){let r=new Mo(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a),u=o.getZ(a),f=it(hn(l)/i,hn(u)/e)*2;o.setY(a,c+(c>0?.12*t*fm(l*2+n,u*2):-.55*t*it(0,f-.72)*(1.1+Ge(l*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function um(i,e){Xs=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?Zt(.25,.62):0,l=Zt(-.2,.45)+(r?0:.3),c=Zt(.42,.62),u=new Br(c,e),f=u.attributes.position;for(let h=0;h<f.count;h++){let d=f.getX(h),p=f.getY(h),y=f.getZ(h),m=1+.09*fm(d*6+r,y*6+p*5);f.setXYZ(h,d*m,p*m,y*m)}t.push(u.translate(en(o)*a,1.25+l,Ge(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+l)*.38+c*.47,0))}let s=r=>{let o=cx(Ft(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function ab(i,e){let t=new yt,[n,s]=um(e,4);return Qt(t,new Gt(.08,.12,.9,8),Ut("#6a3a3c"),[0,.4,0]),Qt(t,n,Ut("#5f68b8")),Qt(t,s,Ut(Yr,{vary:.3})),t.scale.setScalar(i),t}function lb(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let l=a/(e-1),c=i*.345*(1-l*.7),u=i*(e>5?.25:.28),f=i*(.075+.665*l),h=Zt(0,6.28),d=m=>new Ir(m.map(x=>new ye(...x)),t);n.push(r(d([[c*.5,.035*u],[c*.93,-.035*u],[c,.015*u],[c*.965,.075*u],[c*.5,.52*u],[.001,u]]).translate(0,f,0)));let p=d([[c*.72,.27*u],[c*.83,.215*u],[c*.82,.265*u],[c*.47,.62*u],[.001,1.05*u]]),y=p.attributes.position;for(let m=0;m<y.count;m++){let x=y.getX(m),g=y.getZ(m),M=bc(g,x),_=kt(.45,.8,lt(x,g)/c),D=1+.055*_*(Ge(M*5+h)+.7*Ge(M*8+h*2));y.setX(m,x*D),y.setZ(m,g*D),y.setY(m,y.getY(m)-_*.05*u*Ge(M*5+h))}p.computeVertexNormals(),s.push(r(p.translate(0,f,0))),o.push([c,f,u])}return o}function cb(i,e){Xs=e;let t=new yt,n=[],s=[],r=[],o=i>3;lb(i,o?6:5,o?64:36,n,s).forEach(([c,u,f],h)=>{let d=(o?17:10)-h*(o?2:1);for(let p=0;p<d;p++){let y=p*6.283/d+h+Zt(-.07,.07),m=c*Zt(.74,.97);r.push([en(y)*m,u+(c-m)/c*f+.075*f+.02,Ge(y)*m])}}),Qt(t,new Gt(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Ut("#6a3a3c")),Qt(t,Ft(n),Ut(Px.green)),Qt(t,Ft(s),Ut(Px.snow,{vary:1})).castShadow=!1;let l=new Bs(Array.from({length:10},(c,u)=>{let f=u*$t/5+$t/2,h=(u%2?.42:1)*.085*i**.6;return new ye(en(f)*h,Ge(f)*h)}));return Qt(t,new or(l,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function ub(i,e){Xs=e;let t=xx(),n=[],s=[],r=new xn,o=new xn,a=new xn,l=new xn,c=new xn,u=new xn,f=new yt,h=[],d=[],p=[],y=it(5,Math.round(i*1.9)),m=i*.33;for(let D=0;D<y;D++){let S=D/y,A=m*(1-S)**.85+.05,E=i*(.12+.8*S),T=i*.9/y*1.75,w=Zt(0,6.28),v=22;{let F=new xs(A*.72,T,18,2,!0).translate(0,E+T*.5,0);h.push(F),d.push(new xs(A*.95,T*.7,14,1,!0).translate(0,E+T*.2,0))}let C=Math.round(4+A*9);for(let[F,P]of[[0,0],[1,.5]])for(let z=0;z<C;z++){let N=w+(z+.35*D+P)/C*6.283,Q=A*(F?.8:1+.1*Ge(N*7+w)),H=E+T*(F?.52:.36),J=.16*i/3*(.6+A*.5),V=i>3?1:.6,W=ne=>r.set(en(N)*Q*ne,H-(J+T*.3)*ne+J*.75*ne*ne*ne,Ge(N)*Q*ne),$=Math.round((5+Q*9)*V),K=(.09+.055*A)*(i>3?1:.8);if(!(Ge(N)<-.45)){l.set(en(N),.75,Ge(N)).normalize(),c.set(en(N),-.25,Ge(N)).normalize(),u.set(-Ge(N),0,en(N));for(let ne=0;ne<=$;ne++)for(let X of ne===$?[0]:[-1,1,.25]){let fe=.22+.78*ne/$,ie=(.55+.6*fe)*Zt(.82,1.2);W(fe),o.copy(c).multiplyScalar(X===.25?.8:.75).addScaledVector(u,X===.25?Zt(-.4,.4):X).add(a.set(0,X===.25?.55:Zt(-.28,.08),0)).normalize();let te=K*Zt(.85,1.3)*(1.25-.45*fe);t.leaf("plain",r,o,a.set(0,1,0),l,te*1.25,te*.36,[ie*.95,ie,ie*Zt(.85,1.02)],.45)}if(Ws()<.85){let ne=Zt(.3,.5),X=Zt(.82,1),fe=4,ie=K*Zt(.75,1.1),te=n.length/3;for(let he=0;he<=fe;he++){let _e=ne+(X-ne)*he/fe,le=Ge($t*(.12+.82*he/fe))*ie*Zt(.85,1.15);W(_e);for(let[Xe,ae]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Xe*le,r.y+.02+ae*le*.55,r.z+u.z*Xe*le)}for(let he=0;he<fe;he++)for(let _e=0;_e<3;_e++){let le=te+he*4+_e;s.push(le,le+1,le+4,le+1,le+5,le+4)}}}}let B=Math.round(4+A*9);for(let F=0;F<B;F++){let P=w+(F+.35*D)/B*6.283,z=1+.1*Ge(P*7+w);p.push([en(P)*A*z*.97,E+T*.36-(.16*i/3*(.6+A*.5)*.25+T*.3)+.05*Ge(F*2.4)-.02,Ge(P)*A*z*.97])}}Qt(f,new Gt(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Ut("#5a3440"));let x=new qt().setAttribute("position",new _t(n,3));x.setIndex(s),x.computeVertexNormals(),Qt(f,Ft(h),Ut("#23483f",{vary:.8}));let g=Ut("#478270",{vary:.8});g.side=On,g.vertexColors=!0,Qt(f,t.done(),g).castShadow=!1,Qt(f,Ft(d),$p);let M=Qt(f,x,Ut(Yr,{vary:.31}));M.material.side=On,M.castShadow=!1;let _=new Bs(Array.from({length:10},(D,S)=>{let A=S*$t/5+$t/2,E=(S%2?.42:1)*.085*i**.6;return new ye(en(A)*E,Ge(A)*E)}));return Qt(f,new or(_,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ut("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:f,bulbs:p}}function hm(i,e,t,n){let s=new yt;Qt(s,new Mo(i,e,i,2,.02),Ut(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])Qt(s,new ii(r,e*1.03,o),Ut(n),[0,e/2,0]);for(let r of[-1,1])Qt(s,new Xn(i*.15,i*.045,6,14),Ut(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function hb(){let i=new yt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new ye(...n));Qt(i,new Ir(new co(e).getPoints(18),20),Ut("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Gt(.092,.104,.042,18).translate(0,.021,0),new Gt(.062,.086,.036,18).translate(0,.358,0),new Xn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new Is(new es(e.map(s=>new xn(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*$t/3+.3));return Qt(i,Ft(t.map(n=>n.toNonIndexed())),Ut("#5a3440")),i}function fb(){let i=hm(.3,.23,"#c97fae","#ffd9a0");return Qt(i,new St(.045,12,8),Ut("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function Lx(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Gi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function db(){let i=new yt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+Zt(-.03,.03);e.push(new St(1,6,5).scale(.055,.026,.03).rotateZ(s+Zt(.4,1.6)).translate(en(s)*r,Ge(s)*r,Zt(-.02,.035))),n%7===0&&t.push(new St(.022,8,6).translate(en(s)*.17,Ge(s)*.17,.05))}Qt(i,Ft(e),Ut("#3f7564")),Qt(i,Ft(t),Ut("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])Qt(i,new St(1,10,8).scale(.07,.04,.025),Ut("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function Fx(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=Nx(r),a=Ox(r)+i;for(let l of[o-a,o+a])e.push(mn.x+r*mn.c+l*mn.s,-(mn.z-r*mn.s+l*mn.c),0);if(n){let l=(n-1)*2;t.push(l+1,l+3,l+2,l+1,l+2,l)}}let s=new qt;return s.setAttribute("position",new _t(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function mb(i,e,t=12,n=6e3){let s=new Map,r=new xn,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let l=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(l.isMeshLambertMaterial||l===$p)||l.transparent||a.matrixWorld.determinant()<=0)return;let c=[l.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(c);u||s.set(c,u=[]),u.push(a)});for(let a of s.values()){await e();let[l]=a,c=l.material.vertexColors,u=a.reduce((M,_)=>M+_.geometry.attributes.position.count,0),f=new Float32Array(u*3),h=new Float32Array(u*3),d=c&&new Float32Array(u*3).fill(1),p=new Map,y=0,m=a.reduce((M,_)=>M+(_.geometry.index||_.geometry.attributes.position).count,0),x=m>n*3;for(let M of a){let{position:_,normal:D,color:S}=M.geometry.attributes,A=M.geometry.index;o.getNormalMatrix(M.matrixWorld);for(let E=0;E<_.count;E++)r.fromBufferAttribute(_,E).applyMatrix4(M.matrixWorld).toArray(f,(y+E)*3),r.fromBufferAttribute(D,E).applyMatrix3(o).normalize().toArray(h,(y+E)*3),d&&S&&(d[(y+E)*3]=S.getX(E),d[(y+E)*3+1]=S.getY(E),d[(y+E)*3+2]=S.getZ(E));for(let E=0,T=(A||_).count;E<T;E+=3){let w=y+(A?A.getX(E):E),v=y+(A?A.getX(E+1):E+1),C=y+(A?A.getX(E+2):E+2),B=x?un((f[w*3]+f[v*3]+f[C*3])/3/t)*1e3+un((f[w*3+2]+f[v*3+2]+f[C*3+2])/3/t):0,F=p.get(B);F||p.set(B,F=[]),F.push(w,v,C)}y+=_.count,M.removeFromParent()}let g={position:new dn(f,3),normal:new dn(h,3),...d&&{color:new dn(d,3)}};for(let M of p.values()){let _=new qt,D=new Hi;for(let A in g)_.setAttribute(A,g[A]);_.setIndex(u>65535?new rr(M,1):new sr(M,1));for(let A of M)D.expandByPoint(r.fromArray(f,A*3));_.boundingBox=D,_.boundingSphere=D.getBoundingSphere(new $i);let S=new Ht(_,l.material);S.castShadow=l.castShadow,S.receiveShadow=l.receiveShadow,S.renderOrder=l.renderOrder,S.layers.mask=l.layers.mask,S.matrixAutoUpdate=!1,i.add(S)}}}async function Ab(i,e,t,n={}){let s=n.rest||(()=>{});rb(i);let r=new bi;r.background=new ct("#b48bb4"),r.fog=new Ml("#a585bd",35,56);let o=new Ql("#fff",$t*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new bn(2,2,260,194).rotateX(-$t/2),l=a.attributes.position;await s();for(let L=0;L<l.count;L++){let U=l.getX(L),j=l.getZ(L),Z=44*U*(.4+.6*U*U),oe=34*j*(.33+.67*j*j);l.setX(L,Z),l.setZ(L,oe),l.setY(L,Gn(Z,oe))}await s(),a.computeVertexNormals();{let L=Qt(r,a,Ut(Yr,{freq:.6,vary:.35}));L.castShadow=!1,L.renderOrder=1}let c=[[cn[0],cn[1]-1,2.9,0,7]],u=[],f=(L,U,j,Z=0,oe=1)=>(L.position.set(U,Gn(U,j)-.02,j),L.rotation.y=Z,L.scale.setScalar(oe),r.add(L),L),h=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([L,U,j,Z])=>[L,U,j*za,Z*za]),d=(L,U,j)=>Qs(L,U)>.9&&!sm.some(([Z,oe])=>lt(L-Z,U-oe)<1)&&lt(L-Co[0],U-Co[1])>2&&lt(L-Hn[0],U-Hn[1])>j&&lt(L-cn[0],U-cn[1])>4.6&&lt(L-rm[0],U-rm[1])>1.8&&!xc.some(([Z,oe])=>lt(L-Z,U-oe)<3.1||U>oe&&U-oe<6&&hn(L-Z)<2.4)&&!h.some(([,,Z,oe])=>lt(L-Z,U-oe)<1.7)&&![oi.sleigh,oi.sled,oi.wood,...oi.nut,...oi.cane,...oi.gifts,...oi.ball,...oi.posts.flat()].some(([Z,oe])=>lt(L-Z,U-oe)<1.5),p=0;for(let[L,U,j]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let Z=L*za,oe=U*1.15,De=mn.x+Z*mn.c+oe*mn.s,Oe=mn.z-Z*mn.s+oe*mn.c;d(De,Oe,1.8)&&(await s(),f(ab(j,16+p*3),De,Oe,p*1.7),u.push([De,Oe,.42*j]),c.push([De,Oe,1.05*j,.5*j,2.6*j]),p++)}{let L=[[],[],[]],U=[[],[],[]],j=[],Z=[];for(let oe=0;oe<5;oe++)await s(),Z.push([um(301+oe*7,3),um(301+oe*7,2)]);Xs=2718;for(let oe=0,De=0;oe<104&&De<9e3;De++){let Oe=Zt(-31,31),ue=Zt(-29,6),ge=1.5+2.9*Ws()**1.5,ze=ge*1.1,Je=Zt(.55,.98);if(!(ue<-14.5||hn(Oe)>17.4)||Qs(Oe,ue)<.9+ze||!d(Oe,ue,3)||xc.some(([En,Pn])=>lt(Oe-En,ue-Pn)<3.6+ze)||u.some(([En,Pn,Ot])=>lt(Oe-En,ue-Pn)<Ot+ze*.6)||j.some(([En,Pn,Ot])=>lt(Oe-En,ue-Pn)<(Ot+ze)*Je))continue;let He=ue<-19||hn(Oe)>23,rt=Gn(Oe,ue)-.16*ge,It=Zt(0,6.28),Rt=Zt(.92,1.2),Bt=Z[un(Ws()*5)][He?1:0],Jt=En=>En.scale(ge,ge*Rt,ge).rotateY(It).translate(Oe,rt,ue),[An,Ji,Mi]=He?U:L;Mi.push(Jt(new Gt(.08,.12,.9,7).translate(0,.4,0))),An.push(Jt(Bt[0].clone())),Ji.push(Jt(Bt[1].clone())),j.push([Oe,ue,ze]),u.push([Oe,ue,.3+ge*.2]),oe++,oe%8===0&&await s()}for(let[oe,De,Oe]of[L,U])for(let ue of[Qt(r,Ft(Oe),Ut("#6a3a3c")),Qt(r,Ft(oe),Ut("#525aa8")),Qt(r,Ft(De),Ut(Yr,{vary:.3}))])ue.castShadow=oe===L[0]&&ue.material!==Ut("#6a3a3c"),oe===U[0]&&ue.layers.set(Ro)}Xs=99,await s();{let L=[],U=new St(1,14,9);for(let j=0;j<300;j++){let Z=Zt(-21,21),oe=Zt(-13,14),De=Zt(.08,.3),Oe=Ws()*3;Qs(Z,oe)>.75&&!xc.some(([ue,ge])=>lt(Z-ue,oe-ge)<2.2)&&L.push(U.clone().scale(De*1.4,De*.7,De).rotateY(Oe).translate(Z,Gn(Z,oe)+De*.1,oe))}Qt(r,Ft(L),Ut(Yr)).layers.set(Ro)}{let[L,U]=rm,j=Gn(L,U),Z=new yt;Z.position.set(L,j-.05,U),Z.rotation.y=.35,r.add(Z);for(let[oe,De]of[[.46,.4],[.33,1.03],[.23,1.5]])Qt(Z,Mf,Ut(Yr,{vary:.25}),[0,De,0],[0,0,0],oe);for(let oe of[-1,1])Qt(Z,Mf,Ut("#2a2346"),[oe*.075,1.56,.2],[0,0,0],.028);for(let oe of[.95,1.1])Qt(Z,Mf,Ut("#2a2346"),[0,oe,.325],[0,0,0],.03);Qt(Z,new xs(.04,.2,10).rotateX($t/2),Ut("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),Qt(Z,new Xn(.25,.055,8,20).rotateX($t/2),Ut("#c4433c"),[0,1.3,0]),u.push([L,U,.5])}let y=am.map(()=>[]),m=[],x=(L,U,j,Z=1)=>y[un(Ws()*10)%7%4].push([L,U,j,Z]),g=new yt,M=am.map(()=>[]),_=[];r.add(g),g.position.set(cn[0],Gn(...cn)-.04,cn[1]),g.scale.setScalar(Ec),await s();for(let[L,U,j,Z]of[[5.9,7,...cn],...h]){await s();let{g:oe,bulbs:De}=L>3?ub(L,U):cb(L,U),Oe=Gn(j,Z)-.04;if(u.push([j,Z,L>3?3.1:L*.2]),L>3){g.add(oe);for(let ue of De)M[un(Ws()*10)%7%4].push([...ue,1.55]);_.push([0,L*1.03,0,L]);continue}oe.position.set(j,Oe,Z),r.add(oe),c.push([j,Z,L*.36,0,L*1.1]);for(let ue of De)x(ue[0]+j,ue[1]+Oe,ue[2]+Z,1);m.push([j,Oe+L*1.03,Z,L])}await s();let D=_x({scene:r,add:Qt,paint:Ut,height:Gn,present:hm,wreath:db,snowSlab:Ix,hang:x,block:u,screen:c,SNOW:Yr}),S={value:0};await s();for(let[L,U,j]of[[r,y,m],[g,M,_]]){let Z=U.flatMap((He,rt)=>He.map(It=>[...It,...am[rt]])),oe=Z.length,De=new Float32Array(oe+j.length).map(()=>Ws()),Oe="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",ue=new Gi(new St(1,8,6),new jt({uniforms:{t:S},vertexShader:Oe+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),oe),ge=new Gi(new bn(2,2),new jt({uniforms:{t:S},transparent:!0,depthWrite:!1,blending:ts,blendSrc:Tn,blendDst:Tn,blendSrcAlpha:ns,blendDstAlpha:Tn,vertexShader:Oe+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),oe+j.length),ze=new ht,Je=new ct;Z.forEach(([He,rt,It,Rt,Bt,Jt],An)=>{ue.setMatrixAt(An,ze.makeScale(.042*Rt,.048*Rt,.042*Rt).setPosition(He,rt,It)),ue.setColorAt(An,Je.set(Jt).lerp(new ct(Bt),.35)),ge.setMatrixAt(An,ze.makeScale(.2*Rt,.2*Rt,.2*Rt).setPosition(He,rt,It)),ge.setColorAt(An,Je.set(Jt))}),j.forEach(([He,rt,It,Rt],Bt)=>{let Jt=.19*Rt;ge.setMatrixAt(oe+Bt,ze.makeScale(Jt,Jt,Jt).setPosition(He,rt,It)),ge.setColorAt(oe+Bt,Je.set("#ffb848"))});for(let He of[ue,ge])He.geometry.setAttribute("ph",new ms(De,1)),He.frustumCulled=!1,L.add(He);ge.renderOrder=3}await s();for(let[L,U,j,Z,oe,De,Oe]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let ue=hm(L,U,j,Z);ue.position.set(oe,Gn(cn[0]+oe,cn[1]+De)-Gn(...cn)+.02,De),ue.rotation.y=Oe,g.add(ue),u.push([cn[0]+oe*Ec,cn[1]+De*Ec,L*Ec*.75])}let A=320,E=new Gi(new St(1,10,5).scale(.058,.01,.115),Ut("#b3a6dc"),A),T=new ht,w=new ki,v=new $n,C=new xn(1,1,1),B=new xn,F=new xn(0,0,0),P=new xn;for(let L=0;L<A;L++)E.setMatrixAt(L,T.compose(P.set(0,-9,0),v.identity(),F));E.frustumCulled=!1,E.layers.set(Ro),r.add(E);let z=0,N=new $n,Q=new xn(0,1,0),H=new xn,J=(L,U,j,Z=1)=>{if(Qs(L,U)<.26)return;let oe=Gn(L,U);H.set(oe-Gn(L+.1,U),.1,oe-Gn(L,U+.1)).normalize(),N.setFromUnitVectors(Q,H),E.setMatrixAt(z++%A,T.compose(P.set(L,oe+.001,U),v.setFromEuler(w.set(0,j,0)).premultiply(N),B.setScalar(Z))),E.instanceMatrix.needsUpdate=!0};await s();let V=new fc(Fx(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new xn(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:pb}});V.rotation.x=-$t/2,V.material.side=On,V.frustumCulled=!1,r.add(V);let W=V.material.uniforms;W.lp.value=Xr.value,W.bk.value=kx.value,W.dabs.value=pm.value,W.fbt.value=ys.value,W.moon.value=af.value,W.edge.value=rc.value,W.wv.value=lm.value;let $=new Ht(Fx(.25),new Hl({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));$.rotation.x=-$t/2,$.position.y=.005,$.receiveShadow=!0,$.frustumCulled=!1,r.add($),await s();let K=(()=>{let L=document.createElement("canvas");L.width=L.height=128;let U=L.getContext("2d"),j=U.createRadialGradient(64,64,0,64,64,64);j.addColorStop(0,"rgba(255,214,140,1)"),j.addColorStop(.12,"rgba(255,170,80,.55)"),j.addColorStop(.4,"rgba(255,120,60,.14)"),j.addColorStop(1,"rgba(255,100,60,0)"),U.fillStyle=j,U.fillRect(0,0,128,128);let Z=new Rl(L);return Z.colorSpace=Ai,Z})(),ne=L=>{let U=new Dl(new da({map:K,blending:ts,blendSrc:Or,blendDst:Tn,blendSrcAlpha:ns,blendDstAlpha:Tn,depthWrite:!1,transparent:!0,fog:!1}));return U.scale.setScalar(L),r.add(U),U};await s();let X=Tx({scene:r,add:Qt,paint:Ut,height:Gn,snowSlab:Ix,glow:ne,glowTex:K,block:u,SNOW:Yr,far:Ro}),fe=[...D,X];await s(),await mb(r,s),await s();let ie=60,te=8,he={lamp:Lx(r,hb(),ie),gift:Lx(r,fb(),ie)},_e=new Gi(new bn(2,2),new jt({uniforms:{map:{value:K}},transparent:!0,depthWrite:!1,blending:ts,blendSrc:Tn,blendDst:Tn,blendSrcAlpha:ns,blendDstAlpha:Tn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ie);_e.frustumCulled=!1,_e.renderOrder=3,_e.count=0,r.add(_e);let le=new Gi(new bn(2,2).rotateX(-$t/2),new jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:ts,blendSrc:Tn,blendDst:Tn,blendSrcAlpha:ns,blendDstAlpha:Tn,uniforms:{map:{value:K}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ie);le.frustumCulled=!1,le.renderOrder=2,le.count=0,le.layers.set(Ro),r.add(le);let Xe=new Ht(new bn(1,1).rotateX(-$t/2),new jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:ts,blendSrc:Or,blendDst:ar,blendSrcAlpha:ns,blendDstAlpha:Tn}));Xe.renderOrder=2,r.add(Xe),await s();let ae=xf({add:Qt,ball:Mf,capsule:ob,paint:Ut},!1,vf());ae.root.scale.setScalar(1.06),r.add(ae.root);let ve=ne(1.25),we=[],Fe=L=>(U,j,Z)=>Qs(U,j)>.35&&hn(U)<Vn.x&&hn(j)<Vn.z&&!u.some(([oe,De,Oe])=>lt(U-oe,j-De)<Oe+Z)&&![...Wn,...we].some(oe=>{if(oe===L())return!1;let De=lt(U-oe.x,j-oe.z);return De<(oe.size?.95:.55)&&De<lt(L().x-oe.x,L().z-oe.z)});for(let[L,U]of[{at:wi([-.4,-2.3,.9]),red:!0,horn:1},{at:wi([-3.1,.9,1.7]),size:.9},{at:wi([-4.2,1.3,2.4]),size:.62,lead:1},{at:wi([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:wi([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:wi([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let j=fx({add:Qt,paint:Ut,scene:r,glow:ne,tag:L+2,own:Tf[L],height:qi,free:Fe(()=>j),...U,lead:U.lead&&we[U.lead]});we.push(j)}for(let L of[{kind:"rabbit",fur:"#a9785f",at:wi([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:wi([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:wi([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:wi([-.6,-6.3,.4]),scale:1.1}]){await s();let U=we.length,j=Ax({add:Qt,paint:Ut,scene:r,tag:U+2,own:Tf[U],height:qi,free:Fe(()=>j),...L});we.push(j)}let be=we[0],ke=9,Ye=40,st=Array.from({length:ke},(L,U)=>new xn(Hn[0],Gn(...Hn)+1.4-U*.07,Hn[1])),ot=new Gi(new St(1,12,8),Ut("#f6ead8",{own:!0}),Ye);ot.castShadow=!0,ot.frustumCulled=!1,r.add(ot),Xs=5;let Mt=new ps({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let Y=Array.from({length:600},()=>[Zt(-11,11),Zt(0,11),Zt(-11,11),.014+.034*Ws()**2.2,Zt(.45,.95),Zt(0,6)]),an=new Gi(new Br(1,0),Mt,Y.length);an.frustumCulled=!1,an.layers.set(Ro),r.add(an);let wt=Array.from({length:60},()=>({p:new xn(0,-9,0),v:new xn,life:0})),rn=0,Re=new Gi(new St(1,6,4),new ps({color:"#e9e2ff",fog:!1}),wt.length);Re.frustumCulled=!1,r.add(Re);let bt=new gi(27,1,1,90);bt.layers.enable(Ro),V.getReflectionCamera(bt).layers.set(0);let Ke=new jt({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new ye},f:{value:33},size:{value:new ye},fbt:ys},vertexShader:cm,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Ha+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),xt=new bi,O=new Wi,R=new Ht(new bn(2,2),Ke);R.frustumCulled=!1,xt.add(R);let ee=L=>new pn(1,1,{type:zn,depthBuffer:!1,...L}),Se=ee(),xe=ee(),Be=ee(),Le=ee(),pe=ee(),me=ee(),Ie=ee({type:si}),Ze=ee({minFilter:nn,magFilter:nn}),G=ee({minFilter:nn,magFilter:nn}),de=ee({type:si,minFilter:nn,magFilter:nn});Ke.uniforms.bl.value=Le.texture;let Me=pe,Te=me,Ce=(L,U,j={})=>new jt({depthTest:!1,depthWrite:!1,defines:j,uniforms:U,vertexShader:cm,fragmentShader:L}),Pe=(L,U)=>{R.material=L,i.setRenderTarget(U),i.render(xt,O)},pt={value:Mc.look},Ee=Ce(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:Ke.uniforms.a,d:Ke.uniforms.d,px:Ke.uniforms.px,f:Ke.uniforms.f,bs:Ke.uniforms.bs},{BLUR:18}),ut={a:{value:Se.texture},d:Ke.uniforms.d,px:Ke.uniforms.px,size:Ke.uniforms.size,f:Ke.uniforms.f,bs:Ke.uniforms.bs,m:{value:null},look:pt,fbt:ys},$e="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Ha+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `,Qe=Ce($e+`float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,ut),Et=Ce($e+"uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}",{...ut,dir:{value:new ye}}),vn=Ce("uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}",{m:ut.m,old:{value:null},shift:{value:new ye},k:{value:1}}),Ei=`vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`,Ja=Ce($e+"void main(){"+Ei+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,ut,{TAPS:2}),Io=Ce($e+"void main(){"+Ei+" gl_FragColor=vec4(e,R,1.);}",ut),Pc=new Uint8Array(65536);Xs=19;for(let L=0;L<65536;L++)Pc[L]=Ws()*256;let Ks=new Dr(Pc,256,256,wa);Ks.wrapS=Ks.wrapT=zi,Ks.magFilter=Ks.minFilter=ni,Ks.needsUpdate=!0;let Cn={c0:{value:Ie.texture},f0:{value:Ze.texture},b:{value:3},k:{value:Mc.power},gr:{value:Mc.stroke},ice:{value:new ye},body:{value:new ye},size:ut.size,px:ut.px,tx:{value:new ye},grit:{value:Ks},look:pt,fbt:ys,st:{value:G.texture},fr:{value:de.texture},ice0:{value:new ye},body0:{value:new ye},ice1:{value:new ye},body1:{value:new ye}},cs="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Ha+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,Cn),Za=Ce(cs+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,Cn),ja=Ce(cs+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,Cn);function Lo(L,U,j){let Z=it(1,un(L*Sc.pic)),oe=it(1,un(U*Sc.pic));for(let De of[Se,Ie,Ze])De.setSize(Z,oe);Le.setSize(it(1,Z>>1),it(1,oe>>1));for(let De of[xe,Be,pe,me])De.setSize(it(1,Z>>2),it(1,oe>>2));Ee.defines.BLUR!==j.blur&&(Ee.defines.BLUR=j.blur,Ee.needsUpdate=!0),Cn.tx.value.set(1/Z,1/oe),de.setSize(L,U),G.setSize(it(1,un(Dt*j.marks)),it(1,un(Bn*j.marks)))}let Fo=(L,U)=>(L.project(bt),U.set((L.x*.5+.5)*Dt,(L.y*.5+.5)*Bn)),Uo=new xn,Js=new ye,jr=new xn(Hn[0],0,Hn[1]-3),Ar=new ye,$a=new ye,Lc=new ye,el=0,tl=0,Fc=0,I=!1,q=null;function ce(L,U){let j=U||!L,Z=Fc++%3;if(el+=L,tl+=L,Fo(Uo.copy(jr),Ar),lt(jr.x-Vt.x,jr.z-Vt.z)>7&&(Lc.copy(Ar),jr.set(Vt.x,0,Vt.z-1.5),Fo(Uo.copy(jr),Ar),$a.add(Lc).sub(Ar)),Cn.ice.value.copy(Ar).add($a),Fo(Uo.set(b.x,b.y+.8,b.z),Cn.body.value),Pe(Ee,Le),Pe(Ke,Se),j||Z===0){Pe(Qe,xe),ut.m.value=xe.texture,Et.uniforms.dir.value.set(1,0),Pe(Et,Be),ut.m.value=Be.texture,Et.uniforms.dir.value.set(0,1),Pe(Et,xe),ut.m.value=xe.texture;let oe=vn.uniforms;oe.old.value=Te.texture,oe.k.value=U?1:1-wc(-tl*5),oe.shift.value.set((Cn.ice.value.x-Js.x)/Dt,(Cn.ice.value.y-Js.y)/Bn),Pe(vn,Me),[Me,Te]=[Te,Me],Js.copy(Cn.ice.value),tl=0,ut.m.value=Te.texture,Pe(Io,Ze)}ut.m.value=Te.texture,Pe(Ja,Ie),ut.m.value=null,(j||Z===1)&&(Cn.b.value+=el/Mc.period,el=0,Cn.ice0.value.copy(Cn.ice.value),Cn.body0.value.copy(Cn.body.value),Pe(Po,G)),(j||Z===2)&&(Cn.ice1.value.copy(Cn.ice.value),Cn.body1.value.copy(Cn.body.value),Pe(Za,de)),Pe(ja,q)}let se=new pn(8,2,{depthBuffer:!1}),re=Ce("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Ie.texture},r:{value:new Ct}}),Ue=new Uint8Array(64),je=async(L,U,j,Z)=>(re.uniforms.r.value.set(L,U,j,Z),Pe(re,se),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(se,0,0,8,2,Ue),Ue),Ne=(L,U)=>{let j=en(Rn),Z=Ge(Rn),oe=(Je,He)=>{let rt=Je*j-He*Z,It=33-(Je*Z+He*j);return[rt,It]},De=[Gn(...cn)+6.35*Ec,cn[1]],Oe=[b.y,it(b.z,1.5)],ue=0,ge=22;for(let Je=0;Je<12;Je++){let He=([Rt,Bt])=>{let[Jt,An]=oe(Rt-.4,Bt-ue);return Jt/An*66/ge},rt=He(De),It=He(Oe);ge*=(rt-It)/(L-U),ge=it(16,gt(40,ge)),ue-=((He(De)+He(Oe))/2-(L+U)/2)*ge/2/Z}let ze=ka(cn[0],b.x,.5);return{x:ze,z:ue+1.4,size:it(ge,(it(hn(b.x-ze),hn(cn[0]-ze)+1.6)+1.9+.45*it(0,hn(cn[0]-ze)-6))*2/bt.aspect)}},We=t()?0:1,nt=null,at=null,Tt=!1,tt=!1,ft,ln=18,on=null,Yt=!1,Rn=.66,et=.1,Fn=0,Dt=0,Bn=0,Qn=()=>{let L=getComputedStyle(document.documentElement);return[L.scrollPaddingTop,L.scrollPaddingRight,L.scrollPaddingBottom,L.scrollPaddingLeft].map(U=>parseFloat(U)||0)},$r=[0,0,0,0];function Ii(L=Fn){Fn=L,$r=Qn(),Dt=at?540:it(1,e.clientWidth),Bn=at?960:it(1,e.clientHeight);let U=Bx[Fn],j=at?2:n.dpr||gt(Sc.dpr,it(1,devicePixelRatio||1)),Z=gt(j,Ux(26e5/(Dt*Bn))),oe=it(1,un(Dt*Z)),De=it(1,un(Bn*Z));(e.width!==oe||e.height!==De)&&i.setDrawingBufferSize(Dt,Bn,Z);let Oe=it(1,un(oe*Sc.pic)),ue=it(1,un(De*Sc.pic)),ge=!I&&ft&&ft.width===Oe&&ft.height===ue&&ft.samples===U.edge;I=!1,ge||(ft&&(ft.depthTexture.dispose(),ft.dispose()),ft=new pn(Oe,ue,{type:zn,samples:U.edge,depthTexture:new As(Oe,ue)})),V.getRenderTarget().setSize(it(1,un(oe*U.mirror)),it(1,un(De*U.mirror))),Ke.uniforms.a.value=ft.texture,Ke.uniforms.d.value=ft.depthTexture,Ke.uniforms.px.value.set(1/Dt,1/Bn),Ke.uniforms.size.value.set(Dt,Bn),Lo(oe,De,U),bt.aspect=Dt/Bn,Yt=bt.aspect>1.15;let ze=Yt?10:12*it(1,.6/bt.aspect);Rn=Yt?.6:.66,on=null,bt.clearViewOffset(),ln=ze,Ke.uniforms.bs.value=it(.55,gt(1,Bn/ze/85)),ge||(Si=!0),Li=!0}let ci=Cx(r,{LAMP:dm,LAMPS:Tc,lamps:Xr,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[Dn(-14,14),Dn(.3,3.4),Dn(-10,8)],vel:()=>[Dn(.2,.5),Dn(.2,.5),Dn(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[Dn(1,2),Dn(-.06,.04),0,Dn(.7,1.3)]}]}),Nt=0,In=!1,Pi=Sp(r),Kt=Ex(()=>[{x:X.x,z:X.z,y:X.lamp.y,big:7},{x:cn[0],z:cn[1],y:5.5,big:12},...Wn.map(L=>({x:L.x,z:L.z,y:L.y+.2+L.up})),...we.map(L=>({x:L.x,z:L.z,y:L.y+1.1*L.size,big:7})),...u.filter(([L,U])=>lt(L-b.x,U-b.z)<9).map(([L,U])=>({x:L,z:U,y:Gn(L,U)+1,big:9}))]),b={x:Hn[0],z:Hn[1],y:Gn(...Hn),vx:0,vz:0,a:$t,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},dt=2,Si=!0,Um=1,Li=!0,Uc=!1,Nc=null,Mv=new xn(0,1,0),Wn=[],Oc=Array.from({length:te},()=>({w:null,k:0})),Nm=(L,U,j,Z,oe)=>{let De=j-cn[0],Oe=Z-cn[1],ue=lt(De,Oe);ue<3.8&&ue>.01&&(j=cn[0]+De/ue*3.8,Z=cn[1]+Oe/ue*3.8);for(let[ze,Je,He,rt,It]of c){let Rt=Je-Z,Bt=j-ze;Rt>rt&&Rt<It&&hn(Bt)<He&&(j=ze+(Bt<0?-He:He))}[j,Z]=zc(j,Z,.15);let ge={id:L,kind:U,x:j,z:Z,y:qi(j,Z),turn:(j*7.3+Z*3.1)%.9,born:oe,mark:-9,lit:oe<0,up:0};if(U!=="gift"){let ze=hn(Ge(j*12.9+Z*78.2)*437.5)%1,Je=.3;ge.tall=1.5+.45*ze,ge.beat=ze*6.283,ge.lean=new $n().setFromUnitVectors(Mv,new xn(qi(j-Je,Z)-qi(j+Je,Z),2*Je,qi(j,Z-Je)-qi(j,Z+Je)).normalize())}return Wn.push(ge),Li=!0,ge},bv=L=>{for(let U=Wn.length-1;U>=0;U--)Wn[U].id!=null&&!L.some(j=>j.id===Wn[U].id)&&Wn.splice(U,1);for(let U of L.slice(-ie+1)){if(Wn.some(Z=>Z.id===U.id))continue;let j=Wn.find(Z=>Z.id==null&&lt(Z.x-U.x,Z.z-U.z)<.02);j?j.id=U.id:Nm(U.id,U.kind,U.x,U.z,U.fresh?dt:-9)}for(let U of Oc)U.w&&!Wn.includes(U.w)&&(U.w=null,U.k=0);Li=!0,t()&&(dt+=2,vr(.03))},zc=(L,U,j=.25)=>{[L,U]=sb(L,U);for(let[Z,oe,De]of u){let Oe=L-Z,ue=U-oe,ge=lt(Oe,ue),ze=De+j;if(ge<ze){let Je=ge>1e-4?ze/ge:1;L=Z+(ge>1e-4?Oe:ze)*Je,U=oe+(ge>1e-4?ue:0)*Je}}return[L,U]},No=.24,Ki=un(Vn.x*2/No)+1,Om=un(Vn.z*2/No)+1,Lf=L=>[L%Ki*No-Vn.x,un(L/Ki)*No-Vn.z],nl=(L,U,j=.27)=>hn(L)<=Vn.x&&hn(U)<=Vn.z&&!u.some(([Z,oe,De])=>lt(L-Z,U-oe)<De+j),gr=Array.from({length:Ki*Om},(L,U)=>nl(...Lf(U)));{let L=new Uint8Array(gr.length),U=[un((Hn[1]+Vn.z)/No)*Ki+un((Hn[0]+Vn.x)/No)];for(L[U[0]]=1;U.length;){let j=U.pop(),Z=j%Ki;for(let oe of[Z&&j-1,Z<Ki-1&&j+1,j-Ki,j+Ki])oe!==!1&&gr[oe]&&!L[oe]&&(L[oe]=1,U.push(oe))}L.forEach((j,Z)=>{gr[Z]=!!j})}let kc=(L,U)=>!u.some(([j,Z,oe])=>{let De=U[0]-L[0],Oe=U[1]-L[1],ue=it(0,gt(1,((j-L[0])*De+(Z-L[1])*Oe)/(De*De+Oe*Oe||1)));return lt(L[0]+De*ue-j,L[1]+Oe*ue-Z)<oe+.27}),zm=(L,U,j)=>{let Z=-1,oe=1e9;for(let De=0;De<gr.length;De++)if(j(De)){let[Oe,ue]=Lf(De),ge=lt(Oe-L,ue-U);ge<oe&&(oe=ge,Z=De)}return Z},km=(L,U)=>{let j=[b.x,b.z];if(nl(L,U,.27)&&kc(j,[L,U]))return[[L,U]];let Z=zm(...j,He=>gr[He]),oe=new Float32Array(gr.length).fill(1e9),De=new Int32Array(gr.length).fill(-1),Oe=[[Z]];oe[Z]=0;for(let He=0;He<Oe.length;He++)for(let rt of Oe[He]||[]){if(un(oe[rt]*2)!==He)continue;let It=rt%Ki,Rt=un(rt/Ki);for(let Bt=-1;Bt<=1;Bt++)for(let Jt=-1;Jt<=1;Jt++){let An=It+Bt,Ji=Rt+Jt,Mi=Ji*Ki+An;if(An<0||Ji<0||An>=Ki||Ji>=Om||!gr[Mi])continue;let En=oe[rt]+(Bt&&Jt?1.414:1);En<oe[Mi]-.001&&(oe[Mi]=En,De[Mi]=rt,(Oe[un(En*2)]||=[]).push(Mi))}}let ue=zm(L,U,He=>oe[He]<1e9),ge=[];for(let He=ue;He>=0;He=De[He])ge.unshift(Lf(He));nl(L,U,.27)&&kc(ge.at(-1),[L,U])&&ge.push([L,U]);let ze=[],Je=j;for(let He=0;He<ge.length;){let rt=ge.length-1;for(;rt>He&&!kc(Je,ge[rt]);)rt--;ze.push(Je=ge[rt]),He=rt+1}return ze},Ff=(L,U,j=!0)=>{[L,U]=zc(L,U,.45),b.a=dr(b.a+b.spin),b.spin=b.spinV=0,b.run=lt(L-b.x,U-b.z)>Jn.far,b.path=km(L,U),b.best=99,b.stuck=b.tries=0,b.drop=Uc,Uc=!1,j&&Qs(L,U)<0&&W.rp.value.set(L,U,dt)},Hm="lamp",xr=(L,U,j,Z,oe)=>{for(let De=0;De<L;De++){let Oe=wt[rn++%wt.length];Oe.p.set(U,b.y+.03,j),Oe.v.set(Z+(Math.random()-.5)*.7,.35+Math.random()*.7,oe+(Math.random()-.5)*.7),Oe.life=.5+Math.random()*.3}},Gm=()=>{let L=Ge(b.a),U=en(b.a),j=L>=-.2?1:-1,Z=Nm(null,Hm,b.x+L*.28-U*j*.46,b.z+U*.28+L*j*.46,dt);Nc={x:Z.x,z:Z.z},be.visit(Z.x,Z.z,b);for(let oe of we)oe!==be&&oe.notice(Z.x,Z.z)},Vm=()=>{b.drop&&(Hm=b.drop,b.drop=!1,Qs(b.x,b.z)<-.1?(b.spinV=b.yaw>=0?1:-1,b.spinT=0,b.spin=0,xr(8,b.x,b.z,b.vx*.6,b.vz*.6)):(b.give=Ba,Gm()))};function Qm(L){let U=Qs(b.x,b.z)<-.1;b.ice+=((U?1:0)-b.ice)*gt(1,L*5);let j=0,Z=0;if(b.path.length&&!b.spinV&&!b.give&&!b.fall){let[ue,ge]=b.path[0],ze=ue-b.x,Je=ge-b.z,He=lt(ze,Je),rt=b.path.length===1,It=lt(b.vx,b.vz);if(He<(rt?U?.4:.12:kc([b.x,b.z],b.path[1])?it(U?.8:.3,It*.34):.3)&&(!rt||!U||It<.4))b.path.shift(),b.best=99,b.stuck=0,rt&&Vm();else{let Rt=U?b.glide?it(Jn.top,It):b.hurry?Jn.rush:Jn.careful:b.cap+=((b.run?Jn.run:Jn.walk)-b.cap)*gt(1,L*3.2),Bt=rt?gt(Rt,U?.15+He*.5:.16+He*1.55):Rt;j=ze/He*Bt,Z=Je/He*Bt}if(b.path.length){let Rt=lt(b.path[0][0]-b.x,b.path[0][1]-b.z);Rt<b.best-.05?(b.best=Rt,b.stuck=0):(b.stuck+=L)>1.2&&(b.stuck=0,b.best=99,++b.tries>6?(b.path=[],Vm()):b.path=km(...b.path.at(-1)))}ti.all.length&&([j,Z]=Cv(j,Z))}else b.stuck=0;if((!b.path.length||U)&&(b.cap=gt(Jn.run,lt(b.vx,b.vz))),b.hurry=b.fall?0:it(0,b.hurry-L),b.hurryK+=((U&&b.hurry?1:0)-b.hurryK)*gt(1,L*6),b.glide=U&&(!b.hurry||b.fall>0)&&(b.run||lt(b.vx,b.vz)>Jn.glide||b.fall>0),U&&!b.fall&&!b.spinV&&!b.give){let ue=lt(b.vx,b.vz),ge=(!b.wasIce&&ue>4?40:0)+it(0,ue-2.4)*.1;Math.random()<ge*L&&(b.fall=1e-4,b.glide=!0,xr(14,b.x,b.z,b.vx*.5,b.vz*.5))}if(U&&!b.wasIce&&(b.next=.8+Math.random()*.9),b.skid){let ue=b.skid;b.skid+=L,b.skid>Jn.skid?b.skid=0:ue<.42&&b.skid>=.42&&U&&!b.spinV&&!b.fall&&(b.doom||Math.random()<1/8)&&(b.fall=1e-4,b.glide=!0,b.doom=!1,xr(12,b.x,b.z,b.vx*.5,b.vz*.5));let ge=1+.5*kt(.3,0,b.skid)-.75*kt(.3,.6,b.skid)*kt(1.25,.85,b.skid);b.skid&&!b.glide&&(j*=ge,Z*=ge)}else if(U&&!b.fall&&!b.spinV&&!b.give&&b.path.length&&!b.hurry){let ue=lt(b.vx,b.vz),ge=b.path.at(-1),ze=un(b.ph/$t);if(b.next-=ue*L,b.next<0&&ue>.55&&lt(ge[0]-b.x,ge[1]-b.z)>1.4&&(b.glide||ze!==Nt)){b.skid=1e-4,b.next=2.8+Math.random()*2.4,b.foot=ze%2?1:0,b.glide||(b.vx*=1.4,b.vz*=1.4);let Je=b.foot?1:-1;xr(9,b.x+Ge(b.a)*.3+en(b.a)*.09*Je,b.z+en(b.a)*.3-Ge(b.a)*.09*Je,b.vx*.9,b.vz*.9)}}if(b.dash=U&&b.hurry&&!b.fall&&lt(b.vx,b.vz)>1.3?b.dash+L:0,b.dash>b.nerve&&!b.skid&&!b.spinV&&!b.give&&(b.skid=1e-4,b.doom=!0,b.dash=0,b.nerve=.8+Math.random()*.8,b.foot=un(b.ph/$t)%2?1:0,xr(10,b.x,b.z,b.vx*.8,b.vz*.8)),b.skid||(b.doom=!1),b.skidK=kt(0,.15,b.skid)*kt(.84,.42,b.skid),U&&!b.glide){let ue=1-wc(-L*2.6);b.vx+=(j-b.vx)*ue,b.vz+=(Z-b.vz)*ue}else if(U){let ue=j-b.vx,ge=Z-b.vz,ze=lt(ue,ge),Je=b.path.length&&!b.spinV&&!b.fall?gt(ze,Jn.push*L):0;ze>1e-4&&(b.vx+=ue/ze*Je,b.vz+=ge/ze*Je);let He=wc(-L*(b.fall?.9:Jn.slip));b.vx*=He,b.vz*=He}else{let ue=b.fall?3:5,ge=gt(1,L*15);b.ax+=((j-b.vx)*ue-b.ax)*ge,b.az+=((Z-b.vz)*ue-b.az)*ge,b.vx+=b.ax*L,b.vz+=b.az*L}if(U&&(b.ax=b.az=0),b.wasIce=U,b.dir!=null&&!b.thud&&b.fall>.4){b.thud=!0;let ue=b.x+Ge(b.dir)*.8,ge=b.z+en(b.dir)*.8;U?xr(18,ue,ge,b.vx*.5,b.vz*.5):ci.toss(26,[ue,b.y+.1,ge],[0,1,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.075],life:[.5,1.1],fall:2.6,wide:1.5})}if(b.fall&&(b.fall+=L,b.fall>Jn.fall&&(b.fall=0,b.dir=null)),b.spinV){b.spinT+=L/1.4;let ue=gt(1,b.spinT),ge=1-(1-ue)**2.4;b.spin=b.spinV*ge*$t*2,ue>=1&&(b.a=dr(b.a+b.spin),b.spin=b.spinV=0,b.give=Ba,Gm())}let oe=lt(b.vx,b.vz),De=b.a;{let ue=oe>.08&&!b.spinV&&!b.fall?dr(bc(b.vx,b.vz)-b.a)*(U?1.7:6.5):0;b.turn+=(ue-b.turn)*gt(1,L*14),b.a+=b.turn*L}b.yaw+=(dr(b.a-De)/it(L,1e-4)-b.yaw)*gt(1,L*4),b.x+=b.vx*L,b.z+=b.vz*L;{let[ue,ge]=zc(b.x,b.z);if(b.tries<2)for(let ze of we){let Je=ue-ze.x,He=ge-ze.z,rt=lt(Je,He),It=.2+.42*ze.size;rt<It&&rt>.01&&(ue=ze.x+Je/rt*It,ge=ze.z+He/rt*It)}if(ti.all.length&&!(b.fall&&b.fall<.3)){let ze=Dv(ue,ge,L);ze?[ue,ge]=ze:(ue=b.x,ge=b.z)}{let ze=ue-b.x,Je=ge-b.z,He=lt(ze,Je);if(He>1e-6){let rt=gt(0,(b.vx*ze+b.vz*Je)/He);b.vx-=rt*ze/He,b.vz-=rt*Je/He}}b.x=ue,b.z=ge}b.y+=(qi(b.x,b.z)-b.y)*gt(1,L*14),b.runK+=((b.ice<.5&&!b.fall?kt(2.7,4.2,oe):0)-b.runK)*gt(1,L*4);let Oe=(1-b.ice)*gt(1,oe/.5)*(b.fall?0:1);b.careK+=((b.ice>.5&&!b.glide&&oe>.06?1:0)-b.careK)*gt(1,L*5),b.ph+=L*$t*2*oe*(b.fall?0:b.ice<.5?1/(1.4+1.2*b.runK):b.careK/(.62+.5*b.hurryK))*(1-b.skidK),b.give=it(0,b.give-L);{Kt.step(L,dt,b,oe<.08&&!b.spinV&&!b.give&&!b.fall&&!b.skid,gt(1,oe/Jn.walk));let ue=un(b.ph/$t),ge=b.a+b.spin;if(ue!==Nt&&b.careK>.5&&(Nt=ue,xr(2,b.x,b.z,0,0)),ue!==Nt&&(Nt=ue,Oe>.3)){let Je=ue%2?1:-1,He=b.x+en(ge)*.1*Je,rt=b.z-Ge(ge)*.1*Je;J(He,rt,ge),ci.toss(3,[He,b.y+.04,rt],[-b.vx*.2,.5,-b.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let ze=Kt.breath<-.2;if(ze!==In&&(In=ze,ze&&Kt.calm>.5)){let Je=ge+Kt.yaw;ci.toss(3,[b.x+Ge(Je)*.24,b.y+1.5,b.z+en(Je)*.24],[Ge(Je)*.32,.1,en(Je)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}b.ice>.5&&oe>.7&&Math.random()<L*6*oe&&xr(1,b.x,b.z,b.vx*.5,b.vz*.5);for(let ue of we)ue.step(L,dt,b,J);lt(X.x-Vt.x,X.z-Vt.z)<14&&X.sparks(L,ci.toss);for(let ue of D)lt(ue.x-Vt.x,ue.z-Vt.z)<13&&Math.random()<L*2.2&&ci.toss(1,ue.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});tt||(We=it(0,We-L/(Tt?1.6:8))),Ym(),ae.top.updateWorldMatrix(!0,!1),Wm.copy(ae.top.matrixWorld).invert(),ae.top.localToWorld(st[0].copy(Tv));for(let ue=1;ue<ke;ue++){let ge=st[ue],ze=ue/8;ge.x+=L*(.4+.3*Ge(dt*1.7+ue*.5))*ze,ge.y+=L*(-2.3+.5*Ge(dt*2.6-ue*.9)+gt(.6,oe*.45))*ze,ge.z+=L*.25*Ge(dt*2.1-ue*.7)*ze;for(let Je=0;Je<2;Je++){ge.applyMatrix4(Wm);let He=lt(ge.x,ge.z)||1,rt=ge.y>1.2?.15:.21+.1*kt(1.1,.5,ge.y);He<rt&&(ge.x*=rt/He,ge.z*=rt/He),ge.applyMatrix4(ae.top.matrixWorld),P.copy(ge).sub(st[ue-1]),ge.copy(st[ue-1]).addScaledVector(P,.085/(P.length()||1)),b.dir!=null&&(ge.y=it(ge.y,b.y+.05))}}for(let ue of wt)ue.life>0&&(ue.life-=L,ue.v.y-=3.2*L,ue.p.addScaledVector(ue.v,L),ue.p.y<b.y+.01&&(ue.life=0))}let Tv=new xn(0,1.29,-.115),Wm=new ht,ei={x:Hn[0],z:Hn[1]},Vt={x:Hn[0],z:Hn[1]},Xt={px:0,pz:0,zoom:1},Uf=nx(.34,1.2);function Xm(L,U,j){let Z=U.fall&&U.dir!=null?U.fall:0,oe=Z?dr(U.dir-U.a):0,De=Z?gt(1,Z/.42)**2*(1-.13*Ge(gt(1,it(0,Z-.42)/.3)*$t))*(1-kt(1.5,2.35,Z)):0,Oe=-en(oe),ue=Ge(oe),ge=it(0,Oe),ze=it(0,-Oe),Je=Z?kt(1.35,2.1,Z)*(1-kt(2.45,3.3,Z)):0,He=De*Ge(Z*13)*kt(1.5,.5,Z),rt=lt(U.vx,U.vz),It=Z?0:U.fall,Rt=U.ice*(1-De),Bt=U.runK,Jt=gt(1,rt/.5)*(1-Rt)*(U.fall?0:1),An=Ge(U.ph)*Jt,Ji=U.spinV?Ge(gt(1,U.spinT)*$t)**.5:0,Mi=L.root,En=k0(U.give),Pn=j.breath*j.calm,Ot=It?kt(.08,.5,It)*(1-kt(Jn.fall-1.1,Jn.fall-.15,It)):0,eo=It?Ge(gt(1,It/.55)*$t):0,Ae=It?Ge(kt(Jn.fall-1.4,Jn.fall-.1,It)*$t):0,Pt=Rt*(1-Ot)*(Ge(dt*3.1)*.55+Ge(dt*5.3)*.3)*gt(1,.25+rt/1.6+.5*U.careK),fn=Bt*Jt*(.035*hn(en(U.ph))-.045)+U.careK*(.012*hn(en(U.ph))-.05),Un=U.skid,Zs=U.skidK*(1-Ot),yr=U.foot?1:-1,_r=1-Ot,wr=kt(0,.18,Un)*kt(.7,.36,Un)*_r,to=kt(.56,.84,Un)*kt(1.28,.92,Un)*_r,Fi=kt(0,.12,Un)*kt(Jn.skid,.9,Un)*_r,Oo=Fi*Ge(Un*8.5)*yr,Es=U.hurryK*U.careK*(1-U.skidK)*_r;L.slide.k=Zs,L.slide.at[U.foot]=[.44,.035+.09*kt(0,.2,Un)*kt(.62,.3,Un),-.42,.1*yr],L.slide.at[1-U.foot]=[-.15,0,.3,-.08*yr],Mi.position.set(U.x,U.y,U.z),Mi.rotation.set((.06+.14*Bt)*Jt*gt(1,rt/1.5)-.04*Rt*gt(1,rt)*(1-Ot)-.35*eo-.1*wr+.05*to,U.a+U.spin,.05*Pt+.12*eo*Ge(It*9)+.13*Oo),L.pelvis(-.06*Rt*(1-Ot)-.015*Jt+fn+Pn*.004-($M-.14)*Ot-.085*Zs-.03*to,.1*Ot-.05*Zs,.02*Jt+.03*Bt*Jt+.04*Rt*(1-Ot)+.01*En-Pn*.008-.58*Ot+.75*Ae-.26*wr+.16*to+.04*Es,j.yaw*.2*j.calm-.3*yr*Zs,.018*j.sway+.03*Pt+.1*Oo);let Vf=U.careK*(1-Ot),nA=Ge(U.ph),Gc=Jt*(.13+.13*Bt+(.05+.03*Bt)*en(U.ph*2-.5))+Rt*(1-Ot)*(.17+.045*Ge(dt*1.9))+.045*Vf*en(U.ph*2)+.26*En+.025*Pn+.045*j.calm*Ge(dt*.37)+.22*Ot-.12*Ae-.24*wr+.22*to+.1*Es,Pv=-(.14+.08*Bt)*An-.1*Vf*nA+j.yaw*.16*j.calm+.16*yr*Zs,iA=.055*An-.08*j.sway-.06*Pt-.14*Oo;if(L.bend(Gc,Pv,iA),L.body.scale.set(1+.012*Pn,1+.009*Pn,1+.026*Pn),Ot>.02||Ae>.02){let Sn=.52*Ot*(1-.6*Ae);L.foot(0,ka(.12,Sn-.03,it(Ot,Ae)),0,-.35*Ot,-.12*Ot),L.foot(1,ka(-.12,Sn+.06,it(Ot,Ae)),0,-.35*Ot,.12*Ot)}else if(Rt<.5)L.gait(U.ph,1.4+1.2*Bt,.15+.85*Bt,Jt/it(.5,1-Rt));else if(U.careK>.05&&!U.spinV)L.gait(U.ph,.62+.5*U.hurryK,.3*U.hurryK,U.careK);else{let Sn=U.spinV?0:.25+.75*gt(1,rt/.9);L.foot(0,.13*Sn,0,0,-.09),L.foot(1,-.13*Sn,0,0,.09)}if(De>.01||Je>.01){L.pelvis(-.34*Je,-.06*Je,.5*Je);let Sn=De,no=(.16+.3*ge)*Sn;L.foot(0,.1*Je+Sn*(.42*ge-.16*ze+.1*He),no*.55+.1*Sn*He,0,-.1-.14*Sn),L.foot(1,-.12*Je+Sn*(.3*ge-.05*ze-.1*He),no*.3-.1*Sn*He,0,.1+.14*Sn)}let Lv=.38+.55*Bt,sl=eo*(1-Ot);if(L.arm[0].rotation.set(-.7*Gc+Lv*An-2*sl+.85*Ot-1.1*Ae-Fi*(1.25+1.05*Ge(Un*12.5))+.7*Es*Ge(U.ph),0,-.09-.7*Rt*(1-Ot)-.75*Ji-.022*Pn+.12*Pt-.5*sl-.25*Ot-.75*Fi),L.elbow[0].rotation.x=-.25-.2*hn(An)-.25*Rt*(1-Ot)-.9*Bt*Jt+.2*Ot+.3*Fi,L.arm[1].rotation.set(-.04-.85*Gc-.12*An-.38*En-1.4*sl+.7*Ot-.6*Ae-Fi*(.95-.8*Ge(Un*12.5))-.35*Es*Ge(U.ph),0,.13+.35*Rt*(1-Ot)+.6*Ji+.022*Pn-.08*Pt+.45*sl+.3*Ot+.8*Fi),L.elbow[1].rotation.x=-.96+.4*En+.45*Ji+.5*sl+.3*Ot+.6*Fi,L.hang(.12*An+.1*gt(1,rt/2)+Ge(dt*2)*.05+.4*eo*Ge(It*11)+.45*Fi*Ge(Un*11),-.22*Ji+.1*Pt+.25*Oo),L.head.rotation.x=.04-.6*Gc+.14*En+j.pitch-.02*Pn+.25*Ot-.2*eo+.16*wr-.2*to,L.head.rotation.y=j.yaw*(1-.36*j.calm)*(1-Ot)+(.12+.07*Bt)*An+.08*Vf*nA,L.head.rotation.z=-.6*iA,Z){let Sn=De,no=it(Sn,.8*Ge(gt(1,Z/.4)*$t));L.bend(.55*Je+(.12*ge-.2*ze)*Sn,0,-.22*ue*Sn),L.arm[0].rotation.set(-no*(2.3*ze+.5*ge+.9*hn(ue))-.8*Je,0,-.1-no*(.35+1.05*ge+.5*hn(ue))+.15*He),L.elbow[0].rotation.x=-.25-.3*ze*Sn-.3*Je,L.arm[1].rotation.set(-no*(2.2*ze+.7*ge+.9*hn(ue))-.6*Je,0,.13+no*(.35+.95*ge+.5*hn(ue))-.15*He),L.elbow[1].rotation.x=-.6+.3*Sn,L.head.rotation.set(.1+(.3*ge-.45*ze)*Sn+.1*Je,0,-.2*ue*Sn),Mi.quaternion.premultiply(v.setFromAxisAngle(P.set(en(U.dir),0,-Ge(U.dir)),Sn*(1.52-.05*ge))),Mi.position.y+=(.05+.06*hn(ue)+.04*ze)*Sn,L.hang(.3*He,0)}}let Ym=()=>Xm(ae,b,Kt),ti=Q0({scene:r,paint:Ut,glow:ne,owns:Tf.slice(10),tag:12,pose:Xm,surface:qi,field:Vn,icy:(L,U)=>Qs(L,U)<-.1,MOVE:Jn}),qm=-1;function vr(L){ci.draw(dt,Vt.x),Pi(),r.background.copy(_n.sky),r.fog.color.copy(_n.fog),W.rch.value=Ns.value,Ym(),hn(_n.hour-qm)>.03&&(qm=_n.hour,Li=!0);let U=_n.n,j=ae.root,Z=lt(b.vx,b.vz),oe=new es(st);for(let Ae=0;Ae<Ye;Ae++){let Pt=Ae/(Ye-1);oe.getPoint(Pt,P),ot.setMatrixAt(Ae,T.makeScale(.04+.012*Pt,.045,.04+.012*Pt).setPosition(P))}ot.instanceMatrix.needsUpdate=!0,j.updateMatrixWorld(!0),ae.lantern.localToWorld(P.set(0,-.212,0));let De=1+.07*Ge(dt*7.3)+.05*Ge(dt*11.9);ve.position.copy(P),ve.scale.setScalar(1.3*De*(1+.55*U)),Xr.value[0].set(P.x,P.y,P.z,.5*De*(1+.5*U));let Oe=gt(1,Z/.6);Xe.visible=!b.fall,Xe.position.set(b.x,b.y+.012,b.z),Xe.rotation.y=b.a+b.spin,Xe.scale.set(.62,1,.5+.3*Oe),Xe.material.uniforms.k.value=(.3+.3*b.ice)*(1-.4*U);let ue={lamp:0,gift:0},ge=0,ze=t();Wn.forEach((Ae,Pt)=>{Ae.lit||(Ae.lit=!0,Li=!0,ci.toss(Ae.kind==="gift"?14:26,[Ae.x,Ae.y+.3,Ae.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let fn=dt-Ae.born,Un=fn>1.6?1:kt(0,.55,fn)*(1+.16*Ge(gt(1,fn/1.6)*$t)),Zs=dt-Ae.mark,yr=Zs<3.2?Ge(Zs/3.2*$t)*(.75+.25*en(Zs*7)):0;fn<4.4&&(Li=!0);let _r=0,wr=0;if(Ae.tall){let Es=ze?1:kt(.5,4.2,fn);Ae.up=Es*(Ae.tall+(ze?0:.07*Ge(dt*.9+Ae.beat))),ze||(_r=Es*.05*Ge(dt*.55+Ae.beat*2),wr=Es*.06*Ge(dt*.8+Ae.beat*3))}let to=Ae.kind==="gift"?.55:1,Fi=fn>=0&&fn<3?to*kt(.12,.5,fn)*kt(2.8,.6,fn):0;if(Fi>ge){ge=Fi;let Es=gt(1,it(0,fn-.12)/2.4);lm.value.set(Ae.x,Ae.y+.3,Ae.z,5.2*(1-(1-Es)**2.2)),bf.value=1.15*Fi}Ae.glow=Un*(1+1.1*Fi)*(1+.9*yr)*(1+.06*Ge(dt*2.7+Ae.z*3)),he[Ae.kind].set(ue[Ae.kind]++,T.compose(P.set(Ae.x+_r,Ae.y-.012+Ae.up,Ae.z),v.setFromEuler(w.set(wr,Ae.turn,-wr*.7)),B.setScalar(1.18*Un+.001)));let Oo=(Ae.kind==="gift"?.52:.62)*(1+.75*U)*gt(Ae.glow,2);T.makeScale(Oo,1,1).setPosition(Ae.x+_r,Ae.y+.25+Ae.up,Ae.z),T.elements[5]=(Ae.kind==="gift"?.6:.8)+.5*yr,_e.setMatrixAt(Pt,T),Ae.tall&&le.setMatrixAt(ue.lamp-1,T.compose(P.set(Ae.x,Ae.y+.02,Ae.z),Ae.lean,B.set(1.15,it(.001,.34*(.45+.75*U)*gt(Ae.glow,1.8)*gt(1,Ae.up)),1.15)))}),le.count=ue.lamp,le.visible=ue.lamp>0,le.instanceMatrix.needsUpdate=!0,ge||(bf.value=0),W.wk.value=bf.value;for(let Ae in he)he[Ae].done(ue[Ae]);_e.count=Wn.length,_e.visible=Wn.length>0,_e.instanceMatrix.needsUpdate=!0;for(let Ae of we)Ae.root.visible=lt(Ae.x-Vt.x,Ae.z-Vt.z)<9+ln/Xt.zoom*(.6+.5*bt.aspect)||at||We>0,Ae.draw(dt,U);ti.all.length&&ti.draw(dt,U,Ae=>lt(Ae.x-Vt.x,Ae.z-Vt.z)<9+ln/Xt.zoom*(.6+.5*bt.aspect)||at||We>0);for(let Ae=1;Ae<Tc;Ae++)Xr.value[Ae].w=0;let Je=Ae=>lt(Ae.x-Vt.x,Ae.z-Vt.z)-(Oc.some(Pt=>Pt.w===Ae)?1:0),He=[...Wn].sort((Ae,Pt)=>Je(Ae)-Je(Pt)).slice(0,te),rt=He.filter(Ae=>!Oc.some(Pt=>Pt.w===Ae)),It=L?gt(1,L*1.6):1;Oc.forEach((Ae,Pt)=>{Ae.w&&!He.includes(Ae.w)?(Ae.k=it(0,Ae.k-It),Ae.k||(Ae.w=null)):Ae.w&&(Ae.k=gt(1,Ae.k+It)),!Ae.w&&rt.length&&(Ae.w=rt.shift(),Ae.k=Ae.w.born<0&&!Si&&L?0:1);let fn=Xr.value[Pt+1];Ae.w?fn.set(Ae.w.x,Ae.w.y+.3+Ae.w.up*.5,Ae.w.z,it(1e-4,(Ae.w.kind==="gift"?.3:.4)*(1+.9*U)*Ae.k*Ae.w.glow)):fn.set(0,-9,0,1e-4)}),Y.forEach((Ae,Pt)=>{let fn=((Ae[1]-dt*Ae[4]*.7)%11+11)%11;an.setMatrixAt(Pt,T.makeScale(Ae[3],Ae[3],Ae[3]).setPosition(Vt.x+Ae[0]+Ge(dt*.5+Ae[5])*.4,b.y+fn,Vt.z+Ae[2]+Ge(dt*.37+Ae[5]*2)*.3))}),an.instanceMatrix.needsUpdate=!0,wt.forEach((Ae,Pt)=>{let fn=Ae.life>0?.02*gt(1,Ae.life*3):0;Re.setMatrixAt(Pt,T.makeScale(fn,fn,fn).setPosition(Ae.p))}),Re.instanceMatrix.needsUpdate=!0;let Rt=Si?1:1-wc(-L*1.5),Bt=b.path.at(-1),Jt=0,An=0;if(Bt){Jt=Bt[0]-b.x,An=Bt[1]-b.z;let Ae=lt(Jt,An),Pt=gt(1,3/it(Ae,1e-4))*.35;Jt*=Pt,An*=Pt}ei.x+=(b.x+Jt-ei.x)*Rt,ei.z+=(b.z+An-ei.z)*Rt;let Ji=-.06+Ge(dt*.17)*.06,Mi=Rn+Ge(dt*.13)*.02;if(nt){let Ae=Si||!L?1:1-wc(-L*2.6);Xt.px+=(nt.x-ei.x-Xt.px)*Ae,Xt.pz+=(nt.z-ei.z-Xt.pz)*Ae}Vt.x=ei.x+Xt.px,Vt.z=ei.z+Xt.pz;let En=ln/Xt.zoom,Pn=at?1:kt(0,1,We);if(Pn>0){let Ae=at?Ne(.5,-.5):Ne(Yt?.62:.66,Yt?-.55:-.42);Vt.x=ka(Vt.x,Ae.x,Pn),Vt.z=ka(Vt.z,Ae.z,Pn),En=En*(Ae.size/En)**Pn}Ke.uniforms.bs.value=it(.55,gt(1,Bn/En/85)),Uf(bt,{me:b,x:Vt.x,y:qi(Vt.x,Vt.z)+.4,z:Vt.z-1.4,yaw:Ji,pitch:Mi,high:En,shift:on,dt:L,fresh:Si,pan:[Xt.px,Xt.pz],free:1-Pn}),o.target.position.set(Vt.x,0,Vt.z),o.position.set(Vt.x,0,Vt.z).add(_n.sun),o.target.updateMatrixWorld(),Ke.uniforms.f.value=ka(bt.position.distanceTo(j.position),33,kt(1,4,lt(Xt.px,Xt.pz))),W.t.value=dt,S.value=dt,Xr.value[te+1].set(cn[0],Gn(...cn)+2.4,cn[1]+3.2,2.2+.2*Ge(dt*2.1)+.14*Ge(dt*3.7)),X.draw(dt,U);{let Ae=fe.map(Pt=>[lt(Pt.x-Vt.x,Pt.z-Vt.z),Pt]).sort((Pt,fn)=>Pt[0]-fn[0]);for(let Pt=0;Pt<2;Pt++){let[fn,Un]=Ae[Pt];Xr.value[te+2+Pt].set(Un.lamp.x,Un.lamp.y,Un.lamp.z,(Un===X?1.5*X.power:1.5)*(1+.5*U)*kt(15,9,fn)*(Pt?kt(0,2.5,Ae[2][0]-fn):1)*(1+.04*Ge(dt*3.3+Pt*2))+1e-4)}}Hc=!Hc,V.onBeforeRender=Si||Hc||!L?Bv:()=>{},Um=Z>.015||b.spinV||b.give||b.fall||b.skid||ti.busy||we.some(Ae=>Ae.busy&&lt(Ae.x-Vt.x,Ae.z-Vt.z)<14),Li||=Um;let Ot=Si||!L||Li&&(Bx[Fn].shade<2||!Hc);i.shadowMap.needsUpdate=Ot,Ot&&(Li=!1);let eo=Si;Si=!1,Hx.value.copy(j.matrixWorld).invert(),i.setRenderTarget(ft),i.render(r,bt),ce(L,eo)}let Km=null,Jm=performance.now()+2500;function Zm(L,U,j){let Z=Ge(U),oe=en(U);b.fall=1e-4,b.dir=U,b.skid=0,b.doom=!1,b.vx=Z*2.3,b.vz=oe*2.3,b.ax=b.az=0,b.cap=0,b.thud=!1,Jm=performance.now()+ti.CALM*1e3,Li=!0,ti.knock(L,dr(U+$t),j),ci.toss(12,[(b.x+L.x)/2,b.y+.9,(b.z+L.z)/2],[0,.6,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.06],life:[.4,.8],fall:2.4,wide:1.1})}let Nf=()=>!self.writing?.()&&!b.fall&&!b.spinV&&!b.give&&performance.now()>Jm;function Dv(L,U,j){for(let Z of ti.all)for(let[oe,De]of ti.body(Z)){let Oe=L-oe,ue=U-De,ge=lt(Oe,ue);if(!(ge>rs+.06)){if(ge<.01&&(Oe=.01,ue=0,ge=.01),Oe/=ge,ue/=ge,(Z.vx-b.vx)*Oe+(Z.vz-b.vz)*ue>.4&&ti.ready(Z)&&Nf())return b.x=L,b.z=U,Zm(Z,bc(Oe,ue)),Km?.(Z.id),null;if(ge<rs){let ze=gt(rs-ge,(lt(b.vx,b.vz)+.9)*j);L+=Oe*ze,U+=ue*ze}}}return zc(L,U)}function Cv(L,U){let j=lt(L,U);if(j<.01)return[L,U];let Z=L/j,oe=U/j;for(let De of ti.all)for(let[Oe,ue]of ti.body(De)){let ge=Oe-b.x,ze=ue-b.z,Je=lt(ge,ze),He=ge*Z+ze*oe,rt=ge*oe-ze*Z;if(Je>1.5||He<0||hn(rt)>rs+.1||ti.ready(De)&&Nf())continue;let It=b.path.at(-1);if(Je<rs+.12&&b.path.length===1&&lt(It[0]-Oe,It[1]-ue)<rs)return b.path=[[b.x,b.z]],[0,0];let Rt=rt>.2?-1:1,Bt=kt(1.5,.75,Je);return[(Z*(1-Bt)+oe*Rt*Bt)*j,(oe*(1-Bt)-Z*Rt*Bt)*j]}return[L,U]}function Rv(L){let U=it(1,Math.round(L/.0167));for(let j=0;j<U;j++)dt+=L/U,Qm(L/U);ti.all.length&&ti.step(L,b),vr(L)}let Hc=!1,Bv=V.onBeforeRender;Ii(),Ff(5.1,6.5,!1),b.path.push([2.7,2.3]);let Of=new ho,zf=new ye,kf=()=>{for(let L=0;L<1200&&(b.path.length||b.spinV||b.give||b.fall||b.skid);L++)dt+=.0167,Qm(.0167);dt+=2,Si=!0,vr(.03)},il=[],Iv=L=>{let U=e.getBoundingClientRect();zf.set((L.clientX-U.left)/U.width*2-1,1-(L.clientY-U.top)/U.height*2);let j=jm(L.clientX-U.left,L.clientY-U.top,U);if(j){if(b.fall)il.length=0;else{for(il.push(dt);il[0]<dt-2.2;)il.shift();il.length>2&&(b.hurry=2)}$m(),Ff(...j),t()&&kf()}},jm=(L,U,j=e.getBoundingClientRect())=>{zf.set(L/j.width*2-1,1-U/j.height*2),Of.setFromCamera(zf,bt);let Z=Of.ray.origin,oe=Of.ray.direction;if(oe.y>-.001)return null;let De=-Z.y/oe.y;for(let Oe=0;Oe<4;Oe++)De=(qi(Z.x+oe.x*De,Z.z+oe.z*De)-Z.y)/oe.y;return De>0?[Z.x+oe.x*De,Z.z+oe.z*De]:null},$m=()=>{nt=null,Tt=!0,ei.x+=Xt.px,ei.z+=Xt.pz,Uf.move(Xt.px,Xt.pz),Xt.px=Xt.pz=0},eA=()=>{let L=ei.x+Xt.px,U=ei.z+Xt.pz,j=Vn.x+2,Z=Vn.z+3;Xt.px+=it(-j,gt(j,L))-L,Xt.pz+=it(-Z,gt(Z,U))-U,Li=!0,t()&&vr(.03)},Hf=new xn,Gf=new xn,tA={show(L,U){Tt=!0,nt={x:L,z:U+.6},t()&&(Li=!0,vr(.03))},pan(L,U){nt=null,Tt=!0,Hf.setFromMatrixColumn(bt.matrixWorld,0).setY(0).normalize(),Gf.setFromMatrixColumn(bt.matrixWorld,1).setY(0).normalize();let j=ln/Xt.zoom/it(1,Bn),Z=1/it(.34,bt.matrixWorld.elements[9]);Xt.px+=-Hf.x*L*j+Gf.x*U*j*Z,Xt.pz+=-Hf.z*L*j+Gf.z*U*j*Z,eA()},zoom(L,U,j){nt=null,Tt=!0;let Z=e.getBoundingClientRect(),oe=U==null?null:jm(U-Z.left,j-Z.top,Z),De=Xt.zoom;Xt.zoom=it(.55,gt(2.6,De*L));let Oe=Xt.zoom/De;if(Oe!==1){if(oe){let ue=ei.x+Xt.px,ge=ei.z+Xt.pz;Xt.px+=oe[0]+(ue-oe[0])/Oe-ue,Xt.pz+=oe[1]+(ge-oe[1])/Oe-ge}eA()}},get zoomed(){return Xt.zoom}};return{ear:{get kind(){return b.ice>.5?"ice":"dry"},get x(){return(b.x-ei.x)/4},get speed(){return lt(b.vx,b.vz)},get push(){return b.careK},get spin(){return!!b.spinV||b.skidK>.5},step:()=>un(b.ph/$t),river:0,wind:.75,get fire(){let L=lt(b.x-X.x,b.z-X.z);return kt(9,1.2,L)**1.6},get fireX(){return(X.x-b.x)/5}},gaze:Kt,prepare:async()=>{let L=new bi;for(let oe of[Ee,Ke,Za,Qe,Et,vn,Ja,Io,Po])L.add(new Ht(R.geometry,oe));i.setRenderTarget(ft);let U=i.compileAsync(r,bt),j=i.compileAsync(L,O);i.setRenderTarget(null);let Z=i.compileAsync(new bi().add(new Ht(R.geometry,ja)),O);await Promise.all([U,j,Z]).catch(()=>{})},colorAt:je,deer:be,herd:we,get picture(){return ft},advance:Rv,draw:vr,settle:kf,resize:Ii,sleep:()=>{I=!0;for(let L of[Se,xe,Be,Le,de,pe,me,Ie,Ze,G])L.setSize(1,1);ft.dispose(),ft.depthTexture.dispose(),V.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:Iv,key:L=>{let U={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[L.key];U&&(L.preventDefault(),[U[0],U[1]]=ix(U),$m(),Ff(b.x+U[0]*3,b.z+U[1]*3),t()&&kf())},cam:tA,scene:r,camera:bt,me:b,wishes:Wn,show:bv,mark(L){let U=Wn.find(j=>j.id===L);U&&(U.mark=dt,tA.show(U.x,U.z))},take(){let L=Nc;return Nc=null,L},cancel(){b.drop=Uc=!1,Nc=null},undo(){for(let L=Wn.length-1;L>=0;L--)Wn[L].id==null&&Wn.splice(L,1);Li=!0},photo(L){at=!0;try{Ii(),vr(0),L(e)}finally{at=null,Ii(),vr(0)}},guests:ti,here:()=>({x:b.x,z:b.z,a:dr(b.a+b.spin),vx:b.vx,vz:b.vz,f:b.fall?3:b.spinV?4:b.skid?1+b.foot:b.give?5:0,d:b.fall?b.dir:null}),set onBump(L){Km=L},bumped(L,U,j){let Z=ti.all.find(oe=>oe.id===L);if(Z){if(b.dir!=null&&b.fall&&b.fall<.5){j&&U!=null&&Z.fall&&(b.dir=dr(U+$t),Z.dir=U);return}Nf()&&lt(Z.x-b.x,Z.z-b.z)<3.5&&Zm(Z,U!=null?dr(U+$t):bc(b.x-Z.x,b.z-Z.z),!0)}},scatter(){for(let U=0;U<40;U++){let j=Hn[0]+(Math.random()*2-1)*2.4,Z=Hn[1]+(Math.random()*2-1)*1;if(nl(j,Z)){ei.x=Vt.x=b.x=j,ei.z=Vt.z=b.z=Z,b.y=qi(j,Z),Uf.move(j-Hn[0],Z-Hn[1]),Si=!0;break}}let L=b.path.at(-1);if(L)for(let U=0;U<20;U++){let j=L[0]+(Math.random()*2-1)*1.6,Z=L[1]+(Math.random()*2-1)*.9;if(nl(j,Z)){b.path[b.path.length-1]=[j,Z];break}}},height:qi,field:Vn,set drop(L){Uc=L},set shut(L){tt=L},stale:()=>Qn().join()!==$r.join(),set out(L){q=L}}}var Ge,en,hn,gt,it,$t,lt,wc,un,Ux,bc,xn,Vn,Jn,$M,ka,Hn,cn,Ec,rm,eb,Yr,Ro,Mc,Sc,Bx,Xs,Ws,Zt,kt,dr,mn,tb,Nx,nb,Ox,Qs,ib,fm,Gn,qi,sb,Ha,Tc,dm,lm,bf,zx,Xr,cm,kx,pm,Hx,Tf,Gx,om,Mf,ob,Px,am,pb,Qx=yn(()=>{ri();sx();Qp();Pa();lc();Up();cc();qp();gx();vx();wx();Da();Sx();Dx();Rx();Vp();zp();({sin:Ge,cos:en,abs:hn,min:gt,max:it,PI:$t,hypot:lt,exp:wc,floor:un,sqrt:Ux,atan2:bc}=Math),xn=k,Vn={x:15.6,z:10.2},Jn={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},$M=.7577,ka=(i,e,t)=>i+(e-i)*t,Hn=[5.7,9.2],cn=[-6,-4.7],Ec=1.7,rm=[-8.7,3.3],eb=9,Yr="#ece6f4",Ro=1,Mc={look:.4,power:.165,period:4,stroke:.1},Sc={dpr:2,pic:.72},Bx=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],Xs=7,Ws=()=>(Xs=Xs*16807%2147483647,Xs/2147483647),Zt=(i,e)=>i+(e-i)*Ws(),kt=(i,e,t)=>(t=gt(1,it(0,(t-i)/(e-i))),t*t*(3-2*t)),dr=i=>bc(Ge(i),en(i)),mn={x:3.82,z:2.74,c:en(.94),s:Ge(.94)},tb=(i,e)=>[(i-mn.x)*mn.c-(e-mn.z)*mn.s,(i-mn.x)*mn.s+(e-mn.z)*mn.c],Nx=i=>-.2+.75*Ge(i*.32+.6)+.3*Ge(i*.8+1.3),nb=i=>.75*.32*en(i*.32+.6)+.3*.8*en(i*.8+1.3),Ox=i=>2.6+.3*Ge(i*.5+2),Qs=(i,e)=>{let[t,n]=tb(i,e);return(hn(n-Nx(t))-Ox(t))/Ux(1+nb(t)**2)},ib=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${mn.x},${mn.z});vec2 p=vec2(w.x*${mn.c.toFixed(5)}-w.y*${mn.s.toFixed(5)},w.x*${mn.s.toFixed(5)}+w.y*${mn.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,fm=(i,e)=>Ge(i*1.1+e*.7)*.5+Ge(i*.43-e*1.3+2)*.6+Ge(i*2.3+e*2.1)*.18,Gn=(i,e)=>{let t=Qs(i,e),n=kt(.3,1.6,t),s=it(hn(i)/Vn.x,hn(e)/Vn.z),r=kt(-13,-23,e);return-.5+kt(0,.22,t)*.6+n*(.14+.1*fm(i*1.6,e*1.6))+kt(1.5,5,t)*(.12+.1*Ge(i*.5+e*.4))+kt(1,1.8,s)*(1.6+1.4*r)*kt(.2,4.5,t)},qi=(i,e)=>it(0,Gn(i,e)),sb=(i,e)=>[it(-Vn.x,gt(Vn.x,i)),it(-Vn.z,gt(Vn.z,e))],Ha=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,Tc=eb+3,dm=`uniform vec4 lp[${Tc}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${Tc};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,lm={value:new Ct(0,-9,0,0)},bf={value:0},zx=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,Xr={value:Array.from({length:Tc},()=>new Ct(0,-9,0,0))},cm="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",kx={value:1.3*Mc.look},pm={value:null},Hx={value:new ht},Tf=Array.from({length:10+Ia},()=>({value:new ht})),Gx=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;om={};Mf=new St(1,32,22),ob=(i,e)=>new gs(i,e,8,20);Px={green:"#4a4f98",snow:"#a9a3dc"};am=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];pb="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Ha+dm+Gx+ib+zx+`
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
 gl_FragColor=vec4(col,1.);}`});var Xx={};zo(Xx,{start:()=>yb});function yb(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:l}={}){let c=new ef({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});c.shadowMap.enabled=!0,c.shadowMap.type=fo,c.shadowMap.autoUpdate=!1,Bp(c);let u=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u.matches&&!n,h={},d={},p=t,y=null,m=!n&&matchMedia("(pointer: coarse)").matches?kp.coarse:kp.fine,x=i.clientWidth,g=i.clientHeight,M=0,_=0,D=0,S=t,A=q0(m),E=new jt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new ye},fbt:ys},vertexShader:ac,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+_o+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),T=new Ht(new bn(2,2),E),w=new bi().add(T),v=new Wi;T.frustumCulled=!1;let C=()=>{let te=c.getDrawingBufferSize(new ye);return new pn(te.x,te.y,{depthBuffer:!1})},B=()=>new Promise(te=>setTimeout(te,60)),F=()=>{let te=performance.now();return async()=>{let he=S!==p;performance.now()-te<(he?30:5)||(await new Promise(_e=>setTimeout(_e,he?0:24)),te=performance.now())}};async function P(te){let he=[],_e=new pn(16,16,{type:zn,samples:4});te.scene.traverse(le=>{(le.isMesh||le.isSprite)&&le.visible&&he.push([le,le.frustumCulled])});for(let[le]of he)le.visible=!1;for(let le=0;le<he.length;){let Xe=performance.now(),ae=[];for(;le<he.length&&ae.length<(S!==p?20:5);)ae.push(he[le++]);for(let[ve]of ae)ve.visible=!0,ve.frustumCulled=!1;c.shadowMap.needsUpdate=!1,c.setRenderTarget(_e),c.render(te.scene,te.camera),c.setRenderTarget(null);for(let[ve,we]of ae)ve.visible=!1,ve.frustumCulled=we;await new Promise(ve=>setTimeout(ve,S!==p?0:24))}for(let[le]of he)le.visible=!0;_e.dispose()}let z=Promise.resolve();function N(te){return d[te]||=z=z.catch(()=>{}).then(async()=>{D++;let he=await gb[te](),_e=te!==t;_e&&await B();let le=await he(c,i,f,{dpr:s,rest:_e&&!n?F():null});if(_e&&await B(),le.resize(m),await le.prepare(),_e){if(n||await P(le),!y){let Xe=C();le.out=Xe,le.draw(0),le.out=null,Xe.dispose()}le.sleep()}return h[te]=le}).catch(he=>{throw delete d[te],he}).finally(()=>{D--})}let Q=0,H=()=>{clearTimeout(Q),n||(Q=setTimeout(()=>{if(y)return H();N(e[(e.indexOf(p)+1)%e.length]).catch(te=>console.error(te))},1500))};function J(){y&&(h[y.from].sleep(),h[p].out=null,y.a.dispose(),y.b.dispose(),y=null,A.hold(),H())}async function V(te,he=1){if(S=te,r?.(te),!h[te])try{await N(te)}catch(ve){console.error(ve),S===te&&(S=p,r?.(p));return}if(S!==te||(J(),te===p))return;let _e=p,le=h[te];if(f()){h[_e].sleep(),p=te,le.resize(m),le.settle(),H();return}let Xe=C(),ae=C();h[_e].out=Xe,h[_e].draw(0),h[_e].out=null,p=te,le.resize(m),le.out=ae,y={from:_e,a:Xe,b:ae,t:0},E.uniforms.a.value=Xe.texture,E.uniforms.b.value=ae.texture,E.uniforms.way.value=he,E.uniforms.size.value.set(x,g),_=performance.now(),n||(cancelAnimationFrame(M),M=requestAnimationFrame(ne))}function W(te){if(n||lf(te),Gp(te*Wx),h[p].advance(te*Wx),a?.(te,h[p],p,_n),y){if(y.t+=te/vb,y.t>=1){J(),h[p].draw(0);return}let he=y.t;E.uniforms.turn.value=he*he*(3-2*he),c.setRenderTarget(null),c.render(w,v)}}function $(){h[p]&&(x=i.clientWidth,g=i.clientHeight,J(),h[p].resize(m),f()&&h[p].draw(.03))}let K=0;function ne(te){M=requestAnimationFrame(ne);let he=te-_;if(he<30)return;if(_=te,te-K>1e3&&(K=te,h[p].stale()&&$()),y||D||he>1500)A.hold();else{let le=A.note(he,!h[p].me.path.length&&!Kn.busy);le!=null&&(m=le,$())}let _e=l&&performance.now();W(xb(.09,he/1e3)),l?.({gap:he,work:performance.now()-_e,season:p,level:m,busy:!!(y||D)})}let X=()=>{f()&&h[p]&&!y&&(Gp(0,!0),h[p].draw(.03))},fe={orbit:Kn,look(te,he,_e){ex(te,he,_e),X()},front(){tx(),X()},go:V,step:te=>V(e[(e.indexOf(S)+te+e.length)%e.length],te),get season(){return p},world:()=>h[p],tap:te=>{y||h[p].tap(te)},key:te=>{y||h[p].key(te)}};if(n)return Object.assign(fe,{evening:_n,setHour:yo,passEvening:lf,worlds:h,renderer:c,frame:W,load:N,ready:N(t).then(()=>{h[t].draw(0)}),run(te,he=.033){for(let _e=0;_e<te;_e+=he)W(he)},quality(te){m=te,$()}});l&&Object.assign(fe,{renderer:c,frame:W,me:()=>h[p].me,hold:()=>cancelAnimationFrame(M),resume:()=>{_=performance.now(),A.hold(),M=requestAnimationFrame(ne)}});let ie=()=>{cancelAnimationFrame(M),_=performance.now(),A.hold(45),f()?(J(),h[p].settle()):M=requestAnimationFrame(ne)};return new ResizeObserver(()=>{(i.clientWidth!==x||i.clientHeight!==g)&&$()}).observe(i),u.addEventListener("change",ie),N(t).then(()=>{h[t].draw(0),o?.(),ie(),H()}).catch(te=>{console.error(te),o?.(te)}),fe}var gb,xb,sR,Wx,vb,Yx=yn(()=>{ri();lc();K0();Da();Vp();gb={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(Qx(),Vx))).make},{min:xb,max:sR}=Math,Wx=1.2,vb=1.5});var qx={};zo(qx,{makeSound:()=>Eb});function Eb(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,l,c,u,f,h,d,p,y,m=null,x=0,g=1,M,_=0,D="",S=-1e9,A=0,E=-1,T=0,w=0,v=(W,$)=>{let K=t.createGain();return K.gain.value=W,K.connect($),K},C=(W,$,K,ne)=>{let X=t.createBiquadFilter();return X.type=W,X.frequency.value=$,X.Q.value=K,X.connect(ne),X},B=(W,$,K=1)=>{let ne=t.createBufferSource();return ne.buffer=W,ne.loop=!0,ne.playbackRate.value=K,ne.connect($),ne.start(0,Ys()*3),ne},F=(W,$,K=.3)=>W.setTargetAtTime($,t.currentTime,K);function P(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=v(0,r);let W=$=>{let K=t.sampleRate*5,ne=t.sampleRate*.5|0,X=new Float32Array(K+ne),fe=0,ie=0,te=0;for(let le=0;le<K+ne;le++){let Xe=Ys()*2-1;$?(fe=.997*fe+.03*Xe,ie=.97*ie+.06*Xe,te=.8*te+.09*Xe,X[le]=(fe+ie+te)*1.3):X[le]=Xe*.5}let he=t.createBuffer(1,K,t.sampleRate),_e=he.getChannelData(0);_e.set(X.subarray(0,K));for(let le=0;le<ne;le++){let Xe=le/ne;_e[le]=X[le]*Math.sqrt(Xe)+X[K+le]*Math.sqrt(1-Xe)}return he};l=[W(!1),W(!0)],c=v(0,o),u=C("bandpass",320,.7,c),B(l[1],u),f=v(0,o),y=C("bandpass",2400,.5,f),B(l[0],y,.8),h=v(0,o),B(l[1],C("bandpass",620,.6,v(1.5,h)),1.1),d=v(.2,h),B(l[0],C("bandpass",1900,.8,d),.7),M=v(0,o),B(l[1],C("lowpass",260,.5,M),.9),n=i?.(t,o),a=v(0,o),p=C("bandpass",2600,1.1,a),B(l[0],p)}function z({soft:W=0,type:$="bandpass",f:K,q:ne=.8,to:X=K,v:fe,up:ie=.006,len:te,at:he=0,pan:_e=0}){let le=t.currentTime+he,Xe=t.createBufferSource(),ae=t.createGain(),ve=t.createBiquadFilter();Xe.buffer=l[W],ve.type=$,ve.Q.value=ne,ve.frequency.setValueAtTime(K,le),ve.frequency.exponentialRampToValueAtTime(X,le+te),ae.gain.setValueAtTime(0,le),ae.gain.linearRampToValueAtTime(fe,le+ie),ae.gain.exponentialRampToValueAtTime(4e-4,le+ie+te),Xe.connect(ve),ve.connect(ae),N(ae,_e),Xe.start(le,Ys()*4),Xe.stop(le+ie+te+.03)}function N(W,$){if(t.createStereoPanner){let K=t.createStereoPanner();K.pan.value=_b(-.7,Df(.7,$)),W.connect(K),K.connect(o)}else W.connect(o)}function Q({f:W,to:$,v:K,len:ne,at:X=0,pan:fe=0}){let ie=t.currentTime+X,te=t.createOscillator(),he=t.createGain();te.frequency.setValueAtTime(W,ie),te.frequency.exponentialRampToValueAtTime($,ie+ne),he.gain.setValueAtTime(0,ie),he.gain.linearRampToValueAtTime(K,ie+.008),he.gain.exponentialRampToValueAtTime(4e-4,ie+ne),te.connect(he),N(he,fe),te.start(ie),te.stop(ie+ne+.02)}let H=(W,$,K,ne,X,fe)=>{for(let ie=0;ie<W;ie++)z({f:ls(ne,X),q:2.2,v:K*ls(.35,1),up:.002,len:ls(.012,.035),at:Ys()**1.4*$,pan:fe})},J={grass(W,$){Q({f:105,to:52,v:.16*W,len:.09,pan:$}),z({soft:1,type:"lowpass",f:700,to:240,v:.34*W,len:.11,pan:$}),z({f:ls(2100,3e3),to:1500,q:.6,v:.1*W,up:.03,len:.13,at:.02,pan:$})},dry(W,$){J.grass(W*.85,$),H(7,.11,.17*W,2600,5600,$)},water(W,$){z({f:900,to:420,q:.7,v:.34*W,up:.015,len:.24,pan:$}),z({f:3200,to:1800,q:.6,v:.1*W,up:.03,len:.2,pan:$});for(let K=0;K<3;K++){let ne=ls(420,900);Q({f:ne,to:ne*1.7,v:.05*W,len:.07,at:.06+Ys()*.18,pan:$})}},ice(W,$){z({soft:1,f:480,to:300,q:1,v:.7*W,up:.03,len:.17,pan:$}),H(16,.24,.36*W,1300,3400,$),z({f:3400,to:5200,q:1.4,v:.07*W,up:.06,len:.26,at:.04,pan:$})}},V={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-T>1500&&++w>2&&(t.close().catch(()=>{}),t=null),t||(P(),S=performance.now(),w=0),t.state==="running"&&(w=0),T=performance.now();let W=performance.now(),$=t.state==="running"&&W-A>800&&t.currentTime===E;W-A>800&&(A=W,E=t.currentTime),$&&t.suspend().catch(()=>{}),($||t.state!=="running")&&t.resume().catch(()=>{}),F(o.gain,wb,.8)},get fresh(){return performance.now()-S<1500},set(W){if(s=W,W)return V.wake();t&&(F(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(W){t&&(W?t.suspend().catch(()=>{}):V.wake())},frame(W,$,K){if(!t||!s||t.state!=="running")return;n?.step(),x+=W;let ne=$.x*.6,X=$.speed,fe=.5+.3*qr(x*.37)+.2*qr(x*.83+1.3),ie=.5+.5*qr(x*.61+2)*qr(x*.23);if(F(c.gain,$.wind*(.12+.3*fe*fe)),F(u.frequency,210+260*fe),F(f.gain,(K==="winter"?.012:.03)*$.wind*(.25+ie)),F(y.frequency,1700+1500*ie),F(h.gain,$.river*.25,.5),$.river&&(F(d.gain,.13+.07*qr(x*1.9)*qr(x*.7)),(g-=W)<0)){g=Ys()**2*.5;let le=ls(380,1150);Q({f:le,to:le*ls(1.3,1.9),v:ls(.006,.026),len:ls(.04,.11),pan:ls(-.6,.6)})}let te=$.fire||0;if(F(M.gain,te*(.2+.06*qr(x*5.3)*qr(x*1.7)),.25),te>.02&&(_-=W)<0){_=Ys()**2*.55+.04;let le=Ys()**3,Xe=$.fireX*.6;z({f:ls(1100,3600),q:1.6,v:te*(.1+.4*le),up:.001,len:ls(.012,.04),pan:Xe}),le>.35&&H(4,.12,te*.22,1800,5200,Xe)}let he=$.kind==="ice";F(a.gain,he?Df(.075,X*.035)+($.spin?.05:0):0,.08),he&&F(p.frequency,1900+620*X,.1);let _e=$.step();D!==K&&(D=K,m=_e),_e!==m&&(m=_e,(he?$.push>.12:X>.2)&&J[$.kind](1.5*(he?.5+.6*Df(1,$.push):.5+.5*Df(1,X/2.4)+Ys()*.12),ne))}};return V}var Df,_b,Ys,qr,rR,oR,ls,wb,Kx=yn(()=>{({min:Df,max:_b,random:Ys,sin:qr,exp:rR,PI:oR}=Math),ls=(i,e)=>i+(e-i)*Ys(),wb=.95});var sv={};zo(sv,{makeCarol:()=>Ub,notes:()=>Nb});function Lb({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],l=r.split("|").map(ev),c=o.split(" ").map(h=>h.split("+").map(d=>Ib[d])),u=0,f=s?ev(s):[];for(let[h,d]of f)a.push([u,e+h,d,.74]),u+=d;return l.forEach((h,d)=>{let p=u+d*n,y=c[d],m=d===l.length-1,x=0;for(let[g,M]of h)a.push([p+x,e+g,M+(m&&x+M>=n-.5?1:0),x===0?.9:.74]),x+=M;for(let g=0;g<n;g++){let M=y[g]||y[0],_=g===0||y[g]&&y[g]!==y[g-1];m&&g&&!_||a.push(_?[p+g,e-24+M[0],n-g,.46]:[p+g,e-12+M[g%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:l,chords:c,meter:n,list:a.sort((h,d)=>h[0]-d[0]),beats:u+l.length*n+1}}function Fb(){let i=[],e=0;for(let[t,n,s]of[[Jx,Zx,0],[Jx,Zx,1],[Db,Bb,1]]){let r=e;t.forEach(([o,a],l)=>{let c=l===t.length-1;i.push([r,Kr+o,a+(c?1:0),l&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let l=e+1+a*3,c=f=>Array.isArray(o[0])?o[f]:o,u=a===n.length-1;i.push([l,Kr-24+c(0)[0],3,.5]),u?i.push([l+.5,Kr-12+7,2,.2],[l+1,Kr-12+12,2,.2]):(i.push([l+1,Kr-12+c(1)[1],2,.24],[l+2,Kr-12+c(2)[2],1.5,.24]),s&&i.push([l+.5,Kr-12+c(0)[2],2,.15],[l+1.5,Kr-12+c(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function Ub(i,e){let t=iv(),n=i.createGain();n.gain.value=bb,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let h=0;h<2;h++){let d=o.getChannelData(h),p=0;for(let y=0;y<r;y++)p+=(mm()*2-1-p)*.35,d[y]=p*tv(1-y/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let l=(h,d,p,y)=>{let m=Tb(d),x=Sb(1,(d-50)/36),g=1.1+1.5*(1-x)+.35*p,M=i.createGain();M.connect(n),M.connect(a);for(let[_,D,S]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-x),.34],[5.42,.05,.09]]){if(m*_>9e3)continue;let A=i.createOscillator(),E=i.createGain();A.frequency.value=m*_,E.gain.setValueAtTime(0,h),E.gain.linearRampToValueAtTime(y*D*.2,h+.004),E.gain.exponentialRampToValueAtTime(8e-5,h+g*S),A.connect(E),E.connect(M),A.start(h),A.stop(h+g*S+.02),_===1&&(A.onended=()=>M.disconnect())}},c=null,u=0,f=0;return{step(){let h=i.currentTime;for(c==null&&(c=h+1.6);;){let{list:d,beats:p,beat:y}=t[u];if(f>=d.length){f=0,c+=p*y+Mb,u=(u+1)%t.length;continue}let[m,x,g,M]=d[f],_=m>p-7?(m-p+7)**2*.012:0,D=c+(m+_)*y;if(D>h+.35)return;f++,D>h-.25&&l(Math.max(h,D)+mm()*.008,x,g,M*(.93+.1*mm()))}}}}var Sb,mm,tv,Mb,bb,Tb,Kr,Jx,Db,Ri,Cb,Rb,Ga,Dc,nv,Zx,Bb,Ib,Am,jx,$x,Pb,ev,iv,Nb,rv=yn(()=>{({min:Sb,random:mm,pow:tv}=Math),Mb=5,bb=.9,Tb=i=>440*tv(2,(i-69)/12),Kr=74,Jx=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Db=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Ri=[0,4,7],Cb=[2,5,9],Rb=[4,7,11],Ga=[5,9,12],Dc=[7,11,14],nv=[9,12,16],Zx=[Ri,Ri,Ga,Ri,Ga,[Ri,Ga,Dc],[Ri,Ri,Dc],Ri],Bb=[Ri,Rb,Ga,Ri,nv,[Ri,Ga,Dc],[Ri,Ri,Dc],Ri],Ib={I:Ri,ii:Cb,II:[2,6,9],IV:Ga,V:Dc,vi:nv},Am="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",jx="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",$x="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",Pb=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${$x} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${$x} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${Am} -5:.5 | ${Am} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${Am}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${jx} | ${jx} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],ev=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));iv=()=>[Fb(),...Pb.map(Lb)];Nb=iv});ri();var nc="https://vgkmoxogtehhzrncoaej.supabase.co",ic="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var vp=3e4,kS=6e4,ba=!!(nc&&ic),xo=null,yp=()=>{if(xo)return xo;try{xo=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(xo||"")){xo=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",xo)}catch{}}return xo};async function sf(i,e){let t=await fetch(`${nc}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:ic,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var HS=i=>sf("winter_read",{p_path:i}),A0=i=>sf("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:yp()}),g0=i=>sf("winter_remove",{p_id:i,p_device:yp()}),_p=(i=null,e=null)=>sf("winter_admin",{p_pass:i,p_ticket:e,p_device:yp()});function x0(i,e,t){let n=!0,s=0,r=!1,o="",a=vp,l=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await HS(i),f=JSON.stringify(u);a=f===o?Math.min(kS,a*1.4):vp,n&&f!==o&&(e(u),o=f)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(l,a))}},c=()=>{document.hidden||(a=vp,l())};return document.addEventListener("visibilitychange",c),l(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",c)}}function v0(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}zp();cc();var fC=Ia+1,vM=2,W0=3e4,yM=7e4,_M=6e5,X0=3e5,wM=(i,e)=>e<5?Math.max(220,i*i*25):Math.max(400,i*i*30)*(e>16?3:1),EM=new Set(Hr.map(i=>i[0])),Eo=(i,e)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=e,So=(i,e)=>+i.toFixed(e);function Y0({look:i,state:e,hear:t,leave:n,clear:s,bumped:r,field:o,nearest:a}){let l=[...crypto.getRandomValues(new Uint8Array(4))].map(V=>V.toString(16).padStart(2,"0")).join(""),c=new Map,u="everyone",f=0,h=null,d=!1,p=0,y=0,m=0,x=0,g=0,M=0,_=0,D=null,S=performance.now(),A=!1,E=!0,T=0,w=!1,v=!1,C=()=>`realtime:winter-walk-${u}-${f}`,B=(V,W,$=C())=>{h?.readyState===1&&h.send(JSON.stringify({topic:$,event:V,payload:W,ref:String(++p),join_ref:"1"}))};function F(V){let W=e();!W||!d||(D=W,_=performance.now(),B("broadcast",{type:"broadcast",event:"p",payload:{i:l,l:i,t:So(_/1e3,2),x:So(W.x,2),z:So(W.z,2),a:So(W.a,2),u:So(W.vx,2),w:So(W.vz,2),f:W.f,...W.f===3&&W.d!=null&&{d:So(W.d,2)},...V}}))}function P(V){if(!V||typeof V!="object"||typeof V.i!="string"||!/^[a-f0-9]{8}$/.test(V.i)||V.i===l)return;if(V.q===1){w&&(v=!0);return}if(V.b===1){c.delete(V.i)&&n(V.i);return}if(!EM.has(V.l)||!Eo(V.t,1e8)||!Eo(V.x,o.x+.5)||!Eo(V.z,o.z+.5)||!Eo(V.a,7)||!Eo(V.u,12)||!Eo(V.w,12)||![0,1,2,3,4,5].includes(V.f)||V.d!==void 0&&!Eo(V.d,3.2))return;let W=performance.now(),$=c.get(V.i);if(!$&&c.size>=Ia){V.h===1&&l<[...c.keys()].sort()[0]&&W-T>1e3&&(T=W,B("broadcast",{type:"broadcast",event:"p",payload:{i:l,q:1}}));return}if($){if($.room=Math.min(6,$.room+(W-$.at)/180)-1,$.room<0){$.room=0;return}$.at=W}else c.set(V.i,{at:W,room:5});t({id:V.i,look:V.l,t:V.t,x:V.x,z:V.z,a:V.a,vx:V.u,vz:V.w,f:V.f,d:V.d}),V.f===3&&V.o===l&&r(V.i,V.d,V.i<l),V.h===1&&!M&&(M=setTimeout(()=>{M=0,F()},100+Math.random()*500))}function z(){for(let V of c.keys())n(V);c.clear(),s()}function N(V){clearTimeout(m),clearInterval(x),clearTimeout(g),clearTimeout(M),M=0;let W=h;if(h=null,W){if(W.onclose=W.onmessage=W.onerror=W.onopen=null,d&&!V&&W.readyState===1)try{W.send(JSON.stringify({topic:C(),event:"broadcast",payload:{type:"broadcast",event:"p",payload:{i:l,b:1}},ref:String(++p),join_ref:"1"}))}catch{}try{W.close()}catch{}}d=!1,z()}function Q(V){N(!0),!(A||!E)&&(m=setTimeout(H,V??Math.min(X0,2e3*2**y++)*(.7+Math.random()*.6)))}function H(){if(h||A||!E||document.hidden)return;try{h=new WebSocket(`${nc.replace("http","ws")}/realtime/v1/websocket?apikey=${ic}&vsn=1.0.0`)}catch{return Q()}g=setTimeout(Q,12e3);let V=!0;h.onopen=()=>B("phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}}),h.onclose=h.onerror=()=>Q(),h.onmessage=W=>{if(V=!0,typeof W.data!="string"||W.data.length>1e3)return;let $;try{$=JSON.parse(W.data)}catch{return}if($?.topic===C())if($.event==="broadcast")d&&$.payload?.event==="p"&&P($.payload.payload);else if($.event==="phx_reply"&&!d&&$.ref==="1"){if($.payload?.status!=="ok")return Q();clearTimeout(g),d=w=!0,v=!1,F({h:1}),g=setTimeout(()=>{y=0,w=!1,v&&(f+1<vM?(f++,Q(100)):(f=0,Q(X0)))},1800)}else($.event==="phx_error"||$.event==="phx_close")&&Q()},p=0,x=setInterval(()=>{if(!V)return Q();V=!1,B("heartbeat",{},"phoenix")},25e3)}let J=()=>{S=performance.now(),E||(E=!0,H())};for(let V of["pointerdown","keydown"])addEventListener(V,J,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?N():(y=0,H())}),addEventListener("pagehide",()=>N()),addEventListener("pageshow",V=>{V.persisted&&H()}),H(),{id:l,move(V){V!==u&&(N(),u=V,f=0,y=0,H())},bump(V){c.has(V)&&F({o:V})},stop(){A=!0,N()},tick(){if(!d)return;let V=performance.now();for(let[fe,ie]of c)V-ie.at>yM&&(c.delete(fe),n(fe));if(V-S>_M){E=!1,N();return}let W=e();if(!W||!D||!c.size&&V-_<W0)return;let $=Math.hypot(W.vx,W.vz)>.12,K=Math.hypot(D.vx,D.vz)>.12,ne=wM(c.size+1,a?.()??9),X=$&&K&&Math.abs(Math.atan2(W.vx*D.vz-W.vz*D.vx,W.vx*D.vx+W.vz*D.vz))>.5;(V-_>($?ne:W0)||V-_>ne*.45&&($!==K||X||W.f!==D.f))&&F()}}}cc();var zb=location.origin+location.pathname,cv="hello",qs="everyone",uv=40,Cf=200,Ve=i=>document.getElementById(i),ai=Ve("view"),kb=Ve("lamps"),Zr={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},hv=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},fv={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},If=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,Cf),ov=0,pi=i=>{let e=Ve("toast");e.textContent=i,e.classList.add("show"),clearTimeout(ov),ov=setTimeout(()=>e.classList.remove("show"),2600)},dv=i=>Bc.has(i.id)?"익명 (나)":"익명",pv={lamp:"등불",gift:"선물 상자"},Hb=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,qa=i=>{Ka();let e=Ve(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},Ka=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&Ka()}));addEventListener("keydown",i=>{i.key==="Escape"&&(Ka(),mr(),Lm())});var Zn=null,gm=!0,wn={id:qs,name:""},Rf=!1,li=[],Bc=new Set(Zr.get("mine",[])),wm=()=>Zr.get("myPath",null),Dm=()=>Zr.get("local",[]),Bo=new Map;function Pf(){let i=wn.id!==qs;Ve("title").hidden=!i,document.body.classList.toggle("named",i),Ve("name").textContent=i?wn.name+"의 겨울 길":"";let e=li.length;Ve("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=Ve("ask"),n=wn.id===qs?Rf:wm()?.id!==wn.id;t.classList.toggle("show",n&&!li.some(s=>Bc.has(s.id))),Ve("askText").textContent=wn.id===qs?"친구가 소원을 남겨 달래요.":(wn.name==="친구"?"친구가":wn.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function Cm(){let i=new Set(li.slice(-uv).map(e=>e.id));for(let[e,t]of Bo)i.has(e)||(t.remove(),Bo.delete(e));for(let e of li){if(!i.has(e.id)||Bo.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(pv[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),mv(e)}),kb.append(t),Bo.set(e.id,t)}Pf(),Rm(),Em()}function Rm(){Zn?.world?.()?.show(li.slice(-uv))}var Jr=new k;function Em(){let i=Zn?.world?.();if(!i)return;let e=i.camera,t=ai.clientWidth,n=ai.clientHeight;for(let s of i.wishes){let r=Bo.get(s.id);if(!r)continue;Jr.set(s.x,s.y+.24+s.up,s.z).project(e);let o=Jr.z>1||Math.abs(Jr.x)>1.05||Math.abs(Jr.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(Jr.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));Jr.set(s.x,s.y+.24+s.up,s.z).project(e);let l=`translate(${((Jr.x+1)/2*t).toFixed(1)}px,${((1-Jr.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==l&&(r.style.transform=r.at=l)}}function mv(i){Ve("cardWho").textContent=dv(i),Ve("cardText").textContent=i.text,Ve("cardWhen").textContent=hv(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),Bf=i,Ic=0,yv(),Ve("card").classList.add("show"),Zn?.world?.()?.mark(i.id)}var mr=()=>Ve("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||mr()},!0);var Av,Gb=new Promise(i=>{Av=i}),xm=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),Vb=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function vm(i){i&&(i.shut=!0,await Promise.all([xm(Gb,2500),xm(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),xm(Vb(12),3e3)]),i.shut=!1),self.lift?.()}var ym=null,Wa=[];function Qb(){ym?.(),ym=null,li=[];for(let n of Bo.values())n.remove();Bo.clear();let i=n=>{Wa=Wa.filter(r=>performance.now()-r.since<15e3);let s=[...Dm(),...Wa].filter(r=>r.path===wn.id);li=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),Cm(),Av()};if(!ba){i([]);return}Ve("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:wn.id,text:If(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;ym=x0(wn.id,n=>{t=!0,n.name&&(wn.name=n.name),i(e(n.wishes))},()=>{t||(i([]),Ve("tally").textContent="불빛을 아직 불러오지 못했어요")})}function gv(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:qs;if(Rf=i===cv,wn={id:e,name:""},e!==qs){let t=wm()?.id===e?wm().name:null;wn.name=t||"친구"}Pf(),Qb(),Qa?.move(wn.id)}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?wv(i):gv(i)});var jn=Ve("wishText");jn.maxLength=Cf;var Bm=()=>{Ve("wishCount").textContent=jn.value.length+" / "+Cf,Ve("wishCount").classList.toggle("near",jn.value.length>=Cf-20),Ve("send").setAttribute("aria-disabled",!If(jn.value))};jn.addEventListener("input",Bm);var Va=window.visualViewport,Im=()=>{if(!Va||Va.scale>1.01)return;let i=Ve("write").style;i.setProperty("--top",Va.offsetTop+"px"),i.setProperty("--tall",Va.height+"px"),i.setProperty("--full",innerHeight+"px")};Va?.addEventListener("resize",Im);Va?.addEventListener("scroll",Im);Ve("leave").addEventListener("click",()=>{mr(),Ve("writeSub").textContent=ba?wn.id===qs?"이름 없이 남아요.":(wn.name==="친구"?"친구의":wn.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",Ve("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",Bm(),Im(),qa("write"),ba||pi("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>jn.focus({preventScroll:!0}),300)});Ve("askGo").addEventListener("click",()=>Ve("leave").click());var xv=()=>{Rf&&(Rf=!1,Pf())};Ve("leave").addEventListener("click",xv);ai.addEventListener("pointerdown",xv);var Bi=null;function Ya(){let i=If(jn.value);!i||!Ve("write").classList.contains("show")||(Zn?.world?.()?.take(),Bi={text:i,kind:Math.random()<.5?"lamp":"gift"},Ka(),jn.blur(),Ve("hint").classList.add("show"),Ve("bar").style.visibility="hidden")}var Wb=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),Sm=!1,vv=0,Pm="";jn.addEventListener("keydown",i=>{Pm=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),Ya()):Wb(jn.value.slice(0,jn.selectionEnd))&&(i.isComposing?Sm=!0:setTimeout(Ya)))});jn.addEventListener("compositionend",()=>{Sm&&setTimeout(Ya),Sm=!1});jn.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(Ya))});addEventListener("pointerdown",()=>{vv=performance.now(),Pm=""},!0);jn.addEventListener("blur",()=>{performance.now()-vv>600&&Pm!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&Ya()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,l=e()*6,c=0;return Array.from({length:r},(u,f)=>(c=e()<.05?1.6+e()*1.8:c*.45,[f/r*100,1.7+.8*Math.sin(f*o+a)+.5*Math.sin(f*o*2.7+l)+e()*1.1+c,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([l,c,u])=>{let f=(c+u*r).toFixed(2)+"px",h=`calc(100% - ${f})`,d=l.toFixed(2)+"%",p=(100-l).toFixed(2)+"%";return[`${d} ${f}`,`${h} ${d}`,`${p} ${h}`,`${f} ${p}`][a]}).join()).join()+")";Ve("paper").style.setProperty("--torn",s(0)),Ve("paper").style.setProperty("--face",s(1))}Ve("send").addEventListener("mousedown",i=>i.preventDefault());Ve("send").addEventListener("click",()=>If(jn.value)?Ya():jn.focus({preventScroll:!0}));Ve("write").firstElementChild.addEventListener("click",i=>{i.target!==jn&&i.target!==Ve("send")&&jn.focus({preventScroll:!0})});function Lm(){Bi&&Zn?.world?.()?.cancel(),Bi=null,Ve("hint").classList.remove("show"),Ve("bar").style.visibility=""}Ve("unhint").addEventListener("click",Lm);function Xb(i){if(!Bi)return;let e=Zn?.world?.();if(!e)return;Bi.at=performance.now(),Ve("hint").classList.remove("show");let t=ai.getBoundingClientRect(),n=new ho;n.setFromCamera(new ye((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Bi.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function Yb(){if(!Bi?.at)return;let i=Zn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Bi.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Bi.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Bi.tapped[1]))],r={path:wn.id,text:Bi.text,kind:Bi.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};Lm(),qb(r)}async function qb(i){let e=null,t="";if(ba)try{e=await A0(i)}catch(s){t=fv[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){Zn?.world?.()?.undo(),Rm(),pi(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};Bc.add(n.id),Zr.set("mine",[...Bc].slice(-200)),jn.value="",Bm(),e||Zr.set("local",[...Dm(),n].slice(-60)),e&&Wa.push({...n,since:performance.now()}),n.path===wn.id&&!li.some(s=>s.id===n.id)&&(li.push(n),Cm()),pi(e?(pv[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),Pf()}var Bf=null,Ic=0,Mm=!1;function yv(){Ve("cardDo").hidden=!Mm&&(Bf.local||Bc.has(Bf.id)),Ve("cardDo").textContent=Mm?Ic?"정말 지우기":"지우기":Ic?"신고 보내기":"신고"}Ve("cardDo").addEventListener("click",async()=>{let i=Bf;if(!i)return;if(!Ic){Ic=1,yv();return}mr();let e="removed";if(!i.local)try{e=await g0(i.id)}catch(t){pi(fv[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){pi("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&Zr.set("local",Dm().filter(t=>t.id!==i.id)),Wa=Wa.filter(t=>t.id!==i.id),li=li.filter(t=>t.id!==i.id),Cm(),pi("지웠어요")});var Xa=null,_v=i=>{Mm=i,Zr.set("admin",i)};Zr.get("admin",!1)&&ba&&_p().then(i=>_v(i==="ok")).catch(()=>{});function wv(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(Xa=e[1]||null,history.replaceState(null,"",location.pathname+location.search),Ve("adminSub").textContent=Xa?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",Ve("adminPass").autocomplete=Xa?"new-password":"current-password",Ve("adminPass").value="",qa("admin"))}Ve("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=Ve("adminPass").value,t=Ve("adminGo");if(e.length<8){pi("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{await _p(e,Xa)==="ok"?(_v(!0),Xa=null,Ve("adminPass").value="",Ve("adminPass").blur(),Ka(),pi("이제 이 기기에서 소원을 지울 수 있어요")):pi(Xa?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){pi(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var bm=null,pr=null,av=parseFloat(new URLSearchParams(location.search).get("hour")),_m=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function Fm(i,e=!1){if(i===pr&&i==null)return;pr=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;bm?.holdHour(i,e||t),t&&Zn?.world?.()?.draw(.03),Ev()}function Ev(){let i=new Date,e=pr??i.getHours()+i.getMinutes()/60;Ve("timeNow").textContent=pr==null?`실제 시간 ${_m(e)}`:_m(e),Ve("timeBar").value=e,Ve("timeBar").setAttribute("aria-valuetext",_m(e)),Ve("timeBtn").classList.toggle("set",pr!=null);for(let t of Ve("times").children)t.setAttribute("aria-pressed",String(t.value===""?pr==null:pr===+t.value))}Ve("timeBtn").addEventListener("click",()=>{mr(),qa("time"),Ev()});Ve("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&Fm(e.value===""?null:+e.value)});Ve("timeBar").addEventListener("input",i=>Fm(+i.target.value,!0));isFinite(av)&&Fm(av,!0);Ve("seeBtn").addEventListener("click",()=>{mr();let i=Ve("seeList");if(i.textContent="",Ve("seeH").textContent=wn.id===qs?"남겨진 소원":wn.name+"님의 길에 남겨진 소원",Ve("seeSub").textContent=(li.length?`불빛 ${li.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!li.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(Ve("tally").textContent)?Ve("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...li].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=Hb(e.kind),s.textContent=e.text,r.textContent=dv(e)+" · "+hv(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{Ka(),mv(e)})}qa("see")});var Tm=zb+"#"+cv,Sv="겨울 들판에 소원 하나 남겨 줘";Ve("askBtn").addEventListener("click",async()=>{if(mr(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:Sv,url:Tm});return}catch(i){if(i?.name==="AbortError")return}Ve("linkText").value=Tm,qa("share")});Ve("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(Sv+`
`+Tm),pi("메시지와 링크를 복사했어요")}catch{let i=Ve("linkText");i.focus(),i.select(),pi("링크를 길게 눌러 복사해 주세요")}});var Rc=null,Cc="";async function Kb(){let i=Zn?.world?.();if(!i){pi("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(s=>t.drawImage(s,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(wn.id===qs?"두고 가는 저녁":Ve("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(li.length?`불빛 ${li.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",wn.id!==qs&&t.fillText("두고 가는 저녁",540,1830),Rc=await new Promise(s=>e.toBlob(s,"image/png")),Cc&&URL.revokeObjectURL(Cc),Cc=Rc?URL.createObjectURL(Rc):e.toDataURL("image/png"),Ve("shotImg").src=Cc,Ve("shotSub").textContent="1080 × 1920 크기예요. 미리보기를 길게 눌러도 저장할 수 있어요.",qa("shot")}Ve("shotBtn").addEventListener("click",()=>{mr(),Kb().catch(i=>{console.error(i),pi("장면을 담지 못했어요")})});Ve("saveShot").addEventListener("click",async()=>{if(!Rc)return;let i="두고가는저녁_겨울길.png",e=new File([Rc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=Cc,t.download=i,t.click()});var lv="",Jb=i=>{let e=i.glass.toFixed(2);e!==lv&&document.documentElement.style.setProperty("--glass",lv=e)},Zb=v0(),jb=new URLSearchParams(location.search).get("together")!=="0",Qa=null;function $b(i){if(!jb||Qa||!i||matchMedia("(prefers-reduced-motion: reduce)").matches)return;i.scatter();let e=i.guests;Qa=Y0({look:vf()[0],field:i.field,hear:e.hear,leave:e.leave,clear:e.clear,bumped:i.bumped,state:()=>{let t=i.here();return t.vx*=1.2,t.vz*=1.2,t},nearest:()=>e.nearest(i.here())}),i.onBump=t=>Qa.bump(t),Qa.move(wn.id)}var eT=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=Ve("leave").getBoundingClientRect(),o=ai.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),l=document.documentElement,c=l.classList.contains("band")?.6:0,u=c?l.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],f=0;for(let h=0;h<64;h+=4){let d=p=>i((a[h+p]*(1-c)+(u[p]||0)*c)*.7+76.5);f+=(.2126*d(0)+.7152*d(1)+.0722*d(2))/16}Ve("leave").classList.toggle("day",f>(Ve("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(Yx(),Xx)),Promise.resolve().then(()=>(Kx(),qx)),Promise.resolve().then(()=>(rv(),sv)),Promise.resolve().then(()=>(Da(),E0))]),s=e(t);bm=n,pr!=null&&bm.holdHour(pr,!0),Zn=i(ai,{seasons:["winter"],first:"winter",onFrame:(g,M,_,D)=>{gm=!0,s?.frame(g,M.ear,_),Jb(D),Zb.frame(D.hour),Qa?.tick(),eT(Zn?.world?.())},onReady:g=>{if(g){ai.remove(),vm();return}ai.classList.add("on"),$b(Zn.world()),Rm(),Em(),vm(Zn.world())}});let r=Ve("sound");if(!s)r.remove();else{let g=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}g();for(let M of["touchend","pointerup","click","keydown"])addEventListener(M,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),g();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}pi(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&pi(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,l=0,c=null,u=0,f=0,h=()=>Zn.world?.()?.cam,d=(g,M,_=0)=>Zn.look(_-g*.0062,M*.005,1);for(let g of[ai,Ve("lamps")])g.addEventListener("pointerdown",M=>{if(o.set(M.pointerId,[M.clientX,M.clientY]),g===ai)try{ai.setPointerCapture(M.pointerId)}catch{}o.size===1?(a=[M.clientX,M.clientY],l=0,u=performance.now()):(l=2,c=null)});addEventListener("pointermove",g=>{let M=o.get(g.pointerId);if(!M)return;let _=[g.clientX,g.clientY],D=h();if(o.set(g.pointerId,_),!D)return;if(o.size>=2){let[T,w]=[...o.values()],v=(T[0]+w[0])/2,C=(T[1]+w[1])/2,B=Math.max(1,Math.hypot(T[0]-w[0],T[1]-w[1])),F=Math.atan2(w[1]-T[1],w[0]-T[0]);if(!c){c={x:v,y:C,gap:B,lean:F,x0:v,y0:C,gap0:B,spun:0,turning:!1,pinching:!1};return}let P=Math.atan2(Math.sin(F-c.lean),Math.cos(F-c.lean));c.spun+=P,!c.turning&&(Math.hypot(v-c.x0,C-c.y0)>12||Math.abs(c.spun)>.14)?c.turning=!0:c.turning&&d(v-c.x,C-c.y,P),!c.pinching&&Math.abs(Math.log(B/c.gap0))>.09?c.pinching=!0:c.pinching&&D.zoom(B/c.gap,v,C),Object.assign(c,{x:v,y:C,gap:B,lean:F});return}if(l===2)return;let S=!l;if(S&&Math.hypot(_[0]-a[0],_[1]-a[1])<=6)return;l=1;let[A,E]=S?[_[0]-a[0],_[1]-a[1]]:[_[0]-M[0],_[1]-M[1]];g.buttons&2?d(A,E):D.pan(A,E)});let p=g=>{o.has(g.pointerId)&&(f=performance.now(),o.delete(g.pointerId),o.size<2&&(c=null),!o.size&&l&&(l=performance.now()))};addEventListener("pointerup",p),addEventListener("pointercancel",p),ai.addEventListener("contextmenu",g=>g.preventDefault()),ai.addEventListener("wheel",g=>{g.preventDefault(),h()?.zoom(Math.exp(-g.deltaY*(g.ctrlKey?.01:.0015)),g.clientX,g.clientY)},{passive:!1});let y=()=>l>2&&performance.now()-l<400;Ve("lamps").addEventListener("click",g=>{y()&&(g.stopPropagation(),g.preventDefault())},!0),ai.addEventListener("click",g=>{if(y()||f-u>450&&g.pointerType!=="mouse")return;mr();let M=Zn.world?.();M&&(M.drop=Bi?Bi.kind:!1),Xb(g),Zn.tap(g)}),ai.addEventListener("keydown",g=>Zn.key(g)),ai.addEventListener("webglcontextlost",()=>{let g=()=>{if(!(document.hidden||self.writing())){clearInterval(M);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},M=setInterval(g,1e3)});let m=matchMedia("(prefers-reduced-motion: reduce)"),x=()=>{requestAnimationFrame(x),!(!gm&&!m.matches)&&(gm=!1,Em(),Yb())};requestAnimationFrame(x)}catch(i){console.error(i),ai.remove(),vm()}})();gv(location.hash.slice(1));wv(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
