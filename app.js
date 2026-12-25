var Ev=Object.defineProperty;var gn=(i,e)=>()=>(i&&(e=i(i=0)),e);var Bo=(i,e)=>{for(var t in e)Ev(i,t,{get:e[t],enumerable:!0})};function Sv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pg(){let i=gl("canvas");return i.style.display="block",i}function xl(...i){let e="THREE."+i.shift();$o?$o("log",e,...i):console.log(e,...i)}function mg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=mg(i);let e="THREE."+i.shift();if($o)$o("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function At(...i){i=mg(i);let e="THREE."+i.shift();if($o)$o("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){let e=i.join(" ");e in qm||(qm[e]=!0,gt(...i))}function Ag(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]+"-"+oi[e&255]+oi[e>>8&255]+"-"+oi[e>>16&15|64]+oi[e>>24&255]+"-"+oi[t&63|128]+oi[t>>8&255]+"-"+oi[t>>16&255]+oi[t>>24&255]+oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function Tv(i,e){return(i%e+e)%e}function Of(i,e,t){return(1-t)*i+t*e}function Oh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Dv(){let i={enabled:!0,workingColorSpace:ml,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(s.r=Jo(s.r),s.g=Jo(s.g),s.b=Jo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sr?Al:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ml]:{primaries:e,whitePoint:n,transfer:Al,toXYZ:Jm,fromXYZ:Zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:Jm,fromXYZ:Zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),i}function js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Hf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}function Xf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function ed(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Jr.fromArray(i,r);let a=s.x*Math.abs(Jr.x)+s.y*Math.abs(Jr.y)+s.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function oA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Wc(i,e,t,n,s,r){Wo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(rl.x=r*Wo.x-s*Wo.y,rl.y=s*Wo.x+r*Wo.y):rl.copy(Wo),i.copy(e),i.x+=rl.x,i.y+=rl.y,i.applyMatrix4(_g)}function Wv(i,e,t,n,s,r,o,a){let l;if(e.side===xi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Tr,a),l===null)return null;nu.copy(a),nu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nu);return c<t.near||c>t.far?null:{distance:c,point:nu.clone(),object:i}}function iu(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Kc),i.getVertexAttribute("position",l,Jc),i.getVertexAttribute("position",c,Zc);let u=Wv(i,e,t,n,Kc,Jc,Zc,pA);if(u){let f=new H;ia.getBarycoord(pA,Kc,Jc,Zc,f),s&&(i.getVertexAttribute("uv",a,jc),i.getVertexAttribute("uv",l,$c),i.getVertexAttribute("uv",c,eu),u.uv=new ve().addScaledVector(jc,f.x).addScaledVector($c,f.y).addScaledVector(eu,f.z)),r&&(i.getVertexAttribute("uv1",a,jc),i.getVertexAttribute("uv1",l,$c),i.getVertexAttribute("uv1",c,eu),u.uv1=new ve().addScaledVector(jc,f.x).addScaledVector($c,f.y).addScaledVector(eu,f.z)),o&&(i.getVertexAttribute("normal",a,hA),i.getVertexAttribute("normal",l,fA),i.getVertexAttribute("normal",c,dA),u.normal=new H().addScaledVector(hA,f.x).addScaledVector(fA,f.y).addScaledVector(dA,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};ia.getNormal(Kc,Jc,Zc,h.normal),u.face=h,u.barycoord=f}return u}function Kd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function MA(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Kv(i,e){let t=1-i;return t*t*e}function Jv(i,e){return 2*(1-i)*i*e}function Zv(i,e){return i*i*e}function fl(i,e,t,n){return Kv(i,e)+Jv(i,t)+Zv(i,n)}function jv(i,e){let t=1-i;return t*t*t*e}function $v(i,e){let t=1-i;return 3*t*t*i*e}function e1(i,e){return 3*(1-i)*i*i*e}function t1(i,e){return i*i*i*e}function dl(i,e,t,n,s){return jv(i,e)+$v(i,t)+e1(i,n)+t1(i,s)}function n1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wg(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=a1(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Pl(r,o,t,a,l,c,0),o}function wg(i,e,t,n,s){let r;if(s===x1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=bA(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=bA(o/n|0,i[o],i[o+1],r);return r&&la(r,r.next)&&(Fl(r),r=r.next),r}function to(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(la(t,t.next)||_n(t.prev,t,t.next)===0)){if(Fl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&f1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?s1(i,n,s,r):i1(i)){e.push(l.i,i.i,c.i),Fl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=r1(to(i),e),Pl(i,e,t,n,s,r,2)):o===2&&o1(i,e,t,n,s,r):Pl(to(i),e,t,n,s,r,1);break}}}function i1(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&hl(s,a,r,l,o,c,p.x,p.y)&&_n(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function s1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(_n(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),_=Math.max(a,l,c),m=Math.max(u,f,h),x=xd(d,p,e,t,n),g=xd(_,m,e,t,n),b=i.prevZ,E=i.nextZ;for(;b&&b.z>=x&&E&&E.z<=g;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&hl(a,u,l,f,c,h,b.x,b.y)&&_n(b.prev,b,b.next)>=0||(b=b.prevZ,E.x>=d&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&hl(a,u,l,f,c,h,E.x,E.y)&&_n(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&hl(a,u,l,f,c,h,b.x,b.y)&&_n(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;E&&E.z<=g;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&hl(a,u,l,f,c,h,E.x,E.y)&&_n(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function r1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!la(n,s)&&Sg(n,t,t.next,s)&&Ll(n,s)&&Ll(s,n)&&(e.push(n.i,t.i,s.i),Fl(t),Fl(t.next),t=i=s),t=t.next}while(t!==i);return to(t)}function o1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&m1(o,a)){let l=Mg(o,a);o=to(o,o.next),l=to(l,l.next),Pl(o,e,t,n,s,r,0),Pl(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function a1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=wg(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(p1(c))}s.sort(l1);for(let r=0;r<s.length;r++)t=c1(s[r],t);return t}function l1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function c1(i,e){let t=u1(i,e);if(!t)return e;let n=Mg(t,i);return to(n,n.next),to(t,t.next)}function u1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(la(i,t))return t;do{if(la(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Eg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ll(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&h1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function h1(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function f1(i,e,t,n){let s=i;do s.z===0&&(s.z=xd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d1(s)}function d1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function xd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function p1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Eg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function hl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Eg(i,e,t,n,s,r,o,a)}function m1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!A1(i,e)&&(Ll(i,e)&&Ll(e,i)&&g1(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||la(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function la(i,e){return i.x===e.x&&i.y===e.y}function Sg(i,e,t,n){let s=lu(_n(i,e,t)),r=lu(_n(i,e,n)),o=lu(_n(t,n,i)),a=lu(_n(t,n,e));return!!(s!==r&&o!==a||s===0&&au(i,t,e)||r===0&&au(i,n,e)||o===0&&au(t,i,n)||a===0&&au(t,e,n))}function au(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lu(i){return i>0?1:i<0?-1:0}function A1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ll(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function g1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mg(i,e){let t=vd(i.i,i.x,i.y),n=vd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bA(i,e,t,n){let s=vd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function TA(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function DA(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function y1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ao(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(CA(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(CA(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ci(i){let e={};for(let t=0;t<i.length;t++){let n=ao(i[t]);for(let s in n)e[s]=n[s]}return e}function CA(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}function Yo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function bg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function S1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=bg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=S1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function RA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function BA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function NA(i,e){return i.distance-e.distance}function Ed(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ed(r[o],e,t,!0)}}function $d(i,e,t,n){let s=L1(n);switch(t){case Gd:return i*e;case pa:return i*e/s.components*s.byteLength;case ih:return i*e/s.components*s.byteLength;case Rr:return i*e*2/s.components*s.byteLength;case sh:return i*e*2/s.components*s.byteLength;case Vd:return i*e*3/s.components*s.byteLength;case $i:return i*e*4/s.components*s.byteLength;case rh:return i*e*4/s.components*s.byteLength;case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:case ch:return Math.max(i,16)*Math.max(e,8)/4;case oh:case lh:return Math.max(i,8)*Math.max(e,8)/2;case uh:case hh:case dh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fh:case Xl:case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rh:case Bh:case Ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yl:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L1(i){switch(i){case ei:case Od:return{byteLength:1,components:1};case da:case zd:case Ln:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case ms:case eh:case li:return{byteLength:4,components:1};case kd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var OA,Md,zA,io,kA,ha,Tr,xi,Pn,so,fa,bd,Td,Dd,Ji,ro,HA,GA,VA,QA,Zi,En,WA,XA,Dr,nr,YA,qA,KA,JA,ZA,jA,$A,eg,tg,mu,Au,gu,Zo,xu,vu,yu,_u,ju,ng,ig,Cs,Cd,Rd,Bd,Id,Pd,Ld,Fd,dd,sg,Ud,ir,Cr,kl,Hl,Fi,ws,wu,jt,$u,Nd,jn,rg,ji,ei,Od,zd,da,eh,ms,li,Ln,th,nh,oo,kd,Hd,Gd,Vd,$i,Ss,Rs,pa,ih,Rr,sh,rh,Gl,Vl,Ql,Wl,oh,ah,lh,ch,uh,hh,fh,dh,ph,Xl,mh,Ah,gh,xh,vh,yh,_h,wh,Eh,Sh,Mh,bh,Th,Dh,Ch,Rh,Bh,Ih,Ph,Lh,Yl,Fh,pl,Eu,du,pd,md,Ad,gd,og,Uh,ag,sr,pi,ml,Al,Zt,pu,lg,cg,ug,hg,Qd,fg,dg,Wd,Xd,Yd,Nh,qd,Yi,jo,Mv,qm,$o,gg,Ms,oi,Nf,Su,ve,Kn,H,zf,Km,vt,kf,Jm,Zm,Ht,Io,Mu,Cv,ea,Rv,Gf,Ai,Rt,bu,hn,vl,Tu,ut,Po,os,Bv,Iv,dr,Fc,Ii,jm,$m,Ui,ta,Pv,eA,Lo,Ys,Uc,el,Lv,Fv,tA,nA,iA,sA,Uv,Fo,Vf,Qf,Wf,gi,yt,Nv,na,yg,as,qr,lt,ai,yl,Ei,ls,qs,Yf,Ks,Uo,No,rA,qf,Kf,Jf,Zf,jf,$f,ia,Ni,Js,cs,Nc,Oo,zo,ko,pr,mr,Kr,tl,Oc,zc,Jr,Ov,In,kc,zv,un,_l,$s,er,_t,kv,nl,td,qi,Hv,Xi,nd,Ho,Pi,il,ys,Hc,Gc,Xt,wl,di,sa,id,Gv,Vv,Li,Qv,bs,ra,Go,sl,Vo,Qo,Wo,rl,_g,Vc,ol,Qc,aA,sd,lA,El,Zs,rd,Xc,Yc,oa,us,cA,Zr,qc,uA,Kc,Jc,Zc,hA,fA,dA,jc,$c,eu,od,tu,pA,nu,Nt,al,mA,AA,gA,ll,su,ad,xA,ld,gr,Du,xr,vA,Xv,vr,hs,Xo,yA,ru,_A,Yv,cl,ul,Oi,jr,qv,ou,yr,wA,Cu,Sl,Ml,fs,bl,Tl,$n,ds,Ot,ps,Ru,zi,aa,Bu,EA,SA,cd,ud,hd,Ki,Dl,Iu,Cl,Pu,Rl,Bl,eo,Lu,Fu,Il,Ts,yd,$r,tr,v1,_r,wr,wn,Mt,Gn,Ds,Ul,kh,w1,E1,Jt,Uu,Er,Nu,Ou,Sr,zu,ku,Hu,Gu,ki,Mr,Vu,Qu,Wu,Nl,br,Xu,Yu,Tg,qu,Ku,fd,IA,PA,Ju,uu,hu,_s,Hi,Ar,LA,FA,mi,Ol,_d,zl,ca,qo,Ko,ua,Zu,Zd,b1,jd,T1,D1,C1,R1,B1,I1,P1,fu,wd,pn,Yb,UA,no,Sd,ep=gn(()=>{OA=0,Md=1,zA=2,io=1,kA=2,ha=3,Tr=0,xi=1,Pn=2,so=0,fa=1,bd=2,Td=3,Dd=4,Ji=5,ro=100,HA=101,GA=102,VA=103,QA=104,Zi=200,En=201,WA=202,XA=203,Dr=204,nr=205,YA=206,qA=207,KA=208,JA=209,ZA=210,jA=211,$A=212,eg=213,tg=214,mu=0,Au=1,gu=2,Zo=3,xu=4,vu=5,yu=6,_u=7,ju=0,ng=1,ig=2,Cs=0,Cd=1,Rd=2,Bd=3,Id=4,Pd=5,Ld=6,Fd=7,dd="attached",sg="detached",Ud=300,ir=301,Cr=302,kl=303,Hl=304,Fi=1e3,ws=1001,wu=1002,jt=1003,$u=1004,Nd=1005,jn=1006,rg=1007,ji=1008,ei=1009,Od=1010,zd=1011,da=1012,eh=1013,ms=1014,li=1015,Ln=1016,th=1017,nh=1018,oo=1020,kd=35902,Hd=35899,Gd=1021,Vd=1022,$i=1023,Ss=1026,Rs=1027,pa=1028,ih=1029,Rr=1030,sh=1031,rh=1033,Gl=33776,Vl=33777,Ql=33778,Wl=33779,oh=35840,ah=35841,lh=35842,ch=35843,uh=36196,hh=37492,fh=37496,dh=37488,ph=37489,Xl=37490,mh=37491,Ah=37808,gh=37809,xh=37810,vh=37811,yh=37812,_h=37813,wh=37814,Eh=37815,Sh=37816,Mh=37817,bh=37818,Th=37819,Dh=37820,Ch=37821,Rh=36492,Bh=36494,Ih=36495,Ph=36283,Lh=36284,Yl=36285,Fh=36286,pl=2300,Eu=2301,du=2302,pd=2303,md=2400,Ad=2401,gd=2402,og=3200,Uh=0,ag=1,sr="",pi="srgb",ml="srgb-linear",Al="linear",Zt="srgb",pu=7680,lg=519,cg=512,ug=513,hg=514,Qd=515,fg=516,dg=517,Wd=518,Xd=519,Yd=35044,Nh=35048,qd="300 es",Yi=2e3,jo=2001;Mv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mv.Float16Array=Float16Array);qm={},$o=null;gg={[mu]:mu,[gu]:yu,[xu]:xu,[Zo]:vu,[Au]:Au,[yu]:gu,[_u]:_u,[vu]:Zo},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=Math.PI/180,Su=180/Math.PI;ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let g=Math.acos(m),b=Math.sin(g);x=Math.sin(x*g)/b,a=Math.sin(a*g)/b,l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+_*a}else{l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+_*a;let g=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=g,c*=g,u*=g,f*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Km.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Km.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zf.copy(this).projectOnVector(e),this.sub(zf)}reflect(e){return this.sub(zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zf=new H,Km=new Kn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],g=s[1],b=s[4],E=s[7],D=s[2],M=s[5],A=s[8];return r[0]=o*_+a*g+l*D,r[3]=o*m+a*b+l*M,r[6]=o*x+a*E+l*A,r[1]=c*_+u*g+f*D,r[4]=c*m+u*b+f*M,r[7]=c*x+u*E+f*A,r[2]=h*_+d*g+p*D,r[5]=h*m+d*b+p*M,r[8]=h*x+d*E+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kf.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kf.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kf=new vt,Jm=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zm=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht=Dv();Mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Io===void 0&&(Io=gl("canvas")),Io.width=e.width,Io.height=e.height;let s=Io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(js(t[n]/255)*255):t[n]=js(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cv=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hf(s[o].image)):r.push(Hf(s[o]))}else r=Hf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Rv=0,Gf=new H,Ai=class i extends Ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ws,s=ws,r=jn,o=ji,a=$i,l=ei,c=i.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=rr(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gf).x}get height(){return this.source.getSize(Gf).y}get depth(){return this.source.getSize(Gf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Ud;Ai.DEFAULT_ANISOTROPY=1;Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(d+1)/2,D=(x+1)/2,M=(u+h)/4,A=(f+_)/4,S=(p+m)/4;return b>E&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=A/n):E>D?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=S/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=S/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(m-p)/g,this.y=(f-_)/g,this.z=(h-u)/g,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bu=class extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ai({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends bu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vl=class extends Ai{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tu=class extends Ai{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bv,e,Iv)}lookAt(e,t,n){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),dr.crossVectors(n,Ii),dr.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),dr.crossVectors(n,Ii)),dr.normalize(),Fc.crossVectors(Ii,dr),s[0]=dr.x,s[4]=Fc.x,s[8]=Ii.x,s[1]=dr.y,s[5]=Fc.y,s[9]=Ii.y,s[2]=dr.z,s[6]=Fc.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],g=n[3],b=n[7],E=n[11],D=n[15],M=s[0],A=s[4],S=s[8],w=s[12],v=s[1],y=s[5],C=s[9],B=s[13],L=s[2],z=s[6],k=s[10],O=s[14],q=s[3],N=s[7],Q=s[11],Z=s[15];return r[0]=o*M+a*v+l*L+c*q,r[4]=o*A+a*y+l*z+c*N,r[8]=o*S+a*C+l*k+c*Q,r[12]=o*w+a*B+l*O+c*Z,r[1]=u*M+f*v+h*L+d*q,r[5]=u*A+f*y+h*z+d*N,r[9]=u*S+f*C+h*k+d*Q,r[13]=u*w+f*B+h*O+d*Z,r[2]=p*M+_*v+m*L+x*q,r[6]=p*A+_*y+m*z+x*N,r[10]=p*S+_*C+m*k+x*Q,r[14]=p*w+_*B+m*O+x*Z,r[3]=g*M+b*v+E*L+D*q,r[7]=g*A+b*y+E*z+D*N,r[11]=g*S+b*C+E*k+D*Q,r[15]=g*w+b*B+E*O+D*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],x=e[15],g=l*d-c*h,b=a*d-c*f,E=a*h-l*f,D=o*d-c*u,M=o*h-l*u,A=o*f-a*u;return t*(_*g-m*b+x*E)-n*(p*g-m*D+x*M)+s*(p*b-_*D+x*A)-r*(p*E-_*M+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],x=e[15],g=t*a-n*o,b=t*l-s*o,E=t*c-r*o,D=n*l-s*a,M=n*c-r*a,A=s*c-r*l,S=u*_-f*p,w=u*m-h*p,v=u*x-d*p,y=f*m-h*_,C=f*x-d*_,B=h*x-d*m,L=g*B-b*C+E*y+D*v-M*w+A*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(a*B-l*C+c*y)*z,e[1]=(s*C-n*B-r*y)*z,e[2]=(_*A-m*M+x*D)*z,e[3]=(h*M-f*A-d*D)*z,e[4]=(l*v-o*B-c*w)*z,e[5]=(t*B-s*v+r*w)*z,e[6]=(m*E-p*A-x*b)*z,e[7]=(u*A-h*E+d*b)*z,e[8]=(o*C-a*v+c*S)*z,e[9]=(n*v-t*C-r*S)*z,e[10]=(p*M-_*E+x*g)*z,e[11]=(f*E-u*M-d*g)*z,e[12]=(a*w-o*y-l*S)*z,e[13]=(t*y-n*w+s*S)*z,e[14]=(_*b-p*D-m*g)*z,e[15]=(u*D-f*b+h*g)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,_=o*u,m=o*f,x=a*f,g=l*c,b=l*u,E=l*f,D=n.x,M=n.y,A=n.z;return s[0]=(1-(_+x))*D,s[1]=(d+E)*D,s[2]=(p-b)*D,s[3]=0,s[4]=(d-E)*M,s[5]=(1-(h+x))*M,s[6]=(m+g)*M,s[7]=0,s[8]=(p+b)*A,s[9]=(m-g)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Po.set(s[0],s[1],s[2]).length(),a=Po.set(s[4],s[5],s[6]).length(),l=Po.set(s[8],s[9],s[10]).length();r<0&&(o=-o),os.copy(this);let c=1/o,u=1/a,f=1/l;return os.elements[0]*=c,os.elements[1]*=c,os.elements[2]*=c,os.elements[4]*=u,os.elements[5]*=u,os.elements[6]*=u,os.elements[8]*=f,os.elements[9]*=f,os.elements[10]*=f,t.setFromRotationMatrix(os),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Yi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Yi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===jo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Yi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===jo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Po=new H,os=new ut,Bv=new H(0,0,0),Iv=new H(1,1,1),dr=new H,Fc=new H,Ii=new H,jm=new ut,$m=new Kn,Ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $m.setFromEuler(this),this.setFromQuaternion($m,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pv=0,eA=new H,Lo=new Kn,Ys=new ut,Uc=new H,el=new H,Lv=new H,Fv=new Kn,tA=new H(1,0,0),nA=new H(0,1,0),iA=new H(0,0,1),sA={type:"added"},Uv={type:"removed"},Fo={type:"childadded",child:null},Vf={type:"childremoved",child:null},Qf=!0,Wf=!0,gi=class i extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ui,n=new Kn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new vt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Qf,this.matrixWorldAutoUpdate=Wf,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(tA,e)}rotateY(e){return this.rotateOnAxis(nA,e)}rotateZ(e){return this.rotateOnAxis(iA,e)}translateOnAxis(e,t){return eA.copy(e).applyQuaternion(this.quaternion),this.position.add(eA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tA,e)}translateY(e){return this.translateOnAxis(nA,e)}translateZ(e){return this.translateOnAxis(iA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ys.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uc.copy(e):Uc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),el.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ys.lookAt(el,Uc,this.up):Ys.lookAt(Uc,el,this.up),this.quaternion.setFromRotationMatrix(Ys),s&&(Ys.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(Ys),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sA),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uv),Vf.child=e,this.dispatchEvent(Vf),Vf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sA),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,e,Lv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,Fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wf=e}};gi.DEFAULT_UP=new H(0,1,0);yt=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nv={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},qr={h:0,s:0,l:0};lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ht.workingColorSpace){if(e=Tv(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xf(o,r,e+1/3),this.g=Xf(o,r,e),this.b=Xf(o,r,e-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(e,t=pi){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pi){let n=yg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}copyLinearToSRGB(e){return this.r=Jo(e.r),this.g=Jo(e.g),this.b=Jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return Ht.workingToColorSpace(ai.copy(this),e),Math.round(Ft(ai.r*255,0,255))*65536+Math.round(Ft(ai.g*255,0,255))*256+Math.round(Ft(ai.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(ai.copy(this),t);let n=ai.r,s=ai.g,r=ai.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=pi){Ht.workingToColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,s=ai.b;return e!==pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(qr),as.s===0&&(as.h=qr.h),qr.s===0&&(qr.h=as.h);let n=Of(as.h,qr.h,t),s=Of(as.s,qr.s,t),r=Of(as.l,qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new lt;lt.NAMES=yg;yl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ei=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ls=new H,qs=new H,Yf=new H,Ks=new H,Uo=new H,No=new H,rA=new H,qf=new H,Kf=new H,Jf=new H,Zf=new Rt,jf=new Rt,$f=new Rt,ia=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ls.subVectors(e,t),s.cross(ls);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ls.subVectors(s,t),qs.subVectors(n,t),Yf.subVectors(e,t);let o=ls.dot(ls),a=ls.dot(qs),l=ls.dot(Yf),c=qs.dot(qs),u=qs.dot(Yf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ks)===null?!1:Ks.x>=0&&Ks.y>=0&&Ks.x+Ks.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ks.x),l.addScaledVector(o,Ks.y),l.addScaledVector(a,Ks.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zf.setScalar(0),jf.setScalar(0),$f.setScalar(0),Zf.fromBufferAttribute(e,t),jf.fromBufferAttribute(e,n),$f.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zf,r.x),o.addScaledVector(jf,r.y),o.addScaledVector($f,r.z),o}static isFrontFacing(e,t,n,s){return ls.subVectors(n,t),qs.subVectors(e,t),ls.cross(qs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ls.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),ls.cross(qs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,n),No.subVectors(r,n),qf.subVectors(e,n);let l=Uo.dot(qf),c=No.dot(qf);if(l<=0&&c<=0)return t.copy(n);Kf.subVectors(e,s);let u=Uo.dot(Kf),f=No.dot(Kf);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Uo,o);Jf.subVectors(e,r);let d=Uo.dot(Jf),p=No.dot(Jf);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(No,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return rA.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(rA,a);let x=1/(m+_+h);return o=_*x,a=h*x,t.copy(n).addScaledVector(Uo,o).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cs):cs.fromBufferAttribute(r,o),cs.applyMatrix4(e.matrixWorld),this.expandByPoint(cs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,cs),cs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tl),Oc.subVectors(this.max,tl),Oo.subVectors(e.a,tl),zo.subVectors(e.b,tl),ko.subVectors(e.c,tl),!ed(Ov,Oo,zo,ko,Oc)))return!1;pr.subVectors(zo,Oo),mr.subVectors(ko,zo),Kr.subVectors(Oo,ko);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Kr.z,Kr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Kr.z,0,-Kr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Kr.y,Kr.x,0];return ed(t,Oo,zo,ko,Oc)?(zc.crossVectors(pr,mr),t=[zc.x,zc.y,zc.z],ed(t,Oo,zo,ko,Oc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Js),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Js=[new H,new H,new H,new H,new H,new H,new H,new H],cs=new H,Nc=new Ni,Oo=new H,zo=new H,ko=new H,pr=new H,mr=new H,Kr=new H,tl=new H,Oc=new H,zc=new H,Jr=new H,Ov=[1,0,0,0,1,0,0,0,1];In=new H,kc=new ve,zv=0,un=class extends Ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yd,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vg(e,this.array)}},_l=class extends un{constructor(e,t,n){super(new Uint8Array(e),t,n)}},$s=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}},er=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_t=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},kv=new Ni,nl=new H,td=new H,qi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let t=nl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(td)),this.expandByPoint(nl.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hv=0,Xi=new ut,nd=new gi,Ho=new H,Pi=new Ni,il=new Ni,ys=new H,Hc=new H,Gc=new H,Xt=class i extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sv(e)?er:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,n){return Xi.makeTranslation(e,t,n),this.applyMatrix4(Xi),this}scale(e,t,n){return Xi.makeScale(e,t,n),this.applyMatrix4(Xi),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hc.addVectors(this.boundingBox.min,Pi.min),Gc.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Hc),this.boundingBox.expandByPoint(Gc)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];il.setFromBufferAttribute(a),this.morphTargetsRelative?(Hc.addVectors(Pi.min,il.min),Gc.addVectors(Pi.max,il.max),Pi.expandByPoint(Hc),Pi.expandByPoint(Gc)):(Pi.expandByPoint(il.min),Pi.expandByPoint(il.max))}Pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ys.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ys));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ys.fromBufferAttribute(a,c),l&&(Ho.fromBufferAttribute(e,c),ys.add(Ho)),s=Math.max(s,n.distanceToSquared(ys))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new H,l[w]=new H;let u=new H,f=new H,h=new H,d=new ve,p=new ve,_=new ve,m=new H,x=new H;function g(w,v,y){c[w]=c[v]=c[y]=1,u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,y),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(C),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(C),a[w].add(m),a[v].add(m),a[y].add(m),l[w].add(x),l[v].add(x),l[y].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,v=b.length;w<v;++w){let y=b[w],C=y.start,B=y.count;for(let L=C,z=Math.min(e.count,C+B);L<z;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let E=new H,D=new H,M=new H,A=new H;function S(w){M.fromBufferAttribute(s,w),A.copy(M);let v=a[w];E.copy(v),E.sub(M.multiplyScalar(M.dot(v))).normalize(),E.lengthSq()===0&&(Math.abs(A.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(A,E).normalize()),D.crossVectors(A,v);let C=D.dot(l[w])<0?-1:1;o.setXYZW(w,E.x,E.y,E.z,C)}for(let w=0,v=n.count;w<v;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ys.fromBufferAttribute(e,t),ys.normalize(),e.setXYZ(t,ys.x,ys.y,ys.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new un(h,u,f)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yd,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oA(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};di=new H,sa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vg(e,this.data.array)}},id=new H,Gv=new H,Vv=new vt,Li=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=id.subVectors(n,t).cross(Gv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vv.getNormalMatrix(e),s=this.coplanarPoint(id).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qv=0,bs=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=fa,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=nr,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pu,this.stencilZFail=pu,this.stencilZPass=pu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ra=class extends bs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sl=new H,Vo=new H,Qo=new H,Wo=new ve,rl=new ve,_g=new ut,Vc=new H,ol=new H,Qc=new H,aA=new ve,sd=new ve,lA=new ve,El=class extends gi{constructor(e=new ra){if(super(),this.isSprite=!0,this.type="Sprite",Go===void 0){Go=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wl(t,5);Go.setIndex([0,1,2,0,2,3]),Go.setAttribute("position",new sa(n,3,0,!1)),Go.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=Go,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),_g.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-Qo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wc(Vc.set(-.5,-.5,0),Qo,o,Vo,s,r),Wc(ol.set(.5,-.5,0),Qo,o,Vo,s,r),Wc(Qc.set(.5,.5,0),Qo,o,Vo,s,r),aA.set(0,0),sd.set(1,0),lA.set(1,1);let a=e.ray.intersectTriangle(Vc,ol,Qc,!1,sl);if(a===null&&(Wc(ol.set(-.5,.5,0),Qo,o,Vo,s,r),sd.set(0,1),a=e.ray.intersectTriangle(Vc,Qc,ol,!1,sl),a===null))return;let l=e.ray.origin.distanceTo(sl);l<e.near||l>e.far||t.push({distance:l,point:sl.clone(),uv:ia.getInterpolation(sl,Vc,ol,Qc,aA,sd,lA,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Zs=new H,rd=new H,Xc=new H,Yc=new H,oa=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zs.copy(this.origin).addScaledVector(this.direction,t),Zs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rd.copy(e).add(t).multiplyScalar(.5),Xc.copy(t).sub(e).normalize(),Yc.copy(this.origin).sub(rd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xc),a=Yc.dot(this.direction),l=-Yc.dot(Xc),c=Yc.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rd).addScaledVector(Xc,h),d}intersectSphere(e,t){if(e.radius<0)return null;Zs.subVectors(e.center,this.origin);let n=Zs.dot(this.direction),s=Zs.dot(Zs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,g=n.y-o.y,b=n.z-o.z,E=Math.abs(l),D=Math.abs(c),M=Math.abs(u),A,S,w,v,y,C,B,L,z,k,O,q;if(E>=D&&E>=M?(w=l,C=f,z=p,q=x,l>=0?(A=c,S=u,v=h,y=d,B=_,L=m,k=g,O=b):(A=u,S=c,v=d,y=h,B=m,L=_,k=b,O=g)):D>=M?(w=c,C=h,z=_,q=g,c>=0?(A=u,S=l,v=d,y=f,B=m,L=p,k=b,O=x):(A=l,S=u,v=f,y=d,B=p,L=m,k=x,O=b)):(w=u,C=d,z=m,q=b,u>=0?(A=l,S=c,v=f,y=h,B=p,L=_,k=x,O=g):(A=c,S=l,v=h,y=f,B=_,L=p,k=g,O=x)),w===0)return null;let N=A/w,Q=S/w,Z=1/w,j=v-N*C,ae=y-Q*C,Y=B-N*z,te=L-Q*z,V=k-N*q,he=O-Q*q,ne=V*te-he*Y,J=j*he-ae*V,le=Y*ae-te*j;if(s){if(ne<0||J<0||le<0)return null}else if((ne<0||J<0||le<0)&&(ne>0||J>0||le>0))return null;let xe=ne+J+le;if(xe===0)return null;let oe=Z*(ne*C+J*z+le*q);return(xe>0?oe<0:oe>0)?null:this.at(oe/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cA=new ut,Zr=new oa,qc=new qi,uA=new H,Kc=new H,Jc=new H,Zc=new H,hA=new H,fA=new H,dA=new H,jc=new ve,$c=new ve,eu=new ve,od=new Rt,tu=new Rt,pA=new H,nu=new H,Nt=class extends gi{constructor(e=new Xt,t=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){tu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(od.fromBufferAttribute(o[c],t),a?tu.addScaledVector(od,f):tu.addScaledVector(od.sub(n),f))}n.add(tu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),Zr.copy(e.ray).recast(e.near),!(qc.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(qc,uA)===null||Zr.origin.distanceToSquared(uA)>(e.far-e.near)**2))&&(cA.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(cA),!(n.boundingBox!==null&&Zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],x=o[m.materialIndex],g=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let E=g,D=b;E<D;E+=3){let M=a.getX(E),A=a.getX(E+1),S=a.getX(E+2);s=iu(this,x,e,n,c,u,f,M,A,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let g=a.getX(m),b=a.getX(m+1),E=a.getX(m+2);s=iu(this,o,e,n,c,u,f,g,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],x=o[m.materialIndex],g=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=g,D=b;E<D;E+=3){let M=E,A=E+1,S=E+2;s=iu(this,x,e,n,c,u,f,M,A,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let g=m,b=m+1,E=m+2;s=iu(this,o,e,n,c,u,f,g,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};al=new Rt,mA=new Rt,AA=new Rt,gA=new Rt,ll=new Rt,su=new H,ad=new qi,xA=new ut,ld=new oa,gr=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dd,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,su),this.boundingBox.expandByPoint(su)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,su),this.boundingSphere.expandByPoint(su)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(s),e.ray.intersectsSphere(ad)!==!1&&(xA.copy(s).invert(),ld.copy(e.ray).applyMatrix4(xA),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ld)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ll.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ll),n.x=ll.x,n.y=ll.y,n.z=ll.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sg?this.bindMatrixInverse.copy(this.bindMatrix).invert():gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mA.fromBufferAttribute(s.attributes.skinIndex,e),AA.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(al.copy(t),t.set(0,0,0,0)):(al.set(t.x,t.y,t.z,1),t.set(0,0,0)),al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=AA.getComponent(r);if(o!==0){let a=mA.getComponent(r);gA.copy(al).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(gA,o)}}return t.isVector4&&(t.w=al.w),t.applyMatrix4(this.bindMatrixInverse)}},Du=class extends gi{constructor(){super(),this.isBone=!0,this.type="Bone"}},xr=class extends Ai{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,u=jt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vA=new ut,Xv=new ut,vr=class i{constructor(e=[],t=[]){this.uuid=rr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Xv;vA.multiplyMatrices(a,t[r]),vA.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xr(t,e,e,$i,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(gt("Skeleton: No bone found with UUID:",r),o=new Du),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},hs=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xo=new ut,yA=new ut,ru=[],_A=new Ni,Yv=new ut,cl=new Nt,ul=new qi,Oi=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),_A.copy(e.boundingBox).applyMatrix4(Xo),this.boundingBox.union(_A)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),ul.copy(e.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),e.ray.intersectsSphere(ul)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xo),yA.multiplyMatrices(n,Xo),cl.matrixWorld=yA,cl.raycast(e,ru);for(let o=0,a=ru.length;o<a;o++){let l=ru[o];l.instanceId=r,l.object=this,t.push(l)}ru.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,pa,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},jr=new qi,qv=new ve(.5,.5),ou=new H,yr=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],g=r[12],b=r[13],E=r[14],D=r[15];if(s[0].setComponents(c-o,d-u,x-p,D-g).normalize(),s[1].setComponents(c+o,d+u,x+p,D+g).normalize(),s[2].setComponents(c+a,d+f,x+_,D+b).normalize(),s[3].setComponents(c-a,d-f,x-_,D-b).normalize(),n)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,d-h,x-m,D-E).normalize();else if(s[4].setComponents(c-l,d-h,x-m,D-E).normalize(),t===Yi)s[5].setComponents(c+l,d+h,x+m,D+E).normalize();else if(t===jo)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);let t=qv.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ou.x=s.normal.x>0?e.max.x:e.min.x,ou.y=s.normal.y>0?e.max.y:e.min.y,ou.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ou)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wA=new ut,Cu=class i{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wA.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yr),n[s].setFromProjectionMatrix(wA,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Sl=class extends Ai{constructor(e=[],t=ir,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ml=class extends Ai{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fs=class extends Ai{constructor(e,t,n=ms,s,r,o,a=jt,l=jt,c,u=Ss,f=1){if(u!==Ss&&u!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bl=class extends fs{constructor(e,t=ms,n=ir,s,r,o=jt,a=jt,l,c=Ss){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tl=class extends Ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$n=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function p(_,m,x,g,b,E,D,M,A,S,w){let v=E/A,y=D/S,C=E/2,B=D/2,L=M/2,z=A+1,k=S+1,O=0,q=0,N=new H;for(let Q=0;Q<k;Q++){let Z=Q*y-B;for(let j=0;j<z;j++){let ae=j*v-C;N[_]=ae*g,N[m]=Z*b,N[x]=L,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[x]=M>0?1:-1,u.push(N.x,N.y,N.z),f.push(j/A),f.push(1-Q/S),O+=1}}for(let Q=0;Q<S;Q++)for(let Z=0;Z<A;Z++){let j=h+Z+z*Q,ae=h+Z+z*(Q+1),Y=h+(Z+1)+z*(Q+1),te=h+(Z+1)+z*Q;l.push(j,ae,te),l.push(ae,Y,te),q+=6}a.addGroup(d,q,w),d+=q,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ds=class i extends Xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+r,_=s+1,m=new H,x=new H;for(let g=0;g<=p;g++){let b=0,E=0,D=0,M=0;if(g<=n){let w=g/n,v=w*Math.PI/2;E=-u-e*Math.cos(v),D=e*Math.sin(v),M=-e*Math.cos(v),b=w*f}else if(g<=n+r){let w=(g-n)/r;E=-u+w*t,D=e,M=0,b=f+w*h}else{let w=(g-n-r)/n,v=w*Math.PI/2;E=u+e*Math.sin(v),D=e*Math.cos(v),M=e*Math.sin(v),b=f+h+w*f}let A=Math.max(0,Math.min(1,b/d)),S=0;g===0?S=-.5/s:g===p&&(S=.5/s);for(let w=0;w<=s;w++){let v=w/s,y=v*Math.PI*2,C=Math.sin(y),B=Math.cos(y);x.x=-D*B,x.y=E,x.z=D*C,a.push(x.x,x.y,x.z),m.set(-D*B,M,D*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+S,A)}if(g>0){let w=(g-1)*_;for(let v=0;v<s;v++){let y=w+v,C=w+v+1,B=g*_+v,L=g*_+v+1;o.push(y,C,B),o.push(C,L,B)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ot=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,x=0;g(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(){let E=new H,D=new H,M=0,A=(t-e)/n;for(let S=0;S<=r;S++){let w=[],v=S/r,y=v*(t-e)+e;for(let C=0;C<=s;C++){let B=C/s,L=B*l+a,z=Math.sin(L),k=Math.cos(L);D.x=y*z,D.y=-v*n+m,D.z=y*k,f.push(D.x,D.y,D.z),E.set(z,A,k).normalize(),h.push(E.x,E.y,E.z),d.push(B,1-v),w.push(p++)}_.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){let v=_[w][S],y=_[w+1][S],C=_[w+1][S+1],B=_[w][S+1];(e>0||w!==0)&&(u.push(v,y,B),M+=3),(t>0||w!==r-1)&&(u.push(y,C,B),M+=3)}c.addGroup(x,M,0),x+=M}function b(E){let D=p,M=new ve,A=new H,S=0,w=E===!0?e:t,v=E===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*v,0),h.push(0,v,0),d.push(.5,.5),p++;let y=p;for(let C=0;C<=s;C++){let L=C/s*l+a,z=Math.cos(L),k=Math.sin(L);A.x=w*k,A.y=m*v,A.z=w*z,f.push(A.x,A.y,A.z),h.push(0,v,0),M.x=z*.5+.5,M.y=k*.5*v+.5,d.push(M.x,M.y),p++}for(let C=0;C<s;C++){let B=D+C,L=y+C;E===!0?u.push(L,L+1,B):u.push(L+1,L,B),S+=3}c.addGroup(x,S,E===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ps=class i extends Ot{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ru=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let b=new H,E=new H,D=new H;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],E),d(t[M+2],D),l(b,E,D,g)}function l(g,b,E,D){let M=D+1,A=[];for(let S=0;S<=M;S++){A[S]=[];let w=g.clone().lerp(E,S/M),v=b.clone().lerp(E,S/M),y=M-S;for(let C=0;C<=y;C++)C===0&&S===M?A[S][C]=w:A[S][C]=w.clone().lerp(v,C/y)}for(let S=0;S<M;S++)for(let w=0;w<2*(M-S)-1;w++){let v=Math.floor(w/2);w%2===0?(h(A[S][v+1]),h(A[S+1][v]),h(A[S][v])):(h(A[S][v+1]),h(A[S+1][v+1]),h(A[S+1][v]))}}function c(g){let b=new H;for(let E=0;E<r.length;E+=3)b.x=r[E+0],b.y=r[E+1],b.z=r[E+2],b.normalize().multiplyScalar(g),r[E+0]=b.x,r[E+1]=b.y,r[E+2]=b.z}function u(){let g=new H;for(let b=0;b<r.length;b+=3){g.x=r[b+0],g.y=r[b+1],g.z=r[b+2];let E=m(g)/2/Math.PI+.5,D=x(g)/Math.PI+.5;o.push(E,1-D)}p(),f()}function f(){for(let g=0;g<o.length;g+=6){let b=o[g+0],E=o[g+2],D=o[g+4],M=Math.max(b,E,D),A=Math.min(b,E,D);M>.9&&A<.1&&(b<.2&&(o[g+0]+=1),E<.2&&(o[g+2]+=1),D<.2&&(o[g+4]+=1))}}function h(g){r.push(g.x,g.y,g.z)}function d(g,b){let E=g*3;b.x=e[E+0],b.y=e[E+1],b.z=e[E+2]}function p(){let g=new H,b=new H,E=new H,D=new H,M=new ve,A=new ve,S=new ve;for(let w=0,v=0;w<r.length;w+=9,v+=6){g.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),E.set(r[w+6],r[w+7],r[w+8]),M.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),S.set(o[v+4],o[v+5]),D.copy(g).add(b).add(E).divideScalar(3);let y=m(D);_(M,v+0,g,y),_(A,v+2,b,y),_(S,v+4,E,y)}}function _(g,b,E,D){D<0&&g.x===1&&(o[b]=g.x-1),E.x===0&&E.z===0&&(o[b]=D/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function x(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new ut;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends zi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bu=class extends aa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};EA=new H,SA=new H,cd=new Kd,ud=new Kd,hd=new Kd,Ki=class extends zi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(SA.subVectors(s[0],s[1]).add(s[0]),c=SA);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(EA.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=EA),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),cd.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,m),ud.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,m),hd.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),ud.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),hd.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(cd.calc(l),ud.calc(l),hd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Dl=class extends zi{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dl(e,s.x,r.x,o.x,a.x),dl(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends zi{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dl(e,s.x,r.x,o.x,a.x),dl(e,s.y,r.y,o.y,a.y),dl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends zi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pu=class extends zi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends zi{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fl(e,s.x,r.x,o.x),fl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends zi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fl(e,s.x,r.x,o.x),fl(e,s.y,r.y,o.y),fl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(MA(a,l.x,c.x,u.x,f.x),MA(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:Bu,CatmullRomCurve3:Ki,CubicBezierCurve:Dl,CubicBezierCurve3:Iu,EllipseCurve:aa,LineCurve:Cl,LineCurve3:Pu,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:Bl,SplineCurve:eo}),Fu=class extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Il=class extends Fu{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cl(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Rl(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Dl(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new aa(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends Il{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Il().fromJSON(s))}return this}};yd=class{static triangulate(e,t,n=2){return n1(e,t,n)}},$r=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];TA(e),DA(n,e);let o=e.length;t.forEach(TA);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,DA(n,t[l]);let a=yd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};tr=class i extends Xt{constructor(e=new Ts([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:v1,b,E=!1,D,M,A,S;if(x){b=x.getSpacedPoints(u),E=!0,h=!1;let ue=x.isCatmullRomCurve3?x.closed:!1;D=x.computeFrenetFrames(u,ue),M=new H,A=new H,S=new H}h||(m=0,d=0,p=0,_=0);let w=a.extractPoints(c),v=w.shape,y=w.holes;!$r.isClockWise(v)&&(v=v.reverse());for(let ue=0,ye=y.length;ue<ye;ue++){let Ee=y[ue];$r.isClockWise(Ee)&&(y[ue]=Ee.reverse())}function B(ue){let Ee=10000000000000001e-36,Ye=ue[0];for(let Pe=1;Pe<=ue.length;Pe++){let qe=Pe%ue.length,Ge=ue[qe],it=Ge.x-Ye.x,rt=Ge.y-Ye.y,bt=it*it+rt*rt,W=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ye.x),Math.abs(Ye.y)),rn=Ee*W*W;if(bt<=rn){ue.splice(qe,1),Pe--;continue}Ye=Ge}}B(v),y.forEach(B);let L=y.length,z=v;for(let ue=0;ue<L;ue++){let ye=y[ue];v=v.concat(ye)}function k(ue,ye,Ee){return ye||At("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(ye,Ee)}let O=v.length;function q(ue,ye,Ee){let Ye,Pe,qe,Ge=ue.x-ye.x,it=ue.y-ye.y,rt=Ee.x-ue.x,bt=Ee.y-ue.y,W=Ge*Ge+it*it,rn=Ge*bt-it*rt;if(Math.abs(rn)>Number.EPSILON){let Et=Math.sqrt(W),en=Math.sqrt(rt*rt+bt*bt),Ce=ye.x-it/Et,Tt=ye.y+Ge/Et,Xe=Ee.x-bt/en,xt=Ee.y+rt/en,F=((Xe-Ce)*bt-(xt-Tt)*rt)/(Ge*bt-it*rt);Ye=Ce+Ge*F-ue.x,Pe=Tt+it*F-ue.y;let R=Ye*Ye+Pe*Pe;if(R<=2)return new ve(Ye,Pe);qe=Math.sqrt(R/2)}else{let Et=!1;Ge>Number.EPSILON?rt>Number.EPSILON&&(Et=!0):Ge<-Number.EPSILON?rt<-Number.EPSILON&&(Et=!0):Math.sign(it)===Math.sign(bt)&&(Et=!0),Et?(Ye=-it,Pe=Ge,qe=Math.sqrt(W)):(Ye=Ge,Pe=it,qe=Math.sqrt(W/2))}return new ve(Ye/qe,Pe/qe)}let N=[];for(let ue=0,ye=z.length,Ee=ye-1,Ye=ue+1;ue<ye;ue++,Ee++,Ye++)Ee===ye&&(Ee=0),Ye===ye&&(Ye=0),N[ue]=q(z[ue],z[Ee],z[Ye]);let Q=[],Z,j=N.concat();for(let ue=0,ye=L;ue<ye;ue++){let Ee=y[ue];Z=[];for(let Ye=0,Pe=Ee.length,qe=Pe-1,Ge=Ye+1;Ye<Pe;Ye++,qe++,Ge++)qe===Pe&&(qe=0),Ge===Pe&&(Ge=0),Z[Ye]=q(Ee[Ye],Ee[qe],Ee[Ge]);Q.push(Z),j=j.concat(Z)}let ae;if(m===0)ae=$r.triangulateShape(z,y);else{let ue=[],ye=[];for(let Ee=0;Ee<m;Ee++){let Ye=Ee/m,Pe=d*Math.cos(Ye*Math.PI/2),qe=p*Math.sin(Ye*Math.PI/2)+_;for(let Ge=0,it=z.length;Ge<it;Ge++){let rt=k(z[Ge],N[Ge],qe);J(rt.x,rt.y,-Pe),Ye===0&&ue.push(rt)}for(let Ge=0,it=L;Ge<it;Ge++){let rt=y[Ge];Z=Q[Ge];let bt=[];for(let W=0,rn=rt.length;W<rn;W++){let Et=k(rt[W],Z[W],qe);J(Et.x,Et.y,-Pe),Ye===0&&bt.push(Et)}Ye===0&&ye.push(bt)}}ae=$r.triangulateShape(ue,ye)}let Y=ae.length,te=p+_;for(let ue=0;ue<O;ue++){let ye=h?k(v[ue],j[ue],te):v[ue];E?(A.copy(D.normals[0]).multiplyScalar(ye.x),M.copy(D.binormals[0]).multiplyScalar(ye.y),S.copy(b[0]).add(A).add(M),J(S.x,S.y,S.z)):J(ye.x,ye.y,0)}for(let ue=1;ue<=u;ue++)for(let ye=0;ye<O;ye++){let Ee=h?k(v[ye],j[ye],te):v[ye];E?(A.copy(D.normals[ue]).multiplyScalar(Ee.x),M.copy(D.binormals[ue]).multiplyScalar(Ee.y),S.copy(b[ue]).add(A).add(M),J(S.x,S.y,S.z)):J(Ee.x,Ee.y,f/u*ue)}for(let ue=m-1;ue>=0;ue--){let ye=ue/m,Ee=d*Math.cos(ye*Math.PI/2),Ye=p*Math.sin(ye*Math.PI/2)+_;for(let Pe=0,qe=z.length;Pe<qe;Pe++){let Ge=k(z[Pe],N[Pe],Ye);J(Ge.x,Ge.y,f+Ee)}for(let Pe=0,qe=y.length;Pe<qe;Pe++){let Ge=y[Pe];Z=Q[Pe];for(let it=0,rt=Ge.length;it<rt;it++){let bt=k(Ge[it],Z[it],Ye);E?J(bt.x,bt.y+b[u-1].y,b[u-1].x+Ee):J(bt.x,bt.y,f+Ee)}}}V(),he();function V(){let ue=s.length/3;if(h){let ye=0,Ee=O*ye;for(let Ye=0;Ye<Y;Ye++){let Pe=ae[Ye];le(Pe[2]+Ee,Pe[1]+Ee,Pe[0]+Ee)}ye=u+m*2,Ee=O*ye;for(let Ye=0;Ye<Y;Ye++){let Pe=ae[Ye];le(Pe[0]+Ee,Pe[1]+Ee,Pe[2]+Ee)}}else{for(let ye=0;ye<Y;ye++){let Ee=ae[ye];le(Ee[2],Ee[1],Ee[0])}for(let ye=0;ye<Y;ye++){let Ee=ae[ye];le(Ee[0]+O*u,Ee[1]+O*u,Ee[2]+O*u)}}n.addGroup(ue,s.length/3-ue,0)}function he(){let ue=s.length/3,ye=0;ne(z,ye),ye+=z.length;for(let Ee=0,Ye=y.length;Ee<Ye;Ee++){let Pe=y[Ee];ne(Pe,ye),ye+=Pe.length}n.addGroup(ue,s.length/3-ue,1)}function ne(ue,ye){let Ee=ue.length;for(;--Ee>=0;){let Ye=Ee,Pe=Ee-1;Pe<0&&(Pe=ue.length-1);for(let qe=0,Ge=u+m*2;qe<Ge;qe++){let it=O*qe,rt=O*(qe+1),bt=ye+Ye+it,W=ye+Pe+it,rn=ye+Pe+rt,Et=ye+Ye+rt;xe(bt,W,rn,Et)}}}function J(ue,ye,Ee){l.push(ue),l.push(ye),l.push(Ee)}function le(ue,ye,Ee){oe(ue),oe(ye),oe(Ee);let Ye=s.length/3,Pe=g.generateTopUV(n,s,Ye-3,Ye-2,Ye-1);Ue(Pe[0]),Ue(Pe[1]),Ue(Pe[2])}function xe(ue,ye,Ee,Ye){oe(ue),oe(ye),oe(Ye),oe(ye),oe(Ee),oe(Ye);let Pe=s.length/3,qe=g.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);Ue(qe[0]),Ue(qe[1]),Ue(qe[3]),Ue(qe[1]),Ue(qe[2]),Ue(qe[3])}function oe(ue){s.push(l[ue*3+0]),s.push(l[ue*3+1]),s.push(l[ue*3+2])}function Ue(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return y1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lu[s.type]().fromJSON(s)),new i(n,e.options)}},v1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(h,1-p),new ve(_,1-x)]:[new ve(a,1-l),new ve(u,1-f),new ve(d,1-p),new ve(m,1-x)]}};_r=class i extends Ru{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wr=class i extends Xt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new H,h=new ve,d=new H,p=new H,_=new H,m=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-m,d.z=x*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let g=0;g<=t;g++){let b=n+g*u*s,E=Math.sin(b),D=Math.cos(b);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*E,f.y=e[M].y,f.z=e[M].x*D,o.push(f.x,f.y,f.z),h.x=g/t,h.y=M/(e.length-1),a.push(h.x,h.y);let A=l[3*M+0]*E,S=l[3*M+1],w=l[3*M+0]*D;c.push(A,S,w)}}for(let g=0;g<t;g++)for(let b=0;b<e.length-1;b++){let E=b+g*e.length,D=E,M=E+e.length,A=E+e.length+1,S=E+1;r.push(D,M,S),r.push(A,S,M)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wn=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let g=x*h-o;for(let b=0;b<c;b++){let E=b*f-r;p.push(E,-g,0),_.push(0,0,1),m.push(b/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let g=0;g<a;g++){let b=g+c*x,E=g+c*(x+1),D=g+1+c*(x+1),M=g+1+c*x;d.push(b,E,M),d.push(E,D,M)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mt=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new H,h=new H,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let g=[],b=x/n,E=o+b*a,D=e*Math.cos(E),M=Math.sqrt(e*e-D*D),A=0;x===0&&o===0?A=.5/t:x===n&&l===Math.PI&&(A=-.5/t);for(let S=0;S<=t;S++){let w=S/t,v=s+w*r;f.x=-M*Math.cos(v),f.y=D,f.z=M*Math.sin(v),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(w+A,1-b),g.push(c++)}u.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let b=u[x][g+1],E=u[x][g],D=u[x+1][g],M=u[x+1][g+1];(x!==0||o>0)&&d.push(b,E,M),(x!==n-1||l<Math.PI)&&d.push(E,D,M)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gn=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new H,d=new H,p=new H;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let g=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,g=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,E=(s+1)*_+m;l.push(x,g,E),l.push(g,b,E)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ds=class i extends Xt{constructor(e=new Bl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new ve,u=new H,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),g(),x()}function m(b){u=e.getPointAt(b/t,u);let E=o.normals[b],D=o.binormals[b];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,S=Math.sin(A),w=-Math.cos(A);l.x=w*E.x+S*D.x,l.y=w*E.y+S*D.y,l.z=w*E.z+S*D.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let E=1;E<=s;E++){let D=(s+1)*(b-1)+(E-1),M=(s+1)*b+(E-1),A=(s+1)*b+E,S=(s+1)*(b-1)+E;p.push(D,M,S),p.push(M,A,S)}}function g(){for(let b=0;b<=t;b++)for(let E=0;E<=s;E++)c.x=b/t,c.y=E/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ul=class extends bs{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new lt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};kh={clone:ao,merge:ci},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uu=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Er=class extends bs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ju,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nu=class extends bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ou=class extends bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Sr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zu=class extends Sr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:md,endingEnd:md}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ad:r=e,a=2*t-n;break;case gd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ad:o=e,l=2*n-t;break;case gd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-h*m+2*h*_-h*p,g=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,b=(-1-d)*m+(1.5+d)*_+.5*p,E=d*m-d*_;for(let D=0;D!==a;++D)r[D]=x*o[u+D]+g*o[c+D]+b*o[l+D]+E*o[f+D];return r}},ku=class extends Sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Hu=class extends Sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gu=class extends Sr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=d*h+p*2,g=f[x],b=f[x+1],E=e*h+p*2,D=u[E],M=u[E+1],A=M1(n,t,g,D,s);r[p]=bg(A,_,b,M,m)}return r}};ki=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cu(e.settings)&&(n.settings={inTangents:Yo(e.settings.inTangents,Array),outTangents:Yo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pl:t=this.InterpolantFactoryMethodDiscrete;break;case Eu:t=this.InterpolantFactoryMethodLinear;break;case du:t=this.InterpolantFactoryMethodSmooth;break;case pd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return Eu;case this.InterpolantFactoryMethodSmooth:return du;case this.InterpolantFactoryMethodBezier:return pd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cu(this.settings)&&(RA(this.settings.inTangents,e),RA(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cu(this.settings)&&(BA(this.settings.inTangents,e),BA(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(At("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){At("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){At("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){At("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===du,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Eu;Mr=class extends ki{constructor(e,t,n){super(e,t,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=pl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;Vu=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Vu.prototype.ValueTypeName="color";Qu=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Qu.prototype.ValueTypeName="number";Wu=class extends Sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nl=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}};Nl.prototype.ValueTypeName="quaternion";Nl.prototype.InterpolantFactoryMethodSmooth=void 0;br=class extends ki{constructor(e,t,n){super(e,t,n)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=pl;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;Xu=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Xu.prototype.ValueTypeName="vector";Yu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tg=new Yu,qu=class{constructor(e){this.manager=e!==void 0?e:Tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qu.DEFAULT_MATERIAL_NAME="__DEFAULT";Ku=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fd=new ut,IA=new H,PA=new H,Ju=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;IA.setFromMatrixPosition(e.matrixWorld),t.position.copy(IA),PA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(PA),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===jo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uu=new H,hu=new Kn,_s=new H,Hi=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uu,hu,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,_s.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uu,hu,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,_s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ar=new H,LA=new ve,FA=new ve,mi=class extends Hi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Su*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Su*2*Math.atan(Math.tan(Nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,LA,FA),t.subVectors(FA,LA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ol=class extends Hi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_d=class extends Ju{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zl=class extends Ku{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new _d}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ca=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},qo=-90,Ko=1,ua=class extends gi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mi(qo,Ko,e,t);s.layers=this.layers,this.add(s);let r=new mi(qo,Ko,e,t);r.layers=this.layers,this.add(r);let o=new mi(qo,Ko,e,t);o.layers=this.layers,this.add(o);let a=new mi(qo,Ko,e,t);a.layers=this.layers,this.add(a);let l=new mi(qo,Ko,e,t);l.layers=this.layers,this.add(l);let c=new mi(qo,Ko,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zu=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zd="\\[\\]\\.:\\/",b1=new RegExp("["+Zd+"]","g"),jd="[^"+Zd+"]",T1="[^"+Zd.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",jd),C1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),I1=new RegExp("^"+D1+C1+R1+B1+"$"),P1=["material","materials","bones","map"],fu=["__proto__","constructor","prototype"],wd=class{constructor(e,t,n){let s=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(e){let t=I1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fu.includes(n)||fu.includes(t.objectIndex)||fu.includes(s)||fu.includes(r)){At("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;At("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){At("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=wd;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Yb=new Float32Array(1),UA=new ut,no=class{constructor(e,t,n=0,s=1/0){this.ray=new oa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return UA.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(UA),this}intersectObject(e,t=!0,n=[]){return Ed(e,this,n,t),n.sort(NA),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ed(e[s],this,n,t);return n.sort(NA),n}};Sd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Kg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function k1(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function Qh(i,e,t){return new Jl(i,{minFilter:ji,generateMipmaps:e,type:Ln,colorSpace:ml,depthBuffer:t})}function Aa(i,e,t){return new Jt({name:i,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:xi,blending:so,depthTest:!1,depthWrite:!1})}function Dg(i){return Aa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cg(i){return Aa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ww(){return Aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Sw(i,e,t,n,s,r){let o=new lt(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(D){let M=D.isScene===!0?D.background:null;if(M&&M.isTexture){let A=M.mapping;(A===ir||A===Cr||A===kl||A===Hl)&&D.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(D):M=e.get(M)}return M}function m(D){let M=D.background,A=d.get(D);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},d.set(D,A));let S=D.backgroundBlurriness;if(A.texture!==M||A.version!==M.pmremVersion||A.blurriness!==S){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new ip(i)),A.renderTarget=p.fromTexture(M,S,A.renderTarget),A.texture!==M&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),M.addEventListener("dispose",A.onTextureDispose),A.texture=M),A.version=M.pmremVersion,A.blurriness=S}return A.renderTarget.texture}function x(D){let M=!1,A=_(D);A===null?b(o,a):A&&A.isColor&&(b(A,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(D,M){let A=_(M);A&&A.isCubeTexture?(c===void 0&&(c=new Nt(new $n(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ao(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ew.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jg),c.material.toneMapped=Ht.getTransfer(A.colorSpace)!==Zt,(u!==A||f!==A.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Nt(new wn(2,2),new Jt({name:"BackgroundMaterial",uniforms:ao(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(A.colorSpace)!==Zt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function b(D,M){D.getRGB(Hh,Jd(i)),t.buffers.color.setClear(Hh.r,Hh.g,Hh.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,M=1){o.set(D),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,b(o,a)},render:x,addToRenderList:g,dispose:E}}function Mw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(y,C,B,L,z){let k=!1,O=f(y,L,B,C);r!==O&&(r=O,c(r.object)),k=d(y,L,B,z),k&&p(y,L,B,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,E(y,C,B,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,C,B,L){let z=L.wireframe===!0,k=n[C.id];k===void 0&&(k={},n[C.id]=k);let O=y.isInstancedMesh===!0?y.id:0,q=k[O];q===void 0&&(q={},k[O]=q);let N=q[B.id];N===void 0&&(N={},q[B.id]=N);let Q=N[z];return Q===void 0&&(Q=h(l()),N[z]=Q),Q}function h(y){let C=[],B=[],L=[];for(let z=0;z<t;z++)C[z]=0,B[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,C,B,L){let z=r.attributes,k=C.attributes,O=0,q=B.getAttributes();for(let N in q)if(q[N].location>=0){let Z=z[N],j=k[N];if(j===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function p(y,C,B,L){let z={},k=C.attributes,O=0,q=B.getAttributes();for(let N in q)if(q[N].location>=0){let Z=k[N];Z===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));let j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),z[N]=j,O++}r.attributes=z,r.attributesNum=O,r.index=L}function _(){let y=r.newAttributes;for(let C=0,B=y.length;C<B;C++)y[C]=0}function m(y){x(y,0)}function x(y,C){let B=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;B[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),z[y]!==C&&(i.vertexAttribDivisor(y,C),z[y]=C)}function g(){let y=r.newAttributes,C=r.enabledAttributes;for(let B=0,L=C.length;B<L;B++)C[B]!==y[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function b(y,C,B,L,z,k,O){O===!0?i.vertexAttribIPointer(y,C,B,z,k):i.vertexAttribPointer(y,C,B,L,z,k)}function E(y,C,B,L){_();let z=L.attributes,k=B.getAttributes(),O=C.defaultAttributeValues;for(let q in k){let N=k[q];if(N.location>=0){let Q=z[q];if(Q===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let Z=Q.normalized,j=Q.itemSize,ae=e.get(Q);if(ae===void 0)continue;let Y=ae.buffer,te=ae.type,V=ae.bytesPerElement,he=te===i.INT||te===i.UNSIGNED_INT||Q.gpuType===eh;if(Q.isInterleavedBufferAttribute){let ne=Q.data,J=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,le=Q.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let xe=0;xe<N.locationSize;xe++)x(N.location+xe,ne.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let xe=0;xe<N.locationSize;xe++)m(N.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let xe=0;xe<N.locationSize;xe++)b(N.location+xe,j/N.locationSize,te,Z,J*V,(le+j/N.locationSize*xe)*V,he)}else{if(Q.isInstancedBufferAttribute){for(let ne=0;ne<N.locationSize;ne++)x(N.location+ne,Q.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<N.locationSize;ne++)m(N.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ne=0;ne<N.locationSize;ne++)b(N.location+ne,j/N.locationSize,te,Z,j*V,j/N.locationSize*ne*V,he)}}else if(O!==void 0){let Z=O[q];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(N.location,Z);break;case 3:i.vertexAttrib3fv(N.location,Z);break;case 4:i.vertexAttrib4fv(N.location,Z);break;default:i.vertexAttrib1fv(N.location,Z)}}}}g()}function D(){w();for(let y in n){let C=n[y];for(let B in C){let L=C[B];for(let z in L){let k=L[z];for(let O in k)u(k[O].object),delete k[O];delete L[z]}}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let B in C){let L=C[B];for(let z in L){let k=L[z];for(let O in k)u(k[O].object),delete k[O];delete L[z]}}delete n[y.id]}function A(y){for(let C in n){let B=n[C];for(let L in B){let z=B[L];if(z[y.id]===void 0)continue;let k=z[y.id];for(let O in k)u(k[O].object),delete k[O];delete z[y.id]}}}function S(y){for(let C in n){let B=n[C],L=y.isInstancedMesh===!0?y.id:0,z=B[L];if(z!==void 0){for(let k in z){let O=z[k];for(let q in O)u(O[q].object),delete O[q];delete z[k]}delete B[L],Object.keys(B).length===0&&delete n[C]}}}function w(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:D,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function bw(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==$i&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ei&&A!==li&&!S&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:b,maxFragmentUniforms:E,maxSamples:D,samples:M}}function Dw(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let g=r?0:n,b=g*4,E=x.clippingState||null;l.value=E,E=u(p,h,b,d);for(let D=0;D!==b;++D)E[D]=t[D];x.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=d+_*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,E=d;b!==_;++b,E+=4)o.copy(f[b]).applyMatrix4(g,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Lw(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zg}u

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
	`)}function Fw(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jg}},`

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
	`)}function Uw(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rw}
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
	`)}function Nw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===kl||d===Hl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Jl(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===kl||d===Hl,_=d===ir||d===Cr;if(p||_){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Wh(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let g=h.image;return p&&g&&g.height>0||_&&g&&l(g)?(n===null&&(n=new Wh(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===kl?h.mapping=ir:d===Hl&&(h.mapping=Cr),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ow(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function zw(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let g=_!==null?_.count:m.count-1,b=m.count>=65535?er:$s,E=new b(Math.ceil(g/3)*6,1),D=E.array;if(_!==null){let A=_.array;x=_.version;for(let S=0,w=0;S<g;S+=3){let v=A[S+0],y=A[S+1],C=A[S+2];D[w++]=v,D[w++]=y,D[w++]=y,D[w++]=C,D[w++]=C,D[w++]=v}}else{x=m.version;for(let A=0,S=0;A<g;A+=3){let w=A+0,v=A+1,y=A+2;D[S++]=w,D[S++]=v,D[S++]=v,D[S++]=y,D[S++]=y,D[S++]=w}}E.version=x;let M=r.get(p);M&&e.remove(M),r.set(p,E)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function kw(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Hw(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gw(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let E=a.attributes.position.count*b,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*D*4*f),A=new vl(M,E,D,f);A.type=li,A.needsUpdate=!0;let S=b*4;for(let v=0;v<f;v++){let y=m[v],C=x[v],B=g[v],L=E*D*4*v;for(let z=0;z<y.count;z++){let k=z*S;d===!0&&(s.fromBufferAttribute(y,z),M[L+k+0]=s.x,M[L+k+1]=s.y,M[L+k+2]=s.z,M[L+k+3]=0),p===!0&&(s.fromBufferAttribute(C,z),M[L+k+4]=s.x,M[L+k+5]=s.y,M[L+k+6]=s.z,M[L+k+7]=0),_===!0&&(s.fromBufferAttribute(B,z),M[L+k+8]=s.x,M[L+k+9]=s.y,M[L+k+10]=s.z,M[L+k+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new ve(E,D)},n.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Vw(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function Ww(i,e,t,n,s,r){let o=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Xt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new Uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Nt(u,f),d=new Ol(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,g=null,b=[],E=!1,D=performance.now();this.setSize=function(M,A){o.setSize(M,A),a!==null&&a.setSize(M,A),l!==null&&l.setSize(M,A);for(let S=0;S<b.length;S++){let w=b[S];w.setSize&&w.setSize(M,A)}},this.setEffects=function(M){b=M,E=b.length>0&&b[0].isRenderPass===!0;let A=o.width,S=o.height;b.length>0&&a===null&&(a=new hn(A,S,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new hn(A,S,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(v=>v.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new fs(A,S),r===!0&&(c.format=Rs,c.type=oo)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let v=0;v<b.length;v++){let y=b[v];y.setSize&&y.setSize(A,S),w&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(M,A){if(m||M.toneMapping===Cs&&b.length===0)return!1;if(g=A,A!==null){let S=A.width,w=A.height;(o.width!==S||o.height!==w)&&this.setSize(S,w)}return E===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Cs,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=x,m=!0;let A=performance.now(),S=(A-D)/1e3;D=A;let w=o,v=a;for(let y=0;y<b.length;y++){let C=b[y];C.enabled!==!1&&(C.render(M,v,w,S),C.needsSwap!==!1&&(w=v,v=v===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},Ht.getTransfer(p)===Zt&&(f.defines.SRGB_TRANSFER="");let y=Qw[_];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(g),M.render(h,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function ga(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ig[s];if(r===void 0&&(r=new Float32Array(s),Ig[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yh(i,e){let t=Pg[e];t===void 0&&(t=new Int32Array(e),Pg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2fv(this.addr,e),Qn(t,e)}}function qw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vn(t,e))return;i.uniform3fv(this.addr,e),Qn(t,e)}}function Kw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4fv(this.addr,e),Qn(t,e)}}function Jw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qn(t,e)}else{if(Vn(t,n))return;Ug.set(n),i.uniformMatrix2fv(this.addr,!1,Ug),Qn(t,n)}}function Zw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qn(t,e)}else{if(Vn(t,n))return;Fg.set(n),i.uniformMatrix3fv(this.addr,!1,Fg),Qn(t,n)}}function jw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qn(t,e)}else{if(Vn(t,n))return;Lg.set(n),i.uniformMatrix4fv(this.addr,!1,Lg),Qn(t,n)}}function $w(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2iv(this.addr,e),Qn(t,e)}}function tE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;i.uniform3iv(this.addr,e),Qn(t,e)}}function nE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4iv(this.addr,e),Qn(t,e)}}function iE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2uiv(this.addr,e),Qn(t,e)}}function rE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;i.uniform3uiv(this.addr,e),Qn(t,e)}}function oE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4uiv(this.addr,e),Qn(t,e)}}function qh(i){return i.version===0&&(i.compareFunction=Xd,i.needsUpdate=!0),i}function aE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qh(e0):r=$g,t.setTexture2D(e||r,s)}function lE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||i0,s)}function cE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qh(t0):r=s0,t.setTextureCube(e||r,s)}function uE(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||n0,s)}function hE(i){switch(i){case 5126:return Xw;case 35664:return Yw;case 35665:return qw;case 35666:return Kw;case 35674:return Jw;case 35675:return Zw;case 35676:return jw;case 5124:case 35670:return $w;case 35667:case 35671:return eE;case 35668:case 35672:return tE;case 35669:case 35673:return nE;case 5125:return iE;case 36294:return sE;case 36295:return rE;case 36296:return oE;case 35678:case 36198:case 36298:case 36306:case 35682:return aE;case 35679:case 36299:case 36307:return lE;case 35680:case 36300:case 36308:case 36293:return cE;case 36289:case 36303:case 36311:case 36292:return uE}}function fE(i,e){i.uniform1fv(this.addr,e)}function dE(i,e){let t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function pE(i,e){let t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function mE(i,e){let t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function AE(i,e){let t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gE(i,e){let t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xE(i,e){let t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vE(i,e){i.uniform1iv(this.addr,e)}function yE(i,e){i.uniform2iv(this.addr,e)}function _E(i,e){i.uniform3iv(this.addr,e)}function wE(i,e){i.uniform4iv(this.addr,e)}function EE(i,e){i.uniform1uiv(this.addr,e)}function SE(i,e){i.uniform2uiv(this.addr,e)}function ME(i,e){i.uniform3uiv(this.addr,e)}function bE(i,e){i.uniform4uiv(this.addr,e)}function TE(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=qh(e0):o=$g;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function DE(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||i0,r[o])}function CE(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qh(t0):o=s0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function RE(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||n0,r[o])}function BE(i){switch(i){case 5126:return fE;case 35664:return dE;case 35665:return pE;case 35666:return mE;case 35674:return AE;case 35675:return gE;case 35676:return xE;case 5124:case 35670:return vE;case 35667:case 35671:return yE;case 35668:case 35672:return _E;case 35669:case 35673:return wE;case 5125:return EE;case 36294:return SE;case 36295:return ME;case 36296:return bE;case 35678:case 36198:case 36298:case 36306:case 35682:return TE;case 35679:case 36299:case 36307:return DE;case 35680:case 36300:case 36308:case 36293:return CE;case 36289:case 36303:case 36311:case 36292:return RE}}function Ng(i,e){i.seq.push(e),i.map[e.id]=e}function IE(i,e,t){let n=i.name,s=n.length;for(tp.lastIndex=0;;){let r=tp.exec(n),o=tp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ng(t,c===void 0?new sp(a,i,e):new rp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new op(a),Ng(t,f)),t=f}}}function Og(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function FE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function UE(i){Ht._getMatrix(zg,Ht.workingColorSpace,i);let e=`mat3( ${zg.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Al:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+FE(i.getShaderSource(e),a)}else return r}function NE(i,e){let t=UE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function zE(i,e){let t=OE[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function kE(){Ht.getLuminanceCoefficients(Gh);let i=Gh.x.toFixed(4),e=Gh.y.toFixed(4),t=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kl).join(`
`)}function GE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function VE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Kl(i){return i!==""}function Hg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ap(i){return i.replace(QE,WE)}function WE(i,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ap(t)}function Vg(i){return i.replace(XE,YE)}function YE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function KE(i){return qE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function ZE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function $E(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jE[i.combine]||"ENVMAP_BLENDING_NONE"}function eS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=KE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ZE(t),f=$E(t),h=HE(t),d=GE(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Kl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Kl).join(`
`),m.length>0&&(m+=`
`)):(_=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kl).join(`
`),m=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Cs?zE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,NE("linearToOutputTexel",t.outputColorSpace),kE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kl).join(`
`)),o=ap(o),o=Hg(o,t),o=Gg(o,t),a=ap(a),a=Hg(a,t),a=Gg(a,t),o=Vg(o),a=Vg(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=x+_+o,b=x+m+a,E=Og(s,s.VERTEX_SHADER,g),D=Og(s,s.FRAGMENT_SHADER,b);s.attachShader(p,E),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(v){if(i.debug.checkShaderErrors){let y=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(D)||"",L=y.trim(),z=C.trim(),k=B.trim(),O=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,D);else{let N=kg(s,E,"vertex"),Q=kg(s,D,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+L+`
`+N+`
`+Q)}else L!==""?gt("WebGLProgram: Program Info Log:",L):(z===""||k==="")&&(q=!1);q&&(v.diagnostics={runnable:O,programLog:L,vertexShader:{log:z,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(E),s.deleteShader(D),A=new ma(s,p),S=VE(s,p)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,PE)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=D,this}function nS(i){return i===Rr||i===Xl||i===Yl}function iS(i,e,t,n,s,r){let o=new ta,a=new lp,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,S,w,v,y,C){let B=v.fog,L=y.geometry,z=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?v.environment:null,k=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,O=e.get(A.envMap||z,k),q=h[A.type],N=n.precision;A.precision!==null&&(N=n.getMaxPrecision(A.precision),N!==A.precision&&gt("WebGLProgram.getParameters:",A.precision,"not supported, using",N,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=Q!==void 0?Q.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let ae,Y,te,V;if(q){let ke=Is[q];ae=ke.vertexShader,Y=ke.fragmentShader}else{ae=A.vertexShader,Y=A.fragmentShader;let ke=a.getVertexShaderStage(A),St=a.getFragmentShaderStage(A);a.update(A,ke,St),te=ke.id,V=St.id}let he=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),J=y.isInstancedMesh===!0,le=y.isBatchedMesh===!0,xe=!!A.map,oe=!!A.matcap,Ue=!!O,ue=Ue&&O.isPMREMTexture===!0,ye=!!A.aoMap,Ee=!!A.lightMap,Ye=!!A.bumpMap&&A.wireframe===!1,Pe=!!A.normalMap,qe=!!A.displacementMap,Ge=!!A.emissiveMap,it=!!A.metalnessMap,rt=!!A.roughnessMap,bt=A.anisotropy>0,W=A.clearcoat>0,rn=A.diffuseRoughness>0,Et=A.dispersion>0,en=A.retroreflectivity>0,Ce=A.iridescence>0,Tt=A.sheen>0,Xe=A.transmission>0,xt=bt&&!!A.anisotropyMap,F=W&&!!A.clearcoatMap,R=W&&!!A.clearcoatNormalMap,$=W&&!!A.clearcoatRoughnessMap,we=rn&&!!A.diffuseRoughnessMap,ge=Ce&&!!A.iridescenceMap,Re=Ce&&!!A.iridescenceThicknessMap,Le=Tt&&!!A.sheenColorMap,pe=Tt&&!!A.sheenRoughnessMap,me=!!A.specularMap,Be=!!A.specularColorMap,Ke=!!A.specularIntensityMap,G=Xe&&!!A.transmissionMap,fe=Xe&&!!A.thicknessMap,Se=!!A.gradientMap,Te=!!A.alphaMap,De=A.alphaTest>0,Ie=!!A.alphaHash,mt=!!A.extensions,_e=Cs;A.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(_e=i.toneMapping);let ct=ue?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,je={shaderID:q,shaderType:A.type,shaderName:A.name,vertexShader:ae,fragmentShader:Y,defines:A.defines,customVertexShaderID:te,customFragmentShaderID:V,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:N,batching:le,batchingColor:le&&y._colorsTexture!==null,instancing:J,instancingColor:J&&y.instanceColor!==null,instancingMorph:J&&y.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:xe,matcap:oe,envMap:Ue,envMapMode:Ue&&O.mapping,envMapPMREM:ue,envMapMaxLod:ue?ct.length-1:null,envMapSize:ue?ct[0].width:null,aoMap:ye,lightMap:Ee,bumpMap:Ye,normalMap:Pe,displacementMap:qe,emissiveMap:Ge,normalMapObjectSpace:Pe&&A.normalMapType===ag,normalMapTangentSpace:Pe&&A.normalMapType===Uh,packedNormalMap:Pe&&A.normalMapType===Uh&&nS(A.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:bt,anisotropyMap:xt,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:rn,diffuseRoughnessMap:we,dispersion:Et,retroreflection:en,iridescence:Ce,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:Tt,sheenColorMap:Le,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Be,specularIntensityMap:Ke,transmission:Xe,transmissionMap:G,thicknessMap:fe,gradientMap:Se,opaque:A.transparent===!1&&A.blending===fa&&A.alphaToCoverage===!1,alphaMap:Te,alphaTest:De,alphaHash:Ie,combine:A.combine,mapUv:xe&&d(A.map.channel),aoMapUv:ye&&d(A.aoMap.channel),lightMapUv:Ee&&d(A.lightMap.channel),bumpMapUv:Ye&&d(A.bumpMap.channel),normalMapUv:Pe&&d(A.normalMap.channel),displacementMapUv:qe&&d(A.displacementMap.channel),emissiveMapUv:Ge&&d(A.emissiveMap.channel),metalnessMapUv:it&&d(A.metalnessMap.channel),roughnessMapUv:rt&&d(A.roughnessMap.channel),anisotropyMapUv:xt&&d(A.anisotropyMap.channel),clearcoatMapUv:F&&d(A.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(A.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&d(A.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&d(A.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(A.sheenColorMap.channel),sheenRoughnessMapUv:pe&&d(A.sheenRoughnessMap.channel),specularMapUv:me&&d(A.specularMap.channel),specularColorMapUv:Be&&d(A.specularColorMap.channel),specularIntensityMapUv:Ke&&d(A.specularIntensityMap.channel),transmissionMapUv:G&&d(A.transmissionMap.channel),thicknessMapUv:fe&&d(A.thicknessMap.channel),alphaMapUv:Te&&d(A.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Pe||bt),vertexNormals:!!L.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!L.attributes.uv&&(xe||Te),fog:!!B,useFog:A.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||L.attributes.normal===void 0&&Pe===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:xe&&A.map.isVideoTexture===!0&&Ht.getTransfer(A.map.colorSpace)===Zt,decodeVideoTextureEmissive:Ge&&A.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(A.emissiveMap.colorSpace)===Zt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pn,flipSided:A.side===xi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:mt&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&A.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let w in A.defines)S.push(w),S.push(A.defines[w]);return A.isRawShaderMaterial===!1&&(m(S,A),x(S,A)),S.push(A.customProgramCacheKey),S.join()}function m(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapPMREM),A.push(S.envMapMaxLod),A.push(S.envMapSize),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.diffuseRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.numSunLights),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numSunLightShadows),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbeGrids),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function x(A,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function g(A){let S=h[A.type],w;if(S){let v=Is[S];w=kh.clone(v.uniforms)}else w=A.uniforms;return w}function b(A,S){let w=u.get(S);return w!==void 0?++w.usedTimes:(w=new eS(i,S,A,s),c.push(w),u.set(S,w)),w}function E(A){if(--A.usedTimes===0){let S=c.indexOf(A);c[S]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function D(A){a.remove(A)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:g,acquireProgram:b,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:M}}function sS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,x){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:x},i[e]=g):(g.id=h.id,g.object=h,g.geometry=d,g.material=p,g.materialVariant=o(h),g.groupOrder=_,g.renderOrder=h.renderOrder,g.z=m,g.group=x),e++,g}function l(h,d,p,_,m,x,g){g.reversedDepth===!0&&(m=-m);let b=a(h,d,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(h,d,p,_,m,x){let g=a(h,d,p,_,m,x);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function u(h,d){t.length>1&&t.sort(h||rS),n.length>1&&n.sort(d||Wg),s.length>1&&s.sort(d||Wg)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function oS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xg,i.set(n,[o])):s>=r.length?(o=new Xg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function aS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new lt};break;case"SpotLight":t={position:new H,direction:new H,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function lS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function uS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hS(i){let e=new aS,t=lS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ut,o=new ut;function a(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,x=0,g=0,b=0,E=0,D=0,M=0,A=0,S=0,w=0;c.sort(uS);for(let y=0,C=c.length;y<C;y++){let B=c[y],L=B.color,z=B.intensity,k=B.distance,O=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Rr?O=B.shadow.map.texture:O=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=L.r*z,f+=L.g*z,h+=L.b*z;else if(B.isSunLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let N=B.shadow,Q=t.get(B);Q.shadowIntensity=N.intensity,Q.shadowBias=N.bias,Q.shadowNormalBias=N.normalBias,Q.shadowRadius=N.radius,Q.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=O;let Z=N.getViewportCount();for(let j=0;j<Z;j++)n.sunShadowMatrix[_+j]=N.getMatrix(j),n.sunShadowCascade[_+j]=N._cascadeData[j];_+=Z,p++}n.sun[d]=q,d++}else if(B.isDirectionalLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let N=B.shadow,Q=t.get(B);Q.shadowIntensity=N.intensity,Q.shadowBias=N.bias,Q.shadowNormalBias=N.normalBias,Q.shadowRadius=N.radius,Q.shadowMapSize=N.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=B.shadow.matrix,D++}n.directional[m]=q,m++}else if(B.isSpotLight){let q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(L).multiplyScalar(z),q.distance=k,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,n.spot[g]=q;let N=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,N.updateMatrices(B),B.castShadow&&w++),n.spotLightMatrix[g]=N.matrix,B.castShadow){let Q=t.get(B);Q.shadowIntensity=N.intensity,Q.shadowBias=N.bias,Q.shadowNormalBias=N.normalBias,Q.shadowRadius=N.radius,Q.shadowMapSize=N.mapSize,n.spotShadow[g]=Q,n.spotShadowMap[g]=O,A++}g++}else if(B.isRectAreaLight){let q=e.get(B);q.color.copy(L).multiplyScalar(z),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=q,b++}else if(B.isPointLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){let N=B.shadow,Q=t.get(B);Q.shadowIntensity=N.intensity,Q.shadowBias=N.bias,Q.shadowNormalBias=N.normalBias,Q.shadowRadius=N.radius,Q.shadowMapSize=N.mapSize,Q.shadowCameraNear=N.camera.near,Q.shadowCameraFar=N.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=B.shadow.matrix,M++}n.point[x]=q,x++}else if(B.isHemisphereLight){let q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(z),q.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[E]=q,E++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qe.LTC_FLOAT_1,n.rectAreaLTC2=Qe.LTC_FLOAT_2):(n.rectAreaLTC1=Qe.LTC_HALF_1,n.rectAreaLTC2=Qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let v=n.hash;(v.sunLength!==d||v.directionalLength!==m||v.pointLength!==x||v.spotLength!==g||v.rectAreaLength!==b||v.hemiLength!==E||v.numSunShadows!==p||v.numDirectionalShadows!==D||v.numPointShadows!==M||v.numSpotShadows!==A||v.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=g,n.rectArea.length=b,n.point.length=x,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,v.sunLength=d,v.directionalLength=m,v.pointLength=x,v.spotLength=g,v.rectAreaLength=b,v.hemiLength=E,v.numSunShadows=p,v.numDirectionalShadows=D,v.numPointShadows=M,v.numSpotShadows=A,v.numSpotMaps=S,n.version=cS++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let E=c[g];if(E.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(x),f++}else if(E.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),h++}else if(E.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),p++}else if(E.isRectAreaLight){let D=n.rectArea[_];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(x),o.identity(),r.copy(E.matrixWorld),r.premultiply(x),o.extractRotation(r),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(x),d++}else if(E.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Yg(i){let e=new hS(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yg(i),e.set(s,[a])):r>=o.length?(a=new Yg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function gS(i,e,t){let n=new yr,s=new ve,r=new ve,o=new Rt,a=new Nu,l=new Ou,c={},u=t.maxTextureSize,f={[Tr]:xi,[xi]:Tr,[Pn]:Pn},h=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:dS,fragmentShader:pS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Xt;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let x=this.type;this.render=function(M,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===kA&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let w=i.getRenderTarget(),v=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),C=i.state;C.setBlending(so),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=x!==this.type;B&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=M.length;L<z;L++){let k=M[L],O=k.shadow;if(O===void 0){gt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ha){if(k.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new hn(s.x,s.y,{format:Rr,type:Ln,minFilter:jn,magFilter:jn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new fs(s.x,s.y,li),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Ss,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt}else k.isPointLight?(O.map=new Jl(s.x),O.map.depthTexture=new bl(s.x,ms)):(O.map=new hn(s.x,s.y),O.map.depthTexture=new fs(s.x,s.y,ms)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Ss,this.type===io?(O.map.depthTexture.compareFunction=N?Wd:Qd,O.map.depthTexture.minFilter=jn,O.map.depthTexture.magFilter=jn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,S);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let j=0;j<Q;j++){let ae=O.getCamera(j);if(k.isPointLight){let Y=O.camera,te=O.matrix,V=k.distance||Y.far;V!==Y.far&&(Y.far=V,Y.updateProjectionMatrix()),ql.setFromMatrixPosition(k.matrixWorld),Y.position.copy(ql),np.copy(Y.position),np.add(mS[j]),Y.up.copy(AS[j]),Y.lookAt(np),Y.updateMatrixWorld(),te.makeTranslation(-ql.x,-ql.y,-ql.z),qg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(qg,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,j),i.clear();else{j===0&&(i.setRenderTarget(O.map),i.clear());let Y=O.getViewport(j);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),C.viewport(o)}n=O.getFrustum(j),E(A,S,ae,k,Z,this.type)}O.isPointLightShadow!==!0&&this.type===ha&&g(O,S),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,y)};function g(M,A){let S=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new hn(s.x,s.y,{format:Rr,type:Ln}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,S,h,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,S,d,_,null)}function b(M,A,S,w){let v=null,y=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(y!==void 0)v=y;else if(v=S.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=v.uuid,B=A.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let z=L[B];z===void 0&&(z=v.clone(),L[B]=z,A.addEventListener("dispose",D)),v=z}if(v.visible=A.visible,v.wireframe=A.wireframe,w===ha?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=i.properties.get(v);C.light=S}return v}function E(M,A,S,w,v,y){if(M.visible===!1)return;if(M.layers.test(v)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===ha)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),z=M.material;if(Array.isArray(z)){let k=L.groups;for(let O=0,q=k.length;O<q;O++){let N=k[O],Q=z[N.materialIndex];if(Q&&Q.visible){let Z=b(M,Q,w,y);M.onBeforeShadow(i,M,A,S,L,Z,N),i.renderBufferDirect(S,null,L,Z,M,N),M.onAfterShadow(i,M,A,S,L,Z,N)}}}else if(z.visible){let k=b(M,z,w,y);M.onBeforeShadow(i,M,A,S,L,k,null),i.renderBufferDirect(S,null,L,k,M,null),M.onAfterShadow(i,M,A,S,L,k,null)}}let B=M.children;for(let L=0,z=B.length;L<z;L++)E(B[L],A,S,w,v,y)}function D(M){M.target.removeEventListener("dispose",D);for(let S in c){let w=c[S],v=M.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}function xS(i,e){function t(){let G=!1,fe=new Rt,Se=null,Te=new Rt(0,0,0,0);return{setMask:function(De){Se!==De&&!G&&(i.colorMask(De,De,De,De),Se=De)},setLocked:function(De){G=De},setClear:function(De,Ie,mt,_e,ct){ct===!0&&(De*=_e,Ie*=_e,mt*=_e),fe.set(De,Ie,mt,_e),Te.equals(fe)===!1&&(i.clearColor(De,Ie,mt,_e),Te.copy(fe))},reset:function(){G=!1,Se=null,Te.set(-1,0,0,0)}}}function n(){let G=!1,fe=!1,Se=null,Te=null,De=null;return{setReversed:function(Ie){if(fe!==Ie){let mt=e.get("EXT_clip_control");Ie?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),fe=Ie;let _e=De;De=null,this.setClear(_e)}},getReversed:function(){return fe},setTest:function(Ie){Ie?ne(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Ie){Se!==Ie&&!G&&(i.depthMask(Ie),Se=Ie)},setFunc:function(Ie){if(fe&&(Ie=gg[Ie]),Te!==Ie){switch(Ie){case mu:i.depthFunc(i.NEVER);break;case Au:i.depthFunc(i.ALWAYS);break;case gu:i.depthFunc(i.LESS);break;case Zo:i.depthFunc(i.LEQUAL);break;case xu:i.depthFunc(i.EQUAL);break;case vu:i.depthFunc(i.GEQUAL);break;case yu:i.depthFunc(i.GREATER);break;case _u:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Ie}},setLocked:function(Ie){G=Ie},setClear:function(Ie){De!==Ie&&(De=Ie,fe&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){G=!1,Se=null,Te=null,De=null,fe=!1}}}function s(){let G=!1,fe=null,Se=null,Te=null,De=null,Ie=null,mt=null,_e=null,ct=null;return{setTest:function(je){G||(je?ne(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(je){fe!==je&&!G&&(i.stencilMask(je),fe=je)},setFunc:function(je,ke,St){(Se!==je||Te!==ke||De!==St)&&(i.stencilFunc(je,ke,St),Se=je,Te=ke,De=St)},setOp:function(je,ke,St){(Ie!==je||mt!==ke||_e!==St)&&(i.stencilOp(je,ke,St),Ie=je,mt=ke,_e=St)},setLocked:function(je){G=je},setClear:function(je){ct!==je&&(i.clearStencil(je),ct=je)},reset:function(){G=!1,fe=null,Se=null,Te=null,De=null,Ie=null,mt=null,_e=null,ct=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,x=null,g=null,b=null,E=null,D=null,M=null,A=null,S=new lt(0,0,0),w=0,v=!1,y=null,C=null,B=null,L=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=q>=1):N.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=q>=2);let Q=null,Z={},j=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Y=new Rt().fromArray(j),te=new Rt().fromArray(ae);function V(G,fe,Se,Te){let De=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(G,Ie),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<Se;mt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(fe+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ie}let he={};he[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Zo),Pe(!1),qe(Md),ne(i.CULL_FACE),Ee(so);function ne(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function J(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function le(G,fe){return G===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===fe&&h[i.READ_FRAMEBUFFER]===fe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,fe),h[i.DRAW_FRAMEBUFFER]=fe,h[i.READ_FRAMEBUFFER]=fe,!0):h[G]===fe?!1:(i.bindFramebuffer(G,fe),h[G]=fe,!0)}function xe(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),h[G]||null}function oe(G,fe){let Se=p,Te=!1;if(G){Se=d.get(fe),Se===void 0&&(Se=[],d.set(fe,Se));let De=G.textures;if(Se.length!==De.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,mt=De.length;Ie<mt;Ie++)Se[Ie]=i.COLOR_ATTACHMENT0+Ie;Se.length=De.length,Te=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Se)}function Ue(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let ue={[ro]:i.FUNC_ADD,[HA]:i.FUNC_SUBTRACT,[GA]:i.FUNC_REVERSE_SUBTRACT};ue[VA]=i.MIN,ue[QA]=i.MAX;let ye={[Zi]:i.ZERO,[En]:i.ONE,[WA]:i.SRC_COLOR,[Dr]:i.SRC_ALPHA,[ZA]:i.SRC_ALPHA_SATURATE,[KA]:i.DST_COLOR,[YA]:i.DST_ALPHA,[XA]:i.ONE_MINUS_SRC_COLOR,[nr]:i.ONE_MINUS_SRC_ALPHA,[JA]:i.ONE_MINUS_DST_COLOR,[qA]:i.ONE_MINUS_DST_ALPHA,[jA]:i.CONSTANT_COLOR,[$A]:i.ONE_MINUS_CONSTANT_COLOR,[eg]:i.CONSTANT_ALPHA,[tg]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(G,fe,Se,Te,De,Ie,mt,_e,ct,je){if(G===so){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),G!==Ji){if(G!==x||je!==v){if((g!==ro||D!==ro)&&(i.blendEquation(i.FUNC_ADD),g=ro,D=ro),je)switch(G){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bd:i.blendFunc(i.ONE,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",G);break}else switch(G){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Td:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",G);break}b=null,E=null,M=null,A=null,S.set(0,0,0),w=0,x=G,v=je}return}De=De||fe,Ie=Ie||Se,mt=mt||Te,(fe!==g||De!==D)&&(i.blendEquationSeparate(ue[fe],ue[De]),g=fe,D=De),(Se!==b||Te!==E||Ie!==M||mt!==A)&&(i.blendFuncSeparate(ye[Se],ye[Te],ye[Ie],ye[mt]),b=Se,E=Te,M=Ie,A=mt),(_e.equals(S)===!1||ct!==w)&&(i.blendColor(_e.r,_e.g,_e.b,ct),S.copy(_e),w=ct),x=G,v=!1}function Ye(G,fe){G.side===Pn?J(i.CULL_FACE):ne(i.CULL_FACE);let Se=G.side===xi;fe&&(Se=!Se),Pe(Se),G.blending===fa&&G.transparent===!1?Ee(so):Ee(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Te=G.stencilWrite;a.setTest(Te),Te&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),it(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(G){y!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),y=G)}function qe(G){G!==OA?(ne(i.CULL_FACE),G!==C&&(G===Md?i.cullFace(i.BACK):G===zA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),C=G}function Ge(G){G!==B&&(O&&i.lineWidth(G),B=G)}function it(G,fe,Se){G?(ne(i.POLYGON_OFFSET_FILL),(L!==fe||z!==Se)&&(L=fe,z=Se,o.getReversed()&&(fe=-fe,Se=-Se),i.polygonOffset(fe,Se))):J(i.POLYGON_OFFSET_FILL)}function rt(G){G?ne(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function bt(G){G===void 0&&(G=i.TEXTURE0+k-1),Q!==G&&(i.activeTexture(G),Q=G)}function W(G,fe,Se){Se===void 0&&(Q===null?Se=i.TEXTURE0+k-1:Se=Q);let Te=Z[Se];Te===void 0&&(Te={type:void 0,texture:void 0},Z[Se]=Te),(Te.type!==G||Te.texture!==fe)&&(Q!==Se&&(i.activeTexture(Se),Q=Se),i.bindTexture(G,fe||he[G]),Te.type=G,Te.texture=fe)}function rn(){let G=Z[Q];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(G){At("WebGLState:",G)}}function en(){try{i.compressedTexImage3D(...arguments)}catch(G){At("WebGLState:",G)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(G){At("WebGLState:",G)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(G){At("WebGLState:",G)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(G){At("WebGLState:",G)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){At("WebGLState:",G)}}function F(){try{i.texStorage2D(...arguments)}catch(G){At("WebGLState:",G)}}function R(){try{i.texStorage3D(...arguments)}catch(G){At("WebGLState:",G)}}function $(){try{i.texImage2D(...arguments)}catch(G){At("WebGLState:",G)}}function we(){try{i.texImage3D(...arguments)}catch(G){At("WebGLState:",G)}}function ge(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function Re(G,fe){f[G]!==fe&&(i.pixelStorei(G,fe),f[G]=fe)}function Le(G){Y.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function pe(G){te.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function me(G,fe){let Se=c.get(fe);Se===void 0&&(Se=new WeakMap,c.set(fe,Se));let Te=Se.get(G);Te===void 0&&(Te=i.getUniformBlockIndex(fe,G.name),i.uniformBlockBinding(fe,Te,Te),Se.set(G,Te))}function Be(G,fe,Se){let De=c.get(fe).get(G);l[De]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,Se),l[De]=Se)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,Z={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,x=null,g=null,b=null,E=null,D=null,M=null,A=null,S=new lt(0,0,0),w=0,v=!1,y=null,C=null,B=null,L=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:J,bindFramebuffer:le,getBoundFramebuffer:xe,drawBuffers:oe,useProgram:Ue,setBlending:Ee,setMaterial:Ye,setFlipSided:Pe,setCullFace:qe,setLineWidth:Ge,setPolygonOffset:it,setScissorTest:rt,activeTexture:bt,bindTexture:W,unbindTexture:rn,compressedTexImage2D:Et,compressedTexImage3D:en,texImage2D:$,texImage3D:we,pixelStorei:Re,getParameter:ge,updateUBOMapping:me,uniformBlockBinding:Be,texStorage2D:F,texStorage3D:R,texSubImage2D:Ce,texSubImage3D:Tt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:xt,scissor:Le,viewport:pe,reset:Ke}}function vS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(F=>p.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,R){return m?new OffscreenCanvas(F,R):gl("canvas")}function g(F,R,$){let we=1,ge=xt(F);if((ge.width>$||ge.height>$)&&(we=$/Math.max(ge.width,ge.height)),we<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Re=Math.floor(we*ge.width),Le=Math.floor(we*ge.height);h===void 0&&(h=x(Re,Le));let pe=R?x(Re,Le):h;return pe.width=Re,pe.height=Le,pe.getContext("2d").drawImage(F,0,0,Re,Le),gt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Re+"x"+Le+")."),pe}else return"data"in F&&gt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function b(F){return F.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function E(F){i.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,R,$,we,ge,Re=!1){if(F!==null){if(i[F]!==void 0)return i[F];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Le;we&&(Le=e.get("EXT_texture_norm16"),Le||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=R;if(R===i.RED&&($===i.FLOAT&&(pe=i.R32F),$===i.HALF_FLOAT&&(pe=i.R16F),$===i.UNSIGNED_BYTE&&(pe=i.R8),$===i.UNSIGNED_SHORT&&Le&&(pe=Le.R16_EXT),$===i.SHORT&&Le&&(pe=Le.R16_SNORM_EXT)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.R8UI),$===i.UNSIGNED_SHORT&&(pe=i.R16UI),$===i.UNSIGNED_INT&&(pe=i.R32UI),$===i.BYTE&&(pe=i.R8I),$===i.SHORT&&(pe=i.R16I),$===i.INT&&(pe=i.R32I)),R===i.RG&&($===i.FLOAT&&(pe=i.RG32F),$===i.HALF_FLOAT&&(pe=i.RG16F),$===i.UNSIGNED_BYTE&&(pe=i.RG8),$===i.UNSIGNED_SHORT&&Le&&(pe=Le.RG16_EXT),$===i.SHORT&&Le&&(pe=Le.RG16_SNORM_EXT)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.RG8UI),$===i.UNSIGNED_SHORT&&(pe=i.RG16UI),$===i.UNSIGNED_INT&&(pe=i.RG32UI),$===i.BYTE&&(pe=i.RG8I),$===i.SHORT&&(pe=i.RG16I),$===i.INT&&(pe=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),$===i.UNSIGNED_INT&&(pe=i.RGB32UI),$===i.BYTE&&(pe=i.RGB8I),$===i.SHORT&&(pe=i.RGB16I),$===i.INT&&(pe=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),$===i.UNSIGNED_INT&&(pe=i.RGBA32UI),$===i.BYTE&&(pe=i.RGBA8I),$===i.SHORT&&(pe=i.RGBA16I),$===i.INT&&(pe=i.RGBA32I)),R===i.RGB&&($===i.UNSIGNED_SHORT&&Le&&(pe=Le.RGB16_EXT),$===i.SHORT&&Le&&(pe=Le.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),R===i.RGBA){let me=Re?Al:Ht.getTransfer(ge);$===i.FLOAT&&(pe=i.RGBA32F),$===i.HALF_FLOAT&&(pe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(pe=me===Zt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Le&&(pe=Le.RGBA16_EXT),$===i.SHORT&&Le&&(pe=Le.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function A(F,R){let $;return F?R===null||R===ms||R===oo?$=i.DEPTH24_STENCIL8:R===li?$=i.DEPTH32F_STENCIL8:R===da&&($=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ms||R===oo?$=i.DEPTH_COMPONENT24:R===li?$=i.DEPTH_COMPONENT32F:R===da&&($=i.DEPTH_COMPONENT16),$}function S(F,R){return b(F)===!0||F.isFramebufferTexture&&F.minFilter!==jt&&F.minFilter!==jn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function w(F){let R=new WeakRef(F);n.get(F).__ref=R,p.add(R),_.register(F,R,R)}function v(F){let R=n.get(F).__ref;R!==void 0&&(p.delete(R),_.unregister(R))}function y(F){B(F.target)}function C(F){L(F.target)}function B(F){F.removeEventListener("dispose",y),v(F),k(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&f.delete(F)}function L(F){F.removeEventListener("dispose",C),v(F),q(F)}function z(){for(let F of p){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):B(R))}p.clear(),f.clear()}function k(F){let R=n.get(F);if(R.__webglInit===void 0)return;let $=F.source,we=d.get($);if(we){let ge=we[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(F),Object.keys(we).length===0&&d.delete($)}n.remove(F)}function O(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let $=F.source,we=d.get($);delete we[R.__cacheKey],o.memory.textures--}function q(F){let R=n.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&B($),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(R.__webglFramebuffer[ge]))for(let Re=0;Re<R.__webglFramebuffer[ge].length;Re++)i.deleteFramebuffer(R.__webglFramebuffer[ge][Re]);else i.deleteFramebuffer(R.__webglFramebuffer[ge]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ge])}else{if(Array.isArray(R.__webglFramebuffer))for(let ge=0;ge<R.__webglFramebuffer.length;ge++)i.deleteFramebuffer(R.__webglFramebuffer[ge]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ge=0;ge<R.__webglColorRenderbuffer.length;ge++)R.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ge]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let we=F.textures;for(let ge=0,Re=we.length;ge<Re;ge++){let Le=n.get(we[ge]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(we[ge])}n.remove(F)}let N=0;function Q(){N=0}function Z(){return N}function j(F){N=F}function ae(){let F=N;return F>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,F}function Y(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function te(F,R){let $=n.get(F);if(F.isVideoTexture&&Tt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let we=F.image;if(we===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee($,F,R);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function V(F,R){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Ee($,F,R);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function he(F,R){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Ee($,F,R);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function ne(F,R){let $=n.get(F);if(F.version>0&&$.__version!==F.version){Ye($,F,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let J={[Fi]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[wu]:i.MIRRORED_REPEAT},le={[jt]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[Nd]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[rg]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},xe={[cg]:i.NEVER,[Xd]:i.ALWAYS,[ug]:i.LESS,[Qd]:i.LEQUAL,[hg]:i.EQUAL,[Wd]:i.GEQUAL,[fg]:i.GREATER,[dg]:i.NOTEQUAL};function oe(F,R){let $=R.magFilter,we=R.minFilter;if(R.type===li&&R.format!==Ss&&R.format!==Rs&&e.has("OES_texture_float_linear")===!1&&(($!==jt||we!==jt&&we!==$u)&&Es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=jt,we=we!==jt&&we!==jn&&R.mipmaps.length>0?$u:jt),i.texParameteri(F,i.TEXTURE_WRAP_S,J[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,J[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,J[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,le[$]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,le[we]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,xe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===jt||R.minFilter!==Nd&&R.minFilter!==ji||R.type===li&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ue(F,R){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",y),w(R));let we=R.source,ge=d.get(we);ge===void 0&&(ge={},d.set(we,ge));let Re=Y(R);if(Re!==F.__cacheKey){ge[Re]===void 0&&(ge[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ge[Re].usedTimes++;let Le=ge[F.__cacheKey];Le!==void 0&&(ge[F.__cacheKey].usedTimes--,Le.usedTimes===0&&O(R)),F.__cacheKey=Re,F.__webglTexture=ge[Re].texture}return $}function ue(F,R,$){return Math.floor(Math.floor(F/$)/R)}function ye(F,R,$,we){let Re=F.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,$,we,R.data);else{Re.sort((Ke,G)=>Ke.start-G.start);let Le=0;for(let Ke=1;Ke<Re.length;Ke++){let G=Re[Le],fe=Re[Ke],Se=G.start+G.count,Te=ue(fe.start,R.width,4),De=ue(G.start,R.width,4);fe.start<=Se+1&&Te===De&&ue(fe.start+fe.count-1,R.width,4)===Te?G.count=Math.max(G.count,fe.start+fe.count-G.start):(++Le,Re[Le]=fe)}Re.length=Le+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),Be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ke=0,G=Re.length;Ke<G;Ke++){let fe=Re[Ke],Se=Math.floor(fe.start/4),Te=Math.ceil(fe.count/4),De=Se%R.width,Ie=Math.floor(Se/R.width),mt=Te,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,De,Ie,mt,_e,$,we,R.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function Ee(F,R,$){let we=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(we=i.TEXTURE_3D);let ge=Ue(F,R),Re=R.source;t.bindTexture(we,F.__webglTexture,i.TEXTURE0+$);let Le=n.get(Re);if(Re.version!==Le.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let _e=Ht.getPrimaries(Ht.workingColorSpace),ct=R.colorSpace===sr?null:Ht.getPrimaries(R.colorSpace),je=R.colorSpace===sr||_e===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let me=g(R.image,!1,s.maxTextureSize);me=Xe(R,me);let Be=r.convert(R.format,R.colorSpace),Ke=r.convert(R.type),G=M(R.internalFormat,Be,Ke,R.normalized,R.colorSpace,R.isVideoTexture);oe(we,R);let fe,Se=R.mipmaps,Te=R.isVideoTexture!==!0,De=Le.__version===void 0||ge===!0,Ie=Re.dataReady,mt=S(R,me);if(R.isDepthTexture)G=A(R.format===Rs,R.type),De&&(Te?t.texStorage2D(i.TEXTURE_2D,1,G,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,G,me.width,me.height,0,Be,Ke,null));else if(R.isDataTexture)if(Se.length>0){Te&&De&&t.texStorage2D(i.TEXTURE_2D,mt,G,Se[0].width,Se[0].height);for(let _e=0,ct=Se.length;_e<ct;_e++)fe=Se[_e],Te?Ie&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,fe.width,fe.height,Be,Ke,fe.data):t.texImage2D(i.TEXTURE_2D,_e,G,fe.width,fe.height,0,Be,Ke,fe.data);R.generateMipmaps=!1}else Te?(De&&t.texStorage2D(i.TEXTURE_2D,mt,G,me.width,me.height),Ie&&ye(R,me,Be,Ke)):t.texImage2D(i.TEXTURE_2D,0,G,me.width,me.height,0,Be,Ke,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Te&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,G,Se[0].width,Se[0].height,me.depth);for(let _e=0,ct=Se.length;_e<ct;_e++)if(fe=Se[_e],R.format!==$i)if(Be!==null)if(Te){if(Ie)if(R.layerUpdates.size>0){let je=$d(fe.width,fe.height,R.format,R.type);for(let ke of R.layerUpdates){let St=fe.data.subarray(ke*je/fe.data.BYTES_PER_ELEMENT,(ke+1)*je/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,ke,fe.width,fe.height,1,Be,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,fe.width,fe.height,me.depth,Be,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,G,fe.width,fe.height,me.depth,0,fe.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,fe.width,fe.height,me.depth,Be,Ke,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,G,fe.width,fe.height,me.depth,0,Be,Ke,fe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(i.TEXTURE_2D,mt,G,Se[0].width,Se[0].height);for(let _e=0,ct=Se.length;_e<ct;_e++)fe=Se[_e],R.format!==$i?Be!==null?Te?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,fe.width,fe.height,Be,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,G,fe.width,fe.height,0,fe.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ie&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,fe.width,fe.height,Be,Ke,fe.data):t.texImage2D(i.TEXTURE_2D,_e,G,fe.width,fe.height,0,Be,Ke,fe.data)}else if(R.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,G,me.width,me.height,me.depth),Ie)if(R.layerUpdates.size>0){let _e=$d(me.width,me.height,R.format,R.type);for(let ct of R.layerUpdates){let je=me.data.subarray(ct*_e/me.data.BYTES_PER_ELEMENT,(ct+1)*_e/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,me.width,me.height,1,Be,Ke,je)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Be,Ke,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,me.width,me.height,me.depth,0,Be,Ke,me.data);else if(R.isData3DTexture)Te?(De&&t.texStorage3D(i.TEXTURE_3D,mt,G,me.width,me.height,me.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Be,Ke,me.data)):t.texImage3D(i.TEXTURE_3D,0,G,me.width,me.height,me.depth,0,Be,Ke,me.data);else if(R.isFramebufferTexture){if(De)if(Te)t.texStorage2D(i.TEXTURE_2D,mt,G,me.width,me.height);else{let _e=me.width,ct=me.height;for(let je=0;je<mt;je++)t.texImage2D(i.TEXTURE_2D,je,G,_e,ct,0,Be,Ke,null),_e>>=1,ct>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==_e){_e.appendChild(me),f.add(R),_e.onpaint=St=>{let An=St.changedElements;for(let _i of f)An.includes(_i.image)&&(_i.needsUpdate=!0)},_e.requestPaint();return}let ct;try{ct=_e.getElementImageDefaultSize(me)}catch(St){if(St.name!=="InvalidStateError")throw St;_e.requestPaint();return}let je=Math.ceil(ct.width),ke=Math.ceil(ct.height);if(je===0||ke===0)return;(De||F.__width!==je||F.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=je,F.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,me,{width:je,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Te&&De){let _e=xt(Se[0]);t.texStorage2D(i.TEXTURE_2D,mt,G,_e.width,_e.height)}for(let _e=0,ct=Se.length;_e<ct;_e++)fe=Se[_e],Te?Ie&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Be,Ke,fe):t.texImage2D(i.TEXTURE_2D,_e,G,Be,Ke,fe);R.generateMipmaps=!1}else if(Te){if(De){let _e=xt(me);t.texStorage2D(i.TEXTURE_2D,mt,G,_e.width,_e.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,Ke,me)}else t.texImage2D(i.TEXTURE_2D,0,G,Be,Ke,me);b(R)&&R.mipmapsAutoUpdate===!0&&E(we),Le.__version=Re.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ye(F,R,$){if(R.image.length!==6)return;let we=Ue(F,R),ge=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);let Re=n.get(ge);if(ge.version!==Re.__version||we===!0){t.activeTexture(i.TEXTURE0+$);let Le=Ht.getPrimaries(Ht.workingColorSpace),pe=R.colorSpace===sr?null:Ht.getPrimaries(R.colorSpace),me=R.colorSpace===sr||Le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Be=R.isCompressedTexture||R.image[0].isCompressedTexture,Ke=R.image[0]&&R.image[0].isDataTexture,G=[];for(let ke=0;ke<6;ke++)!Be&&!Ke?G[ke]=g(R.image[ke],!0,s.maxCubemapSize):G[ke]=Ke?R.image[ke].image:R.image[ke],G[ke]=Xe(R,G[ke]);let fe=G[0],Se=r.convert(R.format,R.colorSpace),Te=r.convert(R.type),De=M(R.internalFormat,Se,Te,R.normalized,R.colorSpace),Ie=R.isVideoTexture!==!0,mt=Re.__version===void 0||we===!0,_e=ge.dataReady,ct=S(R,fe);oe(i.TEXTURE_CUBE_MAP,R);let je;if(R.isDepthTexture){if(De=A(R.format===Rs,R.type),mt)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,fe.width,fe.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,fe.width,fe.height,0,Se,Te,null)}else if(Be){Ie&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,De,fe.width,fe.height);for(let ke=0;ke<6;ke++){je=G[ke].mipmaps;for(let St=0;St<je.length;St++){let An=je[St];R.format!==$i?Se!==null?Ie?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,0,0,An.width,An.height,Se,An.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,De,An.width,An.height,0,An.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,0,0,An.width,An.height,Se,Te,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St,De,An.width,An.height,0,Se,Te,An.data)}}}else{if(je=R.mipmaps,Ie&&mt){je.length>0&&ct++;let ke=xt(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,De,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ke){Ie?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,G[ke].width,G[ke].height,Se,Te,G[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,G[ke].width,G[ke].height,0,Se,Te,G[ke].data);for(let St=0;St<je.length;St++){let _i=je[St].image[ke].image;Ie?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,0,0,_i.width,_i.height,Se,Te,_i.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,De,_i.width,_i.height,0,Se,Te,_i.data)}}else{Ie?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Se,Te,G[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,Se,Te,G[ke]);for(let St=0;St<je.length;St++){let An=je[St];Ie?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,0,0,Se,Te,An.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,St+1,De,Se,Te,An.image[ke])}}}b(R)&&R.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Re.__version=ge.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Pe(F,R,$,we,ge,Re){let Le=r.convert($.format,$.colorSpace),pe=r.convert($.type),me=M($.internalFormat,Le,pe,$.normalized,$.colorSpace),Be=n.get(R),Ke=n.get($);if(Ke.__renderTarget=R,!Be.__hasExternalTextures){let G=Math.max(1,R.width>>Re),fe=Math.max(1,R.height>>Re);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Re,me,G,fe,R.depth,0,Le,pe,null):t.texImage2D(ge,Re,me,G,fe,0,Le,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ce(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ge,Ke.__webglTexture,0,en(R)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,ge,Ke.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(F,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let we=R.depthTexture,ge=we&&we.isDepthTexture?we.type:null,Re=A(R.stencilBuffer,ge),Le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,en(R),Re,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,en(R),Re,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,F)}else{let we=R.textures;for(let ge=0;ge<we.length;ge++){let Re=we[ge],Le=r.convert(Re.format,Re.colorSpace),pe=r.convert(Re.type),me=M(Re.internalFormat,Le,pe,Re.normalized,Re.colorSpace);Ce(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,en(R),me,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,en(R),me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,me,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(F,R,$){let we=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(R.depthTexture);ge.__renderTarget=R;let Re=we?R.depthTexture.image[0]:R.depthTexture.image;(!ge.__webglTexture||Re.width!==R.width||Re.height!==R.height)&&(Re.width=R.width,Re.height=R.height,R.depthTexture.needsUpdate=!0),we?ne(R.depthTexture,0):te(R.depthTexture,0);let Le=ge.__webglTexture,pe=en(R),me=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Be=R.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ss)Ce(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,me,Le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,me,Le,0);else if(R.depthTexture.format===Rs)Ce(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,me,Le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,me,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(F){let R=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let we=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),we){let ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,we.removeEventListener("dispose",ge)};we.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=we}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let we=0;we<6;we++)Ge(R.__webglFramebuffer[we],F,we);else F.texture.mipmaps.length>0?Ge(R.__webglFramebuffer[0],F,0):Ge(R.__webglFramebuffer,F,0);else if($){R.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[we]),R.__webglDepthbuffer[we]===void 0)R.__webglDepthbuffer[we]=i.createRenderbuffer(),qe(R.__webglDepthbuffer[we],F,!1);else{let ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Re)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),qe(R.__webglDepthbuffer,F,!1);else{let ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(F,R,$){let we=n.get(F);R!==void 0&&Pe(we.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&it(F)}function bt(F){let R=F.texture,$=n.get(F),we=n.get(R);F.addEventListener("dispose",C),w(F);let ge=F.textures,Re=F.isWebGLCubeRenderTarget===!0,Le=ge.length>1;if(Le||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=R.version,o.memory.textures++),Re){$.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0){$.__webglFramebuffer[pe]=[];for(let me=0;me<R.mipmaps.length;me++)$.__webglFramebuffer[pe][me]=i.createFramebuffer()}else $.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let pe=0;pe<R.mipmaps.length;pe++)$.__webglFramebuffer[pe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Le)for(let pe=0,me=ge.length;pe<me;pe++){let Be=n.get(ge[pe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ce(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pe=0;pe<ge.length;pe++){let me=ge[pe];$.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[pe]);let Be=r.convert(me.format,me.colorSpace),Ke=r.convert(me.type),G=M(me.internalFormat,Be,Ke,me.normalized,me.colorSpace,F.isXRRenderTarget===!0),fe=en(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,G,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,$.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),qe($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),oe(i.TEXTURE_CUBE_MAP,R);for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)Pe($.__webglFramebuffer[pe][me],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Pe($.__webglFramebuffer[pe],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);b(R)?E(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let pe=0,me=ge.length;pe<me;pe++){let Be=ge[pe],Ke=n.get(Be),G=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(G=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,Ke.__webglTexture),oe(G,Be),Pe($.__webglFramebuffer,F,Be,i.COLOR_ATTACHMENT0+pe,G,0),b(Be)&&E(G)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,we.__webglTexture),oe(pe,R),R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)Pe($.__webglFramebuffer[me],F,R,i.COLOR_ATTACHMENT0,pe,me);else Pe($.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,pe,0);b(R)?E(pe):R.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&it(F)}function W(F){let R=F.textures;for(let $=0,we=R.length;$<we;$++){let ge=R[$];if(b(ge)&&ge.mipmapsAutoUpdate===!0){let Re=D(F),Le=n.get(ge).__webglTexture;t.bindTexture(Re,Le),E(Re),t.unbindTexture()}}}let rn=[];function Et(F){if(F.samples>0){if(Ce(F)===!1){let R=F.textures,$=F.width,we=F.height,ge=i.COLOR_BUFFER_BIT,Re=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(F),pe=R.length>1;if(pe)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Be]);let Ke=n.get(R[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,$,we,0,0,$,we,ge,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+Be),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&rn.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Be]);let Ke=n.get(R[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function en(F){return Math.min(s.maxSamples,F.samples)}function Ce(F){let R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Tt(F){let R=o.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function Xe(F,R){let $=F.colorSpace,we=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==ml&&$!==sr&&(Ht.getTransfer($)===Zt?(we!==$i||ge!==ei)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",$)),R}function xt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=Q,this.getTextureUnits=Z,this.setTextureUnits=j,this.setTexture2D=te,this.setTexture2DArray=V,this.setTexture3D=he,this.setTextureCube=ne,this.rebindTextures=rt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ce,this.dispose=z}function yS(i,e){function t(n,s=sr){let r,o=Ht.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Od)return i.BYTE;if(n===zd)return i.SHORT;if(n===da)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Gd)return i.ALPHA;if(n===Vd)return i.RGB;if(n===$i)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===pa)return i.RED;if(n===ih)return i.RED_INTEGER;if(n===Rr)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===Gl||n===Vl||n===Ql||n===Wl)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===lh||n===ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uh||n===hh||n===fh||n===dh||n===ph||n===Xl||n===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uh||n===hh)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xl)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ah||n===gh||n===xh||n===vh||n===yh||n===_h||n===wh||n===Eh||n===Sh||n===Mh||n===bh||n===Th||n===Dh||n===Ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ah)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_h)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rh||n===Bh||n===Ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rh)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Lh||n===Yl||n===Fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function SS(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Jd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,g,b,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,E)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,g,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===xi&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===xi&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let g=e.get(x),b=g.envMap,E=g.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(r0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,g,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*g,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,g){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xi&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let g=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MS(i,e,t,n){let s={},r={};function o(g,b){let E=b.program;n.uniformBlockBinding(g,E,s[g.id])}function a(g,b){let E=s[g.id];E===void 0&&(p(g),E=l(g),s[g.id]=E,g.addEventListener("dispose",m));let D=b.program;n.updateUBOMapping(g,D);let M=e.render.frame;r[g.id]!==M&&(c(g),r[g.id]=M)}function l(g){let b=i.createBuffer(),E=g.__size,D=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,D),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(g){let b=s[g.id],E=g.uniforms,D=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,A=E.length;M<A;M++){let S=E[M];if(Array.isArray(S))for(let w=0,v=S.length;w<v;w++)u(S[w],M,w,D);else u(S,M,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,b,E,D){if(h(g,b,E,D)===!0){let M=g.__offset,A=g.value;if(Array.isArray(A)){let S=0;for(let w=0;w<A.length;w++){let v=A[w],y=_(v,!0);f(v,g.__data,S),S+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,g.__data)}}function f(g,b,E){typeof g=="number"||typeof g=="boolean"?b[E]=g:g.isMatrix3?(b[E]=g.elements[0],b[E+1]=g.elements[1],b[E+2]=g.elements[2],b[E+3]=0,b[E+4]=g.elements[3],b[E+5]=g.elements[4],b[E+6]=g.elements[5],b[E+7]=0,b[E+8]=g.elements[6],b[E+9]=g.elements[7],b[E+10]=g.elements[8],b[E+11]=0):ArrayBuffer.isView(g)?b.set(g.subarray(0,b.length-E),E):g.toArray(b,E)}function h(g,b,E,D){let M=g.value,A=b+"_"+E;if(Array.isArray(M)){D[A]===void 0&&(D[A]=[]);let S=D[A],w=!1;for(let v=0;v<M.length;v++)d(M[v],S,v)===!0&&(w=!0);return w}return d(M,D,A)}function d(g,b,E){if(b[E]===void 0)return typeof g=="number"||typeof g=="boolean"?b[E]=g:ArrayBuffer.isView(g)?b[E]=g.slice():b[E]=g.clone(),!0;{let D=b[E];if(typeof g=="number"||typeof g=="boolean"){if(D!==g)return b[E]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(D.equals(g)===!1)return D.copy(g),!0}}return!1}function p(g){let b=g.uniforms,E=0,D=16;for(let A=0,S=b.length;A<S;A++){let w=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,y=w.length;v<y;v++){let C=w[v],B=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(b[A])||Array.isArray(C.value),z=E;for(let O=0,q=B.length;O<q;O++){let N=B[O],Q=_(N,L),Z=E%D,j=Z%Q.boundary,ae=Z+j;E+=j,ae!==0&&D-ae<Q.storage&&(E+=D-ae),O===0&&(z=E),E+=Q.storage}let k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((E-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let M=E%D;return M>0&&(E+=D-M),g.__size=E,g.__cache={},this}function _(g,b){let E={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(E.boundary=4,E.storage=4):g.isVector2?(E.boundary=8,E.storage=8):g.isVector3||g.isColor?(E.boundary=16,E.storage=12):g.isVector4?(E.boundary=16,E.storage=16):g.isMatrix3?(E.boundary=16,E.storage=48):g.isMatrix4?(E.boundary=16,E.storage=64):g.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(E.boundary=16,E.storage=g.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",g),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(g){let b=g.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:x}}function TS(){return Bs===null&&(Bs=new xr(bS,16,16,Rr,Ln),Bs.name="DFG_LUT",Bs.minFilter=jn,Bs.magFilter=jn,Bs.wrapS=ws,Bs.wrapT=ws,Bs.generateMipmaps=!1,Bs.needsUpdate=!0),Bs}var H1,G1,V1,Q1,W1,X1,Y1,q1,K1,J1,Z1,j1,$1,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,uy,hy,fy,dy,py,my,Ay,gy,xy,vy,yy,_y,wy,Ey,Sy,My,by,Ty,Dy,Cy,Ry,By,Iy,Py,Ly,Fy,Uy,Ny,Oy,zy,ky,Hy,Gy,Vy,Qy,Wy,Xy,Yy,qy,Ky,Jy,Zy,jy,$y,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,C_,R_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,G_,V_,Q_,W_,X_,Y_,q_,K_,J_,Z_,j_,$_,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,Aw,gw,xw,vw,Bt,Jl,Vh,yw,Rg,_w,ip,Qe,Is,Hh,Ew,Jg,Bg,Cw,Rw,Zg,jg,Bw,Iw,Pw,Wh,Qw,$g,e0,t0,n0,i0,s0,Ig,Pg,Lg,Fg,Ug,sp,rp,op,tp,ma,PE,LE,zg,OE,Gh,QE,XE,qE,JE,jE,tS,lp,cp,cS,dS,pS,mS,AS,qg,ql,np,_S,wS,up,hp,ES,r0,bS,Bs,Xh,ti=gn(()=>{ep();ep();H1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G1=`#ifdef USE_ALPHAHASH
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
#endif`,V1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K1=`#ifdef USE_BATCHING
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
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ey=`#ifdef USE_IRIDESCENCE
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
#endif`,ty=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ty=`#ifdef USE_GRADIENTMAP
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
}`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iy=`#ifdef USE_ANISOTROPY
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
#endif`,Py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Oy=`uniform sampler2D dfgLUT;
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
}`,zy=`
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jy=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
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
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,D_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform float backgroundBlurriness;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,$_=`uniform vec3 diffuse;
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
}`,ew=`#include <common>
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
}`,tw=`uniform vec3 diffuse;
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
}`,nw=`#define LAMBERT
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
}`,iw=`#define LAMBERT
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
}`,sw=`#define MATCAP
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
}`,rw=`#define MATCAP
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
}`,ow=`#define NORMAL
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
}`,aw=`#define NORMAL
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
}`,lw=`#define PHONG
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
}`,cw=`#define PHONG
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
}`,uw=`#define STANDARD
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
}`,hw=`#define STANDARD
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
}`,fw=`#define TOON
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
}`,dw=`#define TOON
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
}`,pw=`uniform float size;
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
}`,mw=`uniform vec3 diffuse;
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
}`,Aw=`#include <common>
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
}`,gw=`uniform vec3 color;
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
}`,xw=`uniform float rotation;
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
}`,vw=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:H1,alphahash_pars_fragment:G1,alphamap_fragment:V1,alphamap_pars_fragment:Q1,alphatest_fragment:W1,alphatest_pars_fragment:X1,aomap_fragment:Y1,aomap_pars_fragment:q1,batching_pars_vertex:K1,batching_vertex:J1,begin_vertex:Z1,beginnormal_vertex:j1,bsdfs:$1,iridescence_fragment:ey,bumpmap_pars_fragment:ty,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:oy,color_pars_fragment:ay,color_pars_vertex:ly,color_vertex:cy,common:uy,defaultnormal_vertex:hy,displacementmap_pars_vertex:fy,displacementmap_vertex:dy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:Ay,colorspace_pars_fragment:gy,envmap_fragment:xy,envmap_common_pars_fragment:vy,envmap_pars_fragment:yy,envmap_pars_vertex:_y,envmap_physical_pars_fragment:Iy,envmap_vertex:wy,fog_vertex:Ey,fog_pars_vertex:Sy,fog_fragment:My,fog_pars_fragment:by,gradientmap_pars_fragment:Ty,lightmap_pars_fragment:Dy,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Ry,lights_pars_begin:By,lights_toon_fragment:Py,lights_toon_pars_fragment:Ly,lights_phong_fragment:Fy,lights_phong_pars_fragment:Uy,lights_physical_fragment:Ny,lights_physical_pars_fragment:Oy,lights_fragment_begin:zy,lights_fragment_maps:ky,lights_fragment_end:Hy,lightprobes_pars_fragment:Gy,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:Wy,logdepthbuf_vertex:Xy,map_fragment:Yy,map_pars_fragment:qy,map_particle_fragment:Ky,map_particle_pars_fragment:Jy,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:jy,morphinstance_vertex:$y,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:A_,project_vertex:g_,dithering_fragment:x_,dithering_pars_fragment:v_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:E_,shadowmap_vertex:S_,shadowmask_pars_fragment:M_,skinbase_vertex:b_,skinning_pars_vertex:T_,skinning_vertex:D_,skinnormal_vertex:C_,specularmap_fragment:R_,specularmap_pars_fragment:B_,tonemapping_fragment:I_,tonemapping_pars_fragment:P_,transmission_fragment:L_,transmission_pars_fragment:F_,uv_pars_fragment:U_,uv_pars_vertex:N_,uv_vertex:O_,worldpos_vertex:z_,background_vert:k_,background_frag:H_,backgroundCube_vert:G_,backgroundCube_frag:V_,cube_vert:Q_,cube_frag:W_,depth_vert:X_,depth_frag:Y_,distance_vert:q_,distance_frag:K_,equirect_vert:J_,equirect_frag:Z_,linedashed_vert:j_,linedashed_frag:$_,meshbasic_vert:ew,meshbasic_frag:tw,meshlambert_vert:nw,meshlambert_frag:iw,meshmatcap_vert:sw,meshmatcap_frag:rw,meshnormal_vert:ow,meshnormal_frag:aw,meshphong_vert:lw,meshphong_frag:cw,meshphysical_vert:uw,meshphysical_frag:hw,meshtoon_vert:fw,meshtoon_frag:dw,points_vert:pw,points_frag:mw,shadow_vert:Aw,shadow_frag:gw,sprite_vert:xw,sprite_frag:vw},Jl=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xi,blending:so});r.uniforms.tEquirect.value=t;let o=new Nt(s,r),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=jn),new ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ua(1,10,null),this._boxMesh=new Nt(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ir||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};yw=256,Rg=256,_w=512,ip=class{constructor(e){this._cubeMapGenerator=new Vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Oh(6/r),16),yw),a=Math.min(2*o,Rg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Qh(o,!1,!1),n.texture.minFilter=jn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ww());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ir||e.mapping===Cr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Oh(s),Rg),_w);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Qe={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Is={basic:{uniforms:ci([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:ci([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:ci([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:ci([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:ci([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new lt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:ci([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:ci([Qe.points,Qe.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:ci([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:ci([Qe.common,Qe.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:ci([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:ci([Qe.sprite,Qe.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:ci([Qe.common,Qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:ci([Qe.lights,Qe.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Is.physical={uniforms:ci([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};Hh={r:0,b:0,g:0},Ew=new ut,Jg=new vt;Jg.set(-1,0,0,0,1,0,0,0,1);Bg=256,Cw=3,Rw=20,Zg=256,jg=16,Bw=3,Iw=new H,Pw=new lt,Wh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Iw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Pw));let m=new ua(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bg,Oh(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Cr?this._setSize(e.image.length===0?Bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qh(e,!1,!1),n=Math.log2(e)-Cw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lw(),this._integrationMaterial=Fw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Bw)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};Qw={[Cd]:"LINEAR_TONE_MAPPING",[Rd]:"REINHARD_TONE_MAPPING",[Bd]:"CINEON_TONE_MAPPING",[Id]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Pd]:"CUSTOM_TONE_MAPPING"};$g=new Ai,e0=new fs(1,1),t0=new bl(1),n0=new vl,i0=new Tu,s0=new Sl,Ig=[],Pg=[],Lg=new Float32Array(16),Fg=new Float32Array(9),Ug=new Float32Array(4);sp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hE(t.type)}},rp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BE(t.type)}},op=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tp=/(\w+)(\])?(\[|\.)?/g;ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);IE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};PE=37297,LE=0;zg=new vt;OE={[Cd]:"Linear",[Rd]:"Reinhard",[Bd]:"Cineon",[Id]:"ACESFilmic",[Ld]:"AgX",[Fd]:"Neutral",[Pd]:"Custom"};Gh=new H;QE=/^[ \t]*#include +<([\w\d./]+)>/gm;XE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;qE={[io]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};JE={[Cr]:"ENVMAP_MODE_REFRACTION"};jE={[ju]:"ENVMAP_BLENDING_MULTIPLY",[ng]:"ENVMAP_BLENDING_MIX",[ig]:"ENVMAP_BLENDING_ADD"};tS=0,lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cp(e),t.set(e,n)),n}},cp=class{constructor(e){this.id=tS++,this.code=e,this.usedTimes=0}};cS=0;dS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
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
}`,mS=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],AS=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],qg=new ut,ql=new H,np=new H;_S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wS=`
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

}`,up=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:_S,fragmentShader:wS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends Ms{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new up,x={},g=t.getContextAttributes(),b=null,E=null,D=[],M=[],A=new ve,S=null,w=null,v=new mi;v.viewport=new Rt;let y=new mi;y.viewport=new Rt;let C=[v,y],B=new Zu,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=D[Y];return te===void 0&&(te=new na,D[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=D[Y];return te===void 0&&(te=new na,D[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=D[Y];return te===void 0&&(te=new na,D[Y]=te),te.getHandSpace()};function k(Y){let te=M.indexOf(Y.inputSource);if(te===-1)return;let V=D[te];V!==void 0&&(V.update(Y.inputSource,Y.frame,c||o),V.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<D.length;Y++){let te=M[Y];te!==null&&(M[Y]=null,D[Y].disconnect(te))}L=null,z=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(b),d=null,h=null,f=null,s=null,E=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),w!==null){let Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,he=null,ne=null;g.depth&&(ne=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=g.stencil?Rs:Ss,he=g.stencil?oo:ms);let J={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(J),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new hn(h.textureWidth,h.textureHeight,{format:$i,type:ei,depthTexture:new fs(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new hn(d.framebufferWidth,d.framebufferHeight,{format:$i,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Y){for(let te=0;te<Y.removed.length;te++){let V=Y.removed[te],he=M.indexOf(V);he>=0&&(M[he]=null,D[he].disconnect(V))}for(let te=0;te<Y.added.length;te++){let V=Y.added[te],he=M.indexOf(V);if(he===-1){for(let J=0;J<D.length;J++)if(J>=M.length){M.push(V),he=J;break}else if(M[J]===null){M[J]=V,he=J;break}if(he===-1)break}let ne=D[he];ne&&ne.connect(V)}}function N(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,V=Y.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(V=m.depthFar)),B.near=y.near=v.near=te,B.far=y.far=v.far=V,(L!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,z=B.far),B.layers.mask=Y.layers.mask|6,v.layers.mask=B.layers.mask&-5,y.layers.mask=B.layers.mask&-3;let he=Y.parent,ne=B.cameras;N(B,he);for(let J=0;J<ne.length;J++)N(ne[J],he);B.projectionMatrix.copy(v.projectionMatrix),B.projectionMatrixInverse.copy(v.projectionMatrixInverse),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,B,he)};function Q(Y,te,V){V===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(V.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Su*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Y){return x[Y]};let Z=null;function j(Y,te){if(u=te.getViewerPose(c||o),p=te,u!==null){let V=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let he=!1;V.length!==B.cameras.length&&(B.cameras.length=0,he=!0);for(let xe=0;xe<V.length;xe++){let oe=V[xe],Ue=null;if(d!==null)Ue=d.getViewport(oe);else{let ye=f.getViewSubImage(h,oe);Ue=ye.viewport,xe===0&&(e.setRenderTargetTextures(E,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(E))}let ue=C[xe];ue===void 0&&(ue=new mi,ue.layers.enable(xe),ue.viewport=new Rt,C[xe]=ue),ue.matrix.fromArray(oe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(oe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),xe===0&&(B.matrix.copy(ue.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),he===!0&&B.cameras.push(ue)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let xe=f.getDepthInformation(V[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let xe=0;xe<V.length;xe++){let oe=V[xe].camera;if(oe){let Ue=x[oe];Ue||(Ue=new Tl,x[oe]=Ue);let ue=f.getCameraImage(oe);Ue.sourceTexture=ue}}}}for(let V=0;V<D.length;V++){let he=M[V],ne=D[V];he!==null&&ne!==void 0&&ne.update(he,te,c||o)}Z&&Z(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let ae=new Kg;ae.setAnimationLoop(j),this.setAnimationLoop=function(Y){Z=Y},this.dispose=function(){}}},ES=new ut,r0=new vt;r0.set(-1,0,0,0,1,0,0,0,1);bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bs=null;Xh=class{constructor(e={}){let{canvas:t=pg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([rh,sh,ih]),x=new Set([ei,ms,da,oo,th,nh]),g=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,M=null,A=[],S=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,y=!1,C=null,B=null,L=null,z=null;this._outputColorSpace=pi;let k=0,O=0,q=null,N=-1,Q=null,Z=new Rt,j=new Rt,ae=null,Y=new lt(0),te=0,V=t.width,he=t.height,ne=1,J=null,le=null,xe=new Rt(0,0,V,he),oe=new Rt(0,0,V,he),Ue=!1,ue=new yr,ye=new Cu,Ee=!1,Ye=!1,Pe=new ut,qe=new H,Ge=new Rt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function bt(){return q===null?ne:1}let W=n;function rn(I,X){return t.getContext(I,X)}let Et,en,Ce,Tt,Xe,xt,F,R,$,we,ge,Re,Le,pe,me,Be,Ke,G,fe,Se,Te,De,Ie;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ke,!1),W===null){let X="webgl2";if(W=rn(X,I),W===null)throw rn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(I){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),At("WebGLRenderer: "+I.message),I}function mt(){Et=new Ow(W),Et.init(),Te=new yS(W,Et),en=new Tw(W,Et,e,Te),Ce=new xS(W,Et),en.reversedDepthBuffer&&h&&Ce.buffers.depth.setReversed(!0),B=W.createFramebuffer(),L=W.createFramebuffer(),z=W.createFramebuffer(),Tt=new Hw(W),Xe=new sS,xt=new vS(W,Et,Ce,Xe,en,Te,Tt),F=new Nw(v),R=new k1(W),De=new Mw(W,R),$=new zw(W,R,Tt,De),we=new Vw(W,$,R,De,Tt),G=new Gw(W,en,xt),me=new Dw(Xe),ge=new iS(v,F,Et,en,De,me),Re=new SS(v,Xe),Le=new oS,pe=new fS(Et),Ke=new Sw(v,F,Ce,we,p,l),Be=new gS(v,we,en),Ie=new MS(W,Tt,en,Ce),fe=new bw(W,Et,Tt),Se=new kw(W,Et,Tt),Tt.programs=ge.programs,v.capabilities=en,v.extensions=Et,v.properties=Xe,v.renderLists=Le,v.shadowMap=Be,v.state=Ce,v.info=Tt}_!==ei&&(w=new Ww(_,t.width,t.height,a,s,r));let _e=new hp(v,W);this.xr=_e,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=Et.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Et.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(I){I===void 0||I===ne||(ne=I,this.setSize(V,he,!1))},this.getSize=function(I){return I.set(V,he)},this.setSize=function(I,X,ce=!0){if(_e.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=I,he=X,t.width=Math.floor(I*ne),t.height=Math.floor(X*ne),ce===!0&&(t.style.width=I+"px",t.style.height=X+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(V*ne,he*ne).floor()},this.setDrawingBufferSize=function(I,X,ce){V=I,he=X,ne=ce,t.width=Math.floor(I*ce),t.height=Math.floor(X*ce),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(_===ei){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Z)},this.getViewport=function(I){return I.copy(xe)},this.setViewport=function(I,X,ce,ie){I.isVector4?xe.set(I.x,I.y,I.z,I.w):xe.set(I,X,ce,ie),Ce.viewport(Z.copy(xe).multiplyScalar(bt()).round())},this.getScissor=function(I){return I.copy(oe)},this.setScissor=function(I,X,ce,ie){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,X,ce,ie),Ce.scissor(j.copy(oe).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(I){Ce.setScissorTest(Ue=I)},this.setOpaqueSort=function(I){J=I},this.setTransparentSort=function(I){le=I},this.getClearColor=function(I){return I.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,ce=!0){let ie=0;if(I){let se=!1;if(q!==null){let Ne=q.texture.format;se=m.has(Ne)}if(se){let Ne=q.texture.type,Ze=x.has(Ne),Oe=Ke.getClearColor(),He=Ke.getClearAlpha(),tt=Oe.r,ot=Oe.g,Dt=Oe.b;Ze?(g[0]=tt,g[1]=ot,g[2]=Dt,g[3]=He,W.clearBufferuiv(W.COLOR,0,g)):(b[0]=tt,b[1]=ot,b[2]=Dt,b[3]=He,W.clearBufferiv(W.COLOR,0,b))}else ie|=W.COLOR_BUFFER_BIT}X&&(ie|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ie|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&W.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),w!==null&&w.dispose(),Ke.dispose(),Le.dispose(),pe.dispose(),xt.dispose(),Xe.dispose(),F.dispose(),we.dispose(),$.dispose(),De.dispose(),Ie.dispose(),ge.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ws),_e.removeEventListener("sessionend",Mn),is.stop()};function ct(I){I.preventDefault(),xl("WebGLRenderer: Context Lost."),y=!0}function je(){xl("WebGLRenderer: Context Restored."),y=!1;let I=Tt.autoReset,X=Be.enabled,ce=Be.autoUpdate,ie=Be.needsUpdate,se=Be.type;mt(),Tt.autoReset=I,Be.enabled=X,Be.autoUpdate=ce,Be.needsUpdate=ie,Be.type=se}function ke(I){At("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function St(I){let X=I.target;X.removeEventListener("dispose",St),An(X)}function An(I){_i(I),Xe.remove(I)}function _i(I){let X=Xe.get(I).programs;X!==void 0&&(X.forEach(function(ce){ge.releaseProgram(ce)}),(I.isShaderMaterial||I.isNodeMaterial)&&ge.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,ce,ie,se,Ne){X===null&&(X=it);let Ze=se.isMesh&&se.matrixWorld.determinantAffine()<0,Oe=Dc(I,X,ce,ie,se);Ce.setMaterial(ie,Ze);let He=ce.index,tt=1;if(ie.wireframe===!0){if(He=$.getWireframeAttribute(ce),He===void 0)return;tt=2}let ot=ce.drawRange,Dt=ce.attributes.position,et=ot.start*tt,ft=(ot.start+ot.count)*tt;Ne!==null&&(et=Math.max(et,Ne.start*tt),ft=Math.min(ft,(Ne.start+Ne.count)*tt)),He!==null?(et=Math.max(et,0),ft=Math.min(ft,He.count)):Dt!=null&&(et=Math.max(et,0),ft=Math.min(ft,Dt.count));let on=ft-et;if(on<0||on===1/0)return;De.setup(se,ie,Oe,ce,He);let tn,Qt=fe;if(He!==null&&(tn=R.get(He),Qt=Se,Qt.setIndex(tn)),se.isMesh)ie.wireframe===!0?(Ce.setLineWidth(ie.wireframeLinewidth*bt()),Qt.setMode(W.LINES)):Qt.setMode(W.TRIANGLES);else if(se.isLine){let bn=ie.linewidth;bn===void 0&&(bn=1),Ce.setLineWidth(bn*bt()),se.isLineSegments?Qt.setMode(W.LINES):se.isLineLoop?Qt.setMode(W.LINE_LOOP):Qt.setMode(W.LINE_STRIP)}else se.isPoints?Qt.setMode(W.POINTS):se.isSprite&&Qt.setMode(W.TRIANGLES);if(se.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Qt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let bn=se._multiDrawStarts,$e=se._multiDrawCounts,Rn=se._multiDrawCount,Ct=He?R.get(He).bytesPerElement:1,Tn=Xe.get(ie).currentProgram.getUniforms();for(let zn=0;zn<Rn;zn++)Tn.setValue(W,"_gl_DrawID",zn),Qt.render(bn[zn]/Ct,$e[zn])}else if(se.isInstancedMesh)Qt.renderInstances(et,on,se.count);else if(ce.isInstancedBufferGeometry){let bn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,$e=Math.min(ce.instanceCount,bn);Qt.renderInstances(et,on,$e)}else Qt.render(et,on)};function Qa(I,X,ce,ie){C!==null&&I.isNodeMaterial&&C.setObject(ie,I),Ee===!0&&me.setState(I,ce,!1),I.transparent===!0&&I.side===Pn&&I.forceSinglePass===!1?(I.side=xi,I.needsUpdate=!0,Xs(I,X,ie),I.side=Tr,I.needsUpdate=!0,Xs(I,X,ie),I.side=Pn):Xs(I,X,ie)}this.compile=function(I,X,ce=null){ce===null&&(ce=I),C!==null&&C.renderStart(I,X,ce),M=pe.get(ce),M.init(X),S.push(M),ce.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(M.pushLight(se),se.castShadow&&M.pushShadow(se))}),I!==ce&&I.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(M.pushLight(se),se.castShadow&&M.pushShadow(se))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),Ye=this.localClippingEnabled,Ee=me.init(this.clippingPlanes,Ye),Ee===!0&&me.setGlobalState(this.clippingPlanes,X),C!==null&&Be.render(M.state.shadowsArray,ce,X);let ie=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Ze=0;Ze<Ne.length;Ze++){let Oe=Ne[Ze];Qa(Oe,ce,X,se),ie.add(Oe)}else Qa(Ne,ce,X,se),ie.add(Ne)}),M=S.pop(),C!==null&&C.renderEnd(),ie},this.compileAsync=function(I,X,ce=null){let ie=this.compile(I,X,ce);return new Promise(se=>{function Ne(){if(ie.forEach(function(Ze){let He=Xe.get(Ze).currentProgram;(He===void 0||He.isReady())&&ie.delete(Ze)}),ie.size===0){se(I);return}setTimeout(Ne,10)}Et.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Eo=null;function Tc(I){Eo&&Eo(I)}function Ws(){is.stop()}function Mn(){is.start()}let is=new Kg;is.setAnimationLoop(Tc),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(I){Eo=I,_e.setAnimationLoop(I),I===null?is.stop():is.start()},_e.addEventListener("sessionstart",Ws),_e.addEventListener("sessionend",Mn),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;C!==null&&C.renderStart(I,X);let ce=_e.enabled===!0&&_e.isPresenting===!0,ie=w!==null&&(q===null||ce)&&w.begin(v,q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(X),X=_e.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,X,q),M=pe.get(I,S.length),M.init(X),M.state.textureUnits=xt.getTextureUnits(),S.push(M),Pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ye.setFromArrayCamera(X):ue.setFromProjectionMatrix(Pe,Yi,X.reversedDepth),Ye=this.localClippingEnabled,Ee=me.init(this.clippingPlanes,Ye),D=Le.get(I,A.length),D.init(),A.push(D),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ze=v.xr.getDepthSensingMesh();Ze!==null&&So(Ze,X,-1/0,v.sortObjects)}So(I,X,0,v.sortObjects),D.finish(),C!==null&&C.updateLights(M.state.lightsArray),v.sortObjects===!0&&D.sort(J,le),rt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,rt&&Ke.addToRenderList(D,I),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&me.beginShadows();let se=M.state.shadowsArray;if(Be.render(se,I,X),Ee===!0&&me.endShadows(),(ie&&w.hasRenderPass())===!1){let Ze=D.opaque,Oe=D.transmissive;if(M.setupLights(),X.isArrayCamera){let He=X.cameras;if(Oe.length>0)for(let tt=0,ot=He.length;tt<ot;tt++){let Dt=He[tt];Xa(Ze,Oe,I,Dt)}rt&&Ke.render(I);for(let tt=0,ot=He.length;tt<ot;tt++){let Dt=He[tt];Wa(D,I,Dt,Dt.viewport)}}else Oe.length>0&&Xa(Ze,Oe,I,X),rt&&Ke.render(I),Wa(D,I,X)}q!==null&&O===0&&(xt.updateMultisampleRenderTarget(q),xt.updateRenderTargetMipmap(q)),ie&&w.end(v),I.isScene===!0&&I.onAfterRender(v,I,X),De.resetDefaultState(),N=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],xt.setTextureUnits(M.state.textureUnits),Ee===!0&&me.setGlobalState(v.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?D=A[A.length-1]:D=null,C!==null&&C.renderEnd()};function So(I,X,ce,ie){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Ze=X.isArrayCamera?ye:ue;if(!I.frustumCulled||I.intersectsFrustum(Ze)){ie&&Ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Pe);let Oe=we.update(I),He=I.material;He.visible&&D.push(I,Oe,He,ce,Ge.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let Ze=X.isArrayCamera?ye:ue;if(!I.frustumCulled||I.intersectsFrustum(Ze)){let Oe=we.update(I),He=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ge.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ge.copy(Oe.boundingSphere.center)),Ge.applyMatrix4(I.matrixWorld).applyMatrix4(Pe)),Array.isArray(He)){let tt=Oe.groups;for(let ot=0,Dt=tt.length;ot<Dt;ot++){let et=tt[ot],ft=He[et.materialIndex];ft&&ft.visible&&D.push(I,Oe,ft,ce,Ge.z,et,X)}}else He.visible&&D.push(I,Oe,He,ce,Ge.z,null,X)}}}let Ne=I.children;for(let Ze=0,Oe=Ne.length;Ze<Oe;Ze++)So(Ne[Ze],X,ce,ie)}function Wa(I,X,ce,ie){let{opaque:se,transmissive:Ne,transparent:Ze}=I;M.setupLightsView(ce),Ee===!0&&me.setGlobalState(v.clippingPlanes,ce),ie&&Ce.viewport(Z.copy(ie)),se.length>0&&Mo(se,X,ce),Ne.length>0&&Mo(Ne,X,ce),Ze.length>0&&Mo(Ze,X,ce),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Xa(I,X,ce,ie){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let et=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new hn(1,1,{generateMipmaps:!0,type:et?Ln:ei,minFilter:ji,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let Ne=M.state.transmissionRenderTarget[ie.id],Ze=ie.viewport||Z;Ne.setSize(Ze.z*v.transmissionResolutionScale,Ze.w*v.transmissionResolutionScale);let Oe=v.getRenderTarget(),He=v.getActiveCubeFace(),tt=v.getActiveMipmapLevel();v.setRenderTarget(Ne),v.getClearColor(Y),te=v.getClearAlpha(),te<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Ke.render(ce);let ot=v.toneMapping;v.toneMapping=Cs;let Dt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),Ee===!0&&me.setGlobalState(v.clippingPlanes,ie),Mo(I,ce,ie),xt.updateMultisampleRenderTarget(Ne),xt.updateRenderTargetMipmap(Ne),Et.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ft=0,on=X.length;ft<on;ft++){let tn=X[ft],{object:Qt,geometry:bn,material:$e,group:Rn}=tn;if($e.side===Pn&&Qt.layers.test(ie.layers)){let Ct=$e.side;$e.side=xi,$e.needsUpdate=!0,bo(Qt,ce,ie,bn,$e,Rn),$e.side=Ct,$e.needsUpdate=!0,et=!0}}et===!0&&(xt.updateMultisampleRenderTarget(Ne),xt.updateRenderTargetMipmap(Ne))}v.setRenderTarget(Oe,He,tt),v.setClearColor(Y,te),Dt!==void 0&&(ie.viewport=Dt),v.toneMapping=ot}function Mo(I,X,ce){let ie=X.isScene===!0?X.overrideMaterial:null;for(let se=0,Ne=I.length;se<Ne;se++){let Ze=I[se],{object:Oe,geometry:He,group:tt}=Ze,ot=Ze.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),Oe.layers.test(ce.layers)&&bo(Oe,X,ce,He,ot,tt)}}function bo(I,X,ce,ie,se,Ne){C!==null&&se.isNodeMaterial&&C.setObject(I,se),I.onBeforeRender(v,X,ce,ie,se,Ne),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(v,X,ce,ie,I,Ne),se.transparent===!0&&se.side===Pn&&se.forceSinglePass===!1?(se.side=xi,se.needsUpdate=!0,v.renderBufferDirect(ce,X,ie,se,I,Ne),se.side=Tr,se.needsUpdate=!0,v.renderBufferDirect(ce,X,ie,se,I,Ne),se.side=Pn):v.renderBufferDirect(ce,X,ie,se,I,Ne),I.onAfterRender(v,X,ce,ie,se,Ne)}function To(I){let X=0;for(let ce of I)ce.texture!==null&&X++;return X}function Xs(I,X,ce){X.isScene!==!0&&(X=it);let ie=Xe.get(I),se=M.state.lights,Ne=M.state.shadowsArray,Ze=se.state.version,Oe=ge.getParameters(I,se.state,Ne,X,ce,M.state.lightProbeGridArray),He=ge.getProgramCacheKey(Oe),tt=ie.programs;ie.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,ie.fog=X.fog;let ot=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ie.envMap=F.get(I.envMap||ie.environment,ot),ie.envMapRotation=ie.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,tt===void 0&&(I.addEventListener("dispose",St),tt=new Map,ie.programs=tt,ie.programVariants=new Map);let Dt=tt.get(He);if(Dt!==void 0){if(ie.currentProgram===Dt&&ie.lightsStateVersion===Ze)return Ya(I,Oe),Dt}else Oe.uniforms=ge.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ce,Oe),I.onBeforeCompile(Oe,v),Dt=ge.acquireProgram(Oe,He),tt.set(He,Dt),ie.uniforms=Oe.uniforms;let et=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(et.clippingPlanes=me.uniform),Ya(I,Oe),ie.needsLights=Ka(I),ie.lightsStateVersion=Ze,ie.needsLights&&(et.ambientLightColor.value=se.state.ambient,et.sunLights.value=se.state.sun,et.sunLightShadows.value=se.state.sunShadow,et.directionalLights.value=se.state.directional,et.directionalLightShadows.value=se.state.directionalShadow,et.spotLights.value=se.state.spot,et.spotLightShadows.value=se.state.spotShadow,et.rectAreaLights.value=se.state.rectArea,et.ltc_1.value=se.state.rectAreaLTC1,et.ltc_2.value=se.state.rectAreaLTC2,et.pointLights.value=se.state.point,et.pointLightShadows.value=se.state.pointShadow,et.hemisphereLights.value=se.state.hemi,et.sunShadowMatrix.value=se.state.sunShadowMatrix,et.sunShadowCascade.value=se.state.sunShadowCascade,et.directionalShadowMatrix.value=se.state.directionalShadowMatrix,et.spotLightMatrix.value=se.state.spotLightMatrix,et.spotLightMap.value=se.state.spotLightMap,et.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=To(M.state.lightProbeGridArray),ie.currentProgram=Dt,ie.uniformsList=null,Dt}function Gr(I,X,ce,ie,se){let Ne=Xe.get(I),Ze=Ne.currentProgram.id+","+ie+","+se,Oe=Ne.programVariants.get(Ze);return Oe===void 0?(Oe=Xs(I,X,ce),Ne.programVariants.set(Ze,Oe)):(Ne.currentProgram=Oe,Ne.uniformsList=null,Ne.outputColorSpace=ie,Ne.toneMapping=se),Oe}function ur(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=ma.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Ya(I,X){let ce=Xe.get(I);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function Dc(I,X,ce,ie,se){X.isScene!==!0&&(X=it),xt.resetTextureUnits();let Ne=X.fog,Ze=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?X.environment:null,Oe=q===null?v.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ht.workingColorSpace,He=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,tt=F.get(ie.envMap||Ze,He),ot=ie.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Dt=!!ce.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),et=!!ce.morphAttributes.position,ft=!!ce.morphAttributes.normal,on=!!ce.morphAttributes.color,tn=Cs;ie.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(tn=v.toneMapping);let Qt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,bn=Qt!==void 0?Qt.length:0,$e=Xe.get(ie),Rn=M.state.lights;if(Ee===!0&&(Ye===!0||I!==Q)){let Yt=I===Q&&ie.id===N;me.setState(ie,I,Yt)}let Ct=!1,Tn=!1;ie.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Rn.state.version||se.isBatchedMesh&&$e.batching===!1||!se.isBatchedMesh&&$e.batching===!0||se.isBatchedMesh&&$e.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&$e.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&$e.instancing===!1||!se.isInstancedMesh&&$e.instancing===!0||se.isSkinnedMesh&&$e.skinning===!1||!se.isSkinnedMesh&&$e.skinning===!0||se.isInstancedMesh&&$e.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&$e.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&$e.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&$e.instancingMorph===!1&&se.morphTexture!==null||$e.envMap!==tt||ie.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==me.numPlanes||$e.numIntersection!==me.numIntersection)||$e.vertexAlphas!==ot||$e.vertexTangents!==Dt||$e.morphTargets!==et||$e.morphNormals!==ft||$e.morphColors!==on||$e.morphTargetsCount!==bn||$e.numLightProbeGrids!==To(M.state.lightProbeGridArray)?Ct=!0:($e.outputColorSpace!==Oe||$e.toneMapping!==tn)&&(Tn=!0):(Ct=!0,$e.__version=ie.version);let zn=$e.currentProgram;(Ct===!0||Tn===!0)&&(zn=Tn===!0?Gr(ie,X,se,Oe,tn):Xs(ie,X,se),C&&ie.isNodeMaterial&&C.onUpdateProgram(ie,zn,$e));let Vr=!1,Ci=!1,hi=!1,Lt=zn.getUniforms(),Dn=$e.uniforms;if(Ce.useProgram(zn.program)&&(Vr=!0,Ci=!0,hi=!0),ie.id!==N&&(N=ie.id,Ci=!0),Vr||Q!==I){Ce.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Lt.setValue(W,"projectionMatrix",I.projectionMatrix),Lt.setValue(W,"viewMatrix",I.matrixWorldInverse);let T=Lt.map.cameraPosition;T!==void 0&&T.setValue(W,qe.setFromMatrixPosition(I.matrixWorld)),en.logarithmicDepthBuffer&&Lt.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Lt.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),Q!==I&&(Q=I,Ci=!0,hi=!0)}if($e.needsLights&&(Rn.state.sunShadowMap.length>0&&Lt.setValue(W,"sunShadowMap",Rn.state.sunShadowMap,xt),Rn.state.directionalShadowMap.length>0&&Lt.setValue(W,"directionalShadowMap",Rn.state.directionalShadowMap,xt),Rn.state.spotShadowMap.length>0&&Lt.setValue(W,"spotShadowMap",Rn.state.spotShadowMap,xt),Rn.state.pointShadowMap.length>0&&Lt.setValue(W,"pointShadowMap",Rn.state.pointShadowMap,xt)),se.isSkinnedMesh){Lt.setOptional(W,se,"bindMatrix"),Lt.setOptional(W,se,"bindMatrixInverse");let Yt=se.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Lt.setValue(W,"boneTexture",Yt.boneTexture,xt))}se.isBatchedMesh&&(Lt.setOptional(W,se,"batchingTexture"),Lt.setValue(W,"batchingTexture",se._matricesTexture,xt),Lt.setOptional(W,se,"batchingIdTexture"),Lt.setValue(W,"batchingIdTexture",se._indirectTexture,xt),Lt.setOptional(W,se,"batchingColorTexture"),se._colorsTexture!==null&&Lt.setValue(W,"batchingColorTexture",se._colorsTexture,xt));let Ri=ce.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&G.update(se,ce,zn),(Ci||$e.receiveShadow!==se.receiveShadow)&&($e.receiveShadow=se.receiveShadow,Lt.setValue(W,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&X.environment!==null&&(Dn.envMapIntensity.value=X.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=TS()),Ci){if(Lt.setValue(W,"toneMappingExposure",v.toneMappingExposure),$e.needsLights&&qa(Dn,hi),Ne&&ie.fog===!0&&Re.refreshFogUniforms(Dn,Ne),Re.refreshMaterialUniforms(Dn,ie,ne,he,M.state.transmissionRenderTarget[I.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Yt=E,T=0;for(let pt of M.state.lightProbeGridArray)pt.texture!==null&&(Yt.textures[T]=pt.texture,Yt.min[T]=pt.boundingBox.min,Yt.max[T]=pt.boundingBox.max,Yt.resolution[T]=pt.resolution,Yt.intensity[T]=pt.intensity,T++);for(let pt in Yt)Yt[pt].length=T;Dn.probesSH.value=Yt.textures,Dn.probesMin.value=Yt.min,Dn.probesMax.value=Yt.max,Dn.probesResolution.value=Yt.resolution,Dn.probesIntensity.value=Yt.intensity}ma.upload(W,ur($e),Dn,xt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ma.upload(W,ur($e),Dn,xt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Lt.setValue(W,"center",se.center),Lt.setValue(W,"modelViewMatrix",se.modelViewMatrix),Lt.setValue(W,"normalMatrix",se.normalMatrix),Lt.setValue(W,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let Yt=ie.uniformsGroups;for(let T=0,pt=Yt.length;T<pt;T++){let wi=Yt[T];Ie.update(wi,zn),Ie.bind(wi,zn)}}return zn}function qa(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Ka(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,X,ce){let ie=Xe.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Xe.get(I.texture).__webglTexture=X,Xe.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ce,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let ce=Xe.get(I);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,ce=0){q=I,k=X,O=ce;let ie=null,se=!1,Ne=!1;if(I){let Oe=Xe.get(I);if(Oe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(W.FRAMEBUFFER,Oe.__webglFramebuffer),Z.copy(I.viewport),j.copy(I.scissor),ae=I.scissorTest,Ce.viewport(Z),Ce.scissor(j),Ce.setScissorTest(ae),N=-1;return}else if(Oe.__webglFramebuffer===void 0)xt.setupRenderTarget(I);else if(Oe.__hasExternalTextures)xt.rebindTextures(I,Xe.get(I.texture).__webglTexture,Xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ot=I.depthTexture;if(Oe.__boundDepthTexture!==ot){if(ot!==null&&Xe.has(ot)&&(I.width!==ot.image.width||I.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(I)}}let He=I.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);let tt=Xe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?ie=tt[X][ce]:ie=tt[X],se=!0):I.samples>0&&xt.useMultisampledRTT(I)===!1?ie=Xe.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?ie=tt[ce]:ie=tt,Z.copy(I.viewport),j.copy(I.scissor),ae=I.scissorTest}else Z.copy(xe).multiplyScalar(ne).round(),j.copy(oe).multiplyScalar(ne).round(),ae=Ue;if(ce!==0&&(ie=B),Ce.bindFramebuffer(W.FRAMEBUFFER,ie)&&Ce.drawBuffers(I,ie),Ce.viewport(Z),Ce.scissor(j),Ce.setScissorTest(ae),se){let Oe=Xe.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Oe.__webglTexture,ce)}else if(Ne){let Oe=X;for(let He=0;He<I.textures.length;He++){let tt=Xe.get(I.textures[He]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+He,tt.__webglTexture,ce,Oe)}}else if(I!==null&&ce!==0){let Oe=Xe.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oe.__webglTexture,ce)}N=-1};function Cc(I){let X=Xe.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=en.textureFormatReadable(I.format),X.__typeReadable=en.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,ce,ie,se,Ne,Ze,Oe=0){if(!(I&&I.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ze!==void 0&&(He=He[Ze]),Array.isArray(He)&&(He=He[0]),He){let tt=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,He);try{let ot=I.textures[Oe],Dt=ot.format,et=ot.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Oe);let ft=Cc(ot);if(ft.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-ie&&ce>=0&&ce<=I.height-se&&W.readPixels(X,ce,ie,se,Te.convert(Dt),Te.convert(et),Ne)}finally{Ce.bindFramebuffer(W.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(I,X,ce,ie,se,Ne,Ze,Oe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ze!==void 0&&(He=He[Ze]),Array.isArray(He)&&(He=He[0]),He)if(X>=0&&X<=I.width-ie&&ce>=0&&ce<=I.height-se){let tt=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,He);let ot=I.textures[Oe],Dt=ot.format,et=ot.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Oe);let ft=Cc(ot);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,on),W.bufferData(W.PIXEL_PACK_BUFFER,Ne.byteLength,W.STREAM_READ),W.readPixels(X,ce,ie,se,Te.convert(Dt),Te.convert(et),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(W.READ_FRAMEBUFFER,tt);let tn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ag(W,tn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,on),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ne),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(on),W.deleteSync(tn),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,ce=0){let ie=Math.pow(2,-ce),se=Math.floor(I.image.width*ie),Ne=Math.floor(I.image.height*ie),Ze=X!==null?X.x:0,Oe=X!==null?X.y:0;xt.setTexture2D(I,0),Ce.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ce,0,0,Ze,Oe,se,Ne),Ce.unbindTexture()},this.copyTextureToTexture=function(I,X,ce=null,ie=null,se=0,Ne=0){let Ze,Oe,He,tt,ot,Dt,et,ft,on,tn=I.isCompressedTexture?I.mipmaps[Ne]:I.image;if(ce!==null)Ze=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,He=ce.isBox3?ce.max.z-ce.min.z:1,tt=ce.min.x,ot=ce.min.y,Dt=ce.isBox3?ce.min.z:0;else{let Lt=Math.pow(2,-se);Ze=Math.floor(I.width*Lt),Oe=Math.floor(I.height*Lt),I.isDataArrayTexture?He=tn.depth:I.isData3DTexture?He=Math.floor(tn.depth*Lt):He=1,tt=0,ot=0,Dt=0}ie!==null?(et=ie.x,ft=ie.y,on=ie.z):(et=0,ft=0,on=0);let Qt=Te.convert(X.format),bn=Te.convert(X.type),$e;X.isData3DTexture?(xt.setTexture3D(X,0),$e=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(xt.setTexture2DArray(X,0),$e=W.TEXTURE_2D_ARRAY):(xt.setTexture2D(X,0),$e=W.TEXTURE_2D),Ce.activeTexture(W.TEXTURE0),Ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),Ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ce.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Rn=Ce.getParameter(W.UNPACK_ROW_LENGTH),Ct=Ce.getParameter(W.UNPACK_IMAGE_HEIGHT),Tn=Ce.getParameter(W.UNPACK_SKIP_PIXELS),zn=Ce.getParameter(W.UNPACK_SKIP_ROWS),Vr=Ce.getParameter(W.UNPACK_SKIP_IMAGES);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,tn.width),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,tn.height),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,tt),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,ot),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,Dt);let Ci=I.isDataArrayTexture||I.isData3DTexture,hi=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Lt=Xe.get(I),Dn=Xe.get(X),Ri=Xe.get(Lt.__renderTarget),Yt=Xe.get(Dn.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let T=0;T<He;T++)Ci&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.get(I).__webglTexture,se,Dt+T),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.get(X).__webglTexture,Ne,on+T)),W.blitFramebuffer(tt,ot,tt+Ze,ot+Oe,et,ft,et+Ze,ft+Oe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||Xe.has(I)){let Lt=Xe.get(I),Dn=Xe.get(X);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,L),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,z);for(let Ri=0;Ri<He;Ri++)Ci?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Lt.__webglTexture,se,Dt+Ri):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Lt.__webglTexture,se),hi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dn.__webglTexture,Ne,on+Ri):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dn.__webglTexture,Ne),se!==0?W.blitFramebuffer(tt,ot,tt+Ze,ot+Oe,et,ft,et+Ze,ft+Oe,W.COLOR_BUFFER_BIT,W.NEAREST):hi?W.copyTexSubImage3D($e,Ne,et,ft,on+Ri,tt,ot,Ze,Oe):W.copyTexSubImage2D($e,Ne,et,ft,tt,ot,Ze,Oe);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else hi?I.isDataTexture||I.isData3DTexture?W.texSubImage3D($e,Ne,et,ft,on,Ze,Oe,He,Qt,bn,tn.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D($e,Ne,et,ft,on,tn.width,tn.height,He,Qt,tn.data):W.texSubImage3D($e,Ne,et,ft,on,Ze,Oe,He,Qt,bn,tn):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ne,et,ft,Ze,Oe,Qt,bn,tn.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ne,et,ft,tn.width,tn.height,Qt,tn.data):W.texSubImage2D(W.TEXTURE_2D,Ne,et,ft,Ze,Oe,Qt,bn,tn);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,Rn),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ct),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,Tn),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,zn),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,Vr),Ne===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap($e),Ce.unbindTexture()},this.initRenderTarget=function(I){Xe.get(I).__webglFramebuffer===void 0&&xt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?xt.setTextureCube(I,0):I.isData3DTexture?xt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?xt.setTexture2DArray(I,0):xt.setTexture2D(I,0),Ce.unbindTexture()},this.resetState=function(){k=0,O=0,q=null,Ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}});var d0={};Bo(d0,{EDGE:()=>ec,GLIM:()=>Zh,HOURS:()=>co,MOON:()=>jh,dimmer:()=>gp,evening:()=>xn,holdHour:()=>LS,passEvening:()=>$h,reach:()=>Ps,setHour:()=>uo});function uo(i){i=(i%24+24)%24;let e=0;for(;co[e+1][0]<=i;)e++;let t=mp[co[e][1]],n=mp[co[e+1][1]],s=PS((i-co[e][0])/(co[e+1][0]-co[e][0])),r=(o,a,l)=>o.set(va(a[0],l[0],s),va(a[1],l[1],s),va(a[2],l[2],s));Zh.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(jh.value,t.ice,n.ice),r(ec.value,t.edge,n.edge),r(xn.dim,t.dim,n.dim),r(xn.sun,t.sun,n.sun),xn.sky.setRGB(...t.sky.map((o,a)=>va(o,n.sky[a],s))),xn.fog.setRGB(...t.fog.map((o,a)=>va(o,n.fog[a],s)));for(let o of["n","red","glass"])xn[o]=va(t[o],n[o],s);xn.hour=i,Ps.value=3.4+4.6*xn.n}function LS(i,e){f0=i,Jh=!e,e&&uo(i??Ap())}function $h(i){let e=f0??Ap();if(Jh){let t=((e-xn.hour)%24+36)%24-12;Jh=Math.abs(t)>.01,uo(Jh?xn.hour+t*(1-Math.exp(-i*5)):e);return}(h0+=i)>2&&(h0=0,uo(e))}function gp(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=xn.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var BS,IS,PS,va,mp,co,u0,$l,xn,Ps,Zh,jh,ec,Ap,h0,f0,Jh,ya=gn(()=>{ti();({min:BS,max:IS}=Math),PS=i=>(i=BS(1,IS(0,i)),i*i*(3-2*i)),va=(i,e,t)=>i+(e-i)*t,mp={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},co=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],u0=i=>new lt(i).toArray();for(let i of Object.values(mp))i.sky=u0(i.sky),i.fog=u0(i.fog);$l=()=>new H,xn={hour:0,n:0,red:0,glass:.69,sky:new lt,fog:new lt,dim:$l(),sun:$l()},Ps={value:3.4},Zh={value:Array.from({length:5},$l)},jh={value:$l()},ec={value:$l()};Ap=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},h0=0,f0=null,Jh=!1;uo(Ap())});var Mp={};Bo(Mp,{BK:()=>x0,BRUSH:()=>m0,DABS:()=>Ep,FBT:()=>As,FIELD:()=>tf,FULL_QUAD:()=>nc,LAMP:()=>_p,LAMPS:()=>sf,MAX_LIGHTS:()=>p0,NOISE:()=>ho,OWN:()=>v0,SUNBEAM:()=>nf,add:()=>_0,bakeDabs:()=>VS,bakeNoise:()=>Sp,ball:()=>QS,between:()=>g0,capsule:()=>WS,grassPaint:()=>XS,lamps:()=>wp,mood:()=>yp,paint:()=>y0,reseed:()=>A0,rnd:()=>vp,smooth:()=>kS,wind:()=>tc,wrap:()=>HS});function Sp(i){let e=new hn(1024,1024,{type:Ln,depthBuffer:!1,generateMipmaps:!0,minFilter:ji,wrapS:Fi,wrapT:Fi}),t=new Nt(new wn(2,2),new Jt({depthTest:!1,vertexShader:nc,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new Ei;n.add(t),i.setRenderTarget(e),i.render(n,new Hi),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),As.value=e.texture}function VS(i){let e=new hn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ji,wrapS:Fi,wrapT:Fi,anisotropy:4}),t=new Jt({depthTest:!1,vertexShader:nc,fragmentShader:"varying vec2 v;"+ho+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Nt(new wn(2,2),t);n.frustumCulled=!1;let s=new Ei;s.add(n),i.setRenderTarget(e),i.render(s,new Hi),i.setRenderTarget(null),Ep.value=e.texture}function y0(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if(xp[a])return xp[a];let l=new Er({color:i,emissive:e});return l.onBeforeCompile=c=>{c.uniforms.lp=wp,c.uniforms.rch=Ps,c.uniforms.bk=x0,c.uniforms.dabs=Ep,c.uniforms.own=v0,c.uniforms.wt=tc.time,c.uniforms.fbt=As,c.uniforms.md=yp,c.uniforms.fq={value:t},c.uniforms.vy={value:n},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+ho+nf+_p+GS).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},l.customProgramCacheKey=()=>"paint"+s+r+o,xp[a]=l}function _0(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Nt(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function XS(i,{tip:e=.4,stiff:t=1}={}){let n=new Er({color:i,side:Pn});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:wp,rch:Ps,md:yp,wt:tc.time,press:tc.press,ring:tc.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${ho}${nf}${_p}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${tf.x.toFixed(2)},${tf.z.toFixed(2)}))/${tf.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+ho+nf).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var FS,US,NS,OS,zS,p0,m0,ef,A0,vp,g0,kS,HS,ho,yp,nf,tc,sf,_p,wp,nc,x0,Ep,v0,GS,As,xp,QS,WS,tf,ic=gn(()=>{ti();ya();({sin:FS,cos:US,min:NS,max:OS,atan2:zS}=Math),p0=9,m0={look:.4,power:.165,period:4,stroke:.1},ef=7,A0=i=>{ef=i},vp=()=>(ef=ef*16807%2147483647,ef/2147483647),g0=(i,e)=>i+(e-i)*vp(),kS=(i,e,t)=>(t=NS(1,OS(0,(t-i)/(e-i))),t*t*(3-2*t)),HS=i=>zS(FS(i),US(i)),ho=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,yp={value:Array.from({length:9},()=>new H)},nf=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,tc={time:{value:0},press:{value:null},ring:{value:new H(0,0,-9)}},sf=p0+2,_p=`uniform vec4 lp[${sf}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${sf};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,wp={value:Array.from({length:sf},()=>new Rt(0,-9,0,0))},nc="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",x0={value:1.3*m0.look},Ep={value:null},v0={value:new ut},GS=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,As={value:null};xp={};QS=new Mt(1,32,22),WS=(i,e)=>new ds(i,e,8,20);tf={x:0,z:-.5,size:27,n:128}});var w0,E0,S0,M0=gn(()=>{w0="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",E0="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",S0="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function ZS(){let i=new Int16Array(bp(w0)),e=new Uint8Array(bp(S0)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,l,c]=[0,1,2].map(p=>i[o*3+p]/2e4),u=Si(.74,.51,l)*Si(0,.16,Math.abs(c)),f=Si(-.12,.12,a),h=c>0?5:7,d=Si(cf-.17,cf+.15,l);for(let p of[0,1])!n[o*4+p]&&d&&(s[o*4+2]+=s[o*4+p]*d,s[o*4+p]*=1-d,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,h,h+1,0],o*4),s.set([1-u,u*(1-f),u*f,0],o*4))}let r=new Xt().setIndex(new un(new Uint16Array(bp(E0)),1));return r.setAttribute("position",new un(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new un(n,4)),r.setAttribute("skinWeight",new un(s,4)),r.computeVertexNormals(),r}function lf(i,e=26){let t=[],n=[],s=e+1;for(let[a,l,c,u]of i)for(let f=0;f<=e;f++){let h=f/e*2*Us,d=wa(h),p=fo(h);t.push(Math.sign(p)*Math.abs(p)**.9*u*(1+.1*d*Si(.08,.12,l)),a,c+d*l)}for(let a=0;a+1<i.length;a++)for(let l=0;l<e;l++){let c=a*s+l,u=c+s;n.push(c,c+1,u,c+1,u+1,u)}let r=new Xt().setIndex(n);r.setAttribute("position",new _t(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let l=a*s,c=l+e,u=new H().fromBufferAttribute(o,l).add(new H().fromBufferAttribute(o,c)).normalize();o.setXYZ(l,u.x,u.y,u.z),o.setXYZ(c,u.x,u.y,u.z)}return r}function jS(){let i=[];for(let r=0;r+1<rf.length;r++)for(let o of r<9?[0,.5]:[0])i.push(rf[r].map((a,l)=>Fs(a,rf[r+1][l],o)));i.push(rf.at(-1));let e=lf(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=Si(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new un(n,4)),e.setAttribute("skinWeight",new un(s,4)),e}function $S(){let i=lf([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-af,.125,.036,.065],[-af,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-af+.013*Si(-.035,-.022,n)*(1-Si(.02,.06,n)))}return i.computeVertexNormals(),i}function uf({add:i,ball:e,capsule:t,paint:n}=Mp,s=!1,r=null){let o=af+(s?.034:0),a=_a-Ls-o,l=new yt,c=new yt,u={root:l,body:c};l.rotation.order="YXZ",l.add(c);let f=(k,O)=>"#"+new lt(k).multiplyScalar(O).getHexString(),h=r?r[1]:"#c58a55",d="#3a2530",p="#f6ead8",_="#f0c4a4",m=(k,O,q,N=c,Q=e,Z,j)=>i(N,Q,n(q,{...j,own:!0}),k,Z,O);u.knee=[],u.ankle=[];let x=[];u.leg=[-1,1].map((k,O)=>{let q=new yt,N=u.knee[O]=new yt,Q=u.ankle[O]=new yt;q.rotation.order="ZYX",q.position.set(k*.085,_a,0),l.add(q),N.position.y=-Ls,q.add(N),Q.position.y=-a,N.add(Q),m([0,0,0],1,"#2e2747",q,C0(Ls,.078,.056)),m([0,0,0],1,"#2e2747",N,C0(a*.75,.056,.05));let[Z,j,ae]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new lt(r[2]).lerp(new lt("#ffffff"),.14).getHexString(),f(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],Y=V=>-a+V,te=new gr(jS(),n(Z,{own:!0}));if(te.castShadow=te.receiveShadow=!0,te.frustumCulled=!1,l.add(te),x.push([te,N,Q]),m([0,0,0],1,ae,Q,$S()),m([0,Y(.171),-.004],1,j,N,lf([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let V=0;V<5;V++){let he=.02+V*.028,ne=[.088,.074,.064,.06,.06][V];m([0,Y(he),ne],[.026,.006,.008],ae,N)}for(let V of[-.05,.1])m([0,-.112,V],1,"#8f93c4",Q,new Ot(.011,.011,.03,8));m([0,-.124,.03],1,"#8f93c4",Q,new $n(.014,.03,.29))}else m([0,Y(.068),-.004],1,ae,N,lf([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),m([k*.061,Y(.068),.012],[.006,.014,.014],"#d8b06a",N);return q}),l.updateMatrixWorld(!0);for(let[k,O,q]of x){let N=q.matrixWorld.clone(),Q=N.clone().invert();k.applyMatrix4(N),k.updateMatrixWorld(!0),k.bind(new vr([O,q],[O,q].map(Z=>Z.matrixWorld.clone().invert())),k.matrixWorld.clone())}c.position.y=Tp;let g=u.waist=new yt,b=u.top=new yt,E=new yt;g.rotation.order="YXZ",g.position.y=E.position.y=cf,b.position.y=-cf,g.add(b),c.add(g,E),u.bend=(k,O=0,q=0)=>{g.rotation.set(k,O,q),E.quaternion.identity().slerp(g.quaternion,.5)},m([0,0,0],[1,1,.87],r?f(h,.45):"#8a5438",E,new Gn(.17,.017,8,36).rotateX(Us/2)),u.elbow=[],u.arm=[-1,1].map((k,O)=>{let q=new yt,N=u.elbow[O]=new yt;return q.position.set(k*.175,1.17,0),b.add(q),N.position.set(k*.03,-.2,0),N.rotation.order="ZYX",N.rotation.z=k*D0,q.add(N),m([k*.0053,-.2128,0],.045,_,N),q});let D=[0,1,2,3].map(k=>{let O=new yt;return O.position.set(k%2?.085:-.085,_a-Tp,0),c.add(O),O}),M=[c,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...D,b];u.arm.forEach((k,O)=>{k.rotation.z=(O?1:-1)*(JS-D0)}),l.updateMatrixWorld(!0);let A=c.matrixWorld.clone().invert(),S=M.map(k=>A.clone().multiply(k.matrixWorld).invert()),w=u.coat=new gr(ZS(),n(h,{own:!0}));w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,c.add(w),w.bind(new vr(M,S),new ut),m([0,1.28,0],1,p,b,new Gn(.105,.058,14,30),[Us/2,0,0]),m([0,1.33,0],1,p,b,new Gn(.095,.045,14,30),[Us/2+.12,0,0]);let v=u.head=new yt;v.position.set(0,1.49,0),b.add(v),m([0,0,.012],[.135,.152,.138],_,v),m([0,.035,-.028],[.162,.16,.158],d,v),m([0,-.06,-.05],[.166,.115,.128],d,v);for(let k of[-1,1])m([k*.125,-.045,.03],[.045,.115,.08],d,v),m([k*.05,-.005,.143],[.0115,.017,.008],"#33202a",v),m([k*.078,-.045,.125],[.026,.016,.012],"#e88f7d",v);m([0,.095,.085],[.128,.062,.078],d,v,e,[.35,0,0]);let y=u.lantern=new yt;y.position.set(.0124,-.2341,.02),u.elbow[1].add(y),m([0,-.09,0],1,"#3a2a35",y,new Gn(.05,.006,6,20));for(let k of[-.135,-.29])m([0,k,0],1,"#3a2a35",y,new Ot(.062,.062,.018,20));m([0,-.212,0],[.05,.068,.05],"#ffe0bd",y,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let C=new Kn,B=new Kn,L=new Ui;u.hang=(k,O=0)=>{B.setFromEuler(L.set(l.rotation.x,0,l.rotation.z,"YXZ")).multiply(c.quaternion).multiply(g.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),y.quaternion.copy(B.invert()).multiply(C.setFromEuler(L.set(k,0,O,"XYZ")))};let z=new H;return u.pelvis=(k,O,q,N=0,Q=0)=>{for(let Z of u.leg)Z.position.y=_a+k,Z.position.z=O;c.rotation.set(q,N,Q),c.position.set(0,_a+k,O).sub(z.set(0,_a-Tp,0).applyEuler(c.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(k,O,q=0,N=0,Q=0)=>{if(u.slide.k){let J=u.slide.k,le=u.slide.at[k];O=Fs(O,le[0],J),q=Fs(q,le[1],J),N=Fs(N,le[2],J),Q=Fs(Q,le[3],J)}let Z=u.leg[k],j=N>0?eM:tM,ae=(Z.position.y-q-o*wa(N)-j*fo(N))/wa(Q),Y=O+j*(1-wa(N))+o*fo(N)-Z.position.z,te=of(Ls+a-.002,Dp(.12,qS(ae,Y))),V=-KS(Y,ae)-T0((Ls*Ls+te*te-a*a)/(2*Ls*te)),he=Us-T0((Ls*Ls+a*a-te*te)/(2*Ls*a));Z.rotation.set(V,0,Q),u.knee[k].rotation.x=he,u.ankle[k].rotation.x=N-V-he;let ne=V-c.rotation.x;D[k].rotation.set(of(0,ne+.4),0,Q*.6),D[k+2].rotation.set(Dp(0,ne)*.8,0,Q*.8)},u.gait=(k,O,q,N)=>{let Q=Fs(.6,.37,q),Z=Q*O,j=Fs(.01,-.07,q);for(let ae=0;ae<2;ae++){let Y=((k/(2*Us)+ae/2)%1+1)%1,te=Fs(.55,.75,q),V=Fs(.3,.12,q),he,ne=0,J;if(Y<Q){let le=Y/Q;he=Z*(.5-le),J=te*Si(.48,1.05,le)-V*(1-Si(0,.22,le))}else{let le=(Y-Q)/(1-Q),xe=-Z*(1-Q)/Q*.7,oe=le*le*(3-2*le);he=Z*(oe-.5)+xe*(le*(1-le)*(1-le)-le*le*(1-le)),ne=Fs(.06,.2,q)*fo(Us*le**.8),J=te*.985*(1-Si(.1,.75,le))+.5*q*fo(Us*of(1,le/.75))-V*Si(.6,1,le)}u.foot(ae,(j+he)*N+(ae?.012:-.012)*(1-N),ne*N,J*N)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var Us,of,Dp,fo,wa,qS,T0,KS,Si,Fs,JS,D0,bp,C0,rf,Ea,R0,_a,Ls,af,eM,tM,cf,Tp,Cp=gn(()=>{ti();ic();M0();({PI:Us,min:of,max:Dp,sin:fo,cos:wa,hypot:qS,acos:T0,atan2:KS}=Math),Si=(i,e,t)=>(t=of(1,Dp(0,(t-i)/(e-i))),t*t*(3-2*t)),Fs=(i,e,t)=>i+(e-i)*t,JS=.62,D0=.14,bp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;C0=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=Us/2*s/6;n.push(new ve(t*fo(r),-i-t*wa(r)))}for(let s=0;s<=6;s++){let r=Us/2*s/6;n.push(new ve(e*wa(r),e*fo(r)))}return new wr(n,20)},rf=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];Ea=1.5,R0=i=>i&&Si(0,.45,Ea-i)*Si(0,.8,i),_a=.7577,Ls=.372,af=.105,eM=.145,tM=-.08,cf=.92,Tp=.086});function hf(){let i=Br.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=Br.find(n=>n[0]===t)}catch{}if(!e){e=Br[Math.floor(Math.random()*Br.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var Br,sc=gn(()=>{Br=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function oM(i,e){let t=(E,D)=>{let M=new us({color:E});return D?.glow&&M.color.set(D.glow).multiplyScalar(2.2),M},s=uf({add:(E,D,M,A=[0,0,0],S=[0,0,0],w=1)=>{let v=new Nt(D,M);return v.position.set(...A),v.rotation.set(...S),typeof w=="number"?v.scale.setScalar(w):v.scale.set(...w),E.add(v),v},ball:new Mt(1,16,12),capsule:(E,D)=>new ds(E,D,4,10),paint:t},!1,i),r=[],o=[],a=[],l=[],c=[],u=[],f=[],h=[],d=[],p=new ut,_=new Map,m=new H,x=new vt;s.root.traverse(E=>{E.isMesh&&r.push(E)});for(let E of r){let D=E.geometry,M=D.attributes,A=l.length/3,S=E.material.color,w,v;E.isSkinnedMesh?(w=E.bindMatrix,v=o.length,o.push(...E.skeleton.bones),a.push(...E.skeleton.boneInverses)):(E.updateMatrix(),w=E.matrix,v=_.get(E.parent),v==null&&(_.set(E.parent,v=o.length),o.push(E.parent),a.push(p))),x.getNormalMatrix(w);for(let y=0;y<M.position.count;y++){m.fromBufferAttribute(M.position,y).applyMatrix4(w),l.push(m.x,m.y,m.z),m.fromBufferAttribute(M.normal,y).applyMatrix3(x).normalize(),c.push(m.x,m.y,m.z),u.push(S.r,S.g,S.b);for(let C=0;C<4;C++){let B=E.isSkinnedMesh?M.skinWeight.array[y*4+C]:C?0:1;h.push(B),f.push(B?v+(E.isSkinnedMesh?M.skinIndex.array[y*4+C]:0):0)}}if(D.index)for(let y of D.index.array)d.push(A+y);else for(let y=0;y<M.position.count;y++)d.push(A+y)}for(let E of r)E.removeFromParent(),E.geometry.dispose();let g=new Xt().setIndex(d);for(let[E,D,M]of[["position",l,3],["normal",c,3],["color",u,3],["skinWeight",h,4]])g.setAttribute(E,new _t(D,M));g.setAttribute("skinIndex",new _l(f,4));let b=new gr(g,e);return b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,b.bind(new vr(o,a),p),{P:s,mesh:b}}function U0({scene:i,paint:e,glow:t,owns:n,tag:s,pose:r,surface:o,field:a,icy:l,MOVE:c}){let u=[],f=Array.from({length:mo},(w,v)=>v),h={breath:0,calm:0,yaw:0,pitch:0,sway:0},d=()=>performance.now()/1e3,p=!1,_=w=>{i.remove(w.P.root,w.mesh),w.light.removeFromParent(),w.light.material.dispose(),w.mesh.geometry.dispose(),w.mesh.skeleton.dispose(),f.push(w.slot),u.splice(u.indexOf(w),1),p=!0};function m(w,v){let y=f.pop();if(y==null)return null;let C=e("#ffffff",{own:s+y});C.vertexColors=!0;let{P:B,mesh:L}=oM(Br.find(O=>O[0]===v),C),z=t(1.25);B.root.scale.setScalar(1.06),i.add(B.root,L);let k={id:w,slot:y,P:B,mesh:L,light:z,came:d(),calm:0,fell:-99,apart:!1,buf:[],at:0,off:null,wait:.5,show:0,leaving:!1,flag:0,x:0,y:0,z:0,vx:0,vz:0,a:0,spin:0,spinV:0,spinT:0,give:0,ice:0,runK:0,fall:0,ph:0,careK:0,skid:0,skidK:0,foot:0,hurryK:0};return u.push(k),k}function x(w){let v=u.find(z=>z.id===w.id);if(v?.leaving&&(_(v),v=null),v||=m(w.id,w.look),!v)return;let y=d(),C=y-w.t;(v.off==null||Math.abs(C-v.off)>4)&&(v.off=C,v.buf.length=0),v.off=Jn(v.off+.004,C);let B=v.buf.at(-1),L={t:w.t,x:w.x,z:w.z,a:w.a,vx:w.vx,vz:w.vz,f:w.f};if(!(B&&L.t<=B.t)){if(B){let z=L.t-B.t;z<3&&po(B.vx,B.vz)>.12&&(v.wait+=(Jn(2,gs(.36,z*1.05+.1))-v.wait)*.35),z>3&&v.buf.push({...B,t:L.t-.4,vx:0,vz:0,f:0})}(!B||po(L.x-B.x,L.z-B.z)>rM)&&(v.buf.length=0,v.show=0,Object.assign(v,{x:L.x,z:L.z,y:o(L.x,L.z),a:L.a,vx:0,vz:0,ice:l(L.x,L.z)?1:0})),v.buf.push(L),v.buf.length>24&&v.buf.shift()}}let g=w=>{let v=u.find(y=>y.id===w);v&&(v.leaving=!0)};function b(w,v){w.flag=v,v===1||v===2?(w.skid=1e-4,w.foot=v-1):v===3?d()-w.fell>5&&(w.fall=1e-4,w.skid=0,w.fell=d(),w.calm=w.fell+F0):v===4?(w.spinV=1,w.spinT=0):v===5&&(w.give=Ea)}function E(w){p=u.length>0&&p;let v=p;p=!1;for(let y of[...u]){if(y.show=Jn(1,gs(0,y.show+(y.leaving?-w:w)/.7)),y.leaving&&!y.show){_(y);continue}let C=d()-y.off-y.wait,B=y.buf;for(;B.length>1&&B[1].t<=C;)B.shift(),B[0].f!==y.flag&&b(y,B[0].f);let L=B[0],z=B[1];if(!L)continue;let k=L.x,O=L.z,q=L.a;if(z&&C>L.t){let J=z.t-L.t,le=Jn(1,(C-L.t)/J),xe=le*le,oe=xe*le,Ue=[2*oe-3*xe+1,(oe-2*xe+le)*J,3*xe-2*oe,(oe-xe)*J];k=Ue[0]*L.x+Ue[1]*L.vx+Ue[2]*z.x+Ue[3]*z.vx,O=Ue[0]*L.z+Ue[1]*L.vz+Ue[2]*z.z+Ue[3]*z.vz,q=L.a+L0(z.a-L.a)*le}else if(!z&&C>L.t){let J=Jn(.45,C-L.t),le=J-J*J/.9;k+=L.vx*le,O+=L.vz*le}k=Jn(a.x,gs(-a.x,k)),O=Jn(a.z,gs(-a.z,O));let N=po(k-y.x,O-y.z),Q=Jn(1,w*12),Z=y.x+(k-y.x)*Q,j=y.z+(O-y.z)*Q,ae=po(Z-y.x,j-y.z),Y=Jn(1,8*w/gs(ae,1e-6)),te=(Z-y.x)*Y/gs(w,1e-4),V=(j-y.z)*Y/gs(w,1e-4),he=Jn(1,w*10);y.x+=(Z-y.x)*Y,y.z+=(j-y.z)*Y,y.vx+=(te-y.vx)*he,y.vz+=(V-y.vz)*he,y.y+=(o(y.x,y.z)-y.y)*Jn(1,w*14),y.spinV||(y.a+=L0(q-y.a)*Jn(1,w*9));let ne=po(y.vx,y.vz);if(y.ice+=((l(y.x,y.z)?1:0)-y.ice)*Jn(1,w*5),y.runK+=((y.ice<.5&&!y.fall?P0(2.7,4.2,ne):0)-y.runK)*Jn(1,w*4),y.careK+=((y.ice>.5&&ne>.06&&ne<1.7&&!y.fall?1:0)-y.careK)*Jn(1,w*5),y.skid&&(y.skid+=w)>c.skid&&(y.skid=0),y.skidK+=((y.skid?1:0)-y.skidK)*Jn(1,w*9),y.fall&&(y.fall+=w)>c.fall&&(y.fall=0),y.spinV){y.spinT+=w/1.4;let J=Jn(1,y.spinT);y.spin=(1-(1-J)**2.4)*B0*2,J>=1&&(y.spin=y.spinV=0)}y.give=gs(0,y.give-w),y.ph+=w*B0*2*ne*(y.fall?0:y.ice<.5?1/(1.4+1.2*y.runK):y.careK/.62)*(1-y.skidK),(N>.003||ne>.015||y.fall||y.skid||y.spinV||y.give||y.show<1)&&(p=!0)}p||=v&&u.some(y=>po(y.vx,y.vz)>.01)}function D(w){let v=null,y=d();for(let C of u){let B=C.x-w.x,L=C.z-w.z,z=po(B,L);if(z>.9){C.apart=!0;continue}v||z>iM||!C.apart||C.show<1||y-C.came<sM||y<C.calm||C.fall||C.spinV||C.give||((w.vx-C.vx)*B+(w.vz-C.vz)*L)/gs(z,.01)>.5&&(v=C)}return v}let M=(w,v)=>{v&&w.buf.splice(0,w.buf.length-1),b(w,3),w.flag=3,w.apart=!1,p=!0},A=new H;function S(w,v,y){for(let C of u){let B=C.buf.length>0&&y(C);if(C.mesh.visible=C.light.visible=B,!B)continue;let L=P0(0,1,C.show);r(C.P,C,{...h,breath:I0(w*1.9+C.slot)}),C.P.root.scale.setScalar(1.06*gs(.001,L)),C.P.root.updateMatrixWorld(!0),n[C.slot].value.copy(C.P.root.matrixWorld).invert(),C.P.lantern.localToWorld(A.set(0,-.212,0)),C.light.position.copy(A),C.light.scale.setScalar(1.3*L*(1+.07*I0(w*7.3+C.slot*2))*(1+.55*v))}}return{hear:x,leave:g,clear:()=>{for(let w of u)w.leaving=!0},step:E,draw:S,all:u,meet:D,knock:M,CALM:F0,get busy(){return p}}}var B0,Jn,gs,po,qD,nM,I0,mo,P0,L0,iM,F0,sM,rM,Rp=gn(()=>{ti();Cp();sc();({PI:B0,min:Jn,max:gs,hypot:po,floor:qD,atan2:nM,sin:I0}=Math),mo=7,P0=(i,e,t)=>(t=Jn(1,gs(0,(t-i)/(e-i))),t*t*(3-2*t)),L0=i=>nM(Math.sin(i),Math.cos(i)),iM=.5,F0=15,sM=4,rM=7});function z0(i){let s=[],r=45,o=0,a=0,l=0,c=null,u=!1,f=h=>(i=h,s=[],o=a=0,r=10,h);return{get level(){return i},hold(h=10){s=[],o=0,r=Math.max(r,h)},note(h,d){if(r>0)return r--,null;if(s.push(h),s.length<30&&s.reduce((m,x)=>m+x)<2400)return null;let p=s.sort((m,x)=>m-x).slice(0,Math.ceil(s.length*.8)),_=p.reduce((m,x)=>m+x)/p.length;if(s=[],c?.down){let{from:m,was:x}=c;if(c=null,_>37&&_>x*.92)return l=m,u=!0,f(m)}return _>37?(a=0,c?.up?(l=i+1,c=null,f(l)):u||i>=fM||++o<2?null:(c={down:!0,from:i,was:_},f(i+1))):(o=0,c?.up&&a>=2&&(c=null),a=_<35?a+1:0,i>l&&a>=5&&d?(c={up:!0},f(i-1)):null)}}}var Bp,fM,k0=gn(()=>{Bp={fine:0,coarse:1},fM=2});function Pp(i,e){let t=e?1:1-V0(-i*8);Wn.busy=ff(Mi.yaw-Wn.yaw)+ff(Mi.pitch-Wn.pitch)+ff(Mi.zoom-Wn.zoom)>.004;for(let n of["yaw","pitch","zoom"])Wn[n]=Wn.busy?Wn[n]+(Mi[n]-Wn[n])*t:Mi[n]}function Y0(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:l,z:c,yaw:u,pitch:f,high:h,shift:d,dt:p,fresh:_,pan:m=[0,0],free:x=1}){let g=_?1:1-V0(-p*2.4);t.x+=(o.x-t.x)*g,t.z+=(o.z-t.z)*g,Q0=[i-f,e-f];let b=Wn.yaw*x,E=Wn.pitch*x,D=oc(0,1,(mM(b,E*.8)+1.2*ff(pM(Wn.zoom)))/.55);D=D*D*(3-2*D);let M=33,A=u*(1-.6*D)+b,S=oc(G0(i,f-.02),e,f+E),w=Ip(a,t.x+m[0],D),v=Ip(l,(o.y||0)+.85,D),y=Ip(c,t.z+m[1]-.4,D),C=h/Wn.zoom,B=[C,d?D:0,r.aspect,d].join();return B!==n&&(n=B,d&&r.setViewOffset(d[0],d[1],d[2]*(1-D),d[3]*(1-D),d[0],d[1]),r.fov=2*AM(C/66)*180/gM,r.updateProjectionMatrix()),r.position.set(w+df(A)*rc(S)*M,v+df(S)*M,y+rc(A)*rc(S)*M),r.lookAt(w,v,y),r.updateMatrixWorld(),A},{move(s,r){t.x+=s,t.z+=r}})}var G0,dM,ff,df,rc,V0,pM,mM,AM,gM,oc,Ip,H0,xM,vM,Wn,Mi,Q0,W0,X0,q0,Lp=gn(()=>{({min:G0,max:dM,abs:ff,sin:df,cos:rc,exp:V0,log:pM,hypot:mM,atan:AM,PI:gM}=Math),oc=(i,e,t)=>G0(e,dM(i,t)),Ip=(i,e,t)=>i+(e-i)*t,H0=1.05,xM=2.3,vM=.85,Wn={yaw:0,pitch:0,zoom:1,busy:!1},Mi={yaw:0,pitch:0,zoom:1},Q0=[-.3,.5],W0=(i,e,t=1)=>{Mi.yaw=oc(-H0,H0,Mi.yaw+i),Mi.pitch=oc(...Q0,Mi.pitch+e),Mi.zoom=oc(vM,xM,Mi.zoom*t)},X0=()=>{Mi.yaw=Mi.pitch=0,Mi.zoom=1};q0=([i,e])=>[i*rc(Wn.yaw)+e*df(Wn.yaw),e*rc(Wn.yaw)-i*df(Wn.yaw)]});var ac,K0=gn(()=>{ti();ac=class i extends Nt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new lt(t.color):new lt(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Li,f=new H,h=new H,d=new H,p=new ut,_=new H(0,0,-1),m=new Rt,x=new H,g=new H,b=new Rt,E=new ut,D=new hn(r,o,{samples:c,type:Ln}),M=new Jt({name:l.name!==void 0?l.name:"unspecified",uniforms:kh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=D.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=E,this.material=M,this.onBeforeRender=function(A,S,w){let v=this.getReflectionCamera(w);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),x.subVectors(h,d),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(h),p.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),g.subVectors(h,_),g.reflect(f).negate(),g.add(h),v.position.copy(x),v.up.set(0,1,0),v.up.applyMatrix4(p),v.up.reflect(f),v.lookAt(g),v.far=w.far,v.updateMatrixWorld(),v.projectionMatrix.copy(w.projectionMatrix),v.projectionMatrix.elements[8]*=-1,v.projectionMatrix.elements[12]*=-1,E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(v.projectionMatrix),E.multiply(v.matrixWorldInverse),E.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(v.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=v.projectionMatrix;v.isOrthographicCamera?(b.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],b.z=-w.far,b.w=1):(b.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],b.z=-1,b.w=(1+C.elements[10])/C.elements[14]),m.multiplyScalar(2/m.dot(b)),C.elements[2]=m.x,C.elements[6]=m.y,v.isOrthographicCamera?(C.elements[10]=m.z-a,C.elements[14]=m.w-1):(C.elements[10]=m.z+1-a,C.elements[14]=m.w),n.visible=!1;let B=A.getRenderTarget(),L=A.xr.enabled,z=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(D),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,v),A.xr.enabled=L,A.shadowMap.autoUpdate=z,A.setRenderTarget(B);let k=w.viewport;k!==void 0&&A.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=()=>{super.dispose(),D.dispose(),n.material.dispose()},this.getReflectionCamera=function(A){let S=this._reflectionCameras.get(A);return S===void 0&&(S=A.clone(),this._reflectionCameras.set(A,S)),S}}};ac.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function es(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;lc.copy(e),lc[n]=0,lc.normalize();let c=.5*o/(o+a),u=1-lc.angleTo(i)/l;return Math.sign(lc[t])===1?u*c:a/(o+a)+c+c*(1-u)}var lc,Ao,Fp=gn(()=>{ti();lc=new H;Ao=class i extends $n{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new H,m=.5/o;for(let x=0,g=0;x<f.length;x+=3,g+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*r,f[x+1]=u.y*Math.sign(l.y)+c.y*r,f[x+2]=u.z*Math.sign(l.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/p)){case 0:_.set(1,0,0),d[g+0]=es(_,c,"z","y",r,n),d[g+1]=1-es(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[g+0]=1-es(_,c,"z","y",r,n),d[g+1]=1-es(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[g+0]=1-es(_,c,"x","z",r,e),d[g+1]=es(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[g+0]=1-es(_,c,"x","z",r,e),d[g+1]=1-es(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[g+0]=1-es(_,c,"x","y",r,e),d[g+1]=1-es(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[g+0]=es(_,c,"x","y",r,e),d[g+1]=1-es(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function It(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=J0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);let p=J0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function J0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?li:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new un(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function ex(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),f=0;for(let M of n){let A=M.itemSize;for(let S=0;S<r;S++)for(let w=0;w<A;w++){let v=Math.trunc(M.getComponent(S,w)*l+c)+0;u[S*s+f+w]=v===v?v:.5}f+=A}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(o),g=0;for(let M=0;M<o;M++){let A=t?t.getX(M):M,S=_[A];if(S===4294967295){let w=A*s,v=-2128831035;for(let C=0;C<s;C++)$0[0]=u[w+C],v^=Z0[0]^Z0[1],v=Math.imul(v,2654435761),v^=v>>>16;v=Math.imul(v,2246822507),v^=v>>>13,v=Math.imul(v,3266489909),v^=v>>>16;let y=v&d;for(;;){let C=p[y];if(C===4294967295){m[g]=A,S=g++,p[y]=A;break}let B=C*s,L=!0;for(let z=0;z<s;z++)if(u[B+z]!==u[w+z]){L=!1;break}if(L){S=_[C];break}y=y+1&d}_[A]=S}x[M]=S}let b=m.subarray(0,g),E=new Map,D=i.clone();for(let M in i.attributes)D.setAttribute(M,j0(i.attributes[M],b,E));for(let M in i.morphAttributes)D.morphAttributes[M]=i.morphAttributes[M].map(A=>j0(A,b,E));return D.setIndex(g>65535?new er(x.buffer,1):new $s(x,1)),D}function j0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var $0,Z0,ba=gn(()=>{ti();$0=new Float64Array(1),Z0=new Int32Array($0.buffer)});function ts(i,e,t=10){let n=new Ki(i.map(l=>nx(...l))),s=14,r=new Ds(n,s,1,t),o=r.attributes.position,a=nx();for(let l=0;l<=s;l++){let c=l/s,u=c*(e.length-1),f=Ns(e.length-2,Math.floor(u)),h=e[f]+(e[f+1]-e[f])*(u-f);n.getPointAt(c,a);for(let d=0;d<=t;d++){let p=l*(t+1)+d;o.setXYZ(p,a.x+(o.getX(p)-a.x)*h,a.y+(o.getY(p)-a.y)*h,a.z+(o.getZ(p)-a.z)*h)}}return r.computeVertexNormals(),r}function ix({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:l,size:c=1,red:u=!1,horn:f=0,coat:h="#cf9163",lead:d=null}){let p=h,_="#6e4442",m="#ecd6c4",x="#d8ae84",g=(V,he,ne,J)=>i(V,It(ne),e(he,{own:r,vary:.5,...J})),b=(V,he,ne,J)=>{let le=new yt;return le.position.set(he,ne,J),V.add(le),le},E=new yt;E.scale.setScalar(c),t.add(E);let D=b(E,0,0,0);g(D,p,[$t(.225,.24,.42,0,.87,0),$t(.21,.25,.23,0,.89,.25,.2),$t(.215,.235,.22,0,.89,-.25)]),g(D,m,[$t(.13,.1,.32,0,.735,.02),$t(.055,.09,.05,0,.96,-.45,-.5)]);let M=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([V,he],ne)=>{let J=b(D,V*.115,.76,he),le=ne>1,xe=b(J,0,-.36,le?-.03:0);return g(J,p,[ts([[0,.06,0],[0,-.14,le?.035:0],[0,-.37,le?-.03:0]],le?[.105,.08,.04]:[.085,.06,.04])]),g(xe,_,[ts([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Ot(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:J,knee:xe,back:le,off:[0,.5,.75,.25][ne]}}),A=b(D,0,.98,.33);g(A,p,[ts([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&g(A,"#c4433c",[new Gn(.128,.03,10,26).rotateX(pf/2+.5).translate(0,.06,.05)]),u&&g(A,"#f0c070",[$t(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let S=b(A,0,.39,.19);g(S,p,[$t(.115,.118,.145,0,.015,.01),$t(.077,.072,.12,0,-.035,.14,.12)]),g(S,m,[$t(.055,.045,.07,0,-.066,.165)]);let w=[-1,1].map(V=>{let he=b(S,V*.085,.055,-.035);return g(he,p,[new Mt(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ut().makeScale(V,1,1))]).material.side=Pn,he});g(S,"#2a1c2a",[-1,1].map(V=>$t(.016,.024,.018,V*.094,.03,.08))),f&&g(S,x,[-1,1].flatMap(V=>[ts([[V*.04,.08,-.03],[V*.13,.22,-.1],[V*.24,.36,-.1],[V*.23,.54,-.02]],[.021,.019,.016,.007],8),ts([[V*.1,.17,-.08],[V*.12,.26,.02],[V*.11,.33,.07]],[.016,.013,.006],8),ts([[V*.22,.33,-.1],[V*.31,.42,-.12],[V*.34,.52,-.1]],[.015,.012,.006],8)])),g(S,u?"#ff6a55":"#3a2632",[new Mt(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,f||g(S,p,[$t(.05,.035,.05,0,.12,-.03)]);let v=u&&n(.6);v&&v.material.color.set("#ff4a38");let y={x:l[0],z:l[1],y:0,a:l[2],v:0,busy:!0,root:E,size:c},C=null,B=Ir(1,6),L=0,z=0,k=0,O=0,q=0,N=null,Q=0,Z=0,j=0,ae=0,Y=0,te=(V,he)=>{for(let ne=1;ne<=8;ne++)if(!o(y.x+(V-y.x)*ne/8,y.z+(he-y.z)*ne/8,.3))return!1;return!0};return y.visit=(V,he,ne)=>{N={x:V,z:he},Q=9,k=0;let J=y.x>V?1:-1;for(let le of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let xe=V+Fn(le*J)*1.2,oe=he+or(le*J)*1.2;if(Ta(xe-ne.x,oe-ne.z)>.85&&o(xe,oe,.3)&&te(xe,oe)){C=[xe,oe],ae=0,Q=20;return}}},y.notice=(V,he)=>{!C&&Ta(V-y.x,he-y.z)<7&&(N={x:V,z:he},Q=Ir(4,8),k=0)},y.step=(V,he,ne,J)=>{let le=Ta(ne.x-y.x,ne.z-y.z);if(Q=Pr(0,Q-V),Q||(N=null),Y=Pr(0,Y-V),!Y&&ne.path.length&&le<.45+.5*c){let qe=Lr(y.x-ne.x,y.z-ne.z);Y=2;for(let Ge of[.9,-.9,.4,-.4,1.5,-1.5]){let it=y.x+Fn(qe+Ge)*1.5,rt=y.z+or(qe+Ge)*1.5;if(o(it,rt,.3)&&te(it,rt)){C=[it,rt],ae=0;break}}}if(C){let qe=C[0]-y.x,Ge=C[1]-y.z,it=Ta(qe,Ge),rt=mf(Lr(qe,Ge)-y.a);ae+=V,y.a+=Pr(-1.7*V,Ns(1.7*V,rt));let bt=(it>3?1.15:.7)*tx(1.5,.3,Up(rt))*tx(0,.5,it+.12);y.v+=(bt-y.v)*Ns(1,V*3),(it<.15||ae>16||le<.8&&!Y&&Up(mf(Lr(ne.x-y.x,ne.z-y.z)-y.a))<.8)&&(C=null,B=Ir(4,9),ae=0)}else{if(y.v+=(0-y.v)*Ns(1,V*4),B-=V,N&&y.v<.1&&(y.a+=Pr(-.9*V,Ns(.9*V,mf(Lr(N.x-y.x,N.z-y.z)-y.a)*.6))),B<0&&!N)if(le>2.4&&!(d&&Ta(d.x-y.x,d.z-y.z)>3)&&Op()<.55&&!k)k=1,B=Ir(4,7);else{k=0,B=Ir(3,6);for(let qe=0;qe<12;qe++){let Ge=d&&Ta(d.x-y.x,d.z-y.z)>2.2,it=Ge?Lr(d.x-y.x,d.z-y.z)+Ir(-.7,.7):y.a+Ir(-2,2),rt=Ir(.8,3.2),bt=y.x+Fn(it)*rt,W=y.z+or(it)*rt;if(o(bt,W,.32)&&te(bt,W)){C=[bt,W],ae=0;break}}}le<2&&(k=0)}o(y.x+Fn(y.a)*y.v*V,y.z+or(y.a)*y.v*V,.2)?(y.x+=Fn(y.a)*y.v*V,y.z+=or(y.a)*y.v*V):C&&(C=null,B=1),y.y=a(y.x,y.z),L+=V*y.v/(.82*c);let xe=Math.floor(L*2);if(xe!==j){j=xe;let qe=xe%2?.1*c:-.1*c;J(y.x+or(y.a)*qe,y.z-Fn(y.a)*qe,y.a,.72*c)}z+=((C?0:k)-z)*(1-Np(-V*1.7));let oe=le<3.4&&!z.toFixed(1).startsWith("1")?ne:N,Ue=oe?Pr(-1.1,Ns(1.1,mf(Lr(oe.x-y.x,oe.z-y.z)-y.a))):.45*Fn(he*.37)*Fn(he*.23+1),ue=oe&&oe!==ne?.35:0;O+=(Ue*(1-z)-O)*(1-Np(-V*2.2)),q+=(ue-q)*(1-Np(-V*2)),Z=Op()<V*.35?1:Pr(0,Z-V*3.5),y.busy=y.v>.03||z>.02&&z<.97||Up(Ue-O)>.1;let ye=Ns(1,y.v/.6),Ee=Fn(L*pf*4)*ye;E.position.set(y.x,y.y,y.z),E.rotation.y=y.a;let Ye=a(y.x+Fn(y.a)*.3*c,y.z+or(y.a)*.3*c),Pe=a(y.x-Fn(y.a)*.3*c,y.z-or(y.a)*.3*c);D.rotation.x+=(-Lr(Ye-Pe,.6*c)*.45-D.rotation.x)*Ns(1,V*5),D.position.y=.012*Ee+.004*Fn(he*1.6);for(let qe of M){let Ge=((L+qe.off)%1+1)%1,it=Ge<.62,rt=it?Ge/.62:(Ge-.62)/.38,bt=it?.42*(1-2*rt):.42*(2*rt*rt*(3-2*rt)-1),W=it?0:Fn(pf*rt);qe.hip.rotation.x=-bt*ye-(qe.back?-.1:.55)*W*ye+(qe.back?0:.05*z),qe.knee.rotation.x=(qe.back?.55:.95)*W*ye;let rn=qe.back?Pe:Ye,Et=-Fn(D.rotation.x)*(qe.back?-.29:.27);qe.hip.position.y=.76+Pr(-.12,Ns(.12,(rn-y.y)/c-Et))}A.rotation.set(1.5*z+.1*ye+.035*Ee+.25*q,O*.55,0,"YXZ"),A.position.z=.33+.04*z,S.rotation.set(.28-.75*z+(z>.8?.1*Fn(he*5):0)+.5*q,O*.5,.05*Fn(he*.5)),w.forEach((qe,Ge)=>{qe.rotation.z=(Ge?1:-1)*(.12*Fn(he*.7+Ge)+.6*(Ge===(j&1)?Fn(Z*pf):0))})},y.draw=(V,he)=>{if(E.updateMatrixWorld(!0),s.value.copy(E.matrixWorld).invert(),!v)return;let ne=1+.12*Fn(V*2.1);S.localToWorld(v.position.set(0,-.012,.28)),v.scale.setScalar((.62+.5*he)*ne)},y}var pf,Ns,Pr,Fn,or,Up,Ta,Lr,Np,Op,tx,mf,Ir,nx,$t,zp=gn(()=>{ti();ba();({PI:pf,min:Ns,max:Pr,sin:Fn,cos:or,abs:Up,hypot:Ta,atan2:Lr,exp:Np,random:Op}=Math),tx=(i,e,t)=>(t=Ns(1,Pr(0,(t-i)/(e-i))),t*t*(3-2*t)),mf=i=>Lr(Fn(i),or(i)),Ir=(i,e)=>i+(e-i)*Op(),nx=(...i)=>new H(...i),$t=(i,e,t,n,s,r,o=0)=>new Mt(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function yM(i,e,t){i(e,t,[$t(.135,.14,.2,0,.165,-.02,-.18),$t(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[$t(.06,.1,.115,s*.1,.115,-.1),$t(.042,.03,.1,s*.1,.03,-.03),$t(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[$t(.066,.066,.06,0,.2,-.235),$t(.07,.075,.05,0,.17,.215)]);let n=uc(e,0,.3,.2);return i(n,t,[$t(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new Mt(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new Mt(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),$t(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>$t(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function _M(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[$t(.13,.145,.29,0,.43,-.02),$t(.125,.15,.15,0,.45,.18,.3),ts([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[$t(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([l,c],u)=>{let f=uc(e,l*.075,.4,c);return i(f,(u<2,s),[ts([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(f,t,[ts([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:f,off:[0,.5,.5,0][u]}}),o=uc(e,0,.66,.38);i(o,t,[$t(.115,.1,.115,0,.01,0),new ps(.066,.19,14).rotateX(cc/2).translate(0,-.022,.15),...[-1,1].map(l=>new ps(.052,.14,10).scale(1,1,.55).rotateZ(-l*.18).translate(l*.07,.12,-.02))]),i(o,n,[...[-1,1].map(l=>$t(.05,.05,.07,l*.06,-.035,.06)),$t(.04,.024,.08,0,-.055,.14)]),i(o,s,[$t(.022,.02,.02,0,-.018,.245),...[-1,1].map(l=>$t(.012,.019,.014,l*.062,.03,.1)),...[-1,1].map(l=>new ps(.026,.065,8).scale(1,1,.6).rotateZ(-l*.18).translate(l*.077,.162,-.02))]);let a=uc(e,0,.46,-.27);return i(a,t,[ts([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[ts([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function ax({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:l,at:c,scale:u=1}){let f=new yt,h=uc(f,0,0,0),d=a==="rabbit",p=(O,q,N)=>i(O,It(N),e(q,{own:s,vary:.5}));f.scale.setScalar(u),t.add(f);let{head:_,legs:m,tail:x}=(d?yM:_M)(p,h,l),g={x:c[0],z:c[1],y:o(c[0],c[1]),a:c[2],v:0,busy:!0,root:f,size:d?.3:.6},b=null,E=!1,D=go(.5,4),M=0,A=0,S=0,w=0,v=0,y=0,C=0,B=null,L=0,z=(O,q)=>{for(let N=1;N<=6;N++)if(!r(g.x+(O-g.x)*N/6,g.z+(q-g.z)*N/6,.22))return!1;return!0},k=(O,q,N,Q)=>{for(let Z=0;Z<12;Z++){let j=O+go(-q,q),ae=go(N,Q),Y=g.x+Vi(j)*ae,te=g.z+Ca(j)*ae;if(r(Y,te,.3)&&z(Y,te))return b=[Y,te],y=0,!0}return!1};return g.notice=(O,q)=>{!b&&Hp(O-g.x,q-g.z)<6&&(B={x:O,z:q},L=go(3,6),w=0)},g.step=(O,q,N,Q)=>{let Z=Hp(N.x-g.x,N.z-g.z);if(L=Da(0,L-O),L||(B=null),C=Da(0,C-O),!C&&Z<(d?1.25:.8)&&(C=1.5,k(Ra(g.x-N.x,g.z-N.z),1.3,1.6,3)&&(E=!0)),b){let oe=b[0]-g.x,Ue=b[1]-g.z,ue=Hp(oe,Ue),ye=Gp(Ra(oe,Ue)-g.a);y+=O,g.a+=Da(-4*O,Os(4*O,ye)),g.v+=((E?d?2.4:2:d?1.1:.85)*rx(1.6,.4,kp(ye))*rx(0,.4,ue+.1)-g.v)*Os(1,O*5),(ue<.15||y>9)&&(b=null,E=!1,D=d?go(1,5):go(2,6),w=ox()<.6?1:0)}else g.v+=(0-g.v)*Os(1,O*6),D-=O,B&&(g.a+=Da(-1.5*O,Os(1.5*O,Gp(Ra(B.x-g.x,B.z-g.z)-g.a)*.8))),D<0&&!B&&(D=go(1,3),w=0,k(g.a,2.2,d?.7:1.4,d?2:4));let j=Vi(g.a)*g.v*O,ae=Ca(g.a)*g.v*O;r(g.x+j,g.z+ae,.16)?(g.x+=j,g.z+=ae):b&&(b=null,D=.6),g.y=o(g.x,g.z),M+=O*g.v/(d?.5:.62)/u;let Y=sx(d?M:M*2);Y!==v&&(v=Y,Q(g.x,g.z,g.a,.42*u));let te=Os(1,g.v/.4),V=M-sx(M),he=d?Vi(cc*Os(1,V/.7))*te:0;S+=((b||Z<3?0:w)-S)*Os(1,O*3);let ne=Z<3.2?N:B,J=ne?Da(-1,Os(1,Gp(Ra(ne.x-g.x,ne.z-g.z)-g.a))):.5*Vi(q*.6+c[0])*Vi(q*.37);A+=(J*(1-S)-A)*Os(1,O*4),g.busy=g.v>.03||S>.02&&S<.97||kp(J-A)>.1,f.position.set(g.x,g.y,g.z),f.rotation.y=g.a;let le=.16,xe=o(g.x+Vi(g.a)*le,g.z+Ca(g.a)*le)-o(g.x-Vi(g.a)*le,g.z-Ca(g.a)*le);h.position.y=d?.15*he:.012*kp(Vi(M*cc*2))*te,h.rotation.x=-Ra(xe,le*2)*.7+(d?.32*te*(V<.7?Ca(cc*V/.7)*-1:1-(V-.7)/.15)*(V>.85?0:1):0),_.rotation.set((d?.3:.95)*S+(S>.8?.06*Vi(q*9):0),A*.8,.1*Vi(q*.7+c[1])*(1-te)),d||(_.position.y=.66-.2*S,_.position.z=.38+.07*S);for(let oe of m)oe.g.rotation.x=.55*Vi((M+oe.off)*cc*2)*te;x&&x.rotation.set(.12*te-.25*(1-te),.28*Vi(q*1.5+M*5),0)},g.draw=()=>{f.updateMatrixWorld(!0),n.value.copy(f.matrixWorld).invert()},g}var cc,Os,Da,Vi,Ca,kp,Hp,Ra,dC,ox,sx,Gp,go,rx,uc,lx=gn(()=>{ti();ba();zp();({PI:cc,min:Os,max:Da,sin:Vi,cos:Ca,abs:kp,hypot:Hp,atan2:Ra,exp:dC,random:ox,floor:sx}=Math),Gp=i=>Ra(Vi(i),Ca(i)),go=(i,e)=>i+(e-i)*ox(),rx=(i,e,t)=>(t=Os(1,Da(0,(t-i)/(e-i))),t*t*(3-2*t)),uc=(i,e,t,n)=>{let s=new yt;return s.position.set(e,t,n),i.add(s),s}});function cx(){let i=[],e=[],t=[],n=[],s=new Vp,r=new Vp,o=new Vp;return{leaf(a,l,c,u,f,h,d,p,_=.3){let m=MM[a],x=a!=="plain",g=i.length/3,b=a==="petal"?-.25:.28;s.crossVectors(u,c).normalize(),r.crossVectors(c,s).normalize();let E=(D,M,A)=>{let S=(Math.abs(M)*b-D*D*.16)*h;o.copy(f).addScaledVector(r,_).addScaledVector(s,-M*_).normalize(),i.push(l.x+c.x*D*h+s.x*M*d+r.x*S,l.y+c.y*D*h+s.y*M*d+r.y*S,l.z+c.z*D*h+s.z*M*d+r.z*S),e.push(o.x,o.y,o.z),t.push(p[0]*A,p[1]*A,p[2]*A)};if(x){E(.5,0,.8),m.forEach(([M,A])=>E(M,A,1.05));let D=m.length;for(let M=0;M<D;M++)n.push(g,g+1+M,g+1+(M+1)%D)}else m.forEach(([D,M])=>E(D,M,1)),n.push(g,g+1,g+2,g,g+2,g+3)},done(){let a=new Xt;a.setIndex(n);for(let[l,c]of[["position",i],["normal",e],["color",t]])a.setAttribute(l,new _t(c,3));return a}}}var wM,EM,SM,Vp,MM,Qp,ux=gn(()=>{ti();ic();({sin:wM,cos:EM,PI:SM}=Math),Vp=H,MM={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*SM,n=e%2?.3:.56;return[.5-EM(t)*n,wM(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};Qp=new us({colorWrite:!1,depthWrite:!1,side:Pn})});function fx({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:l,screen:c,SNOW:u}){let f=(w,v,y,C)=>o(w,v,y,C,w*v>4?5:3),h=new yt,d=[],p=(w,v,y,C=0,B=1,L=.02)=>(w.position.set(v,n(v,y)-L,y),w.rotation.y=C,w.scale.setScalar(B),h.add(w),w.updateMatrixWorld(!0),w),_=(w,v,y,C=.03)=>new Ao(w,v,y,2,C),m=t(u,{vary:.25});function x(w){let v=new yt,y=3.3,C=2.9,B=1.95,L=1.6,z=.125,k=[],O=[];for(let V=0;V<8;V++){let he=z+V*.245;for(let ne of[-1,1])k.push(new Ot(z,z,y+.34,9).rotateZ(bi/2).translate(0,he,ne*(C/2-z)),new Ot(z,z,C+.3,9).rotateX(bi/2).translate(ne*(y/2-z),he+.12,0)),O.push(new Ot(.085,.085,.02,9).rotateX(bi/2).translate(ne*(y/2-z),he+.12,C/2+.16))}for(let V=0;V<6;V++){let he=B+.1+V*.245,ne=y*(1-(he-B)/L)+.1;if(ne>.3)for(let J of[-1,1])k.push(new Ot(z,z,ne,9).rotateZ(bi/2).translate(0,he,J*(C/2-z)))}e(v,It(k),t(CM)),e(v,It(O),t("#d8a583"));let q=TM(L,y/2),N=DM(L,y/2)+.5;for(let V of[-1,1]){let he=new yt;he.position.set(0,B+L+.06,0),he.rotation.z=-V*q,v.add(he),e(he,_(N,.1,C+.7),t(Ba),[V*N/2,0,0]),e(he,f(N+.1,C+.86,.3,3+V),m,[V*N/2,.17,0])}e(v,new ds(.17,C+.5,6,12).rotateX(bi/2),m,[0,B+L+.26,0]);let Q=[];for(let V=0;V<7;V++)Q.push(_(.5+.05*Wp(V*5),.21,.5+.05*bM(V*3),.05).rotateY(.12*Wp(V*7)).translate(.95,2.45+V*.2,-.55));e(v,It(Q),t("#8c7aa8")),e(v,_(.62,.16,.62,.07),m,[.95,3.9,-.55]);let Z=C/2+.02,j=t("#ffc56a",{glow:"#e08a26"}),ae=t(xo);e(v,_(.98,1.68,.1),ae,[-.55,.86,Z]),e(v,_(.8,1.54,.1),t(w),[-.55,.82,Z+.05]),e(v,new Mt(.04,8,6),t(zs),[-.27,.8,Z+.13]);let Y=r();Y.position.set(-.55,1.2,Z+.11),Y.scale.setScalar(1.05),v.add(Y);let te=(V,he,ne,J,le=.74,xe=.66)=>{let oe=new yt;oe.position.set(V,he,ne),oe.rotation.y=J,v.add(oe),e(oe,_(le+.16,xe+.16,.08),ae),e(oe,new $n(le,xe,.06),j,[0,0,.03]),e(oe,new $n(.045,xe,.05),ae,[0,0,.05]),e(oe,new $n(le,.045,.05),ae,[0,0,.05]),e(oe,f(le+.3,.24,.13,V),m,[0,-xe/2-.08,.1])};te(.78,1.1,Z,0);for(let V of[-1,1])te(V*(y/2+.02),1.1,.1,V*bi/2);return e(v,new Ot(.3,.3,.1,18).rotateX(bi/2),ae,[0,2.62,Z]),e(v,new Ot(.21,.21,.1,18).rotateX(bi/2),j,[0,2.62,Z+.03]),e(v,_(1.3,.14,.6),t(Ba),[-.55,.04,Z+.3]),e(v,f(1.36,.3,.12,5),m,[-.55,.13,Z+.5]),e(v,_(.13,.2,.13,.02),j,[.14,1.45,Z+.14]),{g:v,eaves:[-1,1].map(V=>[vo(V*(y/2+.3),B+L-g(y/2+.3,L,y),C/2+.42),vo(0,B+L-.02,C/2+.42)]),W:y,D:C}}let g=(w,v,y)=>w*v/(y/2)+.02;function b(w){let v=new yt,y=60,C=10,B=hc([[0,0,0],[0,w*.4,0],[0,w*.76,0],[.05*w,w*.93,0],[.17*w,w,0],[.3*w,w*.92,0],[.33*w,w*.78,0]],.075,y,C).toNonIndexed(),L=B.attributes.position,z=B.attributes.normal,k=[[[],[]],[[],[]]];for(let O=0;O<L.count;O+=6){let q=O/6,N=hx(q/C),Q=q%C,Z=hx((N/5+Q/C)*1)%2;for(let j=O;j<O+6;j++)k[Z][0].push(L.getX(j),L.getY(j),L.getZ(j)),k[Z][1].push(z.getX(j),z.getY(j),z.getZ(j))}k.forEach(([O,q],N)=>{let Q=new Xt;Q.setAttribute("position",new _t(O,3)),Q.setAttribute("normal",new _t(q,3)),e(v,Q,t(N?vi:xo,{vary:.3}))});for(let O of[-1,1])e(v,new Mt(1,10,8).scale(.13,.075,.05),t(fc),[O*.1,w*.6,.07],[0,0,O*.45]);return e(v,new Mt(.055,10,8),t(zs),[0,w*.6,.1]),e(v,new Mt(1,14,8).scale(.26,.1,.24),m),v}function E(){let w=new yt,v=new Ts;v.moveTo(-.95,.4),v.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),v.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),v.bezierCurveTo(-.45,.78,.3,.72,.55,.86),v.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),v.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),v.closePath();let y=(B,L)=>new tr(v,{depth:B,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,L);e(w,It([y(.05,.42),y(.05,-.47)]),t(vi)),e(w,_(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(w,_(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(w,_(.1,.6,.88),t(vi),[.9,.85,0],[0,0,-.25]);let C=[];for(let B of[-1,1]){C.push(hc([[-1.35,.1,B*.4],[-.6,.05,B*.4],[.7,.05,B*.4],[1.3,.16,B*.4],[1.58,.5,B*.4],[1.45,.78,B*.4],[1.28,.66,B*.4]],.038,40),hc([[-1.17,1.5,B*.46],[-.95,1.5,B*.46],[-.7,1.08,B*.46],[-.1,.8,B*.46],[.5,.88,B*.46],[.78,1.2,B*.46],[1.02,1.33,B*.46]],.034,40));for(let L of[-.65,.55])C.push(new Ot(.03,.03,.38,8).translate(L,.24,B*.4))}e(w,It(C),t("#e8b45a",{glow:"#4a2c08"})),e(w,new Mt(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(w,new Ot(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(w,new Gn(.12,.03,8,16).rotateX(bi/2),t(vi),[-.5,1.47,0]);for(let[B,L,z,k,O,q,N,Q]of[[.4,.32,fc,zs,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",vi,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",xo,.16,.82,-.12,-.2]]){let Z=s(B,L,z,k);Z.position.set(O,q,N),Z.rotation.y=Q,w.add(Z)}return e(w,f(.3,.96,.12,2),m,[-1.08,1.5,0]),w}function D(w){let v=new yt,y=(B,L,z,k,O,q=0)=>new Ot(B,L,z,14).translate(k,O,q),C="#2f2748";return e(v,new Ot(.36,.4,.14,20),t(Ba),[0,.1,0]),e(v,It([y(.09,.1,.36,-.12,.34),y(.09,.1,.36,.12,.34),y(.29,.21,.36,0,1.92),y(.3,.3,.05,0,1.74)]),t(C)),e(v,It([y(.09,.09,.24,-.12,.62),y(.09,.09,.24,.12,.62)]),t(xo)),e(v,It([y(.25,.29,.66,0,1.03),y(.075,.085,.56,-.34,1.08),y(.075,.085,.56,.34,1.08)]),t(w)),e(v,It([y(.295,.295,.07,0,.86),...[-1,1].map(B=>new Mt(1,12,8).scale(.14,.07,.13).translate(B*.33,1.38,0)),y(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(B=>new Mt(.034,8,6).translate(0,B,.27)),new Mt(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(v,y(.2,.2,.36,0,1.55),t("#f0b08c")),e(v,It([new Mt(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(B=>new Mt(1,10,8).scale(.07,.16,.1).translate(B*.2,1.56,-.02))]),t(u)),e(v,It([...[-1,1].map(B=>new Mt(.028,8,6).translate(B*.075,1.63,.19)),...[-1,1].map(B=>new Mt(1,8,6).scale(.08,.025,.03).rotateZ(-B*.3).translate(B*.065,1.52,.2))]),t(C)),e(v,new Mt(1,16,8).scale(.28,.09,.28),m,[0,2.11,0]),v}let M=(w,v)=>{let y=new yt;return e(y,new Mt(w,24,18),t(v,{vary:.3}),[0,w*.82,0]),e(y,new Gn(w*.985,w*.06,8,28).rotateX(bi/2+.25),t(xo),[0,w*.82,0]),e(y,new Ot(w*.22,w*.22,w*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,w*1.86,0]),e(y,new Gn(w*.13,w*.035,6,14),t(zs),[0,w*2.08,0]),y},A=vo();for(let[w,v,y,C,B]of dc){let{g:L,eaves:z}=x(B);p(L,w,v,y,C,.06),l.push([w,v,2.15*C]),c.push([w,v,2.1*C,-.5,5.2*C]);for(let[k,O]of z)for(let q=0;q<=9;q++)L.localToWorld(A.copy(k).lerp(O,q/9)),(q<9||k.x<0)&&a(A.x,A.y-.05*Wp(q/9*bi*3)**2,A.z,1.5);d.push({x:w,z:v,lamp:L.localToWorld(vo(.3,1.35,2.3)),smoke:L.localToWorld(vo(.95,4.05,-.55))})}{let[w,v,y]=ni.sleigh;p(E(),w,v,y,1.12),l.push([w,v,1.15]),c.push([w,v,1.4,0,1.6])}ni.nut.forEach(([w,v],y)=>{p(D(y?"#3f6f8f":vi),w,v,.5,.92,.05),l.push([w,v,.34])}),ni.cane.forEach(([w,v,y],C)=>{p(b(1.35+.15*(C%3)),w,v,y,1,.05),l.push([w,v,.16])});for(let[w,v,y,C]of ni.ball)p(M(y,C),w,v,w*3).rotateZ(.16),l.push([w,v,y]);ni.gifts.forEach(([w,v],y)=>{for(let[C,B,L,z,k,O,q,N]of[[.52,.4,vi,xo,0,0,0,.3],[.4,.5,fc,zs,.5,.14,0,-.4],[.34,.28,"#8a6cb0",zs,.04,0,.4,.8],[.3,.24,"#f1e4dc",vi,.3,.5,0,.2]]){let Q=p(s(C,B,L,z),w+k,v+O,N+y);Q.position.y=n(w,v)+q-.01}l.push([w+.22,v+.15,.6])});{let[w,v,y]=ni.sled,C=new yt;for(let L of[-1,0,1])e(C,_(.15,.035,1.15),t("#c98a5e"),[L*.17,.24,0]);for(let L of[-1,1])e(C,hc([[L*.2,.04,-.6],[L*.2,.03,.4],[L*.2,.12,.72],[L*.2,.3,.72]],.026,20),t(vi));for(let L of[-.35,.3])e(C,_(.5,.05,.07),t(Ba),[0,.2,L]);e(C,hc([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(xo));let B=s(.36,.28,zs,vi);B.position.set(0,.25,-.2),C.add(B),p(C,w,v,y,1.1),l.push([w,v,.5])}{let[w,v,y]=ni.wood,C=new yt,B=[],L=[];for(let z=0;z<4;z++)for(let k=0;k<6-z;k++){let O=(k-(5-z)/2)*.24,q=.13+z*.2;B.push(new Ot(.115,.115,.8,10).rotateX(bi/2).translate(O,q,0)),L.push(new Ot(.09,.09,.02,10).rotateX(bi/2).translate(O,q,.4))}e(C,It(B),t("#7a4a4a")),e(C,It(L),t("#d8a583")),e(C,f(1.1,.86,.18,4),m,[0,.86,0],[0,0,0]),p(C,w,v,y,1.1),l.push([w,v,.75])}for(let w of ni.posts){let v=w.map(([y,C])=>{let B=new yt;return e(B,new Ot(.045,.06,1.75,9),t(Ba),[0,.85,0]),e(B,new Mt(1,12,8).scale(.11,.075,.11),m,[0,1.75,0]),e(B,new Gn(.065,.024,6,14).rotateX(bi/2),t(vi),[0,1.4,0]),p(B,y,C,0,1,.04),l.push([y,C,.12]),vo(y,n(y,C)+1.62,C)});for(let y=1;y<v.length;y++){let C=v[y-1],B=v[y],L=Math.round(C.distanceTo(B)/.27),z=k=>C.clone().lerp(B,k).setY(C.y+(B.y-C.y)*k-.42*4*k*(1-k));e(h,new Ds(new Ki(Array.from({length:9},(k,O)=>z(O/8))),24,.011,5),t(Ba));for(let k=1;k<L;k++){let O=z(k/L);a(O.x,O.y-.05,O.z,1.35)}}}h.updateMatrixWorld(!0);let S=new Map;h.traverse(w=>{if(!w.isMesh)return;let v=w.geometry.index?w.geometry.toNonIndexed():w.geometry.clone();for(let y of Object.keys(v.attributes))y!=="position"&&y!=="normal"&&v.deleteAttribute(y);v.applyMatrix4(w.matrixWorld),S.has(w.material)?S.get(w.material).push(v):S.set(w.material,[v])});for(let[w,v]of S)e(i,It(v),w);return d}var bi,Wp,bM,TM,DM,hx,vo,hc,CM,Ba,vi,zs,xo,fc,Ia,yi,dc,RM,ni,dx=gn(()=>{ti();Fp();ba();({PI:bi,sin:Wp,cos:bM,atan2:TM,hypot:DM,floor:hx}=Math),vo=(...i)=>new H(...i),hc=(i,e,t=20,n=8)=>new Ds(new Ki(i.map(s=>vo(...s))),t,e,n),CM="#8f5550",Ba="#5a3440",vi="#c4433c",zs="#f0c070",xo="#f6ead8",fc="#4f8572",Ia=1.304,yi=([i,e,...t])=>[i*Ia,e*Ia,...t],dc=[[-10.2,-2.5,.6,1,vi],[2.5,-9.3,-.12,1.08,fc],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,vi]].map(yi),RM={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,vi],[.75,-5.25,.22,zs],[.3,-5.5,.3,fc],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,zs],[-9.9,2.9,.3,zs],[6.8,7.3,.28,vi]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},ni=Object.fromEntries(Object.entries(RM).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(yi)):typeof e[0]=="number"?yi(e):e.map(yi)]))});function px(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,l=(f,h)=>FM(qp(h.x-f.x,h.z-f.z)-f.a),c=(f,h)=>IM(h.x-f.x,h.z-f.z),u=(f,h)=>c(f,h)+Xp(l(f,h));return e.step=(f,h,d,p,_)=>{s+=((p?0:_)-s)*pc(1,f*(p?.22:.5)),n+=f*(1.55+2.6*s),e.breath=mc(n)*(.75+.5*s),e.calm+=((p?1:0)-e.calm)*(1-PM(-f*(p?1.6:6))),e.sway=mc(h*.43)*e.calm;let m=0,x=0;if(!p)e.what=null,t=1;else{if(t-=f,e.what&&(a=Xp(l(d,e.what))>1.75||c(d,e.what)>(e.what.big||6.5)?a+f:0,a>.5&&(e.what=null,t=pc(t,.4))),t<0){let E=i().filter(D=>D!==e.what&&c(d,D)<(D.big||5.5)&&c(d,D)>.5&&Xp(l(d,D))<1.5).sort((D,M)=>u(d,D)-u(d,M));e.what=Af()<.16?null:E[LM(Af()**1.8*pc(4,E.length))]||null,t=e.what?3+Af()*3.5:1.4+Af()*1.6,a=0}e.what?(m=Yp(-1.05,pc(1.05,l(d,e.what))),x=Yp(-.32,pc(.3,.7*qp(1.4+(d.y||0)-e.what.y,c(d,e.what))))):(m=.3*mc(h*.31),x=-.08*Yp(0,mc(h*.23)))}let g=p?13:40,b=p?7:12;r+=((m-e.yaw)*g-r*b)*f,e.yaw+=r*f,o+=((x-e.pitch)*g-o*b)*f,e.pitch+=o*f},e}var mc,BM,Xp,pc,Yp,IM,qp,PM,Af,LM,FM,mx=gn(()=>{({sin:mc,cos:BM,abs:Xp,min:pc,max:Yp,hypot:IM,atan2:qp,exp:PM,random:Af,floor:LM}=Math),FM=i=>qp(mc(i),BM(i))});function xx({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:l,far:c}){let[u,f]=yo,h=n(u,f),d=t(l,{vary:.25}),p=(C,B,L,z=0)=>C.translate(u+B,n(u+B,f+L)+z,f+L);a.push(...Kp),e(i,p(new Ot(.5,.56,.05,24),0,0,.01),t("#4a3550"));let _=[],m=[];for(let C=0;C<10;C++){let B=C/10*2*Ac+.1*ar(C*5),L=.125+.025*ar(C*7),z=.6*Ax(B),k=.6*ar(B);_.push(p(new _r(L,1).scale(1.15,.85,.95).rotateY(C*1.7),z,k,.06)),C%3!==1&&m.push(p(new Mt(L*.82,10,7).scale(1.1,.4,.95),z*1.05,k*1.05,.06+L*.68))}e(i,It(_),t("#7d6f9c")),e(i,It(m),d);let x=[],g=[];for(let C=0;C<6;C++){let B=C/6*2*Ac+.3,L=.62+.06*ar(C*3),z=k=>k.rotateX(-L).translate(0,.3,.25).rotateY(B).translate(u,h+.02,f);x.push(z(new Ot(.052,.072,.86,9))),g.push(z(new Ot(.044,.044,.02,9).translate(0,.435,0)))}e(i,It(x),t("#6d3f3c",{glow:"#2a0a04"})),e(i,It(g),t("#d8a583")),e(i,new Mt(1,16,8).scale(.3,.1,.3).translate(u,h+.05,f),t("#ff7a2a",{glow:"#e0561a"}));let b=[],E=[],D=[];for(let[C,B,L]of gx){let z=k=>p(k.rotateY(L),C,B,.15);b.push(z(new Ot(.18,.19,1.15,12).rotateZ(Ac/2)));for(let k of[-1,1])E.push(z(new Ot(.145,.145,.02,12).rotateZ(Ac/2).translate(k*.578,0,0)));D.push(z(s(1.02,.3,.1,3+C).translate(0,.18,0)))}e(i,It(b),t("#7a4a4a")),e(i,It(E),t("#d8a583")),e(i,It(D),d);let M={depthWrite:!1,transparent:!0,blending:Ji,blendSrcAlpha:Zi,blendDstAlpha:En},A={t:{value:0},at:{value:new H(u,h+.06,f)},size:{value:1}},S=new Nt(new wn(2,1).translate(0,.5,0),new Jt({...M,uniforms:A,blendSrc:Dr,blendDst:nr,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));S.frustumCulled=!1,S.renderOrder=3,i.add(S);let w=r(3),v=new Nt(new wn(2,2).rotateX(-Ac/2).scale(2.7,1,2.7).translate(u,h+.05,f),new Jt({...M,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:En,blendDst:En,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));v.renderOrder=2,v.layers.set(c),i.add(v),w.position.set(u,h+.55,f);let y=0;return{x:u,z:f,lamp:new H(u,h+.8,f+.15),power:1,draw(C,B){let L=this.power=1+.09*ar(C*7.1)+.06*ar(C*11.7+1)+.05*ar(C*17.3);A.t.value=C,A.size.value=.97+.06*ar(C*2.3),w.scale.setScalar(2.5*L*(1+.4*B)),w.material.opacity=.55+.4*B,v.material.uniforms.k.value=L*(.16+.34*B)},sparks(C,B){Math.random()<C*9&&B(1,[u,h+.55,f],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(y-=C)<0&&(y=.7,B(1,[u,h+1.35,f],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var Ac,ar,Ax,yo,gx,Kp,vx=gn(()=>{ti();ba();({PI:Ac,sin:ar,cos:Ax}=Math),yo=[-1.3,-.75],gx=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],Kp=[[...yo,.62],...gx.flatMap(([i,e,t])=>[-.32,.32].map(n=>[yo[0]+i+n*Ax(t),yo[1]+e-n*ar(t),.24]))]});function yx(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new H(1,1,1)},lp:n,rch:Ps},a=new Jt({uniforms:o,vertexShader:zM(e),fragmentShader:kM,transparent:!0,depthWrite:!1,blending:Ji,blendSrc:En,blendDst:nr,blendSrcAlpha:Zi,blendDstAlpha:En}),l=new lt,c=(_,m)=>{let x=new ca,g=new wn(2,2);x.index=g.index,x.setAttribute("position",g.attributes.position),x.instanceCount=_.length;let b={};for(let[M,A]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let S=b[M]=new hs(new Float32Array(_.length*A),A);m&&(S.usage=Nh),x.setAttribute(M,S)}let E=(M,{at:A,color:S,light:w=1,move:v,shape:y,size:C,vel:B,when:L=0,seed:z=[Fr(),Fr(),Fr(),Fr()]})=>{l.set(S),b.base.set(A,M*3),b.tint.set([l.r*w,l.g*w,l.b*w],M*3),b.vel.set(B,M*4),b.look.set([OM[y],C,NM[v],L],M*4),b.seed.set(z,M*4)};_.forEach((M,A)=>E(A,M));let D=new Nt(x,a);return D.frustumCulled=!1,D.renderOrder=4,i.add(D),{put:E,at:b}},u=[];for(let{n:_,at:m,color:x,size:g,vel:b,...E}of s)for(let D=0;D<_;D++)u.push({...E,at:m?m():[Sn(-13,13),Sn(0,9),Sn(-7.5,5)],color:[].concat(x)[D%[].concat(x).length],size:Sn(...g),vel:b()});for(let _=0;_<t;_++)for(let m=0;m<r;m++)u.push({at:[0,0,0],color:m%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:Sn(.09,.15),vel:[_,0,0,0]});c(u);let f=96,h=c(Array.from({length:f},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),d=0,p=!1;return{toss(_,[m,x,g],[b,E,D],{color:M,shape:A="flake",size:S=[.03,.05],wide:w=.6,life:v=[.8,1.5],fall:y=1.2,light:C=1,spot:B=.16}){for(let L=0;L<_;L++)h.put(d,{at:[m+Sn(-B,B),x,g+Sn(-B,B)],color:[].concat(M)[UM(Fr()*[].concat(M).length)],light:C,move:"toss",shape:A,size:Sn(...S),vel:[b+Sn(-w,w),E*Sn(.6,1.3),D+Sn(-w,w),o.t.value],seed:[Sn(...v),Fr(),Fr(),y]}),d=(d+1)%f;p=!0},draw(_,m){o.t.value=_,o.cx.value=m;let x=o.dark.value=xn.n,g=xn.red*.35;if(o.day.value.set(1-.8*x,1-.74*x-.12*g,1-.56*x-.3*g),p){p=!1;for(let b of Object.values(h.at))b.needsUpdate=!0}}}}var Fr,UM,Sn,NM,OM,zM,kM,_x=gn(()=>{ti();ya();({random:Fr,floor:UM}=Math),Sn=(i,e)=>i+(e-i)*Fr(),NM={drift:0,hover:1,ember:2,toss:3},OM={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},zM=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,kM=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var Lx={};Bo(Lx,{make:()=>sb});function YM(i){let e=new hn(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:ji,wrapS:Fi,wrapT:Fi,anisotropy:4}),t=new Jt({depthTest:!1,vertexShader:em,fragmentShader:"varying vec2 v;"+Fa+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Nt(new wn(2,2),t);n.frustumCulled=!1;let s=new Ei;s.add(n),i.setRenderTarget(e),i.render(s,new Hi),i.setRenderTarget(null),rm.value=e.texture}function Pt(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(Zp[r])return Zp[r];let o=new Er({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=Ur,a.uniforms.wv=$p,a.uniforms.wk=xf,a.uniforms.edge=ec,a.uniforms.rch=Ps,a.uniforms.wm=Zh,a.uniforms.bk=Bx,a.uniforms.dabs=rm,a.uniforms.own=s===!0||!s?Ix:vf[s-2],a.uniforms.fbt=As,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Fa+sm+Px+Rx).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),Zp[r]=o}function kt(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Nt(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function Ex(i,e,t,n=0,s=6){let r=new Ao(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a),u=o.getZ(a),f=ht(Cn(l)/i,Cn(u)/e)*2;o.setY(a,c+(c>0?.12*t*im(l*2+n,u*2):-.55*t*ht(0,f-.72)*(1.1+We(l*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function tm(i,e){Gs=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?Kt(.25,.62):0,l=Kt(-.2,.45)+(r?0:.3),c=Kt(.42,.62),u=new _r(c,e),f=u.attributes.position;for(let h=0;h<f.count;h++){let d=f.getX(h),p=f.getY(h),_=f.getZ(h),m=1+.09*im(d*6+r,_*6+p*5);f.setXYZ(h,d*m,p*m,_*m)}t.push(u.translate(an(o)*a,1.25+l,We(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+l)*.38+c*.47,0))}let s=r=>{let o=ex(It(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function KM(i,e){let t=new yt,[n,s]=tm(e,4);return kt(t,new Ot(.08,.12,.9,8),Pt("#6a3a3c"),[0,.4,0]),kt(t,n,Pt("#5f68b8")),kt(t,s,Pt(Nr,{vary:.3})),t.scale.setScalar(i),t}function JM(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let l=a/(e-1),c=i*.345*(1-l*.7),u=i*(e>5?.25:.28),f=i*(.075+.665*l),h=Kt(0,6.28),d=m=>new wr(m.map(x=>new ve(...x)),t);n.push(r(d([[c*.5,.035*u],[c*.93,-.035*u],[c,.015*u],[c*.965,.075*u],[c*.5,.52*u],[.001,u]]).translate(0,f,0)));let p=d([[c*.72,.27*u],[c*.83,.215*u],[c*.82,.265*u],[c*.47,.62*u],[.001,1.05*u]]),_=p.attributes.position;for(let m=0;m<_.count;m++){let x=_.getX(m),g=_.getZ(m),b=yf(g,x),E=Vt(.45,.8,dt(x,g)/c),D=1+.055*E*(We(b*5+h)+.7*We(b*8+h*2));_.setX(m,x*D),_.setZ(m,g*D),_.setY(m,_.getY(m)-E*.05*u*We(b*5+h))}p.computeVertexNormals(),s.push(r(p.translate(0,f,0))),o.push([c,f,u])}return o}function ZM(i,e){Gs=e;let t=new yt,n=[],s=[],r=[],o=i>3;JM(i,o?6:5,o?64:36,n,s).forEach(([c,u,f],h)=>{let d=(o?17:10)-h*(o?2:1);for(let p=0;p<d;p++){let _=p*6.283/d+h+Kt(-.07,.07),m=c*Kt(.74,.97);r.push([an(_)*m,u+(c-m)/c*f+.075*f+.02,We(_)*m])}}),kt(t,new Ot(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Pt("#6a3a3c")),kt(t,It(n),Pt(Sx.green)),kt(t,It(s),Pt(Sx.snow,{vary:1})).castShadow=!1;let l=new Ts(Array.from({length:10},(c,u)=>{let f=u*fn/5+fn/2,h=(u%2?.42:1)*.085*i**.6;return new ve(an(f)*h,We(f)*h)}));return kt(t,new tr(l,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Pt("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function jM(i,e){Gs=e;let t=cx(),n=[],s=[],r=new mn,o=new mn,a=new mn,l=new mn,c=new mn,u=new mn,f=new yt,h=[],d=[],p=[],_=ht(5,Math.round(i*1.9)),m=i*.33;for(let D=0;D<_;D++){let M=D/_,A=m*(1-M)**.85+.05,S=i*(.12+.8*M),w=i*.9/_*1.75,v=Kt(0,6.28),y=22;{let L=new ps(A*.72,w,18,2,!0).translate(0,S+w*.5,0);h.push(L),d.push(new ps(A*.95,w*.7,14,1,!0).translate(0,S+w*.2,0))}let C=Math.round(4+A*9);for(let[L,z]of[[0,0],[1,.5]])for(let k=0;k<C;k++){let O=v+(k+.35*D+z)/C*6.283,q=A*(L?.8:1+.1*We(O*7+v)),N=S+w*(L?.52:.36),Q=.16*i/3*(.6+A*.5),Z=i>3?1:.6,j=te=>r.set(an(O)*q*te,N-(Q+w*.3)*te+Q*.75*te*te*te,We(O)*q*te),ae=Math.round((5+q*9)*Z),Y=(.09+.055*A)*(i>3?1:.8);if(!(We(O)<-.45)){l.set(an(O),.75,We(O)).normalize(),c.set(an(O),-.25,We(O)).normalize(),u.set(-We(O),0,an(O));for(let te=0;te<=ae;te++)for(let V of te===ae?[0]:[-1,1,.25]){let he=.22+.78*te/ae,ne=(.55+.6*he)*Kt(.82,1.2);j(he),o.copy(c).multiplyScalar(V===.25?.8:.75).addScaledVector(u,V===.25?Kt(-.4,.4):V).add(a.set(0,V===.25?.55:Kt(-.28,.08),0)).normalize();let J=Y*Kt(.85,1.3)*(1.25-.45*he);t.leaf("plain",r,o,a.set(0,1,0),l,J*1.25,J*.36,[ne*.95,ne,ne*Kt(.85,1.02)],.45)}if(Hs()<.85){let te=Kt(.3,.5),V=Kt(.82,1),he=4,ne=Y*Kt(.75,1.1),J=n.length/3;for(let le=0;le<=he;le++){let xe=te+(V-te)*le/he,oe=We(fn*(.12+.82*le/he))*ne*Kt(.85,1.15);j(xe);for(let[Ue,ue]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Ue*oe,r.y+.02+ue*oe*.55,r.z+u.z*Ue*oe)}for(let le=0;le<he;le++)for(let xe=0;xe<3;xe++){let oe=J+le*4+xe;s.push(oe,oe+1,oe+4,oe+1,oe+5,oe+4)}}}}let B=Math.round(4+A*9);for(let L=0;L<B;L++){let z=v+(L+.35*D)/B*6.283,k=1+.1*We(z*7+v);p.push([an(z)*A*k*.97,S+w*.36-(.16*i/3*(.6+A*.5)*.25+w*.3)+.05*We(L*2.4)-.02,We(z)*A*k*.97])}}kt(f,new Ot(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Pt("#5a3440"));let x=new Xt().setAttribute("position",new _t(n,3));x.setIndex(s),x.computeVertexNormals(),kt(f,It(h),Pt("#23483f",{vary:.8}));let g=Pt("#478270",{vary:.8});g.side=Pn,g.vertexColors=!0,kt(f,t.done(),g).castShadow=!1,kt(f,It(d),Qp);let b=kt(f,x,Pt(Nr,{vary:.31}));b.material.side=Pn,b.castShadow=!1;let E=new Ts(Array.from({length:10},(D,M)=>{let A=M*fn/5+fn/2,S=(M%2?.42:1)*.085*i**.6;return new ve(an(A)*S,We(A)*S)}));return kt(f,new tr(E,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Pt("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:f,bulbs:p}}function nm(i,e,t,n){let s=new yt;kt(s,new Ao(i,e,i,2,.02),Pt(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])kt(s,new $n(r,e*1.03,o),Pt(n),[0,e/2,0]);for(let r of[-1,1])kt(s,new Gn(i*.15,i*.045,6,14),Pt(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function $M(){let i=new yt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new ve(...n));kt(i,new wr(new eo(e).getPoints(18),20),Pt("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Ot(.092,.104,.042,18).translate(0,.021,0),new Ot(.062,.086,.036,18).translate(0,.358,0),new Gn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new Ds(new Ki(e.map(s=>new mn(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*fn/3+.3));return kt(i,It(t.map(n=>n.toNonIndexed())),Pt("#5a3440")),i}function eb(){let i=nm(.3,.23,"#c97fae","#ffd9a0");return kt(i,new Mt(.045,12,8),Pt("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function Mx(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Oi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function tb(){let i=new yt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+Kt(-.03,.03);e.push(new Mt(1,6,5).scale(.055,.026,.03).rotateZ(s+Kt(.4,1.6)).translate(an(s)*r,We(s)*r,Kt(-.02,.035))),n%7===0&&t.push(new Mt(.022,8,6).translate(an(s)*.17,We(s)*.17,.05))}kt(i,It(e),Pt("#3f7564")),kt(i,It(t),Pt("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])kt(i,new Mt(1,10,8).scale(.07,.04,.025),Pt("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function bx(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=Dx(r),a=Cx(r)+i;for(let l of[o-a,o+a])e.push(dn.x+r*dn.c+l*dn.s,-(dn.z-r*dn.s+l*dn.c),0);if(n){let l=(n-1)*2;t.push(l+1,l+3,l+2,l+1,l+2,l)}}let s=new Xt;return s.setAttribute("position",new _t(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function ib(i,e,t=12,n=6e3){let s=new Map,r=new mn,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let l=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(l.isMeshLambertMaterial||l===Qp)||l.transparent||a.matrixWorld.determinant()<=0)return;let c=[l.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(c);u||s.set(c,u=[]),u.push(a)});for(let a of s.values()){await e();let[l]=a,c=l.material.vertexColors,u=a.reduce((b,E)=>b+E.geometry.attributes.position.count,0),f=new Float32Array(u*3),h=new Float32Array(u*3),d=c&&new Float32Array(u*3).fill(1),p=new Map,_=0,m=a.reduce((b,E)=>b+(E.geometry.index||E.geometry.attributes.position).count,0),x=m>n*3;for(let b of a){let{position:E,normal:D,color:M}=b.geometry.attributes,A=b.geometry.index;o.getNormalMatrix(b.matrixWorld);for(let S=0;S<E.count;S++)r.fromBufferAttribute(E,S).applyMatrix4(b.matrixWorld).toArray(f,(_+S)*3),r.fromBufferAttribute(D,S).applyMatrix3(o).normalize().toArray(h,(_+S)*3),d&&M&&(d[(_+S)*3]=M.getX(S),d[(_+S)*3+1]=M.getY(S),d[(_+S)*3+2]=M.getZ(S));for(let S=0,w=(A||E).count;S<w;S+=3){let v=_+(A?A.getX(S):S),y=_+(A?A.getX(S+1):S+1),C=_+(A?A.getX(S+2):S+2),B=x?cn((f[v*3]+f[y*3]+f[C*3])/3/t)*1e3+cn((f[v*3+2]+f[y*3+2]+f[C*3+2])/3/t):0,L=p.get(B);L||p.set(B,L=[]),L.push(v,y,C)}_+=E.count,b.removeFromParent()}let g={position:new un(f,3),normal:new un(h,3),...d&&{color:new un(d,3)}};for(let b of p.values()){let E=new Xt,D=new Ni;for(let A in g)E.setAttribute(A,g[A]);E.setIndex(u>65535?new er(b,1):new $s(b,1));for(let A of b)D.expandByPoint(r.fromArray(f,A*3));E.boundingBox=D,E.boundingSphere=D.getBoundingSphere(new qi);let M=new Nt(E,l.material);M.castShadow=l.castShadow,M.receiveShadow=l.receiveShadow,M.renderOrder=l.renderOrder,M.layers.mask=l.layers.mask,M.matrixAutoUpdate=!1,i.add(M)}}}async function sb(i,e,t,n={}){let s=n.rest||(()=>{});YM(i);let r=new Ei;r.background=new lt("#b48bb4"),r.fog=new yl("#a585bd",35,56);let o=new zl("#fff",fn*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new wn(2,2,260,194).rotateX(-fn/2),l=a.attributes.position;await s();for(let P=0;P<l.count;P++){let U=l.getX(P),K=l.getZ(P),ee=44*U*(.4+.6*U*U),re=34*K*(.33+.67*K*K);l.setX(P,ee),l.setZ(P,re),l.setY(P,Nn(ee,re))}await s(),a.computeVertexNormals();{let P=kt(r,a,Pt(Nr,{freq:.6,vary:.35}));P.castShadow=!1,P.renderOrder=1}let c=[[ln[0],ln[1]-1,2.9,0,7]],u=[],f=(P,U,K,ee=0,re=1)=>(P.position.set(U,Nn(U,K)-.02,K),P.rotation.y=ee,P.scale.setScalar(re),r.add(P),P),h=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([P,U,K,ee])=>[P,U,K*Ia,ee*Ia]),d=(P,U,K)=>ks(P,U)>.9&&!Kp.some(([ee,re])=>dt(P-ee,U-re)<1)&&dt(P-yo[0],U-yo[1])>2&&dt(P-Un[0],U-Un[1])>K&&dt(P-ln[0],U-ln[1])>4.6&&dt(P-Jp[0],U-Jp[1])>1.8&&!dc.some(([ee,re])=>dt(P-ee,U-re)<3.1||U>re&&U-re<6&&Cn(P-ee)<2.4)&&!h.some(([,,ee,re])=>dt(P-ee,U-re)<1.7)&&![ni.sleigh,ni.sled,ni.wood,...ni.nut,...ni.cane,...ni.gifts,...ni.ball,...ni.posts.flat()].some(([ee,re])=>dt(P-ee,U-re)<1.5),p=0;for(let[P,U,K]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let ee=P*Ia,re=U*1.15,be=dn.x+ee*dn.c+re*dn.s,Fe=dn.z-ee*dn.s+re*dn.c;d(be,Fe,1.8)&&(await s(),f(KM(K,16+p*3),be,Fe,p*1.7),u.push([be,Fe,.42*K]),c.push([be,Fe,1.05*K,.5*K,2.6*K]),p++)}{let P=[[],[],[]],U=[[],[],[]],K=[],ee=[];for(let re=0;re<5;re++)await s(),ee.push([tm(301+re*7,3),tm(301+re*7,2)]);Gs=2718;for(let re=0,be=0;re<104&&be<9e3;be++){let Fe=Kt(-31,31),de=Kt(-29,6),Me=1.5+2.9*Hs()**1.5,Je=Me*1.1,at=Kt(.55,.98);if(!(de<-14.5||Cn(Fe)>17.4)||ks(Fe,de)<.9+Je||!d(Fe,de,3)||dc.some(([yn,ri])=>dt(Fe-yn,de-ri)<3.6+Je)||u.some(([yn,ri,ss])=>dt(Fe-yn,de-ri)<ss+Je*.6)||K.some(([yn,ri,ss])=>dt(Fe-yn,de-ri)<(ss+Je)*at))continue;let Ve=de<-19||Cn(Fe)>23,st=Nn(Fe,de)-.16*Me,nt=Kt(0,6.28),qt=Kt(.92,1.2),Wt=ee[cn(Hs()*5)][Ve?1:0],nn=yn=>yn.scale(Me,Me*qt,Me).rotateY(nt).translate(Fe,st,de),[Hn,Bn,fi]=Ve?U:P;fi.push(nn(new Ot(.08,.12,.9,7).translate(0,.4,0))),Hn.push(nn(Wt[0].clone())),Bn.push(nn(Wt[1].clone())),K.push([Fe,de,Je]),u.push([Fe,de,.3+Me*.2]),re++,re%8===0&&await s()}for(let[re,be,Fe]of[P,U])for(let de of[kt(r,It(Fe),Pt("#6a3a3c")),kt(r,It(re),Pt("#525aa8")),kt(r,It(be),Pt(Nr,{vary:.3}))])de.castShadow=re===P[0]&&de.material!==Pt("#6a3a3c"),re===U[0]&&de.layers.set(_o)}Gs=99,await s();{let P=[],U=new Mt(1,14,9);for(let K=0;K<300;K++){let ee=Kt(-21,21),re=Kt(-13,14),be=Kt(.08,.3),Fe=Hs()*3;ks(ee,re)>.75&&!dc.some(([de,Me])=>dt(ee-de,re-Me)<2.2)&&P.push(U.clone().scale(be*1.4,be*.7,be).rotateY(Fe).translate(ee,Nn(ee,re)+be*.1,re))}kt(r,It(P),Pt(Nr)).layers.set(_o)}{let[P,U]=Jp,K=Nn(P,U),ee=new yt;ee.position.set(P,K-.05,U),ee.rotation.y=.35,r.add(ee);for(let[re,be]of[[.46,.4],[.33,1.03],[.23,1.5]])kt(ee,gf,Pt(Nr,{vary:.25}),[0,be,0],[0,0,0],re);for(let re of[-1,1])kt(ee,gf,Pt("#2a2346"),[re*.075,1.56,.2],[0,0,0],.028);for(let re of[.95,1.1])kt(ee,gf,Pt("#2a2346"),[0,re,.325],[0,0,0],.03);kt(ee,new ps(.04,.2,10).rotateX(fn/2),Pt("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),kt(ee,new Gn(.25,.055,8,20).rotateX(fn/2),Pt("#c4433c"),[0,1.3,0]),u.push([P,U,.5])}let _=jp.map(()=>[]),m=[],x=(P,U,K,ee=1)=>_[cn(Hs()*10)%7%4].push([P,U,K,ee]),g=new yt,b=jp.map(()=>[]),E=[];r.add(g),g.position.set(ln[0],Nn(...ln)-.04,ln[1]),g.scale.setScalar(xc),await s();for(let[P,U,K,ee]of[[5.9,7,...ln],...h]){await s();let{g:re,bulbs:be}=P>3?jM(P,U):ZM(P,U),Fe=Nn(K,ee)-.04;if(u.push([K,ee,P>3?3.1:P*.2]),P>3){g.add(re);for(let de of be)b[cn(Hs()*10)%7%4].push([...de,1.55]);E.push([0,P*1.03,0,P]);continue}re.position.set(K,Fe,ee),r.add(re),c.push([K,ee,P*.36,0,P*1.1]);for(let de of be)x(de[0]+K,de[1]+Fe,de[2]+ee,1);m.push([K,Fe+P*1.03,ee,P])}await s();let D=fx({scene:r,add:kt,paint:Pt,height:Nn,present:nm,wreath:tb,snowSlab:Ex,hang:x,block:u,screen:c,SNOW:Nr}),M={value:0};await s();for(let[P,U,K]of[[r,_,m],[g,b,E]]){let ee=U.flatMap((Ve,st)=>Ve.map(nt=>[...nt,...jp[st]])),re=ee.length,be=new Float32Array(re+K.length).map(()=>Hs()),Fe="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",de=new Oi(new Mt(1,8,6),new Jt({uniforms:{t:M},vertexShader:Fe+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),re),Me=new Oi(new wn(2,2),new Jt({uniforms:{t:M},transparent:!0,depthWrite:!1,blending:Ji,blendSrc:En,blendDst:En,blendSrcAlpha:Zi,blendDstAlpha:En,vertexShader:Fe+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),re+K.length),Je=new ut,at=new lt;ee.forEach(([Ve,st,nt,qt,Wt,nn],Hn)=>{de.setMatrixAt(Hn,Je.makeScale(.042*qt,.048*qt,.042*qt).setPosition(Ve,st,nt)),de.setColorAt(Hn,at.set(nn).lerp(new lt(Wt),.35)),Me.setMatrixAt(Hn,Je.makeScale(.2*qt,.2*qt,.2*qt).setPosition(Ve,st,nt)),Me.setColorAt(Hn,at.set(nn))}),K.forEach(([Ve,st,nt,qt],Wt)=>{let nn=.19*qt;Me.setMatrixAt(re+Wt,Je.makeScale(nn,nn,nn).setPosition(Ve,st,nt)),Me.setColorAt(re+Wt,at.set("#ffb848"))});for(let Ve of[de,Me])Ve.geometry.setAttribute("ph",new hs(be,1)),Ve.frustumCulled=!1,P.add(Ve);Me.renderOrder=3}await s();for(let[P,U,K,ee,re,be,Fe]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let de=nm(P,U,K,ee);de.position.set(re,Nn(ln[0]+re,ln[1]+be)-Nn(...ln)+.02,be),de.rotation.y=Fe,g.add(de),u.push([ln[0]+re*xc,ln[1]+be*xc,P*xc*.75])}let A=320,S=new Oi(new Mt(1,10,5).scale(.058,.01,.115),Pt("#b3a6dc"),A),w=new ut,v=new Ui,y=new Kn,C=new mn(1,1,1),B=new mn,L=new mn(0,0,0),z=new mn;for(let P=0;P<A;P++)S.setMatrixAt(P,w.compose(z.set(0,-9,0),y.identity(),L));S.frustumCulled=!1,S.layers.set(_o),r.add(S);let k=0,O=new Kn,q=new mn(0,1,0),N=new mn,Q=(P,U,K,ee=1)=>{if(ks(P,U)<.26)return;let re=Nn(P,U);N.set(re-Nn(P+.1,U),.1,re-Nn(P,U+.1)).normalize(),O.setFromUnitVectors(q,N),S.setMatrixAt(k++%A,w.compose(z.set(P,re+.001,U),y.setFromEuler(v.set(0,K,0)).premultiply(O),B.setScalar(ee))),S.instanceMatrix.needsUpdate=!0};await s();let Z=new ac(bx(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new mn(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:nb}});Z.rotation.x=-fn/2,Z.material.side=Pn,Z.frustumCulled=!1,r.add(Z);let j=Z.material.uniforms;j.lp.value=Ur.value,j.bk.value=Bx.value,j.dabs.value=rm.value,j.fbt.value=As.value,j.moon.value=jh.value,j.edge.value=ec.value,j.wv.value=$p.value;let ae=new Nt(bx(.25),new Ul({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));ae.rotation.x=-fn/2,ae.position.y=.005,ae.receiveShadow=!0,ae.frustumCulled=!1,r.add(ae),await s();let Y=(()=>{let P=document.createElement("canvas");P.width=P.height=128;let U=P.getContext("2d"),K=U.createRadialGradient(64,64,0,64,64,64);K.addColorStop(0,"rgba(255,214,140,1)"),K.addColorStop(.12,"rgba(255,170,80,.55)"),K.addColorStop(.4,"rgba(255,120,60,.14)"),K.addColorStop(1,"rgba(255,100,60,0)"),U.fillStyle=K,U.fillRect(0,0,128,128);let ee=new Ml(P);return ee.colorSpace=pi,ee})(),te=P=>{let U=new El(new ra({map:Y,blending:Ji,blendSrc:Dr,blendDst:En,blendSrcAlpha:Zi,blendDstAlpha:En,depthWrite:!1,transparent:!0,fog:!1}));return U.scale.setScalar(P),r.add(U),U};await s();let V=xx({scene:r,add:kt,paint:Pt,height:Nn,snowSlab:Ex,glow:te,glowTex:Y,block:u,SNOW:Nr,far:_o}),he=[...D,V];await s(),await ib(r,s),await s();let ne=60,J=8,le={lamp:Mx(r,$M(),ne),gift:Mx(r,eb(),ne)},xe=new Oi(new wn(2,2),new Jt({uniforms:{map:{value:Y}},transparent:!0,depthWrite:!1,blending:Ji,blendSrc:En,blendDst:En,blendSrcAlpha:Zi,blendDstAlpha:En,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ne);xe.frustumCulled=!1,xe.renderOrder=3,xe.count=0,r.add(xe);let oe=new Oi(new wn(2,2).rotateX(-fn/2),new Jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:Ji,blendSrc:En,blendDst:En,blendSrcAlpha:Zi,blendDstAlpha:En,uniforms:{map:{value:Y}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ne);oe.frustumCulled=!1,oe.renderOrder=2,oe.count=0,oe.layers.set(_o),r.add(oe);let Ue=new Nt(new wn(1,1).rotateX(-fn/2),new Jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:Ji,blendSrc:Dr,blendDst:nr,blendSrcAlpha:Zi,blendDstAlpha:En}));Ue.renderOrder=2,r.add(Ue),await s();let ue=uf({add:kt,ball:gf,capsule:qM,paint:Pt},!1,hf());ue.root.scale.setScalar(1.06),r.add(ue.root);let ye=te(1.25),Ee=[],Ye=P=>(U,K,ee)=>ks(U,K)>.35&&Cn(U)<On.x&&Cn(K)<On.z&&!u.some(([re,be,Fe])=>dt(U-re,K-be)<Fe+ee)&&![...kn,...Ee].some(re=>{if(re===P())return!1;let be=dt(U-re.x,K-re.z);return be<(re.size?.95:.55)&&be<dt(P().x-re.x,P().z-re.z)});for(let[P,U]of[{at:yi([-.4,-2.3,.9]),red:!0,horn:1},{at:yi([-3.1,.9,1.7]),size:.9},{at:yi([-4.2,1.3,2.4]),size:.62,lead:1},{at:yi([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:yi([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:yi([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let K=ix({add:kt,paint:Pt,scene:r,glow:te,tag:P+2,own:vf[P],height:Qi,free:Ye(()=>K),...U,lead:U.lead&&Ee[U.lead]});Ee.push(K)}for(let P of[{kind:"rabbit",fur:"#a9785f",at:yi([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:yi([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:yi([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:yi([-.6,-6.3,.4]),scale:1.1}]){await s();let U=Ee.length,K=ax({add:kt,paint:Pt,scene:r,tag:U+2,own:vf[U],height:Qi,free:Ye(()=>K),...P});Ee.push(K)}let Pe=Ee[0],qe=9,Ge=40,it=Array.from({length:qe},(P,U)=>new mn(Un[0],Nn(...Un)+1.4-U*.07,Un[1])),rt=new Oi(new Mt(1,12,8),Pt("#f6ead8",{own:!0}),Ge);rt.castShadow=!0,rt.frustumCulled=!1,r.add(rt),Gs=5;let bt=new us({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let W=Array.from({length:600},()=>[Kt(-11,11),Kt(0,11),Kt(-11,11),.014+.034*Hs()**2.2,Kt(.45,.95),Kt(0,6)]),rn=new Oi(new _r(1,0),bt,W.length);rn.frustumCulled=!1,rn.layers.set(_o),r.add(rn);let Et=Array.from({length:60},()=>({p:new mn(0,-9,0),v:new mn,life:0})),en=0,Ce=new Oi(new Mt(1,6,4),new us({color:"#e9e2ff",fog:!1}),Et.length);Ce.frustumCulled=!1,r.add(Ce);let Tt=new mi(27,1,1,90);Tt.layers.enable(_o),Z.getReflectionCamera(Tt).layers.set(0);let Xe=new Jt({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new ve},f:{value:33},size:{value:new ve},fbt:As},vertexShader:em,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Fa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),xt=new Ei,F=new Hi,R=new Nt(new wn(2,2),Xe);R.frustumCulled=!1,xt.add(R);let $=P=>new hn(1,1,{type:Ln,depthBuffer:!1,...P}),we=$(),ge=$(),Re=$(),Le=$(),pe=$(),me=$(),Be=$({type:ei}),Ke=$({minFilter:jt,magFilter:jt}),G=$({minFilter:jt,magFilter:jt}),fe=$({type:ei,minFilter:jt,magFilter:jt});Xe.uniforms.bl.value=Le.texture;let Se=pe,Te=me,De=(P,U,K={})=>new Jt({depthTest:!1,depthWrite:!1,defines:K,uniforms:U,vertexShader:em,fragmentShader:P}),Ie=(P,U)=>{R.material=P,i.setRenderTarget(U),i.render(xt,F)},mt={value:yc.look},_e=De(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:Xe.uniforms.a,d:Xe.uniforms.d,px:Xe.uniforms.px,f:Xe.uniforms.f,bs:Xe.uniforms.bs},{BLUR:18}),ct={a:{value:we.texture},d:Xe.uniforms.d,px:Xe.uniforms.px,size:Xe.uniforms.size,f:Xe.uniforms.f,bs:Xe.uniforms.bs,m:{value:null},look:mt,fbt:As},je="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Fa+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `,ke=De(je+`float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,ct),St=De(je+"uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}",{...ct,dir:{value:new ve}}),An=De("uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}",{m:ct.m,old:{value:null},shift:{value:new ve},k:{value:1}}),_i=`vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`,Qa=De(je+"void main(){"+_i+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,ct,{TAPS:2}),Eo=De(je+"void main(){"+_i+" gl_FragColor=vec4(e,R,1.);}",ct),Tc=new Uint8Array(65536);Gs=19;for(let P=0;P<65536;P++)Tc[P]=Hs()*256;let Ws=new xr(Tc,256,256,pa);Ws.wrapS=Ws.wrapT=Fi,Ws.magFilter=Ws.minFilter=jn,Ws.needsUpdate=!0;let Mn={c0:{value:Be.texture},f0:{value:Ke.texture},b:{value:3},k:{value:yc.power},gr:{value:yc.stroke},ice:{value:new ve},body:{value:new ve},size:ct.size,px:ct.px,tx:{value:new ve},grit:{value:Ws},look:mt,fbt:As,st:{value:G.texture},fr:{value:fe.texture},ice0:{value:new ve},body0:{value:new ve},ice1:{value:new ve},body1:{value:new ve}},is="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Fa+`
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`,So=De(is+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,Mn),Wa=De(is+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,Mn),Xa=De(is+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,Mn);function Mo(P,U,K){let ee=ht(1,cn(P*vc.pic)),re=ht(1,cn(U*vc.pic));for(let be of[we,Be,Ke])be.setSize(ee,re);Le.setSize(ht(1,ee>>1),ht(1,re>>1));for(let be of[ge,Re,pe,me])be.setSize(ht(1,ee>>2),ht(1,re>>2));_e.defines.BLUR!==K.blur&&(_e.defines.BLUR=K.blur,_e.needsUpdate=!0),Mn.tx.value.set(1/ee,1/re),fe.setSize(P,U),G.setSize(ht(1,cn(Ct*K.marks)),ht(1,cn(Tn*K.marks)))}let bo=(P,U)=>(P.project(Tt),U.set((P.x*.5+.5)*Ct,(P.y*.5+.5)*Tn)),To=new mn,Xs=new ve,Gr=new mn(Un[0],0,Un[1]-3),ur=new ve,Ya=new ve,Dc=new ve,qa=0,Ka=0,Cc=0,I=!1,X=null;function ce(P,U){let K=U||!P,ee=Cc++%3;if(qa+=P,Ka+=P,bo(To.copy(Gr),ur),dt(Gr.x-zt.x,Gr.z-zt.z)>7&&(Dc.copy(ur),Gr.set(zt.x,0,zt.z-1.5),bo(To.copy(Gr),ur),Ya.add(Dc).sub(ur)),Mn.ice.value.copy(ur).add(Ya),bo(To.set(T.x,T.y+.8,T.z),Mn.body.value),Ie(_e,Le),Ie(Xe,we),K||ee===0){Ie(ke,ge),ct.m.value=ge.texture,St.uniforms.dir.value.set(1,0),Ie(St,Re),ct.m.value=Re.texture,St.uniforms.dir.value.set(0,1),Ie(St,ge),ct.m.value=ge.texture;let re=An.uniforms;re.old.value=Te.texture,re.k.value=U?1:1-gc(-Ka*5),re.shift.value.set((Mn.ice.value.x-Xs.x)/Ct,(Mn.ice.value.y-Xs.y)/Tn),Ie(An,Se),[Se,Te]=[Te,Se],Xs.copy(Mn.ice.value),Ka=0,ct.m.value=Te.texture,Ie(Eo,Ke)}ct.m.value=Te.texture,Ie(Qa,Be),ct.m.value=null,(K||ee===1)&&(Mn.b.value+=qa/yc.period,qa=0,Mn.ice0.value.copy(Mn.ice.value),Mn.body0.value.copy(Mn.body.value),Ie(So,G)),(K||ee===2)&&(Mn.ice1.value.copy(Mn.ice.value),Mn.body1.value.copy(Mn.body.value),Ie(Wa,fe)),Ie(Xa,X)}let ie=new hn(8,2,{depthBuffer:!1}),se=De("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Be.texture},r:{value:new Rt}}),Ne=new Uint8Array(64),Ze=async(P,U,K,ee)=>(se.uniforms.r.value.set(P,U,K,ee),Ie(se,ie),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(ie,0,0,8,2,Ne),Ne),Oe=(P,U)=>{let K=an(bn),ee=We(bn),re=(at,Ve)=>{let st=at*K-Ve*ee,nt=33-(at*ee+Ve*K);return[st,nt]},be=[Nn(...ln)+6.35*xc,ln[1]],Fe=[T.y,ht(T.z,1.5)],de=0,Me=22;for(let at=0;at<12;at++){let Ve=([qt,Wt])=>{let[nn,Hn]=re(qt-.4,Wt-de);return nn/Hn*66/Me},st=Ve(be),nt=Ve(Fe);Me*=(st-nt)/(P-U),Me=ht(16,wt(40,Me)),de-=((Ve(be)+Ve(Fe))/2-(P+U)/2)*Me/2/ee}let Je=Pa(ln[0],T.x,.5);return{x:Je,z:de+1.4,size:ht(Me,(ht(Cn(T.x-Je),Cn(ln[0]-Je)+1.6)+1.9+.45*ht(0,Cn(ln[0]-Je)-6))*2/Tt.aspect)}},He=t()?0:1,tt=null,ot=null,Dt=!1,et=!1,ft,on=18,tn=null,Qt=!1,bn=.66,$e=.1,Rn=0,Ct=0,Tn=0,zn=()=>{let P=getComputedStyle(document.documentElement);return[P.scrollPaddingTop,P.scrollPaddingRight,P.scrollPaddingBottom,P.scrollPaddingLeft].map(U=>parseFloat(U)||0)},Vr=[0,0,0,0];function Ci(P=Rn){Rn=P,Vr=zn(),Ct=ot?540:ht(1,e.clientWidth),Tn=ot?960:ht(1,e.clientHeight);let U=wx[Rn],K=ot?2:n.dpr||wt(vc.dpr,ht(1,devicePixelRatio||1)),ee=wt(K,Tx(26e5/(Ct*Tn))),re=ht(1,cn(Ct*ee)),be=ht(1,cn(Tn*ee));(e.width!==re||e.height!==be)&&i.setDrawingBufferSize(Ct,Tn,ee);let Fe=ht(1,cn(re*vc.pic)),de=ht(1,cn(be*vc.pic)),Me=!I&&ft&&ft.width===Fe&&ft.height===de&&ft.samples===U.edge;I=!1,Me||(ft&&(ft.depthTexture.dispose(),ft.dispose()),ft=new hn(Fe,de,{type:Ln,samples:U.edge,depthTexture:new fs(Fe,de)})),Z.getRenderTarget().setSize(ht(1,cn(re*U.mirror)),ht(1,cn(be*U.mirror))),Xe.uniforms.a.value=ft.texture,Xe.uniforms.d.value=ft.depthTexture,Xe.uniforms.px.value.set(1/Ct,1/Tn),Xe.uniforms.size.value.set(Ct,Tn),Mo(re,be,U),Tt.aspect=Ct/Tn,Qt=Tt.aspect>1.15;let Je=Qt?10:12*ht(1,.6/Tt.aspect);bn=Qt?.6:.66,tn=null,Tt.clearViewOffset(),on=Je,Xe.uniforms.bs.value=ht(.55,wt(1,Tn/Je/85)),Me||(wi=!0),Bi=!0}let hi=yx(r,{LAMP:sm,LAMPS:_c,lamps:Ur,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[Sn(-14,14),Sn(.3,3.4),Sn(-10,8)],vel:()=>[Sn(.2,.5),Sn(.2,.5),Sn(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[Sn(1,2),Sn(-.06,.04),0,Sn(.7,1.3)]}]}),Lt=0,Dn=!1,Ri=gp(r),Yt=px(()=>[{x:V.x,z:V.z,y:V.lamp.y,big:7},{x:ln[0],z:ln[1],y:5.5,big:12},...kn.map(P=>({x:P.x,z:P.z,y:P.y+.2+P.up})),...Ee.map(P=>({x:P.x,z:P.z,y:P.y+1.1*P.size,big:7})),...u.filter(([P,U])=>dt(P-T.x,U-T.z)<9).map(([P,U])=>({x:P,z:U,y:Nn(P,U)+1,big:9}))]),T={x:Un[0],z:Un[1],y:Nn(...Un),vx:0,vz:0,a:fn,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},pt=2,wi=!0,Tm=1,Bi=!0,Rc=!1,Bc=null,Av=new mn(0,1,0),kn=[],Ic=Array.from({length:J},()=>({w:null,k:0})),Dm=(P,U,K,ee,re)=>{let be=K-ln[0],Fe=ee-ln[1],de=dt(be,Fe);de<3.8&&de>.01&&(K=ln[0]+be/de*3.8,ee=ln[1]+Fe/de*3.8);for(let[Je,at,Ve,st,nt]of c){let qt=at-ee,Wt=K-Je;qt>st&&qt<nt&&Cn(Wt)<Ve&&(K=Je+(Wt<0?-Ve:Ve))}[K,ee]=Tf(K,ee,.15);let Me={id:P,kind:U,x:K,z:ee,y:Qi(K,ee),turn:(K*7.3+ee*3.1)%.9,born:re,mark:-9,lit:re<0,up:0};if(U!=="gift"){let Je=Cn(We(K*12.9+ee*78.2)*437.5)%1,at=.3;Me.tall=1.5+.45*Je,Me.beat=Je*6.283,Me.lean=new Kn().setFromUnitVectors(Av,new mn(Qi(K-at,ee)-Qi(K+at,ee),2*at,Qi(K,ee-at)-Qi(K,ee+at)).normalize())}return kn.push(Me),Bi=!0,Me},gv=P=>{for(let U=kn.length-1;U>=0;U--)kn[U].id!=null&&!P.some(K=>K.id===kn[U].id)&&kn.splice(U,1);for(let U of P.slice(-ne+1)){if(kn.some(ee=>ee.id===U.id))continue;let K=kn.find(ee=>ee.id==null&&dt(ee.x-U.x,ee.z-U.z)<.02);K?K.id=U.id:Dm(U.id,U.kind,U.x,U.z,U.fresh?pt:-9)}for(let U of Ic)U.w&&!kn.includes(U.w)&&(U.w=null,U.k=0);Bi=!0,t()&&(pt+=2,fr(.03))},Tf=(P,U,K=.25)=>{[P,U]=XM(P,U);for(let[ee,re,be]of u){let Fe=P-ee,de=U-re,Me=dt(Fe,de),Je=be+K;if(Me<Je){let at=Me>1e-4?Je/Me:1;P=ee+(Me>1e-4?Fe:Je)*at,U=re+(Me>1e-4?de:0)*at}}return[P,U]},Do=.24,Wi=cn(On.x*2/Do)+1,Cm=cn(On.z*2/Do)+1,Df=P=>[P%Wi*Do-On.x,cn(P/Wi)*Do-On.z],Ja=(P,U,K=.27)=>Cn(P)<=On.x&&Cn(U)<=On.z&&!u.some(([ee,re,be])=>dt(P-ee,U-re)<be+K),hr=Array.from({length:Wi*Cm},(P,U)=>Ja(...Df(U)));{let P=new Uint8Array(hr.length),U=[cn((Un[1]+On.z)/Do)*Wi+cn((Un[0]+On.x)/Do)];for(P[U[0]]=1;U.length;){let K=U.pop(),ee=K%Wi;for(let re of[ee&&K-1,ee<Wi-1&&K+1,K-Wi,K+Wi])re!==!1&&hr[re]&&!P[re]&&(P[re]=1,U.push(re))}P.forEach((K,ee)=>{hr[ee]=!!K})}let Pc=(P,U)=>!u.some(([K,ee,re])=>{let be=U[0]-P[0],Fe=U[1]-P[1],de=ht(0,wt(1,((K-P[0])*be+(ee-P[1])*Fe)/(be*be+Fe*Fe||1)));return dt(P[0]+be*de-K,P[1]+Fe*de-ee)<re+.27}),Rm=(P,U,K)=>{let ee=-1,re=1e9;for(let be=0;be<hr.length;be++)if(K(be)){let[Fe,de]=Df(be),Me=dt(Fe-P,de-U);Me<re&&(re=Me,ee=be)}return ee},Bm=(P,U)=>{let K=[T.x,T.z];if(Ja(P,U,.27)&&Pc(K,[P,U]))return[[P,U]];let ee=Rm(...K,Ve=>hr[Ve]),re=new Float32Array(hr.length).fill(1e9),be=new Int32Array(hr.length).fill(-1),Fe=[[ee]];re[ee]=0;for(let Ve=0;Ve<Fe.length;Ve++)for(let st of Fe[Ve]||[]){if(cn(re[st]*2)!==Ve)continue;let nt=st%Wi,qt=cn(st/Wi);for(let Wt=-1;Wt<=1;Wt++)for(let nn=-1;nn<=1;nn++){let Hn=nt+Wt,Bn=qt+nn,fi=Bn*Wi+Hn;if(Hn<0||Bn<0||Hn>=Wi||Bn>=Cm||!hr[fi])continue;let yn=re[st]+(Wt&&nn?1.414:1);yn<re[fi]-.001&&(re[fi]=yn,be[fi]=st,(Fe[cn(yn*2)]||=[]).push(fi))}}let de=Rm(P,U,Ve=>re[Ve]<1e9),Me=[];for(let Ve=de;Ve>=0;Ve=be[Ve])Me.unshift(Df(Ve));Ja(P,U,.27)&&Pc(Me.at(-1),[P,U])&&Me.push([P,U]);let Je=[],at=K;for(let Ve=0;Ve<Me.length;){let st=Me.length-1;for(;st>Ve&&!Pc(at,Me[st]);)st--;Je.push(at=Me[st]),Ve=st+1}return Je},Cf=(P,U,K=!0)=>{[P,U]=Tf(P,U,.45),T.a=La(T.a+T.spin),T.spin=T.spinV=0,T.run=dt(P-T.x,U-T.z)>Xn.far,T.path=Bm(P,U),T.best=99,T.stuck=T.tries=0,T.drop=Rc,Rc=!1,K&&ks(P,U)<0&&j.rp.value.set(P,U,pt)},Im="lamp",Qr=(P,U,K,ee,re)=>{for(let be=0;be<P;be++){let Fe=Et[en++%Et.length];Fe.p.set(U,T.y+.03,K),Fe.v.set(ee+(Math.random()-.5)*.7,.35+Math.random()*.7,re+(Math.random()-.5)*.7),Fe.life=.5+Math.random()*.3}},Pm=()=>{let P=We(T.a),U=an(T.a),K=P>=-.2?1:-1,ee=Dm(null,Im,T.x+P*.28-U*K*.46,T.z+U*.28+P*K*.46,pt);Bc={x:ee.x,z:ee.z},Pe.visit(ee.x,ee.z,T);for(let re of Ee)re!==Pe&&re.notice(ee.x,ee.z)},Lm=()=>{T.drop&&(Im=T.drop,T.drop=!1,ks(T.x,T.z)<-.1?(T.spinV=T.yaw>=0?1:-1,T.spinT=0,T.spin=0,Qr(8,T.x,T.z,T.vx*.6,T.vz*.6)):(T.give=Ea,Pm()))};function Fm(P){let U=ks(T.x,T.z)<-.1;T.ice+=((U?1:0)-T.ice)*wt(1,P*5);let K=0,ee=0;if(T.path.length&&!T.spinV&&!T.give&&!T.fall){let[de,Me]=T.path[0],Je=de-T.x,at=Me-T.z,Ve=dt(Je,at),st=T.path.length===1,nt=dt(T.vx,T.vz);if(Ve<(st?U?.4:.12:Pc([T.x,T.z],T.path[1])?ht(U?.8:.3,nt*.34):.3)&&(!st||!U||nt<.4))T.path.shift(),T.best=99,T.stuck=0,st&&Lm();else{let qt=U?T.glide?ht(Xn.top,nt):T.hurry?Xn.rush:Xn.careful:T.cap+=((T.run?Xn.run:Xn.walk)-T.cap)*wt(1,P*3.2),Wt=st?wt(qt,U?.15+Ve*.5:.16+Ve*1.55):qt;K=Je/Ve*Wt,ee=at/Ve*Wt}if(T.path.length){let qt=dt(T.path[0][0]-T.x,T.path[0][1]-T.z);qt<T.best-.05?(T.best=qt,T.stuck=0):(T.stuck+=P)>1.2&&(T.stuck=0,T.best=99,++T.tries>6?(T.path=[],Lm()):T.path=Bm(...T.path.at(-1)))}}else T.stuck=0;if((!T.path.length||U)&&(T.cap=wt(Xn.run,dt(T.vx,T.vz))),T.hurry=T.fall?0:ht(0,T.hurry-P),T.hurryK+=((U&&T.hurry?1:0)-T.hurryK)*wt(1,P*6),T.glide=U&&(!T.hurry||T.fall>0)&&(T.run||dt(T.vx,T.vz)>Xn.glide||T.fall>0),U&&!T.fall&&!T.spinV&&!T.give){let de=dt(T.vx,T.vz),Me=(!T.wasIce&&de>4?40:0)+ht(0,de-2.4)*.1;Math.random()<Me*P&&(T.fall=1e-4,T.glide=!0,Qr(14,T.x,T.z,T.vx*.5,T.vz*.5))}if(U&&!T.wasIce&&(T.next=.8+Math.random()*.9),T.skid){let de=T.skid;T.skid+=P,T.skid>Xn.skid?T.skid=0:de<.42&&T.skid>=.42&&U&&!T.spinV&&!T.fall&&(T.doom||Math.random()<1/8)&&(T.fall=1e-4,T.glide=!0,T.doom=!1,Qr(12,T.x,T.z,T.vx*.5,T.vz*.5));let Me=1+.5*Vt(.3,0,T.skid)-.75*Vt(.3,.6,T.skid)*Vt(1.25,.85,T.skid);T.skid&&!T.glide&&(K*=Me,ee*=Me)}else if(U&&!T.fall&&!T.spinV&&!T.give&&T.path.length&&!T.hurry){let de=dt(T.vx,T.vz),Me=T.path.at(-1),Je=cn(T.ph/fn);if(T.next-=de*P,T.next<0&&de>.55&&dt(Me[0]-T.x,Me[1]-T.z)>1.4&&(T.glide||Je!==Lt)){T.skid=1e-4,T.next=2.8+Math.random()*2.4,T.foot=Je%2?1:0,T.glide||(T.vx*=1.4,T.vz*=1.4);let at=T.foot?1:-1;Qr(9,T.x+We(T.a)*.3+an(T.a)*.09*at,T.z+an(T.a)*.3-We(T.a)*.09*at,T.vx*.9,T.vz*.9)}}if(T.dash=U&&T.hurry&&!T.fall&&dt(T.vx,T.vz)>1.3?T.dash+P:0,T.dash>T.nerve&&!T.skid&&!T.spinV&&!T.give&&(T.skid=1e-4,T.doom=!0,T.dash=0,T.nerve=.8+Math.random()*.8,T.foot=cn(T.ph/fn)%2?1:0,Qr(10,T.x,T.z,T.vx*.8,T.vz*.8)),T.skid||(T.doom=!1),T.skidK=Vt(0,.15,T.skid)*Vt(.84,.42,T.skid),U&&!T.glide){let de=1-gc(-P*2.6);T.vx+=(K-T.vx)*de,T.vz+=(ee-T.vz)*de}else if(U){let de=K-T.vx,Me=ee-T.vz,Je=dt(de,Me),at=T.path.length&&!T.spinV&&!T.fall?wt(Je,Xn.push*P):0;Je>1e-4&&(T.vx+=de/Je*at,T.vz+=Me/Je*at);let Ve=gc(-P*(T.fall?.9:Xn.slip));T.vx*=Ve,T.vz*=Ve}else{let de=T.fall?3:5,Me=wt(1,P*15);T.ax+=((K-T.vx)*de-T.ax)*Me,T.az+=((ee-T.vz)*de-T.az)*Me,T.vx+=T.ax*P,T.vz+=T.az*P}if(U&&(T.ax=T.az=0),T.wasIce=U,T.face!=null&&(T.fall&&T.fall<.4?T.a+=La(T.face-T.a)*wt(1,P*14):T.face=null),T.fall&&(T.fall+=P,T.fall>Xn.fall&&(T.fall=0)),T.spinV){T.spinT+=P/1.4;let de=wt(1,T.spinT),Me=1-(1-de)**2.4;T.spin=T.spinV*Me*fn*2,de>=1&&(T.a=La(T.a+T.spin),T.spin=T.spinV=0,T.give=Ea,Pm())}let re=dt(T.vx,T.vz),be=T.a;{let de=re>.08&&!T.spinV&&!T.fall?La(yf(T.vx,T.vz)-T.a)*(U?1.7:6.5):0;T.turn+=(de-T.turn)*wt(1,P*14),T.a+=T.turn*P}T.yaw+=(La(T.a-be)/ht(P,1e-4)-T.yaw)*wt(1,P*4),T.x+=T.vx*P,T.z+=T.vz*P;{let[de,Me]=Tf(T.x,T.z);if(T.tries<2)for(let Je of Ee){let at=de-Je.x,Ve=Me-Je.z,st=dt(at,Ve),nt=.2+.42*Je.size;st<nt&&st>.01&&(de=Je.x+at/st*nt,Me=Je.z+Ve/st*nt)}{let Je=de-T.x,at=Me-T.z,Ve=dt(Je,at);if(Ve>1e-6){let st=wt(0,(T.vx*Je+T.vz*at)/Ve);T.vx-=st*Je/Ve,T.vz-=st*at/Ve}}T.x=de,T.z=Me}T.y+=(Qi(T.x,T.z)-T.y)*wt(1,P*14),T.runK+=((T.ice<.5&&!T.fall?Vt(2.7,4.2,re):0)-T.runK)*wt(1,P*4);let Fe=(1-T.ice)*wt(1,re/.5)*(T.fall?0:1);T.careK+=((T.ice>.5&&!T.glide&&re>.06?1:0)-T.careK)*wt(1,P*5),T.ph+=P*fn*2*re*(T.fall?0:T.ice<.5?1/(1.4+1.2*T.runK):T.careK/(.62+.5*T.hurryK))*(1-T.skidK),T.give=ht(0,T.give-P);{Yt.step(P,pt,T,re<.08&&!T.spinV&&!T.give&&!T.fall&&!T.skid,wt(1,re/Xn.walk));let de=cn(T.ph/fn),Me=T.a+T.spin;if(de!==Lt&&T.careK>.5&&(Lt=de,Qr(2,T.x,T.z,0,0)),de!==Lt&&(Lt=de,Fe>.3)){let at=de%2?1:-1,Ve=T.x+an(Me)*.1*at,st=T.z-We(Me)*.1*at;Q(Ve,st,Me),hi.toss(3,[Ve,T.y+.04,st],[-T.vx*.2,.5,-T.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let Je=Yt.breath<-.2;if(Je!==Dn&&(Dn=Je,Je&&Yt.calm>.5)){let at=Me+Yt.yaw;hi.toss(3,[T.x+We(at)*.24,T.y+1.5,T.z+an(at)*.24],[We(at)*.32,.1,an(at)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}T.ice>.5&&re>.7&&Math.random()<P*6*re&&Qr(1,T.x,T.z,T.vx*.5,T.vz*.5);for(let de of Ee)de.step(P,pt,T,Q);dt(V.x-zt.x,V.z-zt.z)<14&&V.sparks(P,hi.toss);for(let de of D)dt(de.x-zt.x,de.z-zt.z)<13&&Math.random()<P*2.2&&hi.toss(1,de.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});et||(He=ht(0,He-P/(Dt?1.6:8))),Om(),ue.top.updateWorldMatrix(!0,!1),Um.copy(ue.top.matrixWorld).invert(),ue.top.localToWorld(it[0].copy(xv));for(let de=1;de<qe;de++){let Me=it[de],Je=de/8;Me.x+=P*(.4+.3*We(pt*1.7+de*.5))*Je,Me.y+=P*(-2.3+.5*We(pt*2.6-de*.9)+wt(.6,re*.45))*Je,Me.z+=P*.25*We(pt*2.1-de*.7)*Je;for(let at=0;at<2;at++){Me.applyMatrix4(Um);let Ve=dt(Me.x,Me.z)||1,st=Me.y>1.2?.15:.21+.1*Vt(1.1,.5,Me.y);Ve<st&&(Me.x*=st/Ve,Me.z*=st/Ve),Me.applyMatrix4(ue.top.matrixWorld),z.copy(Me).sub(it[de-1]),Me.copy(it[de-1]).addScaledVector(z,.085/(z.length()||1))}}for(let de of Et)de.life>0&&(de.life-=P,de.v.y-=3.2*P,de.p.addScaledVector(de.v,P),de.p.y<T.y+.01&&(de.life=0))}let xv=new mn(0,1.29,-.115),Um=new ut,Zn={x:Un[0],z:Un[1]},zt={x:Un[0],z:Un[1]},Gt={px:0,pz:0,zoom:1},Rf=Y0(.34,1.2);function Nm(P,U,K){let ee=dt(U.vx,U.vz),re=U.fall,be=U.ice,Fe=U.runK,de=wt(1,ee/.5)*(1-be)*(re?0:1),Me=We(U.ph)*de,Je=U.spinV?We(wt(1,U.spinT)*fn)**.5:0,at=P.root,Ve=R0(U.give),st=K.breath*K.calm,nt=re?Vt(.08,.5,re)*(1-Vt(Xn.fall-1.1,Xn.fall-.15,re)):0,qt=re?We(wt(1,re/.55)*fn):0,Wt=re?We(Vt(Xn.fall-1.4,Xn.fall-.1,re)*fn):0,nn=be*(1-nt)*(We(pt*3.1)*.55+We(pt*5.3)*.3)*wt(1,.25+ee/1.6+.5*U.careK),Hn=Fe*de*(.035*Cn(an(U.ph))-.045)+U.careK*(.012*Cn(an(U.ph))-.05),Bn=U.skid,fi=U.skidK*(1-nt),yn=U.foot?1:-1,ri=1-nt,ss=Vt(0,.18,Bn)*Vt(.7,.36,Bn)*ri,Wr=Vt(.56,.84,Bn)*Vt(1.28,.92,Bn)*ri,Ae=Vt(0,.12,Bn)*Vt(Xn.skid,.9,Bn)*ri,Ut=Ae*We(Bn*8.5)*yn,sn=U.hurryK*U.careK*(1-U.skidK)*ri;P.slide.k=fi,P.slide.at[U.foot]=[.44,.035+.09*Vt(0,.2,Bn)*Vt(.62,.3,Bn),-.42,.1*yn],P.slide.at[1-U.foot]=[-.15,0,.3,-.08*yn],at.position.set(U.x,U.y,U.z),at.rotation.set((.06+.14*Fe)*de*wt(1,ee/1.5)-.04*be*wt(1,ee)*(1-nt)-.35*qt-.1*ss+.05*Wr,U.a+U.spin,.05*nn+.12*qt*We(re*9)+.13*Ut),P.pelvis(-.06*be*(1-nt)-.015*de+Hn+st*.004-(HM-.14)*nt-.085*fi-.03*Wr,.1*nt-.05*fi,.02*de+.03*Fe*de+.04*be*(1-nt)+.01*Ve-st*.008-.58*nt+.75*Wt-.26*ss+.16*Wr+.04*sn,K.yaw*.2*K.calm-.3*yn*fi,.018*K.sway+.03*nn+.1*Ut);let rs=U.careK*(1-nt),Co=We(U.ph),Xr=de*(.13+.13*Fe+(.05+.03*Fe)*an(U.ph*2-.5))+be*(1-nt)*(.17+.045*We(pt*1.9))+.045*rs*an(U.ph*2)+.26*Ve+.025*st+.045*K.calm*We(pt*.37)+.22*nt-.12*Wt-.24*ss+.22*Wr+.1*sn,ja=-(.14+.08*Fe)*Me-.1*rs*Co+K.yaw*.16*K.calm+.16*yn*fi,Ro=.055*Me-.08*K.sway-.06*nn-.14*Ut;if(P.bend(Xr,ja,Ro),P.body.scale.set(1+.012*st,1+.009*st,1+.026*st),nt>.02||Wt>.02){let Yr=.52*nt*(1-.6*Wt);P.foot(0,Pa(.12,Yr-.03,ht(nt,Wt)),0,-.35*nt,-.12*nt),P.foot(1,Pa(-.12,Yr+.06,ht(nt,Wt)),0,-.35*nt,.12*nt)}else if(be<.5)P.gait(U.ph,1.4+1.2*Fe,.15+.85*Fe,de/ht(.5,1-be));else if(U.careK>.05&&!U.spinV)P.gait(U.ph,.62+.5*U.hurryK,.3*U.hurryK,U.careK);else{let Yr=U.spinV?0:.25+.75*wt(1,ee/.9);P.foot(0,.13*Yr,0,0,-.09),P.foot(1,-.13*Yr,0,0,.09)}let Uf=.38+.55*Fe,vs=qt*(1-nt);P.arm[0].rotation.set(-.7*Xr+Uf*Me-2*vs+.85*nt-1.1*Wt-Ae*(1.25+1.05*We(Bn*12.5))+.7*sn*We(U.ph),0,-.09-.7*be*(1-nt)-.75*Je-.022*st+.12*nn-.5*vs-.25*nt-.75*Ae),P.elbow[0].rotation.x=-.25-.2*Cn(Me)-.25*be*(1-nt)-.9*Fe*de+.2*nt+.3*Ae,P.arm[1].rotation.set(-.04-.85*Xr-.12*Me-.38*Ve-1.4*vs+.7*nt-.6*Wt-Ae*(.95-.8*We(Bn*12.5))-.35*sn*We(U.ph),0,.13+.35*be*(1-nt)+.6*Je+.022*st-.08*nn+.45*vs+.3*nt+.8*Ae),P.elbow[1].rotation.x=-.96+.4*Ve+.45*Je+.5*vs+.3*nt+.6*Ae,P.hang(.12*Me+.1*wt(1,ee/2)+We(pt*2)*.05+.4*qt*We(re*11)+.45*Ae*We(Bn*11),-.22*Je+.1*nn+.25*Ut),P.head.rotation.x=.04-.6*Xr+.14*Ve+K.pitch-.02*st+.25*nt-.2*qt+.16*ss-.2*Wr,P.head.rotation.y=K.yaw*(1-.36*K.calm)*(1-nt)+(.12+.07*Fe)*Me+.08*rs*Co,P.head.rotation.z=-.6*Ro}let Om=()=>Nm(ue,T,Yt),xs=U0({scene:r,paint:Pt,glow:te,owns:vf.slice(10),tag:12,pose:Nm,surface:Qi,field:On,icy:(P,U)=>ks(P,U)<-.1,MOVE:Xn}),zm=-1;function fr(P){hi.draw(pt,zt.x),Ri(),r.background.copy(xn.sky),r.fog.color.copy(xn.fog),j.rch.value=Ps.value,Om(),Cn(xn.hour-zm)>.03&&(zm=xn.hour,Bi=!0);let U=xn.n,K=ue.root,ee=dt(T.vx,T.vz),re=new Ki(it);for(let Ae=0;Ae<Ge;Ae++){let Ut=Ae/(Ge-1);re.getPoint(Ut,z),rt.setMatrixAt(Ae,w.makeScale(.04+.012*Ut,.045,.04+.012*Ut).setPosition(z))}rt.instanceMatrix.needsUpdate=!0,K.updateMatrixWorld(!0),ue.lantern.localToWorld(z.set(0,-.212,0));let be=1+.07*We(pt*7.3)+.05*We(pt*11.9);ye.position.copy(z),ye.scale.setScalar(1.3*be*(1+.55*U)),Ur.value[0].set(z.x,z.y,z.z,.5*be*(1+.5*U));let Fe=wt(1,ee/.6);Ue.visible=!T.fall,Ue.position.set(T.x,T.y+.012,T.z),Ue.rotation.y=T.a+T.spin,Ue.scale.set(.62,1,.5+.3*Fe),Ue.material.uniforms.k.value=(.3+.3*T.ice)*(1-.4*U);let de={lamp:0,gift:0},Me=0,Je=t();kn.forEach((Ae,Ut)=>{Ae.lit||(Ae.lit=!0,Bi=!0,hi.toss(Ae.kind==="gift"?14:26,[Ae.x,Ae.y+.3,Ae.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let sn=pt-Ae.born,rs=sn>1.6?1:Vt(0,.55,sn)*(1+.16*We(wt(1,sn/1.6)*fn)),Co=pt-Ae.mark,Xr=Co<3.2?We(Co/3.2*fn)*(.75+.25*an(Co*7)):0;sn<4.4&&(Bi=!0);let ja=0,Ro=0;if(Ae.tall){let $a=Je?1:Vt(.5,4.2,sn);Ae.up=$a*(Ae.tall+(Je?0:.07*We(pt*.9+Ae.beat))),Je||(ja=$a*.05*We(pt*.55+Ae.beat*2),Ro=$a*.06*We(pt*.8+Ae.beat*3))}let Uf=Ae.kind==="gift"?.55:1,vs=sn>=0&&sn<3?Uf*Vt(.12,.5,sn)*Vt(2.8,.6,sn):0;if(vs>Me){Me=vs;let $a=wt(1,ht(0,sn-.12)/2.4);$p.value.set(Ae.x,Ae.y+.3,Ae.z,5.2*(1-(1-$a)**2.2)),xf.value=1.15*vs}Ae.glow=rs*(1+1.1*vs)*(1+.9*Xr)*(1+.06*We(pt*2.7+Ae.z*3)),le[Ae.kind].set(de[Ae.kind]++,w.compose(z.set(Ae.x+ja,Ae.y-.012+Ae.up,Ae.z),y.setFromEuler(v.set(Ro,Ae.turn,-Ro*.7)),B.setScalar(1.18*rs+.001)));let Yr=(Ae.kind==="gift"?.52:.62)*(1+.75*U)*wt(Ae.glow,2);w.makeScale(Yr,1,1).setPosition(Ae.x+ja,Ae.y+.25+Ae.up,Ae.z),w.elements[5]=(Ae.kind==="gift"?.6:.8)+.5*Xr,xe.setMatrixAt(Ut,w),Ae.tall&&oe.setMatrixAt(de.lamp-1,w.compose(z.set(Ae.x,Ae.y+.02,Ae.z),Ae.lean,B.set(1.15,ht(.001,.34*(.45+.75*U)*wt(Ae.glow,1.8)*wt(1,Ae.up)),1.15)))}),oe.count=de.lamp,oe.visible=de.lamp>0,oe.instanceMatrix.needsUpdate=!0,Me||(xf.value=0),j.wk.value=xf.value;for(let Ae in le)le[Ae].done(de[Ae]);xe.count=kn.length,xe.visible=kn.length>0,xe.instanceMatrix.needsUpdate=!0;for(let Ae of Ee)Ae.root.visible=dt(Ae.x-zt.x,Ae.z-zt.z)<9+on/Gt.zoom*(.6+.5*Tt.aspect)||ot||He>0,Ae.draw(pt,U);xs.all.length&&xs.draw(pt,U,Ae=>dt(Ae.x-zt.x,Ae.z-zt.z)<9+on/Gt.zoom*(.6+.5*Tt.aspect)||ot||He>0);for(let Ae=1;Ae<_c;Ae++)Ur.value[Ae].w=0;let at=Ae=>dt(Ae.x-zt.x,Ae.z-zt.z)-(Ic.some(Ut=>Ut.w===Ae)?1:0),Ve=[...kn].sort((Ae,Ut)=>at(Ae)-at(Ut)).slice(0,J),st=Ve.filter(Ae=>!Ic.some(Ut=>Ut.w===Ae)),nt=P?wt(1,P*1.6):1;Ic.forEach((Ae,Ut)=>{Ae.w&&!Ve.includes(Ae.w)?(Ae.k=ht(0,Ae.k-nt),Ae.k||(Ae.w=null)):Ae.w&&(Ae.k=wt(1,Ae.k+nt)),!Ae.w&&st.length&&(Ae.w=st.shift(),Ae.k=Ae.w.born<0&&!wi&&P?0:1);let sn=Ur.value[Ut+1];Ae.w?sn.set(Ae.w.x,Ae.w.y+.3+Ae.w.up*.5,Ae.w.z,ht(1e-4,(Ae.w.kind==="gift"?.3:.4)*(1+.9*U)*Ae.k*Ae.w.glow)):sn.set(0,-9,0,1e-4)}),W.forEach((Ae,Ut)=>{let sn=((Ae[1]-pt*Ae[4]*.7)%11+11)%11;rn.setMatrixAt(Ut,w.makeScale(Ae[3],Ae[3],Ae[3]).setPosition(zt.x+Ae[0]+We(pt*.5+Ae[5])*.4,T.y+sn,zt.z+Ae[2]+We(pt*.37+Ae[5]*2)*.3))}),rn.instanceMatrix.needsUpdate=!0,Et.forEach((Ae,Ut)=>{let sn=Ae.life>0?.02*wt(1,Ae.life*3):0;Ce.setMatrixAt(Ut,w.makeScale(sn,sn,sn).setPosition(Ae.p))}),Ce.instanceMatrix.needsUpdate=!0;let qt=wi?1:1-gc(-P*1.5),Wt=T.path.at(-1),nn=0,Hn=0;if(Wt){nn=Wt[0]-T.x,Hn=Wt[1]-T.z;let Ae=dt(nn,Hn),Ut=wt(1,3/ht(Ae,1e-4))*.35;nn*=Ut,Hn*=Ut}Zn.x+=(T.x+nn-Zn.x)*qt,Zn.z+=(T.z+Hn-Zn.z)*qt;let Bn=-.06+We(pt*.17)*.06,fi=bn+We(pt*.13)*.02;if(tt){let Ae=wi||!P?1:1-gc(-P*2.6);Gt.px+=(tt.x-Zn.x-Gt.px)*Ae,Gt.pz+=(tt.z-Zn.z-Gt.pz)*Ae}zt.x=Zn.x+Gt.px,zt.z=Zn.z+Gt.pz;let yn=on/Gt.zoom,ri=ot?1:Vt(0,1,He);if(ri>0){let Ae=ot?Oe(.5,-.5):Oe(Qt?.62:.66,Qt?-.55:-.42);zt.x=Pa(zt.x,Ae.x,ri),zt.z=Pa(zt.z,Ae.z,ri),yn=yn*(Ae.size/yn)**ri}Xe.uniforms.bs.value=ht(.55,wt(1,Tn/yn/85)),Rf(Tt,{me:T,x:zt.x,y:Qi(zt.x,zt.z)+.4,z:zt.z-1.4,yaw:Bn,pitch:fi,high:yn,shift:tn,dt:P,fresh:wi,pan:[Gt.px,Gt.pz],free:1-ri}),o.target.position.set(zt.x,0,zt.z),o.position.set(zt.x,0,zt.z).add(xn.sun),o.target.updateMatrixWorld(),Xe.uniforms.f.value=Pa(Tt.position.distanceTo(K.position),33,Vt(1,4,dt(Gt.px,Gt.pz))),j.t.value=pt,M.value=pt,Ur.value[J+1].set(ln[0],Nn(...ln)+2.4,ln[1]+3.2,2.2+.2*We(pt*2.1)+.14*We(pt*3.7)),V.draw(pt,U);{let Ae=he.map(Ut=>[dt(Ut.x-zt.x,Ut.z-zt.z),Ut]).sort((Ut,sn)=>Ut[0]-sn[0]);for(let Ut=0;Ut<2;Ut++){let[sn,rs]=Ae[Ut];Ur.value[J+2+Ut].set(rs.lamp.x,rs.lamp.y,rs.lamp.z,(rs===V?1.5*V.power:1.5)*(1+.5*U)*Vt(15,9,sn)*(Ut?Vt(0,2.5,Ae[2][0]-sn):1)*(1+.04*We(pt*3.3+Ut*2))+1e-4)}}Lc=!Lc,Z.onBeforeRender=wi||Lc||!P?_v:()=>{},Tm=ee>.015||T.spinV||T.give||T.fall||T.skid||xs.busy||Ee.some(Ae=>Ae.busy&&dt(Ae.x-zt.x,Ae.z-zt.z)<14),Bi||=Tm;let ss=wi||!P||Bi&&(wx[Rn].shade<2||!Lc);i.shadowMap.needsUpdate=ss,ss&&(Bi=!1);let Wr=wi;wi=!1,Ix.value.copy(K.matrixWorld).invert(),i.setRenderTarget(ft),i.render(r,Tt),ce(P,Wr)}let km=null,Hm=performance.now()+5e3;function Gm(P,U,K){let ee=T.x-P.x,re=T.z-P.z,be=dt(ee,re),Fe=be>.01?ee/be:-We(T.a),de=be>.01?re/be:-an(T.a);T.fall=1e-4,T.skid=0,T.doom=!1,T.face=yf(-Fe,-de),T.vx=Fe*1.5,T.vz=de*1.5,T.ax=T.az=0,T.cap=0,Hm=performance.now()+U*1e3,Bi=!0,xs.knock(P,K),hi.toss(16,[(T.x+P.x)/2,T.y+.5,(T.z+P.z)/2],[0,.9,0],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.03,.06],life:[.5,1],fall:2.4,wide:.9})}let Vm=()=>!T.fall&&!T.spinV&&!T.give&&performance.now()>Hm;function vv(){if(!Vm())return;let P=xs.meet(T);P&&(Gm(P,8),km?.(P.id))}function yv(P){let U=ht(1,Math.round(P/.0167));for(let K=0;K<U;K++)pt+=P/U,Fm(P/U);xs.all.length&&(xs.step(P),vv()),fr(P)}let Lc=!1,_v=Z.onBeforeRender;Ci(),Cf(5.1,6.5,!1),T.path.push([2.7,2.3]);let Bf=new no,If=new ve,Pf=()=>{for(let P=0;P<1200&&(T.path.length||T.spinV||T.give||T.fall||T.skid);P++)pt+=.0167,Fm(.0167);pt+=2,wi=!0,fr(.03)},Za=[],wv=P=>{let U=e.getBoundingClientRect();If.set((P.clientX-U.left)/U.width*2-1,1-(P.clientY-U.top)/U.height*2);let K=Qm(P.clientX-U.left,P.clientY-U.top,U);if(K){if(T.fall)Za.length=0;else{for(Za.push(pt);Za[0]<pt-2.2;)Za.shift();Za.length>2&&(T.hurry=2)}Wm(),Cf(...K),t()&&Pf()}},Qm=(P,U,K=e.getBoundingClientRect())=>{If.set(P/K.width*2-1,1-U/K.height*2),Bf.setFromCamera(If,Tt);let ee=Bf.ray.origin,re=Bf.ray.direction;if(re.y>-.001)return null;let be=-ee.y/re.y;for(let Fe=0;Fe<4;Fe++)be=(Qi(ee.x+re.x*be,ee.z+re.z*be)-ee.y)/re.y;return be>0?[ee.x+re.x*be,ee.z+re.z*be]:null},Wm=()=>{tt=null,Dt=!0,Zn.x+=Gt.px,Zn.z+=Gt.pz,Rf.move(Gt.px,Gt.pz),Gt.px=Gt.pz=0},Xm=()=>{let P=Zn.x+Gt.px,U=Zn.z+Gt.pz,K=On.x+2,ee=On.z+3;Gt.px+=ht(-K,wt(K,P))-P,Gt.pz+=ht(-ee,wt(ee,U))-U,Bi=!0,t()&&fr(.03)},Lf=new mn,Ff=new mn,Ym={show(P,U){Dt=!0,tt={x:P,z:U+.6},t()&&(Bi=!0,fr(.03))},pan(P,U){tt=null,Dt=!0,Lf.setFromMatrixColumn(Tt.matrixWorld,0).setY(0).normalize(),Ff.setFromMatrixColumn(Tt.matrixWorld,1).setY(0).normalize();let K=on/Gt.zoom/ht(1,Tn),ee=1/ht(.34,Tt.matrixWorld.elements[9]);Gt.px+=-Lf.x*P*K+Ff.x*U*K*ee,Gt.pz+=-Lf.z*P*K+Ff.z*U*K*ee,Xm()},zoom(P,U,K){tt=null,Dt=!0;let ee=e.getBoundingClientRect(),re=U==null?null:Qm(U-ee.left,K-ee.top,ee),be=Gt.zoom;Gt.zoom=ht(.55,wt(2.6,be*P));let Fe=Gt.zoom/be;if(Fe!==1){if(re){let de=Zn.x+Gt.px,Me=Zn.z+Gt.pz;Gt.px+=re[0]+(de-re[0])/Fe-de,Gt.pz+=re[1]+(Me-re[1])/Fe-Me}Xm()}},get zoomed(){return Gt.zoom}};return{ear:{get kind(){return T.ice>.5?"ice":"dry"},get x(){return(T.x-Zn.x)/4},get speed(){return dt(T.vx,T.vz)},get push(){return T.careK},get spin(){return!!T.spinV||T.skidK>.5},step:()=>cn(T.ph/fn),river:0,wind:.75,get fire(){let P=dt(T.x-V.x,T.z-V.z);return Vt(9,1.2,P)**1.6},get fireX(){return(V.x-T.x)/5}},gaze:Yt,prepare:async()=>{let P=new Ei;for(let re of[_e,Xe,Wa,ke,St,An,Qa,Eo,So])P.add(new Nt(R.geometry,re));i.setRenderTarget(ft);let U=i.compileAsync(r,Tt),K=i.compileAsync(P,F);i.setRenderTarget(null);let ee=i.compileAsync(new Ei().add(new Nt(R.geometry,Xa)),F);await Promise.all([U,K,ee]).catch(()=>{})},colorAt:Ze,deer:Pe,herd:Ee,get picture(){return ft},advance:yv,draw:fr,settle:Pf,resize:Ci,sleep:()=>{I=!0;for(let P of[we,ge,Re,Le,fe,pe,me,Be,Ke,G])P.setSize(1,1);ft.dispose(),ft.depthTexture.dispose(),Z.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:wv,key:P=>{let U={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[P.key];U&&(P.preventDefault(),[U[0],U[1]]=q0(U),Wm(),Cf(T.x+U[0]*3,T.z+U[1]*3),t()&&Pf())},cam:Ym,scene:r,camera:Tt,me:T,wishes:kn,show:gv,mark(P){let U=kn.find(K=>K.id===P);U&&(U.mark=pt,Ym.show(U.x,U.z))},take(){let P=Bc;return Bc=null,P},cancel(){T.drop=Rc=!1,Bc=null},undo(){for(let P=kn.length-1;P>=0;P--)kn[P].id==null&&kn.splice(P,1);Bi=!0},photo(P){ot=!0;try{Ci(),fr(0),P(e)}finally{ot=null,Ci(),fr(0)}},guests:xs,here:()=>({x:T.x,z:T.z,a:La(T.a+T.spin),vx:T.vx,vz:T.vz,f:T.fall?3:T.spinV?4:T.skid?1+T.foot:T.give?5:0}),set onBump(P){km=P},bumped(P){let U=xs.all.find(K=>K.id===P);U&&Vm()&&U.apart&&dt(U.x-T.x,U.z-T.z)<2.5&&Gm(U,xs.CALM,!0)},scatter(){for(let U=0;U<40;U++){let K=Un[0]+(Math.random()*2-1)*2.4,ee=Un[1]+(Math.random()*2-1)*1;if(Ja(K,ee)){Zn.x=zt.x=T.x=K,Zn.z=zt.z=T.z=ee,T.y=Qi(K,ee),Rf.move(K-Un[0],ee-Un[1]),wi=!0;break}}let P=T.path.at(-1);if(P)for(let U=0;U<20;U++){let K=P[0]+(Math.random()*2-1)*2.2,ee=P[1]+(Math.random()*2-1)*1.5;if(Ja(K,ee)){T.path[T.path.length-1]=[K,ee];break}}},height:Qi,field:On,set drop(P){Rc=P},set shut(P){et=P},stale:()=>zn().join()!==Vr.join(),set out(P){X=P}}}var We,an,Cn,wt,ht,fn,dt,gc,cn,Tx,yf,mn,On,Xn,HM,Pa,Un,ln,xc,Jp,GM,Nr,_o,yc,vc,wx,Gs,Hs,Kt,Vt,La,dn,VM,Dx,QM,Cx,ks,WM,im,Nn,Qi,XM,Fa,_c,sm,$p,xf,Rx,Ur,em,Bx,rm,Ix,vf,Px,Zp,gf,qM,Sx,jp,nb,Fx=gn(()=>{ti();K0();Fp();ba();ic();Cp();sc();zp();lx();ux();dx();ya();mx();vx();_x();Lp();Rp();({sin:We,cos:an,abs:Cn,min:wt,max:ht,PI:fn,hypot:dt,exp:gc,floor:cn,sqrt:Tx,atan2:yf}=Math),mn=H,On={x:15.6,z:10.2},Xn={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},HM=.7577,Pa=(i,e,t)=>i+(e-i)*t,Un=[5.7,9.2],ln=[-6,-4.7],xc=1.7,Jp=[-8.7,3.3],GM=9,Nr="#ece6f4",_o=1,yc={look:.4,power:.165,period:4,stroke:.1},vc={dpr:2,pic:.72},wx=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],Gs=7,Hs=()=>(Gs=Gs*16807%2147483647,Gs/2147483647),Kt=(i,e)=>i+(e-i)*Hs(),Vt=(i,e,t)=>(t=wt(1,ht(0,(t-i)/(e-i))),t*t*(3-2*t)),La=i=>yf(We(i),an(i)),dn={x:3.82,z:2.74,c:an(.94),s:We(.94)},VM=(i,e)=>[(i-dn.x)*dn.c-(e-dn.z)*dn.s,(i-dn.x)*dn.s+(e-dn.z)*dn.c],Dx=i=>-.2+.75*We(i*.32+.6)+.3*We(i*.8+1.3),QM=i=>.75*.32*an(i*.32+.6)+.3*.8*an(i*.8+1.3),Cx=i=>2.6+.3*We(i*.5+2),ks=(i,e)=>{let[t,n]=VM(i,e);return(Cn(n-Dx(t))-Cx(t))/Tx(1+QM(t)**2)},WM=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${dn.x},${dn.z});vec2 p=vec2(w.x*${dn.c.toFixed(5)}-w.y*${dn.s.toFixed(5)},w.x*${dn.s.toFixed(5)}+w.y*${dn.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,im=(i,e)=>We(i*1.1+e*.7)*.5+We(i*.43-e*1.3+2)*.6+We(i*2.3+e*2.1)*.18,Nn=(i,e)=>{let t=ks(i,e),n=Vt(.3,1.6,t),s=ht(Cn(i)/On.x,Cn(e)/On.z),r=Vt(-13,-23,e);return-.5+Vt(0,.22,t)*.6+n*(.14+.1*im(i*1.6,e*1.6))+Vt(1.5,5,t)*(.12+.1*We(i*.5+e*.4))+Vt(1,1.8,s)*(1.6+1.4*r)*Vt(.2,4.5,t)},Qi=(i,e)=>ht(0,Nn(i,e)),XM=(i,e)=>[ht(-On.x,wt(On.x,i)),ht(-On.z,wt(On.z,e))],Fa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,_c=GM+3,sm=`uniform vec4 lp[${_c}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${_c};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,$p={value:new Rt(0,-9,0,0)},xf={value:0},Rx=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,Ur={value:Array.from({length:_c},()=>new Rt(0,-9,0,0))},em="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Bx={value:1.3*yc.look},rm={value:null},Ix={value:new ut},vf=Array.from({length:10+mo},()=>({value:new ut})),Px=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;Zp={};gf=new Mt(1,32,22),qM=(i,e)=>new ds(i,e,8,20);Sx={green:"#4a4f98",snow:"#a9a3dc"};jp=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];nb="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Fa+sm+Px+WM+Rx+`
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
 gl_FragColor=vec4(col,1.);}`});var Nx={};Bo(Nx,{start:()=>lb});function lb(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:l}={}){let c=new Xh({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});c.shadowMap.enabled=!0,c.shadowMap.type=io,c.shadowMap.autoUpdate=!1,Sp(c);let u=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u.matches&&!n,h={},d={},p=t,_=null,m=!n&&matchMedia("(pointer: coarse)").matches?Bp.coarse:Bp.fine,x=i.clientWidth,g=i.clientHeight,b=0,E=0,D=0,M=t,A=z0(m),S=new Jt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new ve},fbt:As},vertexShader:nc,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+ho+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),w=new Nt(new wn(2,2),S),v=new Ei().add(w),y=new Hi;w.frustumCulled=!1;let C=()=>{let J=c.getDrawingBufferSize(new ve);return new hn(J.x,J.y,{depthBuffer:!1})},B=()=>new Promise(J=>setTimeout(J,60)),L=()=>{let J=performance.now();return async()=>{let le=M!==p;performance.now()-J<(le?30:5)||(await new Promise(xe=>setTimeout(xe,le?0:24)),J=performance.now())}};async function z(J){let le=[],xe=new hn(16,16,{type:Ln,samples:4});J.scene.traverse(oe=>{(oe.isMesh||oe.isSprite)&&oe.visible&&le.push([oe,oe.frustumCulled])});for(let[oe]of le)oe.visible=!1;for(let oe=0;oe<le.length;){let Ue=performance.now(),ue=[];for(;oe<le.length&&ue.length<(M!==p?20:5);)ue.push(le[oe++]);for(let[ye]of ue)ye.visible=!0,ye.frustumCulled=!1;c.shadowMap.needsUpdate=!1,c.setRenderTarget(xe),c.render(J.scene,J.camera),c.setRenderTarget(null);for(let[ye,Ee]of ue)ye.visible=!1,ye.frustumCulled=Ee;await new Promise(ye=>setTimeout(ye,M!==p?0:24))}for(let[oe]of le)oe.visible=!0;xe.dispose()}let k=Promise.resolve();function O(J){return d[J]||=k=k.catch(()=>{}).then(async()=>{D++;let le=await rb[J](),xe=J!==t;xe&&await B();let oe=await le(c,i,f,{dpr:s,rest:xe&&!n?L():null});if(xe&&await B(),oe.resize(m),await oe.prepare(),xe){if(n||await z(oe),!_){let Ue=C();oe.out=Ue,oe.draw(0),oe.out=null,Ue.dispose()}oe.sleep()}return h[J]=oe}).catch(le=>{throw delete d[J],le}).finally(()=>{D--})}let q=0,N=()=>{clearTimeout(q),n||(q=setTimeout(()=>{if(_)return N();O(e[(e.indexOf(p)+1)%e.length]).catch(J=>console.error(J))},1500))};function Q(){_&&(h[_.from].sleep(),h[p].out=null,_.a.dispose(),_.b.dispose(),_=null,A.hold(),N())}async function Z(J,le=1){if(M=J,r?.(J),!h[J])try{await O(J)}catch(ye){console.error(ye),M===J&&(M=p,r?.(p));return}if(M!==J||(Q(),J===p))return;let xe=p,oe=h[J];if(f()){h[xe].sleep(),p=J,oe.resize(m),oe.settle(),N();return}let Ue=C(),ue=C();h[xe].out=Ue,h[xe].draw(0),h[xe].out=null,p=J,oe.resize(m),oe.out=ue,_={from:xe,a:Ue,b:ue,t:0},S.uniforms.a.value=Ue.texture,S.uniforms.b.value=ue.texture,S.uniforms.way.value=le,S.uniforms.size.value.set(x,g),E=performance.now(),n||(cancelAnimationFrame(b),b=requestAnimationFrame(te))}function j(J){if(n||$h(J),Pp(J*Ux),h[p].advance(J*Ux),a?.(J,h[p],p,xn),_){if(_.t+=J/ab,_.t>=1){Q(),h[p].draw(0);return}let le=_.t;S.uniforms.turn.value=le*le*(3-2*le),c.setRenderTarget(null),c.render(v,y)}}function ae(){h[p]&&(x=i.clientWidth,g=i.clientHeight,Q(),h[p].resize(m),f()&&h[p].draw(.03))}let Y=0;function te(J){b=requestAnimationFrame(te);let le=J-E;if(le<30)return;if(E=J,J-Y>1e3&&(Y=J,h[p].stale()&&ae()),_||D||le>1500)A.hold();else{let oe=A.note(le,!h[p].me.path.length&&!Wn.busy);oe!=null&&(m=oe,ae())}let xe=l&&performance.now();j(ob(.09,le/1e3)),l?.({gap:le,work:performance.now()-xe,season:p,level:m,busy:!!(_||D)})}let V=()=>{f()&&h[p]&&!_&&(Pp(0,!0),h[p].draw(.03))},he={orbit:Wn,look(J,le,xe){W0(J,le,xe),V()},front(){X0(),V()},go:Z,step:J=>Z(e[(e.indexOf(M)+J+e.length)%e.length],J),get season(){return p},world:()=>h[p],tap:J=>{_||h[p].tap(J)},key:J=>{_||h[p].key(J)}};if(n)return Object.assign(he,{evening:xn,setHour:uo,passEvening:$h,worlds:h,renderer:c,frame:j,load:O,ready:O(t).then(()=>{h[t].draw(0)}),run(J,le=.033){for(let xe=0;xe<J;xe+=le)j(le)},quality(J){m=J,ae()}});l&&Object.assign(he,{renderer:c,frame:j,me:()=>h[p].me,hold:()=>cancelAnimationFrame(b),resume:()=>{E=performance.now(),A.hold(),b=requestAnimationFrame(te)}});let ne=()=>{cancelAnimationFrame(b),E=performance.now(),A.hold(45),f()?(Q(),h[p].settle()):b=requestAnimationFrame(te)};return new ResizeObserver(()=>{(i.clientWidth!==x||i.clientHeight!==g)&&ae()}).observe(i),u.addEventListener("change",ne),O(t).then(()=>{h[t].draw(0),o?.(),ne(),N()}).catch(J=>{console.error(J),o?.(J)}),he}var rb,ob,WC,Ux,ab,Ox=gn(()=>{ti();ic();k0();ya();Lp();rb={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(Fx(),Lx))).make},{min:ob,max:WC}=Math,Ux=1.2,ab=1.5});var zx={};Bo(zx,{makeSound:()=>hb});function hb(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,l,c,u,f,h,d,p,_,m=null,x=0,g=1,b,E=0,D="",M=-1e9,A=0,S=-1,w=0,v=0,y=(j,ae)=>{let Y=t.createGain();return Y.gain.value=j,Y.connect(ae),Y},C=(j,ae,Y,te)=>{let V=t.createBiquadFilter();return V.type=j,V.frequency.value=ae,V.Q.value=Y,V.connect(te),V},B=(j,ae,Y=1)=>{let te=t.createBufferSource();return te.buffer=j,te.loop=!0,te.playbackRate.value=Y,te.connect(ae),te.start(0,Vs()*3),te},L=(j,ae,Y=.3)=>j.setTargetAtTime(ae,t.currentTime,Y);function z(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=y(0,r);let j=ae=>{let Y=t.sampleRate*5,te=t.sampleRate*.5|0,V=new Float32Array(Y+te),he=0,ne=0,J=0;for(let oe=0;oe<Y+te;oe++){let Ue=Vs()*2-1;ae?(he=.997*he+.03*Ue,ne=.97*ne+.06*Ue,J=.8*J+.09*Ue,V[oe]=(he+ne+J)*1.3):V[oe]=Ue*.5}let le=t.createBuffer(1,Y,t.sampleRate),xe=le.getChannelData(0);xe.set(V.subarray(0,Y));for(let oe=0;oe<te;oe++){let Ue=oe/te;xe[oe]=V[oe]*Math.sqrt(Ue)+V[Y+oe]*Math.sqrt(1-Ue)}return le};l=[j(!1),j(!0)],c=y(0,o),u=C("bandpass",320,.7,c),B(l[1],u),f=y(0,o),_=C("bandpass",2400,.5,f),B(l[0],_,.8),h=y(0,o),B(l[1],C("bandpass",620,.6,y(1.5,h)),1.1),d=y(.2,h),B(l[0],C("bandpass",1900,.8,d),.7),b=y(0,o),B(l[1],C("lowpass",260,.5,b),.9),n=i?.(t,o),a=y(0,o),p=C("bandpass",2600,1.1,a),B(l[0],p)}function k({soft:j=0,type:ae="bandpass",f:Y,q:te=.8,to:V=Y,v:he,up:ne=.006,len:J,at:le=0,pan:xe=0}){let oe=t.currentTime+le,Ue=t.createBufferSource(),ue=t.createGain(),ye=t.createBiquadFilter();Ue.buffer=l[j],ye.type=ae,ye.Q.value=te,ye.frequency.setValueAtTime(Y,oe),ye.frequency.exponentialRampToValueAtTime(V,oe+J),ue.gain.setValueAtTime(0,oe),ue.gain.linearRampToValueAtTime(he,oe+ne),ue.gain.exponentialRampToValueAtTime(4e-4,oe+ne+J),Ue.connect(ye),ye.connect(ue),O(ue,xe),Ue.start(oe,Vs()*4),Ue.stop(oe+ne+J+.03)}function O(j,ae){if(t.createStereoPanner){let Y=t.createStereoPanner();Y.pan.value=cb(-.7,_f(.7,ae)),j.connect(Y),Y.connect(o)}else j.connect(o)}function q({f:j,to:ae,v:Y,len:te,at:V=0,pan:he=0}){let ne=t.currentTime+V,J=t.createOscillator(),le=t.createGain();J.frequency.setValueAtTime(j,ne),J.frequency.exponentialRampToValueAtTime(ae,ne+te),le.gain.setValueAtTime(0,ne),le.gain.linearRampToValueAtTime(Y,ne+.008),le.gain.exponentialRampToValueAtTime(4e-4,ne+te),J.connect(le),O(le,he),J.start(ne),J.stop(ne+te+.02)}let N=(j,ae,Y,te,V,he)=>{for(let ne=0;ne<j;ne++)k({f:ns(te,V),q:2.2,v:Y*ns(.35,1),up:.002,len:ns(.012,.035),at:Vs()**1.4*ae,pan:he})},Q={grass(j,ae){q({f:105,to:52,v:.16*j,len:.09,pan:ae}),k({soft:1,type:"lowpass",f:700,to:240,v:.34*j,len:.11,pan:ae}),k({f:ns(2100,3e3),to:1500,q:.6,v:.1*j,up:.03,len:.13,at:.02,pan:ae})},dry(j,ae){Q.grass(j*.85,ae),N(7,.11,.17*j,2600,5600,ae)},water(j,ae){k({f:900,to:420,q:.7,v:.34*j,up:.015,len:.24,pan:ae}),k({f:3200,to:1800,q:.6,v:.1*j,up:.03,len:.2,pan:ae});for(let Y=0;Y<3;Y++){let te=ns(420,900);q({f:te,to:te*1.7,v:.05*j,len:.07,at:.06+Vs()*.18,pan:ae})}},ice(j,ae){k({soft:1,f:480,to:300,q:1,v:.7*j,up:.03,len:.17,pan:ae}),N(16,.24,.36*j,1300,3400,ae),k({f:3400,to:5200,q:1.4,v:.07*j,up:.06,len:.26,at:.04,pan:ae})}},Z={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-w>1500&&++v>2&&(t.close().catch(()=>{}),t=null),t||(z(),M=performance.now(),v=0),t.state==="running"&&(v=0),w=performance.now();let j=performance.now(),ae=t.state==="running"&&j-A>800&&t.currentTime===S;j-A>800&&(A=j,S=t.currentTime),ae&&t.suspend().catch(()=>{}),(ae||t.state!=="running")&&t.resume().catch(()=>{}),L(o.gain,ub,.8)},get fresh(){return performance.now()-M<1500},set(j){if(s=j,j)return Z.wake();t&&(L(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(j){t&&(j?t.suspend().catch(()=>{}):Z.wake())},frame(j,ae,Y){if(!t||!s||t.state!=="running")return;n?.step(),x+=j;let te=ae.x*.6,V=ae.speed,he=.5+.3*Or(x*.37)+.2*Or(x*.83+1.3),ne=.5+.5*Or(x*.61+2)*Or(x*.23);if(L(c.gain,ae.wind*(.12+.3*he*he)),L(u.frequency,210+260*he),L(f.gain,(Y==="winter"?.012:.03)*ae.wind*(.25+ne)),L(_.frequency,1700+1500*ne),L(h.gain,ae.river*.25,.5),ae.river&&(L(d.gain,.13+.07*Or(x*1.9)*Or(x*.7)),(g-=j)<0)){g=Vs()**2*.5;let oe=ns(380,1150);q({f:oe,to:oe*ns(1.3,1.9),v:ns(.006,.026),len:ns(.04,.11),pan:ns(-.6,.6)})}let J=ae.fire||0;if(L(b.gain,J*(.2+.06*Or(x*5.3)*Or(x*1.7)),.25),J>.02&&(E-=j)<0){E=Vs()**2*.55+.04;let oe=Vs()**3,Ue=ae.fireX*.6;k({f:ns(1100,3600),q:1.6,v:J*(.1+.4*oe),up:.001,len:ns(.012,.04),pan:Ue}),oe>.35&&N(4,.12,J*.22,1800,5200,Ue)}let le=ae.kind==="ice";L(a.gain,le?_f(.075,V*.035)+(ae.spin?.05:0):0,.08),le&&L(p.frequency,1900+620*V,.1);let xe=ae.step();D!==Y&&(D=Y,m=xe),xe!==m&&(m=xe,(le?ae.push>.12:V>.2)&&Q[ae.kind](1.5*(le?.5+.6*_f(1,ae.push):.5+.5*_f(1,V/2.4)+Vs()*.12),te))}};return Z}var _f,cb,Vs,Or,XC,YC,ns,ub,kx=gn(()=>{({min:_f,max:cb,random:Vs,sin:Or,exp:XC,PI:YC}=Math),ns=(i,e)=>i+(e-i)*Vs(),ub=.95});var Kx={};Bo(Kx,{makeCarol:()=>Sb,notes:()=>Mb});function wb({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],l=r.split("|").map(Wx),c=o.split(" ").map(h=>h.split("+").map(d=>yb[d])),u=0,f=s?Wx(s):[];for(let[h,d]of f)a.push([u,e+h,d,.74]),u+=d;return l.forEach((h,d)=>{let p=u+d*n,_=c[d],m=d===l.length-1,x=0;for(let[g,b]of h)a.push([p+x,e+g,b+(m&&x+b>=n-.5?1:0),x===0?.9:.74]),x+=b;for(let g=0;g<n;g++){let b=_[g]||_[0],E=g===0||_[g]&&_[g]!==_[g-1];m&&g&&!E||a.push(E?[p+g,e-24+b[0],n-g,.46]:[p+g,e-12+b[g%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:l,chords:c,meter:n,list:a.sort((h,d)=>h[0]-d[0]),beats:u+l.length*n+1}}function Eb(){let i=[],e=0;for(let[t,n,s]of[[Hx,Gx,0],[Hx,Gx,1],[Ab,vb,1]]){let r=e;t.forEach(([o,a],l)=>{let c=l===t.length-1;i.push([r,zr+o,a+(c?1:0),l&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let l=e+1+a*3,c=f=>Array.isArray(o[0])?o[f]:o,u=a===n.length-1;i.push([l,zr-24+c(0)[0],3,.5]),u?i.push([l+.5,zr-12+7,2,.2],[l+1,zr-12+12,2,.2]):(i.push([l+1,zr-12+c(1)[1],2,.24],[l+2,zr-12+c(2)[2],1.5,.24]),s&&i.push([l+.5,zr-12+c(0)[2],2,.15],[l+1.5,zr-12+c(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function Sb(i,e){let t=qx(),n=i.createGain();n.gain.value=pb,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let h=0;h<2;h++){let d=o.getChannelData(h),p=0;for(let _=0;_<r;_++)p+=(om()*2-1-p)*.35,d[_]=p*Xx(1-_/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let l=(h,d,p,_)=>{let m=mb(d),x=fb(1,(d-50)/36),g=1.1+1.5*(1-x)+.35*p,b=i.createGain();b.connect(n),b.connect(a);for(let[E,D,M]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-x),.34],[5.42,.05,.09]]){if(m*E>9e3)continue;let A=i.createOscillator(),S=i.createGain();A.frequency.value=m*E,S.gain.setValueAtTime(0,h),S.gain.linearRampToValueAtTime(_*D*.2,h+.004),S.gain.exponentialRampToValueAtTime(8e-5,h+g*M),A.connect(S),S.connect(b),A.start(h),A.stop(h+g*M+.02),E===1&&(A.onended=()=>b.disconnect())}},c=null,u=0,f=0;return{step(){let h=i.currentTime;for(c==null&&(c=h+1.6);;){let{list:d,beats:p,beat:_}=t[u];if(f>=d.length){f=0,c+=p*_+db,u=(u+1)%t.length;continue}let[m,x,g,b]=d[f],E=m>p-7?(m-p+7)**2*.012:0,D=c+(m+E)*_;if(D>h+.35)return;f++,D>h-.25&&l(Math.max(h,D)+om()*.008,x,g,b*(.93+.1*om()))}}}}var fb,om,Xx,db,pb,mb,zr,Hx,Ab,Ti,gb,xb,Ua,wc,Yx,Gx,vb,yb,am,Vx,Qx,_b,Wx,qx,Mb,Jx=gn(()=>{({min:fb,random:om,pow:Xx}=Math),db=5,pb=.9,mb=i=>440*Xx(2,(i-69)/12),zr=74,Hx=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Ab=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Ti=[0,4,7],gb=[2,5,9],xb=[4,7,11],Ua=[5,9,12],wc=[7,11,14],Yx=[9,12,16],Gx=[Ti,Ti,Ua,Ti,Ua,[Ti,Ua,wc],[Ti,Ti,wc],Ti],vb=[Ti,xb,Ua,Ti,Yx,[Ti,Ua,wc],[Ti,Ti,wc],Ti],yb={I:Ti,ii:gb,II:[2,6,9],IV:Ua,V:wc,vi:Yx},am="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",Vx="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",Qx="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",_b=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${Qx} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${Qx} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${am} -5:.5 | ${am} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${am}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${Vx} | ${Vx} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],Wx=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));qx=()=>[Eb(),..._b.map(wb)];Mb=qx});ti();var Zl="https://vgkmoxogtehhzrncoaej.supabase.co",jl="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var fp=3e4,DS=6e4,xa=!!(Zl&&jl),lo=null,dp=()=>{if(lo)return lo;try{lo=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(lo||"")){lo=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",lo)}catch{}}return lo};async function Kh(i,e){let t=await fetch(`${Zl}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:jl,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var CS=i=>Kh("winter_read",{p_path:i}),o0=i=>Kh("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:dp()}),a0=i=>Kh("winter_remove",{p_id:i,p_device:dp()}),pp=(i=null,e=null)=>Kh("winter_admin",{p_pass:i,p_ticket:e,p_device:dp()});function l0(i,e,t){let n=!0,s=0,r=!1,o="",a=fp,l=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await CS(i),f=JSON.stringify(u);a=f===o?Math.min(DS,a*1.4):fp,n&&f!==o&&(e(u),o=f)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(l,a))}},c=()=>{document.hidden||(a=fp,l())};return document.addEventListener("visibilitychange",c),l(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",c)}}function c0(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}Rp();sc();var $D=mo+1,aM=2,N0=15e3,lM=4e4,cM=6e5,uM=i=>Math.max(280,i*i*25),hM=new Set(Br.map(i=>i[0])),Sa=(i,e)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=e,Ma=(i,e)=>+i.toFixed(e);function O0({look:i,state:e,hear:t,leave:n,clear:s,bumped:r,status:o,field:a}){let l=[...crypto.getRandomValues(new Uint8Array(4))].map(N=>N.toString(16).padStart(2,"0")).join(""),c=new Map,u="everyone",f=0,h=null,d=!1,p=0,_=0,m=0,x=0,g=0,b=0,E=0,D=null,M=performance.now(),A=!1,S=!0,w=()=>`realtime:winter-walk-${u}-${f}`,v=()=>o?.(d?c.size+1:0),y=(N,Q,Z=w())=>{h?.readyState===1&&h.send(JSON.stringify({topic:Z,event:N,payload:Q,ref:String(++p),join_ref:"1"}))};function C(N){let Q=e();!Q||!d||(D=Q,E=performance.now(),y("broadcast",{type:"broadcast",event:"p",payload:{i:l,l:i,t:Ma(E/1e3,2),x:Ma(Q.x,2),z:Ma(Q.z,2),a:Ma(Q.a,2),u:Ma(Q.vx,2),w:Ma(Q.vz,2),f:Q.f,...N}}))}function B(N){if(!N||typeof N!="object"||typeof N.i!="string"||!/^[a-f0-9]{8}$/.test(N.i)||N.i===l)return;if(N.b===1){c.delete(N.i)&&(n(N.i),v());return}if(!hM.has(N.l)||!Sa(N.t,1e8)||!Sa(N.x,a.x+.5)||!Sa(N.z,a.z+.5)||!Sa(N.a,7)||!Sa(N.u,12)||!Sa(N.w,12)||![0,1,2,3,4,5].includes(N.f))return;let Q=performance.now(),Z=c.get(N.i);if(!(!Z&&c.size>=mo)){if(Z){if(Z.room=Math.min(6,Z.room+(Q-Z.at)/180)-1,Z.room<0){Z.room=0;return}Z.at=Q}else c.set(N.i,{at:Q,room:5}),v();t({id:N.i,look:N.l,t:N.t,x:N.x,z:N.z,a:N.a,vx:N.u,vz:N.w,f:N.f}),N.f===3&&N.o===l&&r(N.i),N.h===1&&!b&&(b=setTimeout(()=>{b=0,C()},100+Math.random()*500))}}function L(){for(let N of c.keys())n(N);c.clear(),s(),v()}function z(N){clearTimeout(m),clearInterval(x),clearTimeout(g),clearTimeout(b),b=0;let Q=h;if(h=null,Q){if(Q.onclose=Q.onmessage=Q.onerror=Q.onopen=null,d&&!N&&Q.readyState===1)try{Q.send(JSON.stringify({topic:w(),event:"broadcast",payload:{type:"broadcast",event:"p",payload:{i:l,b:1}},ref:String(++p),join_ref:"1"}))}catch{}try{Q.close()}catch{}}d=!1,L()}function k(N){z(!0),!(A||!S)&&(m=setTimeout(O,N??Math.min(6e4,2e3*2**_++)*(.7+Math.random()*.6)))}function O(){if(h||A||!S||document.hidden)return;try{h=new WebSocket(`${Zl.replace("http","ws")}/realtime/v1/websocket?apikey=${jl}&vsn=1.0.0`)}catch{return k()}g=setTimeout(k,12e3);let N=!0;h.onopen=()=>y("phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}}),h.onclose=h.onerror=()=>k(),h.onmessage=Q=>{if(N=!0,typeof Q.data!="string"||Q.data.length>1e3)return;let Z;try{Z=JSON.parse(Q.data)}catch{return}if(Z?.topic===w())if(Z.event==="broadcast")d&&Z.payload?.event==="p"&&B(Z.payload.payload);else if(Z.event==="phx_reply"&&!d&&Z.ref==="1"){if(Z.payload?.status!=="ok")return k();clearTimeout(g),d=!0,v(),C({h:1}),g=setTimeout(()=>{_=0,!(c.size<mo)&&(f+1<aM?(f++,k(100)):(f=0,k(6e4)))},1800)}else(Z.event==="phx_error"||Z.event==="phx_close")&&k()},p=0,x=setInterval(()=>{if(!N)return k();N=!1,y("heartbeat",{},"phoenix")},25e3)}let q=()=>{M=performance.now(),S||(S=!0,O())};for(let N of["pointerdown","keydown"])addEventListener(N,q,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?z():(_=0,O())}),addEventListener("pagehide",()=>z()),addEventListener("pageshow",N=>{N.persisted&&O()}),O(),{id:l,move(N){N!==u&&(z(),u=N,f=0,_=0,O())},bump(N){c.has(N)&&C({o:N})},stop(){A=!0,z()},tick(){if(!d)return;let N=performance.now();for(let[te,V]of c)N-V.at>lM&&(c.delete(te),n(te),v());if(N-M>cM){S=!1,z();return}let Q=e();if(!Q||!D||!c.size&&N-E<N0)return;let Z=Math.hypot(Q.vx,Q.vz)>.12,j=Math.hypot(D.vx,D.vz)>.12,ae=uM(c.size+1),Y=Z&&j&&Math.abs(Math.atan2(Q.vx*D.vz-Q.vz*D.vx,Q.vx*D.vx+Q.vz*D.vz))>.5;(N-E>(Z?ae:N0)||N-E>ae*.45&&(Z!==j||Y||Q.f!==D.f))&&C()}}}sc();var bb=location.origin+location.pathname,ev="hello",Qs="everyone",tv=40,wf=200,ze=i=>document.getElementById(i),ii=ze("view"),Tb=ze("lamps"),Hr={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},nv=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},iv={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},Mf=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,wf),Zx=0,ui=i=>{let e=ze("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Zx),Zx=setTimeout(()=>e.classList.remove("show"),2600)},sv=i=>Mc.has(i.id)?"익명 (나)":"익명",rv={lamp:"등불",gift:"선물 상자"},Db=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,Ga=i=>{Va();let e=ze(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},Va=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&Va()}));addEventListener("keydown",i=>{i.key==="Escape"&&(Va(),cr(),Mm())});var Yn=null,lm=!0,vn={id:Qs,name:""},Ef=!1,si=[],Mc=new Set(Hr.get("mine",[])),dm=()=>Hr.get("myPath",null),vm=()=>Hr.get("local",[]),wo=new Map;function bf(){let i=vn.id!==Qs;ze("title").hidden=!i,document.body.classList.toggle("named",i),ze("name").textContent=i?vn.name+"의 겨울 길":"";let e=si.length;ze("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=ze("ask"),n=vn.id===Qs?Ef:dm()?.id!==vn.id;t.classList.toggle("show",n&&!si.some(s=>Mc.has(s.id))),ze("askText").textContent=vn.id===Qs?"친구가 소원을 남겨 달래요.":(vn.name==="친구"?"친구가":vn.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function ym(){let i=new Set(si.slice(-tv).map(e=>e.id));for(let[e,t]of wo)i.has(e)||(t.remove(),wo.delete(e));for(let e of si){if(!i.has(e.id)||wo.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(rv[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),ov(e)}),Tb.append(t),wo.set(e.id,t)}bf(),_m(),pm()}function _m(){Yn?.world?.()?.show(si.slice(-tv))}var kr=new H;function pm(){let i=Yn?.world?.();if(!i)return;let e=i.camera,t=ii.clientWidth,n=ii.clientHeight;for(let s of i.wishes){let r=wo.get(s.id);if(!r)continue;kr.set(s.x,s.y+.24+s.up,s.z).project(e);let o=kr.z>1||Math.abs(kr.x)>1.05||Math.abs(kr.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(kr.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));kr.set(s.x,s.y+.24+s.up,s.z).project(e);let l=`translate(${((kr.x+1)/2*t).toFixed(1)}px,${((1-kr.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==l&&(r.style.transform=r.at=l)}}function ov(i){ze("cardWho").textContent=sv(i),ze("cardText").textContent=i.text,ze("cardWhen").textContent=nv(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),Sf=i,bc=0,hv(),ze("card").classList.add("show"),Yn?.world?.()?.mark(i.id)}var cr=()=>ze("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||cr()},!0);var av,Cb=new Promise(i=>{av=i}),cm=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),Rb=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function um(i){i&&(i.shut=!0,await Promise.all([cm(Cb,2500),cm(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),cm(Rb(12),3e3)]),i.shut=!1),self.lift?.()}var hm=null,za=[];function Bb(){hm?.(),hm=null,si=[];for(let n of wo.values())n.remove();wo.clear();let i=n=>{za=za.filter(r=>performance.now()-r.since<15e3);let s=[...vm(),...za].filter(r=>r.path===vn.id);si=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),ym(),av()};if(!xa){i([]);return}ze("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:vn.id,text:Mf(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;hm=l0(vn.id,n=>{t=!0,n.name&&(vn.name=n.name),i(e(n.wishes))},()=>{t||(i([]),ze("tally").textContent="불빛을 아직 불러오지 못했어요")})}function lv(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:Qs;if(Ef=i===ev,vn={id:e,name:""},e!==Qs){let t=dm()?.id===e?dm().name:null;vn.name=t||"친구"}bf(),Bb(),Oa?.move(vn.id)}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?dv(i):lv(i)});var qn=ze("wishText");qn.maxLength=wf;var wm=()=>{ze("wishCount").textContent=qn.value.length+" / "+wf,ze("wishCount").classList.toggle("near",qn.value.length>=wf-20),ze("send").setAttribute("aria-disabled",!Mf(qn.value))};qn.addEventListener("input",wm);var Na=window.visualViewport,Em=()=>{if(!Na||Na.scale>1.01)return;let i=ze("write").style;i.setProperty("--top",Na.offsetTop+"px"),i.setProperty("--tall",Na.height+"px"),i.setProperty("--full",innerHeight+"px")};Na?.addEventListener("resize",Em);Na?.addEventListener("scroll",Em);ze("leave").addEventListener("click",()=>{cr(),ze("writeSub").textContent=xa?vn.id===Qs?"이름 없이 남아요.":(vn.name==="친구"?"친구의":vn.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",ze("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",wm(),Em(),Ga("write"),xa||ui("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>qn.focus({preventScroll:!0}),300)});ze("askGo").addEventListener("click",()=>ze("leave").click());var cv=()=>{Ef&&(Ef=!1,bf())};ze("leave").addEventListener("click",cv);ii.addEventListener("pointerdown",cv);var Di=null;function Ha(){let i=Mf(qn.value);!i||!ze("write").classList.contains("show")||(Yn?.world?.()?.take(),Di={text:i,kind:Math.random()<.5?"lamp":"gift"},Va(),qn.blur(),ze("hint").classList.add("show"),ze("bar").style.visibility="hidden")}var Ib=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),mm=!1,uv=0,Sm="";qn.addEventListener("keydown",i=>{Sm=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),Ha()):Ib(qn.value.slice(0,qn.selectionEnd))&&(i.isComposing?mm=!0:setTimeout(Ha)))});qn.addEventListener("compositionend",()=>{mm&&setTimeout(Ha),mm=!1});qn.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(Ha))});addEventListener("pointerdown",()=>{uv=performance.now(),Sm=""},!0);qn.addEventListener("blur",()=>{performance.now()-uv>600&&Sm!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&Ha()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,l=e()*6,c=0;return Array.from({length:r},(u,f)=>(c=e()<.05?1.6+e()*1.8:c*.45,[f/r*100,1.7+.8*Math.sin(f*o+a)+.5*Math.sin(f*o*2.7+l)+e()*1.1+c,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([l,c,u])=>{let f=(c+u*r).toFixed(2)+"px",h=`calc(100% - ${f})`,d=l.toFixed(2)+"%",p=(100-l).toFixed(2)+"%";return[`${d} ${f}`,`${h} ${d}`,`${p} ${h}`,`${f} ${p}`][a]}).join()).join()+")";ze("paper").style.setProperty("--torn",s(0)),ze("paper").style.setProperty("--face",s(1))}ze("send").addEventListener("mousedown",i=>i.preventDefault());ze("send").addEventListener("click",()=>Mf(qn.value)?Ha():qn.focus({preventScroll:!0}));ze("write").firstElementChild.addEventListener("click",i=>{i.target!==qn&&i.target!==ze("send")&&qn.focus({preventScroll:!0})});function Mm(){Di&&Yn?.world?.()?.cancel(),Di=null,ze("hint").classList.remove("show"),ze("bar").style.visibility=""}ze("unhint").addEventListener("click",Mm);function Pb(i){if(!Di)return;let e=Yn?.world?.();if(!e)return;Di.at=performance.now(),ze("hint").classList.remove("show");let t=ii.getBoundingClientRect(),n=new no;n.setFromCamera(new ve((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Di.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function Lb(){if(!Di?.at)return;let i=Yn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Di.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Di.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Di.tapped[1]))],r={path:vn.id,text:Di.text,kind:Di.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};Mm(),Fb(r)}async function Fb(i){let e=null,t="";if(xa)try{e=await o0(i)}catch(s){t=iv[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){Yn?.world?.()?.undo(),_m(),ui(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};Mc.add(n.id),Hr.set("mine",[...Mc].slice(-200)),qn.value="",wm(),e||Hr.set("local",[...vm(),n].slice(-60)),e&&za.push({...n,since:performance.now()}),n.path===vn.id&&!si.some(s=>s.id===n.id)&&(si.push(n),ym()),ui(e?(rv[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),bf()}var Sf=null,bc=0,Am=!1;function hv(){ze("cardDo").hidden=!Am&&(Sf.local||Mc.has(Sf.id)),ze("cardDo").textContent=Am?bc?"정말 지우기":"지우기":bc?"신고 보내기":"신고"}ze("cardDo").addEventListener("click",async()=>{let i=Sf;if(!i)return;if(!bc){bc=1,hv();return}cr();let e="removed";if(!i.local)try{e=await a0(i.id)}catch(t){ui(iv[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){ui("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&Hr.set("local",vm().filter(t=>t.id!==i.id)),za=za.filter(t=>t.id!==i.id),si=si.filter(t=>t.id!==i.id),ym(),ui("지웠어요")});var ka=null,fv=i=>{Am=i,Hr.set("admin",i)};Hr.get("admin",!1)&&xa&&pp().then(i=>fv(i==="ok")).catch(()=>{});function dv(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(ka=e[1]||null,history.replaceState(null,"",location.pathname+location.search),ze("adminSub").textContent=ka?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",ze("adminPass").autocomplete=ka?"new-password":"current-password",ze("adminPass").value="",Ga("admin"))}ze("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=ze("adminPass").value,t=ze("adminGo");if(e.length<8){ui("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{await pp(e,ka)==="ok"?(fv(!0),ka=null,ze("adminPass").value="",ze("adminPass").blur(),Va(),ui("이제 이 기기에서 소원을 지울 수 있어요")):ui(ka?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){ui(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var gm=null,lr=null,jx=parseFloat(new URLSearchParams(location.search).get("hour")),fm=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function bm(i,e=!1){if(i===lr&&i==null)return;lr=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;gm?.holdHour(i,e||t),t&&Yn?.world?.()?.draw(.03),pv()}function pv(){let i=new Date,e=lr??i.getHours()+i.getMinutes()/60;ze("timeNow").textContent=lr==null?`실제 시간 ${fm(e)}`:fm(e),ze("timeBar").value=e,ze("timeBar").setAttribute("aria-valuetext",fm(e)),ze("timeBtn").classList.toggle("set",lr!=null);for(let t of ze("times").children)t.setAttribute("aria-pressed",String(t.value===""?lr==null:lr===+t.value))}ze("timeBtn").addEventListener("click",()=>{cr(),Ga("time"),pv()});ze("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&bm(e.value===""?null:+e.value)});ze("timeBar").addEventListener("input",i=>bm(+i.target.value,!0));isFinite(jx)&&bm(jx,!0);ze("seeBtn").addEventListener("click",()=>{cr();let i=ze("seeList");if(i.textContent="",ze("seeH").textContent=vn.id===Qs?"남겨진 소원":vn.name+"님의 길에 남겨진 소원",ze("seeSub").textContent=(si.length?`불빛 ${si.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!si.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(ze("tally").textContent)?ze("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...si].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=Db(e.kind),s.textContent=e.text,r.textContent=sv(e)+" · "+nv(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{Va(),ov(e)})}Ga("see")});var xm=bb+"#"+ev,mv="겨울 들판에 소원 하나 남겨 줘";ze("askBtn").addEventListener("click",async()=>{if(cr(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:mv,url:xm});return}catch(i){if(i?.name==="AbortError")return}ze("linkText").value=xm,Ga("share")});ze("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(mv+`
`+xm),ui("메시지와 링크를 복사했어요")}catch{let i=ze("linkText");i.focus(),i.select(),ui("링크를 길게 눌러 복사해 주세요")}});var Sc=null,Ec="";async function Ub(){let i=Yn?.world?.();if(!i){ui("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(s=>t.drawImage(s,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(vn.id===Qs?"두고 가는 저녁":ze("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(si.length?`불빛 ${si.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",vn.id!==Qs&&t.fillText("두고 가는 저녁",540,1830),Sc=await new Promise(s=>e.toBlob(s,"image/png")),Ec&&URL.revokeObjectURL(Ec),Ec=Sc?URL.createObjectURL(Sc):e.toDataURL("image/png"),ze("shotImg").src=Ec,ze("shotSub").textContent="1080 × 1920 크기예요. 미리보기를 길게 눌러도 저장할 수 있어요.",Ga("shot")}ze("shotBtn").addEventListener("click",()=>{cr(),Ub().catch(i=>{console.error(i),ui("장면을 담지 못했어요")})});ze("saveShot").addEventListener("click",async()=>{if(!Sc)return;let i="두고가는저녁_겨울길.png",e=new File([Sc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=Ec,t.download=i,t.click()});var $x="",Nb=i=>{let e=i.glass.toFixed(2);e!==$x&&document.documentElement.style.setProperty("--glass",$x=e)},Ob=c0(),zb=new URLSearchParams(location.search).get("together")==="1",Oa=null;function kb(i){if(!zb||Oa||!i||matchMedia("(prefers-reduced-motion: reduce)").matches)return;i.scatter();let e=ze("company"),t=i.guests;e.hidden=!1,Oa=O0({look:hf()[0],field:i.field,hear:t.hear,leave:t.leave,clear:t.clear,bumped:i.bumped,state:()=>{let n=i.here();return n.vx*=1.2,n.vz*=1.2,n},status:n=>{e.textContent=n>1?`함께 ${n}명`:n?"혼자예요":"연결 중"}}),i.onBump=n=>Oa.bump(n),Oa.move(vn.id)}var Hb=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=ze("leave").getBoundingClientRect(),o=ii.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),l=document.documentElement,c=l.classList.contains("band")?.6:0,u=c?l.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],f=0;for(let h=0;h<64;h+=4){let d=p=>i((a[h+p]*(1-c)+(u[p]||0)*c)*.7+76.5);f+=(.2126*d(0)+.7152*d(1)+.0722*d(2))/16}ze("leave").classList.toggle("day",f>(ze("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(Ox(),Nx)),Promise.resolve().then(()=>(kx(),zx)),Promise.resolve().then(()=>(Jx(),Kx)),Promise.resolve().then(()=>(ya(),d0))]),s=e(t);gm=n,lr!=null&&gm.holdHour(lr,!0),Yn=i(ii,{seasons:["winter"],first:"winter",onFrame:(g,b,E,D)=>{lm=!0,s?.frame(g,b.ear,E),Nb(D),Ob.frame(D.hour),Oa?.tick(),Hb(Yn?.world?.())},onReady:g=>{if(g){ii.remove(),um();return}ii.classList.add("on"),kb(Yn.world()),_m(),pm(),um(Yn.world())}});let r=ze("sound");if(!s)r.remove();else{let g=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}g();for(let b of["touchend","pointerup","click","keydown"])addEventListener(b,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),g();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}ui(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&ui(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,l=0,c=null,u=0,f=0,h=()=>Yn.world?.()?.cam,d=(g,b,E=0)=>Yn.look(E-g*.0062,b*.005,1);for(let g of[ii,ze("lamps")])g.addEventListener("pointerdown",b=>{if(o.set(b.pointerId,[b.clientX,b.clientY]),g===ii)try{ii.setPointerCapture(b.pointerId)}catch{}o.size===1?(a=[b.clientX,b.clientY],l=0,u=performance.now()):(l=2,c=null)});addEventListener("pointermove",g=>{let b=o.get(g.pointerId);if(!b)return;let E=[g.clientX,g.clientY],D=h();if(o.set(g.pointerId,E),!D)return;if(o.size>=2){let[w,v]=[...o.values()],y=(w[0]+v[0])/2,C=(w[1]+v[1])/2,B=Math.max(1,Math.hypot(w[0]-v[0],w[1]-v[1])),L=Math.atan2(v[1]-w[1],v[0]-w[0]);if(!c){c={x:y,y:C,gap:B,lean:L,x0:y,y0:C,gap0:B,spun:0,turning:!1,pinching:!1};return}let z=Math.atan2(Math.sin(L-c.lean),Math.cos(L-c.lean));c.spun+=z,!c.turning&&(Math.hypot(y-c.x0,C-c.y0)>12||Math.abs(c.spun)>.14)?c.turning=!0:c.turning&&d(y-c.x,C-c.y,z),!c.pinching&&Math.abs(Math.log(B/c.gap0))>.09?c.pinching=!0:c.pinching&&D.zoom(B/c.gap,y,C),Object.assign(c,{x:y,y:C,gap:B,lean:L});return}if(l===2)return;let M=!l;if(M&&Math.hypot(E[0]-a[0],E[1]-a[1])<=6)return;l=1;let[A,S]=M?[E[0]-a[0],E[1]-a[1]]:[E[0]-b[0],E[1]-b[1]];g.buttons&2?d(A,S):D.pan(A,S)});let p=g=>{o.has(g.pointerId)&&(f=performance.now(),o.delete(g.pointerId),o.size<2&&(c=null),!o.size&&l&&(l=performance.now()))};addEventListener("pointerup",p),addEventListener("pointercancel",p),ii.addEventListener("contextmenu",g=>g.preventDefault()),ii.addEventListener("wheel",g=>{g.preventDefault(),h()?.zoom(Math.exp(-g.deltaY*(g.ctrlKey?.01:.0015)),g.clientX,g.clientY)},{passive:!1});let _=()=>l>2&&performance.now()-l<400;ze("lamps").addEventListener("click",g=>{_()&&(g.stopPropagation(),g.preventDefault())},!0),ii.addEventListener("click",g=>{if(_()||f-u>450&&g.pointerType!=="mouse")return;cr();let b=Yn.world?.();b&&(b.drop=Di?Di.kind:!1),Pb(g),Yn.tap(g)}),ii.addEventListener("keydown",g=>Yn.key(g)),ii.addEventListener("webglcontextlost",()=>{let g=()=>{if(!(document.hidden||self.writing())){clearInterval(b);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},b=setInterval(g,1e3)});let m=matchMedia("(prefers-reduced-motion: reduce)"),x=()=>{requestAnimationFrame(x),!(!lm&&!m.matches)&&(lm=!1,pm(),Lb())};requestAnimationFrame(x)}catch(i){console.error(i),ii.remove(),um()}})();lv(location.hash.slice(1));dv(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
