var $x=Object.defineProperty;var yn=(i,e)=>()=>(i&&(e=i(i=0)),e);var _o=(i,e)=>{for(var t in e)$x(i,t,{get:e[t],enumerable:!0})};function ev(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function YA(){let i=nl("canvas");return i.style.display="block",i}function il(...i){let e="THREE."+i.shift();Go?Go("log",e,...i):console.log(e,...i)}function qA(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function mt(...i){i=qA(i);let e="THREE."+i.shift();if(Go)Go("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=qA(i);let e="THREE."+i.shift();if(Go)Go("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function As(...i){let e=i.join(" ");e in Tm||(Tm[e]=!0,mt(...i))}function KA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function iv(i,e){return(i%e+e)%e}function vf(i,e,t){return(1-t)*i+t*e}function _h(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ZA(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jA(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function sv(){let i={enabled:!0,workingColorSpace:el,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Jt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Jt&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tr?tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[el]:{primaries:e,whitePoint:n,transfer:tl,toXYZ:Cm,fromXYZ:Rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:Jt,toXYZ:Cm,fromXYZ:Rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function wf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}function Tf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ff(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qr.fromArray(i,r);let a=s.x*Math.abs(Qr.x)+s.y*Math.abs(Qr.y)+s.z*Math.abs(Qr.z),l=e.dot(Qr),c=t.dot(Qr),u=n.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function zm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=nr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Dc(i,e,t,n,s,r){Fo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Va.x=r*Fo.x-s*Fo.y,Va.y=s*Fo.x+r*Fo.y):Va.copy(Fo),i.copy(e),i.x+=Va.x,i.y+=Va.y,i.applyMatrix4(eg)}function _v(i,e,t,n,s,r,o,a){let l;if(e.side===pi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Er,a),l===null)return null;zc.copy(a),zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zc);return c<t.near||c>t.far?null:{distance:c,point:zc.clone(),object:i}}function kc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ic),i.getVertexAttribute("position",l,Pc),i.getVertexAttribute("position",c,Lc);let u=_v(i,e,t,n,Ic,Pc,Lc,Ym);if(u){let f=new z;Yo.getBarycoord(Ym,Ic,Pc,Lc,f),s&&(i.getVertexAttribute("uv",a,Fc),i.getVertexAttribute("uv",l,Uc),i.getVertexAttribute("uv",c,Nc),u.uv=new ge().addScaledVector(Fc,f.x).addScaledVector(Uc,f.y).addScaledVector(Nc,f.z)),r&&(i.getVertexAttribute("uv1",a,Fc),i.getVertexAttribute("uv1",l,Uc),i.getVertexAttribute("uv1",c,Nc),u.uv1=new ge().addScaledVector(Fc,f.x).addScaledVector(Uc,f.y).addScaledVector(Nc,f.z)),o&&(i.getVertexAttribute("normal",a,Vm),i.getVertexAttribute("normal",l,Wm),i.getVertexAttribute("normal",c,Xm),u.normal=new z().addScaledVector(Vm,f.x).addScaledVector(Wm,f.y).addScaledVector(Xm,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new z,materialIndex:0};Yo.getNormal(Ic,Pc,Lc,h.normal),u.face=h,u.barycoord=f}return u}function Rd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function sA(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Mv(i,e){let t=1-i;return t*t*e}function bv(i,e){return 2*(1-i)*i*e}function Tv(i,e){return i*i*e}function Za(i,e,t,n){return Mv(i,e)+bv(i,t)+Tv(i,n)}function Dv(i,e){let t=1-i;return t*t*t*e}function Cv(i,e){let t=1-i;return 3*t*t*i*e}function Rv(i,e){return 3*(1-i)*i*i*e}function Bv(i,e){return i*i*i*e}function ja(i,e,t,n,s){return Dv(i,e)+Cv(i,t)+Rv(i,n)+Bv(i,s)}function Iv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tg(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Nv(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return gl(r,o,t,a,l,c,0),o}function tg(i,e,t,n,s){let r;if(s===qv(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=rA(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rA(o/n|0,i[o],i[o+1],r);return r&&ea(r,r.next)&&(vl(r),r=r.next),r}function Yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ea(t,t.next)||_n(t.prev,t,t.next)===0)){if(vl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lv(i,n,s,r):Pv(i)){e.push(l.i,i.i,c.i),vl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Fv(Yr(i),e),gl(i,e,t,n,s,r,2)):o===2&&Uv(i,e,t,n,s,r):gl(Yr(i),e,t,n,s,r,1);break}}}function Pv(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ja(s,a,r,l,o,c,p.x,p.y)&&_n(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(_n(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),v=Math.max(a,l,c),m=Math.max(u,f,h),x=$f(d,p,e,t,n),g=$f(v,m,e,t,n),E=i.prevZ,w=i.nextZ;for(;E&&E.z>=x&&w&&w.z<=g;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Ja(a,u,l,f,c,h,E.x,E.y)&&_n(E.prev,E,E.next)>=0||(E=E.prevZ,w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Ja(a,u,l,f,c,h,w.x,w.y)&&_n(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;E&&E.z>=x;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Ja(a,u,l,f,c,h,E.x,E.y)&&_n(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;w&&w.z<=g;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Ja(a,u,l,f,c,h,w.x,w.y)&&_n(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Fv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ea(n,s)&&ig(n,t,t.next,s)&&xl(n,s)&&xl(s,n)&&(e.push(n.i,t.i,s.i),vl(t),vl(t.next),t=i=s),t=t.next}while(t!==i);return Yr(t)}function Uv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wv(o,a)){let l=sg(o,a);o=Yr(o,o.next),l=Yr(l,l.next),gl(o,e,t,n,s,r,0),gl(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Nv(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=tg(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vv(c))}s.sort(Ov);for(let r=0;r<s.length;r++)t=zv(s[r],t);return t}function Ov(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function zv(i,e){let t=kv(i,e);if(!t)return e;let n=sg(t,i);return Yr(n,n.next),Yr(t,t.next)}function kv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ea(i,t))return t;do{if(ea(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ng(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);xl(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Hv(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Hv(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function Qv(i,e,t,n){let s=i;do s.z===0&&(s.z=$f(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gv(s)}function Gv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $f(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ng(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ja(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ng(i,e,t,n,s,r,o,a)}function Wv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xv(i,e)&&(xl(i,e)&&xl(e,i)&&Yv(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||ea(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ea(i,e){return i.x===e.x&&i.y===e.y}function ig(i,e,t,n){let s=Wc(_n(i,e,t)),r=Wc(_n(i,e,n)),o=Wc(_n(t,n,i)),a=Wc(_n(t,n,e));return!!(s!==r&&o!==a||s===0&&Vc(i,t,e)||r===0&&Vc(i,n,e)||o===0&&Vc(t,i,n)||a===0&&Vc(t,e,n))}function Vc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wc(i){return i>0?1:i<0?-1:0}function Xv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ig(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xl(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function Yv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sg(i,e){let t=ed(i.i,i.x,i.y),n=ed(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rA(i,e,t,n){let s=ed(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ed(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function oA(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function aA(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Jv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function $r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lA(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lA(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function si(i){let e={};for(let t=0;t<i.length;t++){let n=$r(i[t]);for(let s in n)e[s]=n[s]}return e}function lA(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}function No(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function rg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ey(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ty(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=rg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ey(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function cA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uA(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function AA(i,e){return i.distance-e.distance}function sd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)sd(r[o],e,t,!0)}}function Ld(i,e,t,n){let s=uy(n);switch(t){case Ed:return i*e;case oa:return i*e/s.components*s.byteLength;case ku:return i*e/s.components*s.byteLength;case br:return i*e*2/s.components*s.byteLength;case Hu:return i*e*2/s.components*s.byteLength;case Sd:return i*e*3/s.components*s.byteLength;case Ji:return i*e*4/s.components*s.byteLength;case Qu:return i*e*4/s.components*s.byteLength;case bl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:case Xu:return Math.max(i,16)*Math.max(e,8)/4;case Gu:case Wu:return Math.max(i,8)*Math.max(e,8)/2;case Yu:case qu:case Ju:case Zu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ku:case Rl:case ju:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dh:case ph:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ah:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(i){switch(i){case Zn:case vd:return{byteLength:1,components:1};case ra:case yd:case Fn:return{byteLength:2,components:1};case Ou:case zu:return{byteLength:2,components:4};case us:case Nu:case ii:return{byteLength:4,components:1};case _d:case wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var gA,od,xA,Kr,vA,ia,Er,pi,Ln,Jr,sa,ad,ld,cd,Yi,Zr,yA,_A,wA,EA,qi,En,SA,MA,Sr,$s,bA,TA,DA,CA,RA,BA,IA,PA,LA,jc,$c,eu,Ho,tu,nu,iu,su,Fu,FA,UA,ws,ud,hd,fd,dd,pd,md,Ad,qf,NA,gd,er,Mr,Sl,Ml,Ii,ms,ru,Zt,Uu,xd,Kn,OA,Ki,Zn,vd,yd,ra,Nu,us,ii,Fn,Ou,zu,jr,_d,wd,Ed,Sd,Ji,gs,Es,oa,ku,br,Hu,Qu,bl,Tl,Dl,Cl,Gu,Vu,Wu,Xu,Yu,qu,Ku,Ju,Zu,Rl,ju,$u,eh,th,nh,ih,sh,rh,oh,ah,lh,ch,uh,hh,fh,dh,ph,mh,Ah,gh,Bl,xh,$a,ou,Jc,Kf,Jf,Zf,jf,zA,vh,kA,tr,ui,el,tl,Jt,Zc,HA,QA,GA,VA,Md,WA,XA,bd,Td,Dd,yh,Cd,Vi,Qo,tv,Tm,Go,JA,xs,ti,xf,au,ge,Xn,z,yf,Dm,vt,_f,Cm,Rm,kt,wo,lu,rv,Vo,ov,Ef,fi,Ct,cu,un,sl,uu,ht,Eo,is,av,lv,hr,xc,Ci,Bm,Im,Pi,Wo,cv,Pm,So,Qs,vc,za,uv,hv,Lm,Fm,Um,Nm,fv,Mo,Sf,Mf,bf,di,xt,dv,Xo,$A,ss,kr,at,ni,rl,yi,rs,Gs,Df,Vs,bo,To,Om,Cf,Rf,Bf,If,Pf,Lf,Yo,Li,Ws,os,yc,Do,Co,Ro,fr,dr,Hr,ka,_c,wc,Qr,pv,Pn,Ec,mv,pn,qs,Ks,Et,Av,Ha,Uf,Wi,gv,Gi,Nf,Bo,Ri,Qa,ds,Sc,Mc,qt,ol,ci,qo,Of,xv,vv,Bi,yv,vs,Ko,Io,Ga,Po,Lo,Fo,Va,eg,bc,Wa,Tc,km,zf,Hm,al,Xs,kf,Cc,Rc,Jo,Js,Qm,Gr,Bc,Gm,Ic,Pc,Lc,Vm,Wm,Xm,Fc,Uc,Nc,Hf,Oc,Ym,zc,Ht,Xa,qm,Km,Jm,Ya,Hc,Qf,Zm,Gf,Zo,hu,mr,jm,wv,jo,as,Uo,$m,Qc,eA,Ev,qa,Ka,Fi,Vr,Sv,Gc,Ar,tA,fu,ll,cl,ls,ul,hl,Jn,Zs,Ut,cs,du,Ui,$o,pu,nA,iA,Vf,Wf,Xf,Xi,fl,mu,dl,Au,pl,ml,Xr,gu,xu,Al,ys,td,Wr,js,Kv,gr,xr,wn,Mt,kn,_s,yl,Eh,jv,$v,Kt,vu,vr,yu,_u,yr,wu,Eu,Su,Mu,Ni,_r,bu,Tu,Du,_l,wr,Cu,Ru,og,Bu,Iu,Yf,hA,fA,Pu,Yc,qc,ps,Oi,pr,dA,pA,hi,wl,nd,El,ta,Oo,zo,na,Lu,Id,ny,Pd,iy,sy,ry,oy,ay,ly,cy,Kc,id,dn,hb,mA,qr,rd,Fd=yn(()=>{gA=0,od=1,xA=2,Kr=1,vA=2,ia=3,Er=0,pi=1,Ln=2,Jr=0,sa=1,ad=2,ld=3,cd=4,Yi=5,Zr=100,yA=101,_A=102,wA=103,EA=104,qi=200,En=201,SA=202,MA=203,Sr=204,$s=205,bA=206,TA=207,DA=208,CA=209,RA=210,BA=211,IA=212,PA=213,LA=214,jc=0,$c=1,eu=2,Ho=3,tu=4,nu=5,iu=6,su=7,Fu=0,FA=1,UA=2,ws=0,ud=1,hd=2,fd=3,dd=4,pd=5,md=6,Ad=7,qf="attached",NA="detached",gd=300,er=301,Mr=302,Sl=303,Ml=304,Ii=1e3,ms=1001,ru=1002,Zt=1003,Uu=1004,xd=1005,Kn=1006,OA=1007,Ki=1008,Zn=1009,vd=1010,yd=1011,ra=1012,Nu=1013,us=1014,ii=1015,Fn=1016,Ou=1017,zu=1018,jr=1020,_d=35902,wd=35899,Ed=1021,Sd=1022,Ji=1023,gs=1026,Es=1027,oa=1028,ku=1029,br=1030,Hu=1031,Qu=1033,bl=33776,Tl=33777,Dl=33778,Cl=33779,Gu=35840,Vu=35841,Wu=35842,Xu=35843,Yu=36196,qu=37492,Ku=37496,Ju=37488,Zu=37489,Rl=37490,ju=37491,$u=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,lh=37817,ch=37818,uh=37819,hh=37820,fh=37821,dh=36492,ph=36494,mh=36495,Ah=36283,gh=36284,Bl=36285,xh=36286,$a=2300,ou=2301,Jc=2302,Kf=2303,Jf=2400,Zf=2401,jf=2402,zA=3200,vh=0,kA=1,tr="",ui="srgb",el="srgb-linear",tl="linear",Jt="srgb",Zc=7680,HA=519,QA=512,GA=513,VA=514,Md=515,WA=516,XA=517,bd=518,Td=519,Dd=35044,yh=35048,Cd="300 es",Vi=2e3,Qo=2001;tv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tv.Float16Array=Float16Array);Tm={},Go=null;JA={[jc]:jc,[eu]:iu,[tu]:tu,[Ho]:nu,[$c]:$c,[iu]:eu,[su]:su,[nu]:Ho},xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=Math.PI/180,au=180/Math.PI;ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let x=1-a;if(m<.9995){let g=Math.acos(m),E=Math.sin(g);x=Math.sin(x*g)/E,a=Math.sin(a*g)/E,l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+v*a}else{l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+v*a;let g=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=g,c*=g,u*=g,f*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yf=new z,Dm=new Xn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=s[0],m=s[3],x=s[6],g=s[1],E=s[4],w=s[7],D=s[2],S=s[5],A=s[8];return r[0]=o*v+a*g+l*D,r[3]=o*m+a*E+l*S,r[6]=o*x+a*w+l*A,r[1]=c*v+u*g+f*D,r[4]=c*m+u*E+f*S,r[7]=c*x+u*w+f*A,r[2]=h*v+d*g+p*D,r[5]=h*m+d*E+p*S,r[8]=h*x+d*w+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_f.makeScale(e,t)),this}rotate(e){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_f.makeRotation(-e)),this}translate(e,t){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_f.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_f=new vt,Cm=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rm=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kt=sv();lu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wo===void 0&&(wo=nl("canvas")),wo.width=e.width,wo.height=e.height;let s=wo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rv=0,Vo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wf(s[o].image)):r.push(wf(s[o]))}else r=wf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};ov=0,Ef=new z,fi=class i extends xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ms,s=ms,r=Kn,o=Ki,a=Ji,l=Zn,c=i.DEFAULT_ANISOTROPY,u=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=nr(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=gd;fi.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(d+1)/2,D=(x+1)/2,S=(u+h)/4,A=(f+v)/4,y=(p+m)/4;return E>w&&E>D?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=A/n):w>D?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=y/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=y/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(m-p)/g,this.y=(f-v)/g,this.z=(h-u)/g,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sl=class extends fi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uu=class extends fi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Eo.setFromMatrixColumn(e,0).length(),r=1/Eo.setFromMatrixColumn(e,1).length(),o=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(av,e,lv)}lookAt(e,t,n){let s=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),hr.crossVectors(n,Ci),hr.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),hr.crossVectors(n,Ci)),hr.normalize(),xc.crossVectors(Ci,hr),s[0]=hr.x,s[4]=xc.x,s[8]=Ci.x,s[1]=hr.y,s[5]=xc.y,s[9]=Ci.y,s[2]=hr.z,s[6]=xc.z,s[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],m=n[10],x=n[14],g=n[3],E=n[7],w=n[11],D=n[15],S=s[0],A=s[4],y=s[8],T=s[12],_=s[1],b=s[5],B=s[9],I=s[13],F=s[2],N=s[6],O=s[10],U=s[14],X=s[3],Q=s[7],q=s[11],oe=s[15];return r[0]=o*S+a*_+l*F+c*X,r[4]=o*A+a*b+l*N+c*Q,r[8]=o*y+a*B+l*O+c*q,r[12]=o*T+a*I+l*U+c*oe,r[1]=u*S+f*_+h*F+d*X,r[5]=u*A+f*b+h*N+d*Q,r[9]=u*y+f*B+h*O+d*q,r[13]=u*T+f*I+h*U+d*oe,r[2]=p*S+v*_+m*F+x*X,r[6]=p*A+v*b+m*N+x*Q,r[10]=p*y+v*B+m*O+x*q,r[14]=p*T+v*I+m*U+x*oe,r[3]=g*S+E*_+w*F+D*X,r[7]=g*A+E*b+w*N+D*Q,r[11]=g*y+E*B+w*O+D*q,r[15]=g*T+E*I+w*U+D*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],m=e[11],x=e[15],g=l*d-c*h,E=a*d-c*f,w=a*h-l*f,D=o*d-c*u,S=o*h-l*u,A=o*f-a*u;return t*(v*g-m*E+x*w)-n*(p*g-m*D+x*S)+s*(p*E-v*D+x*A)-r*(p*w-v*S+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],m=e[14],x=e[15],g=t*a-n*o,E=t*l-s*o,w=t*c-r*o,D=n*l-s*a,S=n*c-r*a,A=s*c-r*l,y=u*v-f*p,T=u*m-h*p,_=u*x-d*p,b=f*m-h*v,B=f*x-d*v,I=h*x-d*m,F=g*I-E*B+w*b+D*_-S*T+A*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/F;return e[0]=(a*I-l*B+c*b)*N,e[1]=(s*B-n*I-r*b)*N,e[2]=(v*A-m*S+x*D)*N,e[3]=(h*S-f*A-d*D)*N,e[4]=(l*_-o*I-c*T)*N,e[5]=(t*I-s*_+r*T)*N,e[6]=(m*w-p*A-x*E)*N,e[7]=(u*A-h*w+d*E)*N,e[8]=(o*B-a*_+c*y)*N,e[9]=(n*_-t*B-r*y)*N,e[10]=(p*S-v*w+x*g)*N,e[11]=(f*w-u*S-d*g)*N,e[12]=(a*T-o*b-l*y)*N,e[13]=(t*b-n*T+s*y)*N,e[14]=(v*E-p*D-m*g)*N,e[15]=(u*D-f*E+h*g)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,v=o*u,m=o*f,x=a*f,g=l*c,E=l*u,w=l*f,D=n.x,S=n.y,A=n.z;return s[0]=(1-(v+x))*D,s[1]=(d+w)*D,s[2]=(p-E)*D,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(h+x))*S,s[6]=(m+g)*S,s[7]=0,s[8]=(p+E)*A,s[9]=(m-g)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),l=Eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),is.copy(this);let c=1/o,u=1/a,f=1/l;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=u,is.elements[5]*=u,is.elements[6]*=u,is.elements[8]*=f,is.elements[9]*=f,is.elements[10]*=f,t.setFromRotationMatrix(is),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Vi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Vi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Qo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Vi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Qo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Eo=new z,is=new ht,av=new z(0,0,0),lv=new z(1,1,1),hr=new z,xc=new z,Ci=new z,Bm=new ht,Im=new Xn,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Im.setFromEuler(this),this.setFromQuaternion(Im,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cv=0,Pm=new z,So=new Xn,Qs=new ht,vc=new z,za=new z,uv=new z,hv=new Xn,Lm=new z(1,0,0),Fm=new z(0,1,0),Um=new z(0,0,1),Nm={type:"added"},fv={type:"removed"},Mo={type:"childadded",child:null},Sf={type:"childremoved",child:null},Mf=!0,bf=!0,di=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Pi,n=new Xn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new vt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Mf,this.matrixWorldAutoUpdate=bf,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(Lm,e)}rotateY(e){return this.rotateOnAxis(Fm,e)}rotateZ(e){return this.rotateOnAxis(Um,e)}translateOnAxis(e,t){return Pm.copy(e).applyQuaternion(this.quaternion),this.position.add(Pm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lm,e)}translateY(e){return this.translateOnAxis(Fm,e)}translateZ(e){return this.translateOnAxis(Um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vc.copy(e):vc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qs.lookAt(za,vc,this.up):Qs.lookAt(vc,za,this.up),this.quaternion.setFromRotationMatrix(Qs),s&&(Qs.extractRotation(s.matrixWorld),So.setFromRotationMatrix(Qs),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nm),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fv),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nm),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,hv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return As('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){As('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return As('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){As('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bf=e}};di.DEFAULT_UP=new z(0,1,0);xt=class extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}},dv={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$A={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},kr={h:0,s:0,l:0};at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=iv(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Tf(o,r,e+1/3),this.g=Tf(o,r,e),this.b=Tf(o,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=$A[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return kt.workingToColorSpace(ni.copy(this),e),Math.round(Lt(ni.r*255,0,255))*65536+Math.round(Lt(ni.g*255,0,255))*256+Math.round(Lt(ni.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(ni.copy(this),t);let n=ni.r,s=ni.g,r=ni.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=ui){kt.workingToColorSpace(ni.copy(this),e);let t=ni.r,n=ni.g,s=ni.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(kr),ss.s===0&&(ss.h=kr.h),kr.s===0&&(kr.h=ss.h);let n=vf(ss.h,kr.h,t),s=vf(ss.s,kr.s,t),r=vf(ss.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new at;at.NAMES=$A;rl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=new z,Gs=new z,Df=new z,Vs=new z,bo=new z,To=new z,Om=new z,Cf=new z,Rf=new z,Bf=new z,If=new Ct,Pf=new Ct,Lf=new Ct,Yo=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),rs.subVectors(e,t),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){rs.subVectors(s,t),Gs.subVectors(n,t),Df.subVectors(e,t);let o=rs.dot(rs),a=rs.dot(Gs),l=rs.dot(Df),c=Gs.dot(Gs),u=Gs.dot(Df),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(o,Vs.y),l.addScaledVector(a,Vs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return If.setScalar(0),Pf.setScalar(0),Lf.setScalar(0),If.fromBufferAttribute(e,t),Pf.fromBufferAttribute(e,n),Lf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(If,r.x),o.addScaledVector(Pf,r.y),o.addScaledVector(Lf,r.z),o}static isFrontFacing(e,t,n,s){return rs.subVectors(n,t),Gs.subVectors(e,t),rs.cross(Gs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rs.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),rs.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;bo.subVectors(s,n),To.subVectors(r,n),Cf.subVectors(e,n);let l=bo.dot(Cf),c=To.dot(Cf);if(l<=0&&c<=0)return t.copy(n);Rf.subVectors(e,s);let u=bo.dot(Rf),f=To.dot(Rf);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(bo,o);Bf.subVectors(e,r);let d=bo.dot(Bf),p=To.dot(Bf);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(To,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Om.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Om,a);let x=1/(m+v+h);return o=v*x,a=h*x,t.copy(n).addScaledVector(bo,o).addScaledVector(To,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,os):os.fromBufferAttribute(r,o),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ka),_c.subVectors(this.max,ka),Do.subVectors(e.a,ka),Co.subVectors(e.b,ka),Ro.subVectors(e.c,ka),!Ff(pv,Do,Co,Ro,_c)))return!1;fr.subVectors(Co,Do),dr.subVectors(Ro,Co),Hr.subVectors(Do,Ro);let t=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Hr.z,Hr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Hr.z,0,-Hr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Hr.y,Hr.x,0];return Ff(t,Do,Co,Ro,_c)?(wc.crossVectors(fr,dr),t=[wc.x,wc.y,wc.z],Ff(t,Do,Co,Ro,_c)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ws=[new z,new z,new z,new z,new z,new z,new z,new z],os=new z,yc=new Li,Do=new z,Co=new z,Ro=new z,fr=new z,dr=new z,Hr=new z,ka=new z,_c=new z,wc=new z,Qr=new z,pv=[1,0,0,0,1,0,0,0,1];Pn=new z,Ec=new ge,mv=0,pn=class extends xs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dd,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXY(t,Ec.x,Ec.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ZA(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jA(e,this.array)}},qs=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ks=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Et=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Av=new Li,Ha=new z,Uf=new z,Wi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Av.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Uf)),this.expandByPoint(Ha.copy(e.center).sub(Uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gv=0,Gi=new ht,Nf=new di,Bo=new z,Ri=new Li,Qa=new Li,ds=new z,Sc=new z,Mc=new z,qt=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ev(e)?Ks:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,n){return Gi.makeTranslation(e,t,n),this.applyMatrix4(Gi),this}scale(e,t,n){return Gi.makeScale(e,t,n),this.applyMatrix4(Gi),this}lookAt(e){return Nf.lookAt(e),Nf.updateMatrix(),this.applyMatrix4(Nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Sc.addVectors(this.boundingBox.min,Ri.min),Mc.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Sc),this.boundingBox.expandByPoint(Mc)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(Sc.addVectors(Ri.min,Qa.min),Mc.addVectors(Ri.max,Qa.max),Ri.expandByPoint(Sc),Ri.expandByPoint(Mc)):(Ri.expandByPoint(Qa.min),Ri.expandByPoint(Qa.max))}Ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ds.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ds));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ds.fromBufferAttribute(a,c),l&&(Bo.fromBufferAttribute(e,c),ds.add(Bo)),s=Math.max(s,n.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new z,l[T]=new z;let u=new z,f=new z,h=new z,d=new ge,p=new ge,v=new ge,m=new z,x=new z;function g(T,_,b){c[T]=c[_]=c[b]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,_),v.fromBufferAttribute(r,b),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(B),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(B),a[T].add(m),a[_].add(m),a[b].add(m),l[T].add(x),l[_].add(x),l[b].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let T=0,_=E.length;T<_;++T){let b=E[T],B=b.start,I=b.count;for(let F=B,N=Math.min(e.count,B+I);F<N;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new z,D=new z,S=new z,A=new z;function y(T){S.fromBufferAttribute(s,T),A.copy(S);let _=a[T];w.copy(_),w.sub(S.multiplyScalar(S.dot(_))).normalize(),w.lengthSq()===0&&(Math.abs(A.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(A,w).normalize()),D.crossVectors(A,_);let B=D.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,B)}for(let T=0,_=n.count;T<_;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ds.fromBufferAttribute(e,t),ds.normalize(),e.setXYZ(t,ds.x,ds.y,ds.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new pn(h,u,f)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dd,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};ci=new z,qo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){il("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){il("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ZA(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jA(e,this.data.array)}},Of=new z,xv=new z,vv=new vt,Bi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Of.subVectors(n,t).cross(xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Of),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vv.getNormalMatrix(e),s=this.coplanarPoint(Of).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yv=0,vs=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=sa,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sr,this.blendDst=$s,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=HA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zc,this.stencilZFail=Zc,this.stencilZPass=Zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ko=class extends vs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ga=new z,Po=new z,Lo=new z,Fo=new ge,Va=new ge,eg=new ht,bc=new z,Wa=new z,Tc=new z,km=new ge,zf=new ge,Hm=new ge,al=class extends di{constructor(e=new Ko){if(super(),this.isSprite=!0,this.type="Sprite",Io===void 0){Io=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(t,5);Io.setIndex([0,1,2,0,2,3]),Io.setAttribute("position",new qo(n,3,0,!1)),Io.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=Io,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Po.setFromMatrixScale(this.matrixWorld),eg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Po.multiplyScalar(-Lo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Dc(bc.set(-.5,-.5,0),Lo,o,Po,s,r),Dc(Wa.set(.5,-.5,0),Lo,o,Po,s,r),Dc(Tc.set(.5,.5,0),Lo,o,Po,s,r),km.set(0,0),zf.set(1,0),Hm.set(1,1);let a=e.ray.intersectTriangle(bc,Wa,Tc,!1,Ga);if(a===null&&(Dc(Wa.set(-.5,.5,0),Lo,o,Po,s,r),zf.set(0,1),a=e.ray.intersectTriangle(bc,Tc,Wa,!1,Ga),a===null))return;let l=e.ray.origin.distanceTo(Ga);l<e.near||l>e.far||t.push({distance:l,point:Ga.clone(),uv:Yo.getInterpolation(Ga,bc,Wa,Tc,km,zf,Hm,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Xs=new z,kf=new z,Cc=new z,Rc=new z,Jo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xs.copy(this.origin).addScaledVector(this.direction,t),Xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kf.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Rc.copy(this.origin).sub(kf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cc),a=Rc.dot(this.direction),l=-Rc.dot(Cc),c=Rc.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kf).addScaledVector(Cc,h),d}intersectSphere(e,t){if(e.radius<0)return null;Xs.subVectors(e.center,this.origin);let n=Xs.dot(this.direction),s=Xs.dot(Xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,x=n.x-o.x,g=n.y-o.y,E=n.z-o.z,w=Math.abs(l),D=Math.abs(c),S=Math.abs(u),A,y,T,_,b,B,I,F,N,O,U,X;if(w>=D&&w>=S?(T=l,B=f,N=p,X=x,l>=0?(A=c,y=u,_=h,b=d,I=v,F=m,O=g,U=E):(A=u,y=c,_=d,b=h,I=m,F=v,O=E,U=g)):D>=S?(T=c,B=h,N=v,X=g,c>=0?(A=u,y=l,_=d,b=f,I=m,F=p,O=E,U=x):(A=l,y=u,_=f,b=d,I=p,F=m,O=x,U=E)):(T=u,B=d,N=m,X=E,u>=0?(A=l,y=c,_=f,b=h,I=p,F=v,O=x,U=g):(A=c,y=l,_=h,b=f,I=v,F=p,O=g,U=x)),T===0)return null;let Q=A/T,q=y/T,oe=1/T,J=_-Q*B,ce=b-q*B,Y=I-Q*N,ne=F-q*N,G=O-Q*X,fe=U-q*X,ie=G*ne-fe*Y,Z=J*fe-ce*G,ue=Y*ce-ne*J;if(s){if(ie<0||Z<0||ue<0)return null}else if((ie<0||Z<0||ue<0)&&(ie>0||Z>0||ue>0))return null;let ve=ie+Z+ue;if(ve===0)return null;let le=oe*(ie*B+Z*N+ue*X);return(ve>0?le<0:le>0)?null:this.at(le/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Js=class extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qm=new ht,Gr=new Jo,Bc=new Wi,Gm=new z,Ic=new z,Pc=new z,Lc=new z,Vm=new z,Wm=new z,Xm=new z,Fc=new ge,Uc=new ge,Nc=new ge,Hf=new Ct,Oc=new Ct,Ym=new z,zc=new z,Ht=class extends di{constructor(e=new qt,t=new Js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Oc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Hf.fromBufferAttribute(o[c],t),a?Oc.addScaledVector(Hf,f):Oc.addScaledVector(Hf.sub(n),f))}n.add(Oc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),Gr.copy(e.ray).recast(e.near),!(Bc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Bc,Gm)===null||Gr.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(Qm.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(Qm),!(n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],x=o[m.materialIndex],g=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let w=g,D=E;w<D;w+=3){let S=a.getX(w),A=a.getX(w+1),y=a.getX(w+2);s=kc(this,x,e,n,c,u,f,S,A,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let g=a.getX(m),E=a.getX(m+1),w=a.getX(m+2);s=kc(this,o,e,n,c,u,f,g,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],x=o[m.materialIndex],g=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=g,D=E;w<D;w+=3){let S=w,A=w+1,y=w+2;s=kc(this,x,e,n,c,u,f,S,A,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let g=m,E=m+1,w=m+2;s=kc(this,o,e,n,c,u,f,g,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Xa=new Ct,qm=new Ct,Km=new Ct,Jm=new Ct,Ya=new Ct,Hc=new z,Qf=new Wi,Zm=new ht,Gf=new Jo,Zo=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qf,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hc),this.boundingBox.expandByPoint(Hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hc),this.boundingSphere.expandByPoint(Hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qf.copy(this.boundingSphere),Qf.applyMatrix4(s),e.ray.intersectsSphere(Qf)!==!1&&(Zm.copy(s).invert(),Gf.copy(e.ray).applyMatrix4(Zm),!(this.boundingBox!==null&&Gf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ya.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ya),n.x=Ya.x,n.y=Ya.y,n.z=Ya.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===NA?this.bindMatrixInverse.copy(this.bindMatrix).invert():mt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;qm.fromBufferAttribute(s.attributes.skinIndex,e),Km.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xa.copy(t),t.set(0,0,0,0)):(Xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Km.getComponent(r);if(o!==0){let a=qm.getComponent(r);Jm.copy(Xa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Jm,o)}}return t.isVector4&&(t.w=Xa.w),t.applyMatrix4(this.bindMatrixInverse)}},hu=class extends di{constructor(){super(),this.isBone=!0,this.type="Bone"}},mr=class extends fi{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Zt,u=Zt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jm=new ht,wv=new ht,jo=class i{constructor(e=[],t=[]){this.uuid=nr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){mt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:wv;jm.multiplyMatrices(a,t[r]),jm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mr(t,e,e,Ji,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(mt("Skeleton: No bone found with UUID:",r),o=new hu),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},as=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uo=new ht,$m=new ht,Qc=[],eA=new Li,Ev=new ht,qa=new Ht,Ka=new Wi,Fi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ev)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Uo),eA.copy(e.boundingBox).applyMatrix4(Uo),this.boundingBox.union(eA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Uo),Ka.copy(e.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),$m.multiplyMatrices(n,Uo),qa.matrixWorld=$m,qa.raycast(e,Qc);for(let o=0,a=Qc.length;o<a;o++){let l=Qc[o];l.instanceId=r,l.object=this,t.push(l)}Qc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,oa,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vr=new Wi,Sv=new ge(.5,.5),Gc=new z,Ar=class{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],m=r[10],x=r[11],g=r[12],E=r[13],w=r[14],D=r[15];if(s[0].setComponents(c-o,d-u,x-p,D-g).normalize(),s[1].setComponents(c+o,d+u,x+p,D+g).normalize(),s[2].setComponents(c+a,d+f,x+v,D+E).normalize(),s[3].setComponents(c-a,d-f,x-v,D-E).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,d-h,x-m,D-w).normalize();else if(s[4].setComponents(c-l,d-h,x-m,D-w).normalize(),t===Vi)s[5].setComponents(c+l,d+h,x+m,D+w).normalize();else if(t===Qo)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=Sv.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gc.x=s.normal.x>0?e.max.x:e.min.x,Gc.y=s.normal.y>0?e.max.y:e.min.y,Gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tA=new ht,fu=class i{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tA.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ar),n[s].setFromProjectionMatrix(tA,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ar),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},ll=class extends fi{constructor(e=[],t=er,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends fi{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends fi{constructor(e,t,n=us,s,r,o,a=Zt,l=Zt,c,u=gs,f=1){if(u!==gs&&u!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ul=class extends ls{constructor(e,t=us,n=er,s,r,o=Zt,a=Zt,l,c=gs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jn=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function p(v,m,x,g,E,w,D,S,A,y,T){let _=w/A,b=D/y,B=w/2,I=D/2,F=S/2,N=A+1,O=y+1,U=0,X=0,Q=new z;for(let q=0;q<O;q++){let oe=q*b-I;for(let J=0;J<N;J++){let ce=J*_-B;Q[v]=ce*g,Q[m]=oe*E,Q[x]=F,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[x]=S>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(J/A),f.push(1-q/y),U+=1}}for(let q=0;q<y;q++)for(let oe=0;oe<A;oe++){let J=h+oe+N*q,ce=h+oe+N*(q+1),Y=h+(oe+1)+N*(q+1),ne=h+(oe+1)+N*q;l.push(J,ce,ne),l.push(ce,Y,ne),X+=6}a.addGroup(d,X,T),d+=X,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zs=class i extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+r,v=s+1,m=new z,x=new z;for(let g=0;g<=p;g++){let E=0,w=0,D=0,S=0;if(g<=n){let T=g/n,_=T*Math.PI/2;w=-u-e*Math.cos(_),D=e*Math.sin(_),S=-e*Math.cos(_),E=T*f}else if(g<=n+r){let T=(g-n)/r;w=-u+T*t,D=e,S=0,E=f+T*h}else{let T=(g-n-r)/n,_=T*Math.PI/2;w=u+e*Math.sin(_),D=e*Math.cos(_),S=e*Math.sin(_),E=f+h+T*f}let A=Math.max(0,Math.min(1,E/d)),y=0;g===0?y=-.5/s:g===p&&(y=.5/s);for(let T=0;T<=s;T++){let _=T/s,b=_*Math.PI*2,B=Math.sin(b),I=Math.cos(b);x.x=-D*I,x.y=w,x.z=D*B,a.push(x.x,x.y,x.z),m.set(-D*I,S,D*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(_+y,A)}if(g>0){let T=(g-1)*v;for(let _=0;_<s;_++){let b=T+_,B=T+_+1,I=g*v+_,F=g*v+_+1;o.push(b,B,I),o.push(B,F,I)}}}this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ut=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,v=[],m=n/2,x=0;g(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function g(){let w=new z,D=new z,S=0,A=(t-e)/n;for(let y=0;y<=r;y++){let T=[],_=y/r,b=_*(t-e)+e;for(let B=0;B<=s;B++){let I=B/s,F=I*l+a,N=Math.sin(F),O=Math.cos(F);D.x=b*N,D.y=-_*n+m,D.z=b*O,f.push(D.x,D.y,D.z),w.set(N,A,O).normalize(),h.push(w.x,w.y,w.z),d.push(I,1-_),T.push(p++)}v.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let _=v[T][y],b=v[T+1][y],B=v[T+1][y+1],I=v[T][y+1];(e>0||T!==0)&&(u.push(_,b,I),S+=3),(t>0||T!==r-1)&&(u.push(b,B,I),S+=3)}c.addGroup(x,S,0),x+=S}function E(w){let D=p,S=new ge,A=new z,y=0,T=w===!0?e:t,_=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*_,0),h.push(0,_,0),d.push(.5,.5),p++;let b=p;for(let B=0;B<=s;B++){let F=B/s*l+a,N=Math.cos(F),O=Math.sin(F);A.x=T*O,A.y=m*_,A.z=T*N,f.push(A.x,A.y,A.z),h.push(0,_,0),S.x=N*.5+.5,S.y=O*.5*_+.5,d.push(S.x,S.y),p++}for(let B=0;B<s;B++){let I=D+B,F=b+B;w===!0?u.push(F,F+1,I):u.push(F+1,F,I),y+=3}c.addGroup(x,y,w===!0?1:2),x+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cs=class i extends Ut{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},du=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let E=new z,w=new z,D=new z;for(let S=0;S<t.length;S+=3)d(t[S+0],E),d(t[S+1],w),d(t[S+2],D),l(E,w,D,g)}function l(g,E,w,D){let S=D+1,A=[];for(let y=0;y<=S;y++){A[y]=[];let T=g.clone().lerp(w,y/S),_=E.clone().lerp(w,y/S),b=S-y;for(let B=0;B<=b;B++)B===0&&y===S?A[y][B]=T:A[y][B]=T.clone().lerp(_,B/b)}for(let y=0;y<S;y++)for(let T=0;T<2*(S-y)-1;T++){let _=Math.floor(T/2);T%2===0?(h(A[y][_+1]),h(A[y+1][_]),h(A[y][_])):(h(A[y][_+1]),h(A[y+1][_+1]),h(A[y+1][_]))}}function c(g){let E=new z;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(g),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function u(){let g=new z;for(let E=0;E<r.length;E+=3){g.x=r[E+0],g.y=r[E+1],g.z=r[E+2];let w=m(g)/2/Math.PI+.5,D=x(g)/Math.PI+.5;o.push(w,1-D)}p(),f()}function f(){for(let g=0;g<o.length;g+=6){let E=o[g+0],w=o[g+2],D=o[g+4],S=Math.max(E,w,D),A=Math.min(E,w,D);S>.9&&A<.1&&(E<.2&&(o[g+0]+=1),w<.2&&(o[g+2]+=1),D<.2&&(o[g+4]+=1))}}function h(g){r.push(g.x,g.y,g.z)}function d(g,E){let w=g*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function p(){let g=new z,E=new z,w=new z,D=new z,S=new ge,A=new ge,y=new ge;for(let T=0,_=0;T<r.length;T+=9,_+=6){g.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),S.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),y.set(o[_+4],o[_+5]),D.copy(g).add(E).add(w).divideScalar(3);let b=m(D);v(S,_+0,g,b),v(A,_+2,E,b),v(y,_+4,w,b)}}function v(g,E,w,D){D<0&&g.x===1&&(o[E]=g.x-1),w.x===0&&w.z===0&&(o[E]=D/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function x(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new ht;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$o=class extends Ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pu=class extends $o{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};nA=new z,iA=new z,Vf=new Rd,Wf=new Rd,Xf=new Rd,Xi=class extends Ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(iA.subVectors(s[0],s[1]).add(s[0]),c=iA);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nA.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nA),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Vf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,v,m),Wf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,v,m),Xf.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Vf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Wf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Xf.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Vf.calc(l),Wf.calc(l),Xf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};fl=class extends Ui{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ja(e,s.x,r.x,o.x,a.x),ja(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends Ui{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ja(e,s.x,r.x,o.x,a.x),ja(e,s.y,r.y,o.y,a.y),ja(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Ui{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends Ui{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Ui{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Za(e,s.x,r.x,o.x),Za(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Ui{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Za(e,s.x,r.x,o.x),Za(e,s.y,r.y,o.y),Za(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(sA(a,l.x,c.x,u.x,f.x),sA(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},gu=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:Xi,CubicBezierCurve:fl,CubicBezierCurve3:mu,EllipseCurve:$o,LineCurve:dl,LineCurve3:Au,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:Xr}),xu=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new gu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Al=class extends xu{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pl(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new fl(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new $o(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class extends Al{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Al().fromJSON(s))}return this}};td=class{static triangulate(e,t,n=2){return Iv(e,t,n)}},Wr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];oA(e),aA(n,e);let o=e.length;t.forEach(oA);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,aA(n,t[l]);let a=td.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};js=class i extends qt{constructor(e=new ys([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Kv,E,w=!1,D,S,A,y;if(x){E=x.getSpacedPoints(u),w=!0,h=!1;let $=x.isCatmullRomCurve3?x.closed:!1;D=x.computeFrenetFrames(u,$),S=new z,A=new z,y=new z}h||(m=0,d=0,p=0,v=0);let T=a.extractPoints(c),_=T.shape,b=T.holes;!Wr.isClockWise(_)&&(_=_.reverse());for(let $=0,ye=b.length;$<ye;$++){let Ee=b[$];Wr.isClockWise(Ee)&&(b[$]=Ee.reverse())}function I($){let Ee=10000000000000001e-36,Ke=$[0];for(let Le=1;Le<=$.length;Le++){let Je=Le%$.length,He=$[Je],it=He.x-Ke.x,st=He.y-Ke.y,bt=it*it+st*st,V=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Ke.x),Math.abs(Ke.y)),nn=Ee*V*V;if(bt<=nn){$.splice(Je,1),Le--;continue}Ke=He}}I(_),b.forEach(I);let F=b.length,N=_;for(let $=0;$<F;$++){let ye=b[$];_=_.concat(ye)}function O($,ye,Ee){return ye||pt("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ye,Ee)}let U=_.length;function X($,ye,Ee){let Ke,Le,Je,He=$.x-ye.x,it=$.y-ye.y,st=Ee.x-$.x,bt=Ee.y-$.y,V=He*He+it*it,nn=He*bt-it*st;if(Math.abs(nn)>Number.EPSILON){let _t=Math.sqrt(V),$t=Math.sqrt(st*st+bt*bt),De=ye.x-it/_t,Rt=ye.y+He/_t,Xe=Ee.x-bt/$t,gt=Ee.y+st/$t,L=((Xe-De)*bt-(gt-Rt)*st)/(He*bt-it*st);Ke=De+He*L-$.x,Le=Rt+it*L-$.y;let C=Ke*Ke+Le*Le;if(C<=2)return new ge(Ke,Le);Je=Math.sqrt(C/2)}else{let _t=!1;He>Number.EPSILON?st>Number.EPSILON&&(_t=!0):He<-Number.EPSILON?st<-Number.EPSILON&&(_t=!0):Math.sign(it)===Math.sign(bt)&&(_t=!0),_t?(Ke=-it,Le=He,Je=Math.sqrt(V)):(Ke=He,Le=it,Je=Math.sqrt(V/2))}return new ge(Ke/Je,Le/Je)}let Q=[];for(let $=0,ye=N.length,Ee=ye-1,Ke=$+1;$<ye;$++,Ee++,Ke++)Ee===ye&&(Ee=0),Ke===ye&&(Ke=0),Q[$]=X(N[$],N[Ee],N[Ke]);let q=[],oe,J=Q.concat();for(let $=0,ye=F;$<ye;$++){let Ee=b[$];oe=[];for(let Ke=0,Le=Ee.length,Je=Le-1,He=Ke+1;Ke<Le;Ke++,Je++,He++)Je===Le&&(Je=0),He===Le&&(He=0),oe[Ke]=X(Ee[Ke],Ee[Je],Ee[He]);q.push(oe),J=J.concat(oe)}let ce;if(m===0)ce=Wr.triangulateShape(N,b);else{let $=[],ye=[];for(let Ee=0;Ee<m;Ee++){let Ke=Ee/m,Le=d*Math.cos(Ke*Math.PI/2),Je=p*Math.sin(Ke*Math.PI/2)+v;for(let He=0,it=N.length;He<it;He++){let st=O(N[He],Q[He],Je);Z(st.x,st.y,-Le),Ke===0&&$.push(st)}for(let He=0,it=F;He<it;He++){let st=b[He];oe=q[He];let bt=[];for(let V=0,nn=st.length;V<nn;V++){let _t=O(st[V],oe[V],Je);Z(_t.x,_t.y,-Le),Ke===0&&bt.push(_t)}Ke===0&&ye.push(bt)}}ce=Wr.triangulateShape($,ye)}let Y=ce.length,ne=p+v;for(let $=0;$<U;$++){let ye=h?O(_[$],J[$],ne):_[$];w?(A.copy(D.normals[0]).multiplyScalar(ye.x),S.copy(D.binormals[0]).multiplyScalar(ye.y),y.copy(E[0]).add(A).add(S),Z(y.x,y.y,y.z)):Z(ye.x,ye.y,0)}for(let $=1;$<=u;$++)for(let ye=0;ye<U;ye++){let Ee=h?O(_[ye],J[ye],ne):_[ye];w?(A.copy(D.normals[$]).multiplyScalar(Ee.x),S.copy(D.binormals[$]).multiplyScalar(Ee.y),y.copy(E[$]).add(A).add(S),Z(y.x,y.y,y.z)):Z(Ee.x,Ee.y,f/u*$)}for(let $=m-1;$>=0;$--){let ye=$/m,Ee=d*Math.cos(ye*Math.PI/2),Ke=p*Math.sin(ye*Math.PI/2)+v;for(let Le=0,Je=N.length;Le<Je;Le++){let He=O(N[Le],Q[Le],Ke);Z(He.x,He.y,f+Ee)}for(let Le=0,Je=b.length;Le<Je;Le++){let He=b[Le];oe=q[Le];for(let it=0,st=He.length;it<st;it++){let bt=O(He[it],oe[it],Ke);w?Z(bt.x,bt.y+E[u-1].y,E[u-1].x+Ee):Z(bt.x,bt.y,f+Ee)}}}G(),fe();function G(){let $=s.length/3;if(h){let ye=0,Ee=U*ye;for(let Ke=0;Ke<Y;Ke++){let Le=ce[Ke];ue(Le[2]+Ee,Le[1]+Ee,Le[0]+Ee)}ye=u+m*2,Ee=U*ye;for(let Ke=0;Ke<Y;Ke++){let Le=ce[Ke];ue(Le[0]+Ee,Le[1]+Ee,Le[2]+Ee)}}else{for(let ye=0;ye<Y;ye++){let Ee=ce[ye];ue(Ee[2],Ee[1],Ee[0])}for(let ye=0;ye<Y;ye++){let Ee=ce[ye];ue(Ee[0]+U*u,Ee[1]+U*u,Ee[2]+U*u)}}n.addGroup($,s.length/3-$,0)}function fe(){let $=s.length/3,ye=0;ie(N,ye),ye+=N.length;for(let Ee=0,Ke=b.length;Ee<Ke;Ee++){let Le=b[Ee];ie(Le,ye),ye+=Le.length}n.addGroup($,s.length/3-$,1)}function ie($,ye){let Ee=$.length;for(;--Ee>=0;){let Ke=Ee,Le=Ee-1;Le<0&&(Le=$.length-1);for(let Je=0,He=u+m*2;Je<He;Je++){let it=U*Je,st=U*(Je+1),bt=ye+Ke+it,V=ye+Le+it,nn=ye+Le+st,_t=ye+Ke+st;ve(bt,V,nn,_t)}}}function Z($,ye,Ee){l.push($),l.push(ye),l.push(Ee)}function ue($,ye,Ee){le($),le(ye),le(Ee);let Ke=s.length/3,Le=g.generateTopUV(n,s,Ke-3,Ke-2,Ke-1);Ge(Le[0]),Ge(Le[1]),Ge(Le[2])}function ve($,ye,Ee,Ke){le($),le(ye),le(Ke),le(ye),le(Ee),le(Ke);let Le=s.length/3,Je=g.generateSideWallUV(n,s,Le-6,Le-3,Le-2,Le-1);Ge(Je[0]),Ge(Je[1]),Ge(Je[3]),Ge(Je[1]),Ge(Je[2]),Ge(Je[3])}function le($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Ge($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gu[s.type]().fromJSON(s)),new i(n,e.options)}},Kv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-f),new ge(h,1-p),new ge(v,1-x)]:[new ge(a,1-l),new ge(u,1-f),new ge(d,1-p),new ge(m,1-x)]}};gr=class i extends du{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xr=class i extends qt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new z,h=new ge,d=new z,p=new z,v=new z,m=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-m,d.z=x*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let g=0;g<=t;g++){let E=n+g*u*s,w=Math.sin(E),D=Math.cos(E);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*w,f.y=e[S].y,f.z=e[S].x*D,o.push(f.x,f.y,f.z),h.x=g/t,h.y=S/(e.length-1),a.push(h.x,h.y);let A=l[3*S+0]*w,y=l[3*S+1],T=l[3*S+0]*D;c.push(A,y,T)}}for(let g=0;g<t;g++)for(let E=0;E<e.length-1;E++){let w=E+g*e.length,D=w,S=w+e.length,A=w+e.length+1,y=w+1;r.push(D,S,y),r.push(A,y,S)}this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("uv",new Et(a,2)),this.setAttribute("normal",new Et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],v=[],m=[];for(let x=0;x<u;x++){let g=x*h-o;for(let E=0;E<c;E++){let w=E*f-r;p.push(w,-g,0),v.push(0,0,1),m.push(E/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let g=0;g<a;g++){let E=g+c*x,w=g+c*(x+1),D=g+1+c*(x+1),S=g+1+c*x;d.push(E,w,S),d.push(w,D,S)}this.setIndex(d),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mt=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new z,h=new z,d=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){let g=[],E=x/n,w=o+E*a,D=e*Math.cos(w),S=Math.sqrt(e*e-D*D),A=0;x===0&&o===0?A=.5/t:x===n&&l===Math.PI&&(A=-.5/t);for(let y=0;y<=t;y++){let T=y/t,_=s+T*r;f.x=-S*Math.cos(_),f.y=D,f.z=S*Math.sin(_),p.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(T+A,1-E),g.push(c++)}u.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let E=u[x][g+1],w=u[x][g],D=u[x+1][g],S=u[x+1][g+1];(x!==0||o>0)&&d.push(E,w,S),(x!==n-1||l<Math.PI)&&d.push(w,D,S)}this.setIndex(d),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(v,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},kn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new z,d=new z,p=new z;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let x=0;x<=s;x++){let g=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,g=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,w=(s+1)*v+m;l.push(x,g,w),l.push(g,E,w)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},_s=class i extends qt{constructor(e=new ml(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new ge,u=new z,f=[],h=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function v(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),g(),x()}function m(E){u=e.getPointAt(E/t,u);let w=o.normals[E],D=o.binormals[E];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,y=Math.sin(A),T=-Math.cos(A);l.x=T*w.x+y*D.x,l.y=T*w.y+y*D.y,l.z=T*w.z+y*D.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let E=1;E<=t;E++)for(let w=1;w<=s;w++){let D=(s+1)*(E-1)+(w-1),S=(s+1)*E+(w-1),A=(s+1)*E+w,y=(s+1)*(E-1)+w;p.push(D,S,y),p.push(S,A,y)}}function g(){for(let E=0;E<=t;E++)for(let w=0;w<=s;w++)c.x=E/t,c.y=w/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yl=class extends vs{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new at(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};Eh={clone:$r,merge:si},jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=Zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vu=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vr=class extends vs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Fu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yu=class extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};yr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wu=class extends yr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zf:r=e,a=2*t-n;break;case jf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zf:o=e,l=2*n-t;break;case jf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,x=-h*m+2*h*v-h*p,g=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,w=d*m-d*v;for(let D=0;D!==a;++D)r[D]=x*o[u+D]+g*o[c+D]+E*o[l+D]+w*o[f+D];return r}},Eu=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Su=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mu=class extends yr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],x=d*h+p*2,g=f[x],E=f[x+1],w=e*h+p*2,D=u[w],S=u[w+1],A=ty(n,t,g,D,s);r[p]=rg(A,v,E,S,m)}return r}};Ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xc(e.settings)&&(n.settings={inTangents:No(e.settings.inTangents,Array),outTangents:No(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case ou:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case Kf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return ou;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return Kf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xc(this.settings)&&(cA(this.settings.inTangents,e),cA(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xc(this.settings)&&(uA(this.settings.inTangents,e),uA(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){pt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&nv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=ou;_r=class extends Ni{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=$a;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;bu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};bu.prototype.ValueTypeName="color";Tu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Tu.prototype.ValueTypeName="number";Du=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},_l=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;wr=class extends Ni{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=$a;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;Cu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Cu.prototype.ValueTypeName="vector";Ru=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},og=new Ru,Bu=class{constructor(e){this.manager=e!==void 0?e:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bu.DEFAULT_MATERIAL_NAME="__DEFAULT";Iu=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yf=new ht,hA=new z,fA=new z,Pu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hA.setFromMatrixPosition(e.matrixWorld),t.position.copy(hA),fA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fA),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yc=new z,qc=new Xn,ps=new z,Oi=class extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yc,qc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,qc,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Yc,qc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,qc,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pr=new z,dA=new ge,pA=new ge,hi=class extends Oi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=au*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return au*2*Math.atan(Math.tan(xf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,t){return this.getViewBounds(e,dA,pA),t.subVectors(pA,dA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wl=class extends Oi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends Pu{constructor(){super(new wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},El=class extends Iu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new nd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ta=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Oo=-90,zo=1,na=class extends di{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(Oo,zo,e,t);s.layers=this.layers,this.add(s);let r=new hi(Oo,zo,e,t);r.layers=this.layers,this.add(r);let o=new hi(Oo,zo,e,t);o.layers=this.layers,this.add(o);let a=new hi(Oo,zo,e,t);a.layers=this.layers,this.add(a);let l=new hi(Oo,zo,e,t);l.layers=this.layers,this.add(l);let c=new hi(Oo,zo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Lu=class extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Id="\\[\\]\\.:\\/",ny=new RegExp("["+Id+"]","g"),Pd="[^"+Id+"]",iy="[^"+Id.replace("\\.","")+"]",sy=/((?:WC+[\/:])*)/.source.replace("WC",Pd),ry=/(WCOD+)?/.source.replace("WCOD",iy),oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),ay=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),ly=new RegExp("^"+sy+ry+oy+ay+"$"),cy=["material","materials","bones","map"],Kc=["__proto__","constructor","prototype"],id=class{constructor(e,t,n){let s=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ny,"")}static parseTrackName(e){let t=ly.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kc.includes(n)||Kc.includes(t.objectIndex)||Kc.includes(s)||Kc.includes(r)){pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=id;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];hb=new Float32Array(1),mA=new ht,qr=class{constructor(e,t,n=0,s=1/0){this.ray=new Jo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mA.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mA),this}intersectObject(e,t=!0,n=[]){return sd(e,this,n,t),n.sort(AA),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)sd(e[s],this,n,t);return n.sort(AA),n}};rd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Dg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ay(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let v=h[d],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function Th(i,e,t){return new Ll(i,{minFilter:Ki,generateMipmaps:e,type:Fn,colorSpace:el,depthBuffer:t})}function la(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:pi,blending:Jr,depthTest:!1,depthWrite:!1})}function ag(i){return la(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lg(i){return la(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function j_(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ew(i,e,t,n,s,r){let o=new at(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(D){let S=D.isScene===!0?D.background:null;if(S&&S.isTexture){let A=S.mapping;(A===er||A===Mr||A===Sl||A===Ml)&&D.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(D):S=e.get(S)}return S}function m(D){let S=D.background,A=d.get(D);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},d.set(D,A));let y=D.backgroundBlurriness;if(A.texture!==S||A.version!==S.pmremVersion||A.blurriness!==y){let T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Od(i)),A.renderTarget=p.fromTexture(S,y,A.renderTarget),A.texture!==S&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),S.addEventListener("dispose",A.onTextureDispose),A.texture=S),A.version=S.pmremVersion,A.blurriness=y}return A.renderTarget.texture}function x(D){let S=!1,A=v(D);A===null?E(o,a):A&&A.isColor&&(E(A,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(D,S){let A=v(S);A&&A.isCubeTexture?(c===void 0&&(c=new Ht(new Jn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:$r(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(S.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cg),c.material.toneMapped=kt.getTransfer(A.colorSpace)!==Jt,(u!==A||f!==A.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ht(new wn(2,2),new Kt({name:"BackgroundMaterial",uniforms:$r(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=kt.getTransfer(A.colorSpace)!==Jt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,h=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function E(D,S){D.getRGB(Sh,Bd(i)),t.buffers.color.setClear(Sh.r,Sh.g,Sh.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,S=1){o.set(D),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,E(o,a)},render:x,addToRenderList:g,dispose:w}}function tw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(b,B,I,F,N){let O=!1,U=f(b,F,I,B);r!==U&&(r=U,c(r.object)),O=d(b,F,I,N),O&&p(b,F,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,w(b,B,I,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,B,I,F){let N=F.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let U=b.isInstancedMesh===!0?b.id:0,X=O[U];X===void 0&&(X={},O[U]=X);let Q=X[I.id];Q===void 0&&(Q={},X[I.id]=Q);let q=Q[N];return q===void 0&&(q=h(l()),Q[N]=q),q}function h(b){let B=[],I=[],F=[];for(let N=0;N<t;N++)B[N]=0,I[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,B,I,F){let N=r.attributes,O=B.attributes,U=0,X=I.getAttributes();for(let Q in X)if(X[Q].location>=0){let oe=N[Q],J=O[Q];if(J===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),oe===void 0||oe.attribute!==J||J&&oe.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function p(b,B,I,F){let N={},O=B.attributes,U=0,X=I.getAttributes();for(let Q in X)if(X[Q].location>=0){let oe=O[Q];oe===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));let J={};J.attribute=oe,oe&&oe.data&&(J.data=oe.data),N[Q]=J,U++}r.attributes=N,r.attributesNum=U,r.index=F}function v(){let b=r.newAttributes;for(let B=0,I=b.length;B<I;B++)b[B]=0}function m(b){x(b,0)}function x(b,B){let I=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;I[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),N[b]!==B&&(i.vertexAttribDivisor(b,B),N[b]=B)}function g(){let b=r.newAttributes,B=r.enabledAttributes;for(let I=0,F=B.length;I<F;I++)B[I]!==b[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function E(b,B,I,F,N,O,U){U===!0?i.vertexAttribIPointer(b,B,I,N,O):i.vertexAttribPointer(b,B,I,F,N,O)}function w(b,B,I,F){v();let N=F.attributes,O=I.getAttributes(),U=B.defaultAttributeValues;for(let X in O){let Q=O[X];if(Q.location>=0){let q=N[X];if(q===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let oe=q.normalized,J=q.itemSize,ce=e.get(q);if(ce===void 0)continue;let Y=ce.buffer,ne=ce.type,G=ce.bytesPerElement,fe=ne===i.INT||ne===i.UNSIGNED_INT||q.gpuType===Nu;if(q.isInterleavedBufferAttribute){let ie=q.data,Z=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ue=q.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ve=0;ve<Q.locationSize;ve++)x(Q.location+ve,ie.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ve=0;ve<Q.locationSize;ve++)m(Q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ve=0;ve<Q.locationSize;ve++)E(Q.location+ve,J/Q.locationSize,ne,oe,Z*G,(ue+J/Q.locationSize*ve)*G,fe)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)x(Q.location+ie,q.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<Q.locationSize;ie++)m(Q.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ie=0;ie<Q.locationSize;ie++)E(Q.location+ie,J/Q.locationSize,ne,oe,J*G,J/Q.locationSize*ie*G,fe)}}else if(U!==void 0){let oe=U[X];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Q.location,oe);break;case 3:i.vertexAttrib3fv(Q.location,oe);break;case 4:i.vertexAttrib4fv(Q.location,oe);break;default:i.vertexAttrib1fv(Q.location,oe)}}}}g()}function D(){T();for(let b in n){let B=n[b];for(let I in B){let F=B[I];for(let N in F){let O=F[N];for(let U in O)u(O[U].object),delete O[U];delete F[N]}}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let B=n[b.id];for(let I in B){let F=B[I];for(let N in F){let O=F[N];for(let U in O)u(O[U].object),delete O[U];delete F[N]}}delete n[b.id]}function A(b){for(let B in n){let I=n[B];for(let F in I){let N=I[F];if(N[b.id]===void 0)continue;let O=N[b.id];for(let U in O)u(O[U].object),delete O[U];delete N[b.id]}}}function y(b){for(let B in n){let I=n[B],F=b.isInstancedMesh===!0?b.id:0,N=I[F];if(N!==void 0){for(let O in N){let U=N[O];for(let X in U)u(U[X].object),delete U[X];delete N[O]}delete I[F],Object.keys(I).length===0&&delete n[B]}}}function T(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function nw(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ji&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let y=A===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Zn&&A!==ii&&!y&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(mt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:E,maxFragmentUniforms:w,maxSamples:D,samples:S}}function sw(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let g=r?0:n,E=g*4,w=x.clippingState||null;l.value=w,w=u(p,h,E,d);for(let D=0;D!==E;++D)w[D]=t[D];x.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let x=d+v*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,w=d;E!==v;++E,w+=4)o.copy(f[E]).applyMatrix4(g,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function uw(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rg}u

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
	`)}function hw(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bg}},`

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
	`)}function fw(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ow}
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
	`)}function dw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Sl||d===Ml)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Ll(p.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Sl||d===Ml,v=d===er||d===Mr;if(p||v){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Dh(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let g=h.image;return p&&g&&g.height>0||v&&g&&l(g)?(n===null&&(n=new Dh(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Sl?h.mapping=er:d===Ml&&(h.mapping=Mr),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function mw(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let g=v!==null?v.count:m.count-1,E=m.count>=65535?Ks:qs,w=new E(Math.ceil(g/3)*6,1),D=w.array;if(v!==null){let A=v.array;x=v.version;for(let y=0,T=0;y<g;y+=3){let _=A[y+0],b=A[y+1],B=A[y+2];D[T++]=_,D[T++]=b,D[T++]=b,D[T++]=B,D[T++]=B,D[T++]=_}}else{x=m.version;for(let A=0,y=0;A<g;A+=3){let T=A+0,_=A+1,b=A+2;D[y++]=T,D[y++]=_,D[y++]=_,D[y++]=b,D[y++]=b,D[y++]=T}}w.version=x;let S=r.get(p);S&&e.remove(S),r.set(p,w)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Aw(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gw(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xw(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let T=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let w=a.attributes.position.count*E,D=1;w>e.maxTextureSize&&(D=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*D*4*f),A=new sl(S,w,D,f);A.type=ii,A.needsUpdate=!0;let y=E*4;for(let _=0;_<f;_++){let b=m[_],B=x[_],I=g[_],F=w*D*4*_;for(let N=0;N<b.count;N++){let O=N*y;d===!0&&(s.fromBufferAttribute(b,N),S[F+O+0]=s.x,S[F+O+1]=s.y,S[F+O+2]=s.z,S[F+O+3]=0),p===!0&&(s.fromBufferAttribute(B,N),S[F+O+4]=s.x,S[F+O+5]=s.y,S[F+O+6]=s.z,S[F+O+7]=0),v===!0&&(s.fromBufferAttribute(I,N),S[F+O+8]=s.x,S[F+O+9]=s.y,S[F+O+10]=s.z,S[F+O+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new ge(w,D)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vw(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function _w(i,e,t,n,s,r){let o=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qt;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));let f=new vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ht(u,f),d=new wl(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,g=null,E=[],w=!1,D=performance.now();this.setSize=function(S,A){o.setSize(S,A),a!==null&&a.setSize(S,A),l!==null&&l.setSize(S,A);for(let y=0;y<E.length;y++){let T=E[y];T.setSize&&T.setSize(S,A)}},this.setEffects=function(S){E=S,w=E.length>0&&E[0].isRenderPass===!0;let A=o.width,y=o.height;E.length>0&&a===null&&(a=new un(A,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new un(A,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(_=>_.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ls(A,y),r===!0&&(c.format=Es,c.type=jr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(A,y),T&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(S,A){if(m||S.toneMapping===ws&&E.length===0)return!1;if(g=A,A!==null){let y=A.width,T=A.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return w===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=ws,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=x,m=!0;let A=performance.now(),y=(A-D)/1e3;D=A;let T=o,_=a;for(let b=0;b<E.length;b++){let B=E[b];B.enabled!==!1&&(B.render(S,_,T,y),B.needsSwap!==!1&&(T=_,_=_===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},kt.getTransfer(p)===Jt&&(f.defines.SRGB_TRANSFER="");let b=yw[v];b&&(f.defines[b]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(g),S.render(h,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hg[s];if(r===void 0&&(r=new Float32Array(s),hg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rh(i,e){let t=fg[e];t===void 0&&(t=new Int32Array(e),fg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ww(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ew(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2fv(this.addr,e),Qn(t,e)}}function Sw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;i.uniform3fv(this.addr,e),Qn(t,e)}}function Mw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4fv(this.addr,e),Qn(t,e)}}function bw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qn(t,e)}else{if(Hn(t,n))return;mg.set(n),i.uniformMatrix2fv(this.addr,!1,mg),Qn(t,n)}}function Tw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qn(t,e)}else{if(Hn(t,n))return;pg.set(n),i.uniformMatrix3fv(this.addr,!1,pg),Qn(t,n)}}function Dw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qn(t,e)}else{if(Hn(t,n))return;dg.set(n),i.uniformMatrix4fv(this.addr,!1,dg),Qn(t,n)}}function Cw(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2iv(this.addr,e),Qn(t,e)}}function Bw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;i.uniform3iv(this.addr,e),Qn(t,e)}}function Iw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4iv(this.addr,e),Qn(t,e)}}function Pw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2uiv(this.addr,e),Qn(t,e)}}function Fw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;i.uniform3uiv(this.addr,e),Qn(t,e)}}function Uw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4uiv(this.addr,e),Qn(t,e)}}function Bh(i){return i.version===0&&(i.compareFunction=Td,i.needsUpdate=!0),i}function Nw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bh(Pg):r=Ig,t.setTexture2D(e||r,s)}function Ow(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ug,s)}function zw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bh(Lg):r=Ng,t.setTextureCube(e||r,s)}function kw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fg,s)}function Hw(i){switch(i){case 5126:return ww;case 35664:return Ew;case 35665:return Sw;case 35666:return Mw;case 35674:return bw;case 35675:return Tw;case 35676:return Dw;case 5124:case 35670:return Cw;case 35667:case 35671:return Rw;case 35668:case 35672:return Bw;case 35669:case 35673:return Iw;case 5125:return Pw;case 36294:return Lw;case 36295:return Fw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Nw;case 35679:case 36299:case 36307:return Ow;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return kw}}function Qw(i,e){i.uniform1fv(this.addr,e)}function Gw(i,e){let t=ca(e,this.size,2);i.uniform2fv(this.addr,t)}function Vw(i,e){let t=ca(e,this.size,3);i.uniform3fv(this.addr,t)}function Ww(i,e){let t=ca(e,this.size,4);i.uniform4fv(this.addr,t)}function Xw(i,e){let t=ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yw(i,e){let t=ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qw(i,e){let t=ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kw(i,e){i.uniform1iv(this.addr,e)}function Jw(i,e){i.uniform2iv(this.addr,e)}function Zw(i,e){i.uniform3iv(this.addr,e)}function jw(i,e){i.uniform4iv(this.addr,e)}function $w(i,e){i.uniform1uiv(this.addr,e)}function eE(i,e){i.uniform2uiv(this.addr,e)}function tE(i,e){i.uniform3uiv(this.addr,e)}function nE(i,e){i.uniform4uiv(this.addr,e)}function iE(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bh(Pg):o=Ig;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function sE(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ug,r[o])}function rE(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bh(Lg):o=Ng;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function oE(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fg,r[o])}function aE(i){switch(i){case 5126:return Qw;case 35664:return Gw;case 35665:return Vw;case 35666:return Ww;case 35674:return Xw;case 35675:return Yw;case 35676:return qw;case 5124:case 35670:return Kw;case 35667:case 35671:return Jw;case 35668:case 35672:return Zw;case 35669:case 35673:return jw;case 5125:return $w;case 36294:return eE;case 36295:return tE;case 36296:return nE;case 35678:case 36198:case 36298:case 36306:case 35682:return iE;case 35679:case 36299:case 36307:return sE;case 35680:case 36300:case 36308:case 36293:return rE;case 36289:case 36303:case 36311:case 36292:return oE}}function Ag(i,e){i.seq.push(e),i.map[e.id]=e}function lE(i,e,t){let n=i.name,s=n.length;for(Ud.lastIndex=0;;){let r=Ud.exec(n),o=Ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ag(t,c===void 0?new zd(a,i,e):new kd(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Hd(a),Ag(t,f)),t=f}}}function gg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function hE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function fE(i){kt._getMatrix(xg,kt.workingColorSpace,i);let e=`mat3( ${xg.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case tl:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hE(i.getShaderSource(e),a)}else return r}function dE(i,e){let t=fE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function mE(i,e){let t=pE[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function AE(){kt.getLuminanceCoefficients(Mh);let i=Mh.x.toFixed(4),e=Mh.y.toFixed(4),t=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function xE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pl(i){return i!==""}function yg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _g(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Qd(i){return i.replace(yE,_E)}function _E(i,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qd(t)}function wg(i){return i.replace(wE,EE)}function EE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ME(i){return SE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function TE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function CE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":DE[i.combine]||"ENVMAP_BLENDING_NONE"}function RE(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ME(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=TE(t),f=CE(t),h=gE(t),d=xE(r),p=s.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pl).join(`
`),m.length>0&&(m+=`
`)):(v=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),m=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Bt.tonemapping_pars_fragment:"",t.toneMapping!==ws?mE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,dE("linearToOutputTexel",t.outputColorSpace),AE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pl).join(`
`)),o=Qd(o),o=yg(o,t),o=_g(o,t),a=Qd(a),a=yg(a,t),a=_g(a,t),o=wg(o),a=wg(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=x+v+o,E=x+m+a,w=gg(s,s.VERTEX_SHADER,g),D=gg(s,s.FRAGMENT_SHADER,E);s.attachShader(p,w),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(_){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(D)||"",F=b.trim(),N=B.trim(),O=I.trim(),U=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,D);else{let Q=vg(s,w,"vertex"),q=vg(s,D,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+F+`
`+Q+`
`+q)}else F!==""?mt("WebGLProgram: Program Info Log:",F):(N===""||O==="")&&(X=!1);X&&(_.diagnostics={runnable:U,programLog:F,vertexShader:{log:N,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(w),s.deleteShader(D),A=new aa(s,p),y=vE(s,p)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,cE)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=D,this}function IE(i){return i===br||i===Rl||i===Bl}function PE(i,e,t,n,s,r){let o=new Wo,a=new Gd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,y,T,_,b,B){let I=_.fog,F=b.geometry,N=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?_.environment:null,O=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,U=e.get(A.envMap||N,O),X=h[A.type],Q=n.precision;A.precision!==null&&(Q=n.getMaxPrecision(A.precision),Q!==A.precision&&mt("WebGLProgram.getParameters:",A.precision,"not supported, using",Q,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,oe=q!==void 0?q.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let ce,Y,ne,G;if(X){let ze=Ms[X];ce=ze.vertexShader,Y=ze.fragmentShader}else{ce=A.vertexShader,Y=A.fragmentShader;let ze=a.getVertexShaderStage(A),wt=a.getFragmentShaderStage(A);a.update(A,ze,wt),ne=ze.id,G=wt.id}let fe=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Z=b.isInstancedMesh===!0,ue=b.isBatchedMesh===!0,ve=!!A.map,le=!!A.matcap,Ge=!!U,$=Ge&&U.isPMREMTexture===!0,ye=!!A.aoMap,Ee=!!A.lightMap,Ke=!!A.bumpMap&&A.wireframe===!1,Le=!!A.normalMap,Je=!!A.displacementMap,He=!!A.emissiveMap,it=!!A.metalnessMap,st=!!A.roughnessMap,bt=A.anisotropy>0,V=A.clearcoat>0,nn=A.diffuseRoughness>0,_t=A.dispersion>0,$t=A.retroreflectivity>0,De=A.iridescence>0,Rt=A.sheen>0,Xe=A.transmission>0,gt=bt&&!!A.anisotropyMap,L=V&&!!A.clearcoatMap,C=V&&!!A.clearcoatNormalMap,K=V&&!!A.clearcoatRoughnessMap,we=nn&&!!A.diffuseRoughnessMap,me=De&&!!A.iridescenceMap,Ce=De&&!!A.iridescenceThicknessMap,Fe=Rt&&!!A.sheenColorMap,de=Rt&&!!A.sheenRoughnessMap,pe=!!A.specularMap,Re=!!A.specularColorMap,Ze=!!A.specularIntensityMap,H=Xe&&!!A.transmissionMap,he=Xe&&!!A.thicknessMap,Se=!!A.gradientMap,be=!!A.alphaMap,Te=A.alphaTest>0,Be=!!A.alphaHash,ft=!!A.extensions,_e=ws;A.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_e=i.toneMapping);let lt=$?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,$e={shaderID:X,shaderType:A.type,shaderName:A.name,vertexShader:ce,fragmentShader:Y,defines:A.defines,customVertexShaderID:ne,customFragmentShaderID:G,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:Q,batching:ue,batchingColor:ue&&b._colorsTexture!==null,instancing:Z,instancingColor:Z&&b.instanceColor!==null,instancingMorph:Z&&b.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:ve,matcap:le,envMap:Ge,envMapMode:Ge&&U.mapping,envMapPMREM:$,envMapMaxLod:$?lt.length-1:null,envMapSize:$?lt[0].width:null,aoMap:ye,lightMap:Ee,bumpMap:Ke,normalMap:Le,displacementMap:Je,emissiveMap:He,normalMapObjectSpace:Le&&A.normalMapType===kA,normalMapTangentSpace:Le&&A.normalMapType===vh,packedNormalMap:Le&&A.normalMapType===vh&&IE(A.normalMap.format),metalnessMap:it,roughnessMap:st,anisotropy:bt,anisotropyMap:gt,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:nn,diffuseRoughnessMap:we,dispersion:_t,retroreflection:$t,iridescence:De,iridescenceMap:me,iridescenceThicknessMap:Ce,sheen:Rt,sheenColorMap:Fe,sheenRoughnessMap:de,specularMap:pe,specularColorMap:Re,specularIntensityMap:Ze,transmission:Xe,transmissionMap:H,thicknessMap:he,gradientMap:Se,opaque:A.transparent===!1&&A.blending===sa&&A.alphaToCoverage===!1,alphaMap:be,alphaTest:Te,alphaHash:Be,combine:A.combine,mapUv:ve&&d(A.map.channel),aoMapUv:ye&&d(A.aoMap.channel),lightMapUv:Ee&&d(A.lightMap.channel),bumpMapUv:Ke&&d(A.bumpMap.channel),normalMapUv:Le&&d(A.normalMap.channel),displacementMapUv:Je&&d(A.displacementMap.channel),emissiveMapUv:He&&d(A.emissiveMap.channel),metalnessMapUv:it&&d(A.metalnessMap.channel),roughnessMapUv:st&&d(A.roughnessMap.channel),anisotropyMapUv:gt&&d(A.anisotropyMap.channel),clearcoatMapUv:L&&d(A.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(A.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(A.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(A.sheenColorMap.channel),sheenRoughnessMapUv:de&&d(A.sheenRoughnessMap.channel),specularMapUv:pe&&d(A.specularMap.channel),specularColorMapUv:Re&&d(A.specularColorMap.channel),specularIntensityMapUv:Ze&&d(A.specularIntensityMap.channel),transmissionMapUv:H&&d(A.transmissionMap.channel),thicknessMapUv:he&&d(A.thicknessMap.channel),alphaMapUv:be&&d(A.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Le||bt),vertexNormals:!!F.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!F.attributes.uv&&(ve||be),fog:!!I,useFog:A.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||F.attributes.normal===void 0&&Le===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:J,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:ve&&A.map.isVideoTexture===!0&&kt.getTransfer(A.map.colorSpace)===Jt,decodeVideoTextureEmissive:He&&A.emissiveMap.isVideoTexture===!0&&kt.getTransfer(A.emissiveMap.colorSpace)===Jt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ln,flipSided:A.side===pi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ft&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&A.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let T in A.defines)y.push(T),y.push(A.defines[T]);return A.isRawShaderMaterial===!1&&(m(y,A),x(y,A)),y.push(A.customProgramCacheKey),y.join()}function m(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapPMREM),A.push(y.envMapMaxLod),A.push(y.envMapSize),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.diffuseRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.numSunLights),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numSunLightShadows),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbeGrids),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function x(A,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function g(A){let y=h[A.type],T;if(y){let _=Ms[y];T=Eh.clone(_.uniforms)}else T=A.uniforms;return T}function E(A,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new RE(i,y,A,s),c.push(T),u.set(y,T)),T}function w(A){if(--A.usedTimes===0){let y=c.indexOf(A);c[y]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function D(A){a.remove(A)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:g,acquireProgram:E,releaseProgram:w,releaseShaderCache:D,programs:c,dispose:S}}function LE(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function FE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,v,m,x){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:x},i[e]=g):(g.id=h.id,g.object=h,g.geometry=d,g.material=p,g.materialVariant=o(h),g.groupOrder=v,g.renderOrder=h.renderOrder,g.z=m,g.group=x),e++,g}function l(h,d,p,v,m,x,g){g.reversedDepth===!0&&(m=-m);let E=a(h,d,p,v,m,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(h,d,p,v,m,x){let g=a(h,d,p,v,m,x);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function u(h,d){t.length>1&&t.sort(h||FE),n.length>1&&n.sort(d||Sg),s.length>1&&s.sort(d||Sg)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function UE(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mg,i.set(n,[o])):s>=r.length?(o=new Mg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function NE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new at};break;case"SpotLight":t={position:new z,direction:new z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function OE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function kE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HE(i){let e=new NE,t=OE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ht,o=new ht;function a(c){let u=0,f=0,h=0,d=0,p=0,v=0,m=0,x=0,g=0,E=0,w=0,D=0,S=0,A=0,y=0,T=0;c.sort(kE);for(let b=0,B=c.length;b<B;b++){let I=c[b],F=I.color,N=I.intensity,O=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===br?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*N,f+=F.g*N,h+=F.b*N;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=U;let oe=Q.getViewportCount();for(let J=0;J<oe;J++)n.sunShadowMatrix[v+J]=Q.getMatrix(J),n.sunShadowCascade[v+J]=Q._cascadeData[J];v+=oe,p++}n.sun[d]=X,d++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=I.shadow.matrix,D++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(F).multiplyScalar(N),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[g]=X;let Q=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,Q.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[g]=Q.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[g]=q,n.spotShadowMap[g]=U,A++}g++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(F).multiplyScalar(N),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=X,E++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=X,x++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(N),X.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[w]=X,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let _=n.hash;(_.sunLength!==d||_.directionalLength!==m||_.pointLength!==x||_.spotLength!==g||_.rectAreaLength!==E||_.hemiLength!==w||_.numSunShadows!==p||_.numDirectionalShadows!==D||_.numPointShadows!==S||_.numSpotShadows!==A||_.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=g,n.rectArea.length=E,n.point.length=x,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,_.sunLength=d,_.directionalLength=m,_.pointLength=x,_.spotLength=g,_.rectAreaLength=E,_.hemiLength=w,_.numSunShadows=p,_.numDirectionalShadows=D,_.numPointShadows=S,_.numSpotShadows=A,_.numSpotMaps=y,n.version=zE++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,m=0,x=u.matrixWorldInverse;for(let g=0,E=c.length;g<E;g++){let w=c[g];if(w.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(x),f++}else if(w.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),h++}else if(w.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let D=n.rectArea[v];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function bg(i){let e=new HE(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function QE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bg(i),e.set(s,[a])):r>=o.length?(a=new bg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function YE(i,e,t){let n=new Ar,s=new ge,r=new ge,o=new Ct,a=new yu,l=new _u,c={},u=t.maxTextureSize,f={[Er]:pi,[pi]:Er,[Ln]:Ln},h=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:GE,fragmentShader:VE}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let x=this.type;this.render=function(S,A,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===vA&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let T=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Jr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=x!==this.type;I&&A.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(N=>N.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,N=S.length;F<N;F++){let O=S[F],U=O.shadow;if(U===void 0){mt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Q,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ia){if(O.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new un(s.x,s.y,{format:br,type:Fn,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new ls(s.x,s.y,ii),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=gs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Zt,U.map.depthTexture.magFilter=Zt}else O.isPointLight?(U.map=new Ll(s.x),U.map.depthTexture=new ul(s.x,us)):(U.map=new un(s.x,s.y),U.map.depthTexture=new ls(s.x,s.y,us)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=gs,this.type===Kr?(U.map.depthTexture.compareFunction=Q?bd:Md,U.map.depthTexture.minFilter=Kn,U.map.depthTexture.magFilter=Kn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Zt,U.map.depthTexture.magFilter=Zt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,y);let oe=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let J=0;J<q;J++){let ce=U.getCamera(J);if(O.isPointLight){let Y=U.camera,ne=U.matrix,G=O.distance||Y.far;G!==Y.far&&(Y.far=G,Y.updateProjectionMatrix()),Il.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Il),Nd.copy(Y.position),Nd.add(WE[J]),Y.up.copy(XE[J]),Y.lookAt(Nd),Y.updateMatrixWorld(),ne.makeTranslation(-Il.x,-Il.y,-Il.z),Tg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Tg,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(J);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(o)}n=U.getFrustum(J),w(A,y,ce,O,oe,this.type)}U.isPointLightShadow!==!0&&this.type===ia&&g(U,y),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(T,_,b)};function g(S,A){let y=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new un(s.x,s.y,{format:br,type:Fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,y,h,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,y,d,v,null)}function E(S,A,y,T){let _=null,b=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)_=b;else if(_=y.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=_.uuid,I=A.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let N=F[I];N===void 0&&(N=_.clone(),F[I]=N,A.addEventListener("dispose",D)),_=N}if(_.visible=A.visible,_.wireframe=A.wireframe,T===ia?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=i.properties.get(_);B.light=y}return _}function w(S,A,y,T,_,b){if(S.visible===!1)return;if(S.layers.test(_)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ia)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=e.update(S),N=S.material;if(Array.isArray(N)){let O=F.groups;for(let U=0,X=O.length;U<X;U++){let Q=O[U],q=N[Q.materialIndex];if(q&&q.visible){let oe=E(S,q,T,b);S.onBeforeShadow(i,S,A,y,F,oe,Q),i.renderBufferDirect(y,null,F,oe,S,Q),S.onAfterShadow(i,S,A,y,F,oe,Q)}}}else if(N.visible){let O=E(S,N,T,b);S.onBeforeShadow(i,S,A,y,F,O,null),i.renderBufferDirect(y,null,F,O,S,null),S.onAfterShadow(i,S,A,y,F,O,null)}}let I=S.children;for(let F=0,N=I.length;F<N;F++)w(I[F],A,y,T,_,b)}function D(S){S.target.removeEventListener("dispose",D);for(let y in c){let T=c[y],_=S.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}function qE(i,e){function t(){let H=!1,he=new Ct,Se=null,be=new Ct(0,0,0,0);return{setMask:function(Te){Se!==Te&&!H&&(i.colorMask(Te,Te,Te,Te),Se=Te)},setLocked:function(Te){H=Te},setClear:function(Te,Be,ft,_e,lt){lt===!0&&(Te*=_e,Be*=_e,ft*=_e),he.set(Te,Be,ft,_e),be.equals(he)===!1&&(i.clearColor(Te,Be,ft,_e),be.copy(he))},reset:function(){H=!1,Se=null,be.set(-1,0,0,0)}}}function n(){let H=!1,he=!1,Se=null,be=null,Te=null;return{setReversed:function(Be){if(he!==Be){let ft=e.get("EXT_clip_control");Be?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),he=Be;let _e=Te;Te=null,this.setClear(_e)}},getReversed:function(){return he},setTest:function(Be){Be?ie(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Be){Se!==Be&&!H&&(i.depthMask(Be),Se=Be)},setFunc:function(Be){if(he&&(Be=JA[Be]),be!==Be){switch(Be){case jc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case eu:i.depthFunc(i.LESS);break;case Ho:i.depthFunc(i.LEQUAL);break;case tu:i.depthFunc(i.EQUAL);break;case nu:i.depthFunc(i.GEQUAL);break;case iu:i.depthFunc(i.GREATER);break;case su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Be}},setLocked:function(Be){H=Be},setClear:function(Be){Te!==Be&&(Te=Be,he&&(Be=1-Be),i.clearDepth(Be))},reset:function(){H=!1,Se=null,be=null,Te=null,he=!1}}}function s(){let H=!1,he=null,Se=null,be=null,Te=null,Be=null,ft=null,_e=null,lt=null;return{setTest:function($e){H||($e?ie(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function($e){he!==$e&&!H&&(i.stencilMask($e),he=$e)},setFunc:function($e,ze,wt){(Se!==$e||be!==ze||Te!==wt)&&(i.stencilFunc($e,ze,wt),Se=$e,be=ze,Te=wt)},setOp:function($e,ze,wt){(Be!==$e||ft!==ze||_e!==wt)&&(i.stencilOp($e,ze,wt),Be=$e,ft=ze,_e=wt)},setLocked:function($e){H=$e},setClear:function($e){lt!==$e&&(i.clearStencil($e),lt=$e)},reset:function(){H=!1,he=null,Se=null,be=null,Te=null,Be=null,ft=null,_e=null,lt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,m=!1,x=null,g=null,E=null,w=null,D=null,S=null,A=null,y=new at(0,0,0),T=0,_=!1,b=null,B=null,I=null,F=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Q)[1]),U=X>=1):Q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),U=X>=2);let q=null,oe={},J=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Y=new Ct().fromArray(J),ne=new Ct().fromArray(ce);function G(H,he,Se,be){let Te=new Uint8Array(4),Be=i.createTexture();i.bindTexture(H,Be),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<Se;ft++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(he+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Be}let fe={};fe[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Ho),Le(!1),Je(od),ie(i.CULL_FACE),Ee(Jr);function ie(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Z(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ue(H,he){return H===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===he&&h[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),h[i.DRAW_FRAMEBUFFER]=he,h[i.READ_FRAMEBUFFER]=he,!0):h[H]===he?!1:(i.bindFramebuffer(H,he),h[H]=he,!0)}function ve(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),h[H]||null}function le(H,he){let Se=p,be=!1;if(H){Se=d.get(he),Se===void 0&&(Se=[],d.set(he,Se));let Te=H.textures;if(Se.length!==Te.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,ft=Te.length;Be<ft;Be++)Se[Be]=i.COLOR_ATTACHMENT0+Be;Se.length=Te.length,be=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,be=!0);be&&i.drawBuffers(Se)}function Ge(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let $={[Zr]:i.FUNC_ADD,[yA]:i.FUNC_SUBTRACT,[_A]:i.FUNC_REVERSE_SUBTRACT};$[wA]=i.MIN,$[EA]=i.MAX;let ye={[qi]:i.ZERO,[En]:i.ONE,[SA]:i.SRC_COLOR,[Sr]:i.SRC_ALPHA,[RA]:i.SRC_ALPHA_SATURATE,[DA]:i.DST_COLOR,[bA]:i.DST_ALPHA,[MA]:i.ONE_MINUS_SRC_COLOR,[$s]:i.ONE_MINUS_SRC_ALPHA,[CA]:i.ONE_MINUS_DST_COLOR,[TA]:i.ONE_MINUS_DST_ALPHA,[BA]:i.CONSTANT_COLOR,[IA]:i.ONE_MINUS_CONSTANT_COLOR,[PA]:i.CONSTANT_ALPHA,[LA]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(H,he,Se,be,Te,Be,ft,_e,lt,$e){if(H===Jr){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),H!==Yi){if(H!==x||$e!==_){if((g!==Zr||D!==Zr)&&(i.blendEquation(i.FUNC_ADD),g=Zr,D=Zr),$e)switch(H){case sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ad:i.blendFunc(i.ONE,i.ONE);break;case ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",H);break}else switch(H){case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ad:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ld:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",H);break}E=null,w=null,S=null,A=null,y.set(0,0,0),T=0,x=H,_=$e}return}Te=Te||he,Be=Be||Se,ft=ft||be,(he!==g||Te!==D)&&(i.blendEquationSeparate($[he],$[Te]),g=he,D=Te),(Se!==E||be!==w||Be!==S||ft!==A)&&(i.blendFuncSeparate(ye[Se],ye[be],ye[Be],ye[ft]),E=Se,w=be,S=Be,A=ft),(_e.equals(y)===!1||lt!==T)&&(i.blendColor(_e.r,_e.g,_e.b,lt),y.copy(_e),T=lt),x=H,_=!1}function Ke(H,he){H.side===Ln?Z(i.CULL_FACE):ie(i.CULL_FACE);let Se=H.side===pi;he&&(Se=!Se),Le(Se),H.blending===sa&&H.transparent===!1?Ee(Jr):Ee(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let be=H.stencilWrite;a.setTest(be),be&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),it(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function Je(H){H!==gA?(ie(i.CULL_FACE),H!==B&&(H===od?i.cullFace(i.BACK):H===xA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),B=H}function He(H){H!==I&&(U&&i.lineWidth(H),I=H)}function it(H,he,Se){H?(ie(i.POLYGON_OFFSET_FILL),(F!==he||N!==Se)&&(F=he,N=Se,o.getReversed()&&(he=-he,Se=-Se),i.polygonOffset(he,Se))):Z(i.POLYGON_OFFSET_FILL)}function st(H){H?ie(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function bt(H){H===void 0&&(H=i.TEXTURE0+O-1),q!==H&&(i.activeTexture(H),q=H)}function V(H,he,Se){Se===void 0&&(q===null?Se=i.TEXTURE0+O-1:Se=q);let be=oe[Se];be===void 0&&(be={type:void 0,texture:void 0},oe[Se]=be),(be.type!==H||be.texture!==he)&&(q!==Se&&(i.activeTexture(Se),q=Se),i.bindTexture(H,he||fe[H]),be.type=H,be.texture=he)}function nn(){let H=oe[q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function De(){try{i.texSubImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function L(){try{i.texStorage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function C(){try{i.texStorage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function K(){try{i.texImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function we(){try{i.texImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function me(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function Ce(H,he){f[H]!==he&&(i.pixelStorei(H,he),f[H]=he)}function Fe(H){Y.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Y.copy(H))}function de(H){ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function pe(H,he){let Se=c.get(he);Se===void 0&&(Se=new WeakMap,c.set(he,Se));let be=Se.get(H);be===void 0&&(be=i.getUniformBlockIndex(he,H.name),i.uniformBlockBinding(he,be,be),Se.set(H,be))}function Re(H,he,Se){let Te=c.get(he).get(H);l[Te]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,Se),l[Te]=Se)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,oe={},h={},l={},d=new WeakMap,p=[],v=null,m=!1,x=null,g=null,E=null,w=null,D=null,S=null,A=null,y=new at(0,0,0),T=0,_=!1,b=null,B=null,I=null,F=null,N=null,Y.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Z,bindFramebuffer:ue,getBoundFramebuffer:ve,drawBuffers:le,useProgram:Ge,setBlending:Ee,setMaterial:Ke,setFlipSided:Le,setCullFace:Je,setLineWidth:He,setPolygonOffset:it,setScissorTest:st,activeTexture:bt,bindTexture:V,unbindTexture:nn,compressedTexImage2D:_t,compressedTexImage3D:$t,texImage2D:K,texImage3D:we,pixelStorei:Ce,getParameter:me,updateUBOMapping:pe,uniformBlockBinding:Re,texStorage2D:L,texStorage3D:C,texSubImage2D:De,texSubImage3D:Rt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:gt,scissor:Fe,viewport:de,reset:Ze}}function KE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,C){return m?new OffscreenCanvas(L,C):nl("canvas")}function g(L,C,K){let we=1,me=gt(L);if((me.width>K||me.height>K)&&(we=K/Math.max(me.width,me.height)),we<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ce=Math.floor(we*me.width),Fe=Math.floor(we*me.height);h===void 0&&(h=x(Ce,Fe));let de=C?x(Ce,Fe):h;return de.width=Ce,de.height=Fe,de.getContext("2d").drawImage(L,0,0,Ce,Fe),mt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ce+"x"+Fe+")."),de}else return"data"in L&&mt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function E(L){return L.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){i.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,C,K,we,me,Ce=!1){if(L!==null){if(i[L]!==void 0)return i[L];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Fe;we&&(Fe=e.get("EXT_texture_norm16"),Fe||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=C;if(C===i.RED&&(K===i.FLOAT&&(de=i.R32F),K===i.HALF_FLOAT&&(de=i.R16F),K===i.UNSIGNED_BYTE&&(de=i.R8),K===i.UNSIGNED_SHORT&&Fe&&(de=Fe.R16_EXT),K===i.SHORT&&Fe&&(de=Fe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(de=i.R8UI),K===i.UNSIGNED_SHORT&&(de=i.R16UI),K===i.UNSIGNED_INT&&(de=i.R32UI),K===i.BYTE&&(de=i.R8I),K===i.SHORT&&(de=i.R16I),K===i.INT&&(de=i.R32I)),C===i.RG&&(K===i.FLOAT&&(de=i.RG32F),K===i.HALF_FLOAT&&(de=i.RG16F),K===i.UNSIGNED_BYTE&&(de=i.RG8),K===i.UNSIGNED_SHORT&&Fe&&(de=Fe.RG16_EXT),K===i.SHORT&&Fe&&(de=Fe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(de=i.RG8UI),K===i.UNSIGNED_SHORT&&(de=i.RG16UI),K===i.UNSIGNED_INT&&(de=i.RG32UI),K===i.BYTE&&(de=i.RG8I),K===i.SHORT&&(de=i.RG16I),K===i.INT&&(de=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(de=i.RGB8UI),K===i.UNSIGNED_SHORT&&(de=i.RGB16UI),K===i.UNSIGNED_INT&&(de=i.RGB32UI),K===i.BYTE&&(de=i.RGB8I),K===i.SHORT&&(de=i.RGB16I),K===i.INT&&(de=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),K===i.UNSIGNED_INT&&(de=i.RGBA32UI),K===i.BYTE&&(de=i.RGBA8I),K===i.SHORT&&(de=i.RGBA16I),K===i.INT&&(de=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_SHORT&&Fe&&(de=Fe.RGB16_EXT),K===i.SHORT&&Fe&&(de=Fe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),C===i.RGBA){let pe=Ce?tl:kt.getTransfer(me);K===i.FLOAT&&(de=i.RGBA32F),K===i.HALF_FLOAT&&(de=i.RGBA16F),K===i.UNSIGNED_BYTE&&(de=pe===Jt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Fe&&(de=Fe.RGBA16_EXT),K===i.SHORT&&Fe&&(de=Fe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function A(L,C){let K;return L?C===null||C===us||C===jr?K=i.DEPTH24_STENCIL8:C===ii?K=i.DEPTH32F_STENCIL8:C===ra&&(K=i.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===us||C===jr?K=i.DEPTH_COMPONENT24:C===ii?K=i.DEPTH_COMPONENT32F:C===ra&&(K=i.DEPTH_COMPONENT16),K}function y(L,C){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Zt&&L.minFilter!==Kn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function T(L){let C=new WeakRef(L);n.get(L).__ref=C,p.add(C),v.register(L,C,C)}function _(L){let C=n.get(L).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function b(L){I(L.target)}function B(L){F(L.target)}function I(L){L.removeEventListener("dispose",b),_(L),O(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function F(L){L.removeEventListener("dispose",B),_(L),X(L)}function N(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):I(C))}p.clear(),f.clear()}function O(L){let C=n.get(L);if(C.__webglInit===void 0)return;let K=L.source,we=d.get(K);if(we){let me=we[C.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(L),Object.keys(we).length===0&&d.delete(K)}n.remove(L)}function U(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let K=L.source,we=d.get(K);delete we[C.__cacheKey],o.memory.textures--}function X(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&I(K),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let Ce=0;Ce<C.__webglFramebuffer[me].length;Ce++)i.deleteFramebuffer(C.__webglFramebuffer[me][Ce]);else i.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)i.deleteFramebuffer(C.__webglFramebuffer[me]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let we=L.textures;for(let me=0,Ce=we.length;me<Ce;me++){let Fe=n.get(we[me]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),o.memory.textures--),n.remove(we[me])}n.remove(L)}let Q=0;function q(){Q=0}function oe(){return Q}function J(L){Q=L}function ce(){let L=Q;return L>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,L}function Y(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function ne(L,C){let K=n.get(L);if(L.isVideoTexture&&Rt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let we=L.image;if(we===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(K,L,C);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function G(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Ee(K,L,C);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function fe(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Ee(K,L,C);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function ie(L,C){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Ke(K,L,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let Z={[Ii]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[ru]:i.MIRRORED_REPEAT},ue={[Zt]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[xd]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[OA]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},ve={[QA]:i.NEVER,[Td]:i.ALWAYS,[GA]:i.LESS,[Md]:i.LEQUAL,[VA]:i.EQUAL,[bd]:i.GEQUAL,[WA]:i.GREATER,[XA]:i.NOTEQUAL};function le(L,C){let K=C.magFilter,we=C.minFilter;if(C.type===ii&&C.format!==gs&&C.format!==Es&&e.has("OES_texture_float_linear")===!1&&((K!==Zt||we!==Zt&&we!==Uu)&&As("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Zt,we=we!==Zt&&we!==Kn&&C.mipmaps.length>0?Uu:Zt),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ue[K]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ue[we]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ve[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Zt||C.minFilter!==xd&&C.minFilter!==Ki||C.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ge(L,C){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",b),T(C));let we=C.source,me=d.get(we);me===void 0&&(me={},d.set(we,me));let Ce=Y(C);if(Ce!==L.__cacheKey){me[Ce]===void 0&&(me[Ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),me[Ce].usedTimes++;let Fe=me[L.__cacheKey];Fe!==void 0&&(me[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&U(C)),L.__cacheKey=Ce,L.__webglTexture=me[Ce].texture}return K}function $(L,C,K){return Math.floor(Math.floor(L/K)/C)}function ye(L,C,K,we){let Ce=L.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,we,C.data);else{Ce.sort((Ze,H)=>Ze.start-H.start);let Fe=0;for(let Ze=1;Ze<Ce.length;Ze++){let H=Ce[Fe],he=Ce[Ze],Se=H.start+H.count,be=$(he.start,C.width,4),Te=$(H.start,C.width,4);he.start<=Se+1&&be===Te&&$(he.start+he.count-1,C.width,4)===be?H.count=Math.max(H.count,he.start+he.count-H.start):(++Fe,Ce[Fe]=he)}Ce.length=Fe+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ze=0,H=Ce.length;Ze<H;Ze++){let he=Ce[Ze],Se=Math.floor(he.start/4),be=Math.ceil(he.count/4),Te=Se%C.width,Be=Math.floor(Se/C.width),ft=be,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Te,Be,ft,_e,K,we,C.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Ee(L,C,K){let we=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(we=i.TEXTURE_3D);let me=Ge(L,C),Ce=C.source;t.bindTexture(we,L.__webglTexture,i.TEXTURE0+K);let Fe=n.get(Ce);if(Ce.version!==Fe.__version||me===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let _e=kt.getPrimaries(kt.workingColorSpace),lt=C.colorSpace===tr?null:kt.getPrimaries(C.colorSpace),$e=C.colorSpace===tr||_e===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let pe=g(C.image,!1,s.maxTextureSize);pe=Xe(C,pe);let Re=r.convert(C.format,C.colorSpace),Ze=r.convert(C.type),H=S(C.internalFormat,Re,Ze,C.normalized,C.colorSpace,C.isVideoTexture);le(we,C);let he,Se=C.mipmaps,be=C.isVideoTexture!==!0,Te=Fe.__version===void 0||me===!0,Be=Ce.dataReady,ft=y(C,pe);if(C.isDepthTexture)H=A(C.format===Es,C.type),Te&&(be?t.texStorage2D(i.TEXTURE_2D,1,H,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,H,pe.width,pe.height,0,Re,Ze,null));else if(C.isDataTexture)if(Se.length>0){be&&Te&&t.texStorage2D(i.TEXTURE_2D,ft,H,Se[0].width,Se[0].height);for(let _e=0,lt=Se.length;_e<lt;_e++)he=Se[_e],be?Be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,Re,Ze,he.data):t.texImage2D(i.TEXTURE_2D,_e,H,he.width,he.height,0,Re,Ze,he.data);C.generateMipmaps=!1}else be?(Te&&t.texStorage2D(i.TEXTURE_2D,ft,H,pe.width,pe.height),Be&&ye(C,pe,Re,Ze)):t.texImage2D(i.TEXTURE_2D,0,H,pe.width,pe.height,0,Re,Ze,pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){be&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,H,Se[0].width,Se[0].height,pe.depth);for(let _e=0,lt=Se.length;_e<lt;_e++)if(he=Se[_e],C.format!==Ji)if(Re!==null)if(be){if(Be)if(C.layerUpdates.size>0){let $e=Ld(he.width,he.height,C.format,C.type);for(let ze of C.layerUpdates){let wt=he.data.subarray(ze*$e/he.data.BYTES_PER_ELEMENT,(ze+1)*$e/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,ze,he.width,he.height,1,Re,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,pe.depth,Re,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,H,he.width,he.height,pe.depth,0,he.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,pe.depth,Re,Ze,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,H,he.width,he.height,pe.depth,0,Re,Ze,he.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{be&&Te&&t.texStorage2D(i.TEXTURE_2D,ft,H,Se[0].width,Se[0].height);for(let _e=0,lt=Se.length;_e<lt;_e++)he=Se[_e],C.format!==Ji?Re!==null?be?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,H,he.width,he.height,0,he.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,Re,Ze,he.data):t.texImage2D(i.TEXTURE_2D,_e,H,he.width,he.height,0,Re,Ze,he.data)}else if(C.isDataArrayTexture)if(be){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,H,pe.width,pe.height,pe.depth),Be)if(C.layerUpdates.size>0){let _e=Ld(pe.width,pe.height,C.format,C.type);for(let lt of C.layerUpdates){let $e=pe.data.subarray(lt*_e/pe.data.BYTES_PER_ELEMENT,(lt+1)*_e/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,pe.width,pe.height,1,Re,Ze,$e)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Re,Ze,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,pe.width,pe.height,pe.depth,0,Re,Ze,pe.data);else if(C.isData3DTexture)be?(Te&&t.texStorage3D(i.TEXTURE_3D,ft,H,pe.width,pe.height,pe.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Re,Ze,pe.data)):t.texImage3D(i.TEXTURE_3D,0,H,pe.width,pe.height,pe.depth,0,Re,Ze,pe.data);else if(C.isFramebufferTexture){if(Te)if(be)t.texStorage2D(i.TEXTURE_2D,ft,H,pe.width,pe.height);else{let _e=pe.width,lt=pe.height;for(let $e=0;$e<ft;$e++)t.texImage2D(i.TEXTURE_2D,$e,H,_e,lt,0,Re,Ze,null),_e>>=1,lt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==_e){_e.appendChild(pe),f.add(C),_e.onpaint=wt=>{let An=wt.changedElements;for(let gi of f)An.includes(gi.image)&&(gi.needsUpdate=!0)},_e.requestPaint();return}let lt;try{lt=_e.getElementImageDefaultSize(pe)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;_e.requestPaint();return}let $e=Math.ceil(lt.width),ze=Math.ceil(lt.height);if($e===0||ze===0)return;(Te||L.__width!==$e||L.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=$e,L.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pe,{width:$e,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(be&&Te){let _e=gt(Se[0]);t.texStorage2D(i.TEXTURE_2D,ft,H,_e.width,_e.height)}for(let _e=0,lt=Se.length;_e<lt;_e++)he=Se[_e],be?Be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re,Ze,he):t.texImage2D(i.TEXTURE_2D,_e,H,Re,Ze,he);C.generateMipmaps=!1}else if(be){if(Te){let _e=gt(pe);t.texStorage2D(i.TEXTURE_2D,ft,H,_e.width,_e.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ze,pe)}else t.texImage2D(i.TEXTURE_2D,0,H,Re,Ze,pe);E(C)&&C.mipmapsAutoUpdate===!0&&w(we),Fe.__version=Ce.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Ke(L,C,K){if(C.image.length!==6)return;let we=Ge(L,C),me=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let Ce=n.get(me);if(me.version!==Ce.__version||we===!0){t.activeTexture(i.TEXTURE0+K);let Fe=kt.getPrimaries(kt.workingColorSpace),de=C.colorSpace===tr?null:kt.getPrimaries(C.colorSpace),pe=C.colorSpace===tr||Fe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Re=C.isCompressedTexture||C.image[0].isCompressedTexture,Ze=C.image[0]&&C.image[0].isDataTexture,H=[];for(let ze=0;ze<6;ze++)!Re&&!Ze?H[ze]=g(C.image[ze],!0,s.maxCubemapSize):H[ze]=Ze?C.image[ze].image:C.image[ze],H[ze]=Xe(C,H[ze]);let he=H[0],Se=r.convert(C.format,C.colorSpace),be=r.convert(C.type),Te=S(C.internalFormat,Se,be,C.normalized,C.colorSpace),Be=C.isVideoTexture!==!0,ft=Ce.__version===void 0||we===!0,_e=me.dataReady,lt=y(C,he);le(i.TEXTURE_CUBE_MAP,C);let $e;if(C.isDepthTexture){if(Te=A(C.format===Es,C.type),ft)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,he.width,he.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Te,he.width,he.height,0,Se,be,null)}else if(Re){Be&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Te,he.width,he.height);for(let ze=0;ze<6;ze++){$e=H[ze].mipmaps;for(let wt=0;wt<$e.length;wt++){let An=$e[wt];C.format!==Ji?Se!==null?Be?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,0,0,An.width,An.height,Se,An.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,Te,An.width,An.height,0,An.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,0,0,An.width,An.height,Se,be,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,Te,An.width,An.height,0,Se,be,An.data)}}}else{if($e=C.mipmaps,Be&&ft){$e.length>0&&lt++;let ze=gt(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Te,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ze){Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,H[ze].width,H[ze].height,Se,be,H[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Te,H[ze].width,H[ze].height,0,Se,be,H[ze].data);for(let wt=0;wt<$e.length;wt++){let gi=$e[wt].image[ze].image;Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,0,0,gi.width,gi.height,Se,be,gi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,Te,gi.width,gi.height,0,Se,be,gi.data)}}else{Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Se,be,H[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Te,Se,be,H[ze]);for(let wt=0;wt<$e.length;wt++){let An=$e[wt];Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,0,0,Se,be,An.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,Te,Se,be,An.image[ze])}}}E(C)&&C.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Ce.__version=me.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Le(L,C,K,we,me,Ce){let Fe=r.convert(K.format,K.colorSpace),de=r.convert(K.type),pe=S(K.internalFormat,Fe,de,K.normalized,K.colorSpace),Re=n.get(C),Ze=n.get(K);if(Ze.__renderTarget=C,!Re.__hasExternalTextures){let H=Math.max(1,C.width>>Ce),he=Math.max(1,C.height>>Ce);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Ce,pe,H,he,C.depth,0,Fe,de,null):t.texImage2D(me,Ce,pe,H,he,0,Fe,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,me,Ze.__webglTexture,0,$t(C)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,me,Ze.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(L,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let we=C.depthTexture,me=we&&we.isDepthTexture?we.type:null,Ce=A(C.stencilBuffer,me),Fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;De(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(C),Ce,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(C),Ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,L)}else{let we=C.textures;for(let me=0;me<we.length;me++){let Ce=we[me],Fe=r.convert(Ce.format,Ce.colorSpace),de=r.convert(Ce.type),pe=S(Ce.internalFormat,Fe,de,Ce.normalized,Ce.colorSpace);De(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(C),pe,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(C),pe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,pe,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(L,C,K){let we=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(C.depthTexture);me.__renderTarget=C;let Ce=we?C.depthTexture.image[0]:C.depthTexture.image;(!me.__webglTexture||Ce.width!==C.width||Ce.height!==C.height)&&(Ce.width=C.width,Ce.height=C.height,C.depthTexture.needsUpdate=!0),we?ie(C.depthTexture,0):ne(C.depthTexture,0);let Fe=me.__webglTexture,de=$t(C),pe=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Re=C.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===gs)De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,pe,Fe,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Re,pe,Fe,0);else if(C.depthTexture.format===Es)De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,pe,Fe,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Re,pe,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(L){let C=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let we=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),we){let me=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,we.removeEventListener("dispose",me)};we.addEventListener("dispose",me),C.__depthDisposeCallback=me}C.__boundDepthTexture=we}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let we=0;we<6;we++)He(C.__webglFramebuffer[we],L,we);else L.texture.mipmaps.length>0?He(C.__webglFramebuffer[0],L,0):He(C.__webglFramebuffer,L,0);else if(K){C.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[we]),C.__webglDepthbuffer[we]===void 0)C.__webglDepthbuffer[we]=i.createRenderbuffer(),Je(C.__webglDepthbuffer[we],L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=C.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ce)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Je(C.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(L,C,K){let we=n.get(L);C!==void 0&&Le(we.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&it(L)}function bt(L){let C=L.texture,K=n.get(L),we=n.get(C);L.addEventListener("dispose",B),T(L);let me=L.textures,Ce=L.isWebGLCubeRenderTarget===!0,Fe=me.length>1;if(Fe||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=C.version,o.memory.textures++),Ce){K.__webglFramebuffer=[];for(let de=0;de<6;de++)if(C.mipmaps.length>0){K.__webglFramebuffer[de]=[];for(let pe=0;pe<C.mipmaps.length;pe++)K.__webglFramebuffer[de][pe]=i.createFramebuffer()}else K.__webglFramebuffer[de]=i.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let de=0;de<C.mipmaps.length;de++)K.__webglFramebuffer[de]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let de=0,pe=me.length;de<pe;de++){let Re=n.get(me[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&De(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){let pe=me[de];K.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[de]);let Re=r.convert(pe.format,pe.colorSpace),Ze=r.convert(pe.type),H=S(pe.internalFormat,Re,Ze,pe.normalized,pe.colorSpace,L.isXRRenderTarget===!0),he=$t(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,H,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,K.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),le(i.TEXTURE_CUBE_MAP,C);for(let de=0;de<6;de++)if(C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)Le(K.__webglFramebuffer[de][pe],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else Le(K.__webglFramebuffer[de],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);E(C)?w(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let de=0,pe=me.length;de<pe;de++){let Re=me[de],Ze=n.get(Re),H=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(H=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Ze.__webglTexture),le(H,Re),Le(K.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+de,H,0),E(Re)&&w(H)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,we.__webglTexture),le(de,C),C.mipmaps.length>0)for(let pe=0;pe<C.mipmaps.length;pe++)Le(K.__webglFramebuffer[pe],L,C,i.COLOR_ATTACHMENT0,de,pe);else Le(K.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,de,0);E(C)?w(de):C.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&it(L)}function V(L){let C=L.textures;for(let K=0,we=C.length;K<we;K++){let me=C[K];if(E(me)&&me.mipmapsAutoUpdate===!0){let Ce=D(L),Fe=n.get(me).__webglTexture;t.bindTexture(Ce,Fe),w(Ce),t.unbindTexture()}}}let nn=[];function _t(L){if(L.samples>0){if(De(L)===!1){let C=L.textures,K=L.width,we=L.height,me=i.COLOR_BUFFER_BIT,Ce=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(L),de=C.length>1;if(de)for(let Re=0;Re<C.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Re=0;Re<C.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Re]);let Ze=n.get(C[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,K,we,0,0,K,we,me,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&nn.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<C.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Re]);let Ze=n.get(C[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function $t(L){return Math.min(s.maxSamples,L.samples)}function De(L){let C=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Rt(L){let C=o.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Xe(L,C){let K=L.colorSpace,we=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==el&&K!==tr&&(kt.getTransfer(K)===Jt?(we!==Ji||me!==Zn)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",K)),C}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=q,this.getTextureUnits=oe,this.setTextureUnits=J,this.setTexture2D=ne,this.setTexture2DArray=G,this.setTexture3D=fe,this.setTextureCube=ie,this.rebindTextures=st,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=De,this.dispose=N}function JE(i,e){function t(n,s=tr){let r,o=kt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Ou)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vd)return i.BYTE;if(n===yd)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Nu)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Ed)return i.ALPHA;if(n===Sd)return i.RGB;if(n===Ji)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===ku)return i.RED_INTEGER;if(n===br)return i.RG;if(n===Hu)return i.RG_INTEGER;if(n===Qu)return i.RGBA_INTEGER;if(n===bl||n===Tl||n===Dl||n===Cl)if(o===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gu||n===Vu||n===Wu||n===Xu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yu||n===qu||n===Ku||n===Ju||n===Zu||n===Rl||n===ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yu||n===qu)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ku)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ju)return r.COMPRESSED_R11_EAC;if(n===Zu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rl)return r.COMPRESSED_RG11_EAC;if(n===ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$u||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===uh||n===hh||n===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$u)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dh||n===ph||n===mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dh)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===gh||n===Bl||n===xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function eS(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Bd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,g,E,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,w)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,g,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===pi&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===pi&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let g=e.get(x),E=g.envMap,w=g.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4($E.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Og),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,g,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*g,m.scale.value=E*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,g){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===pi&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let g=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tS(i,e,t,n){let s={},r={};function o(g,E){let w=E.program;n.uniformBlockBinding(g,w,s[g.id])}function a(g,E){let w=s[g.id];w===void 0&&(p(g),w=l(g),s[g.id]=w,g.addEventListener("dispose",m));let D=E.program;n.updateUBOMapping(g,D);let S=e.render.frame;r[g.id]!==S&&(c(g),r[g.id]=S)}function l(g){let E=i.createBuffer(),w=g.__size,D=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,D),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(g){let E=s[g.id],w=g.uniforms,D=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,A=w.length;S<A;S++){let y=w[S];if(Array.isArray(y))for(let T=0,_=y.length;T<_;T++)u(y[T],S,T,D);else u(y,S,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,E,w,D){if(h(g,E,w,D)===!0){let S=g.__offset,A=g.value;if(Array.isArray(A)){let y=0;for(let T=0;T<A.length;T++){let _=A[T],b=v(_,!0);f(_,g.__data,y),y+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,g.__data)}}function f(g,E,w){typeof g=="number"||typeof g=="boolean"?E[w]=g:g.isMatrix3?(E[w]=g.elements[0],E[w+1]=g.elements[1],E[w+2]=g.elements[2],E[w+3]=0,E[w+4]=g.elements[3],E[w+5]=g.elements[4],E[w+6]=g.elements[5],E[w+7]=0,E[w+8]=g.elements[6],E[w+9]=g.elements[7],E[w+10]=g.elements[8],E[w+11]=0):ArrayBuffer.isView(g)?E.set(g.subarray(0,E.length-w),w):g.toArray(E,w)}function h(g,E,w,D){let S=g.value,A=E+"_"+w;if(Array.isArray(S)){D[A]===void 0&&(D[A]=[]);let y=D[A],T=!1;for(let _=0;_<S.length;_++)d(S[_],y,_)===!0&&(T=!0);return T}return d(S,D,A)}function d(g,E,w){if(E[w]===void 0)return typeof g=="number"||typeof g=="boolean"?E[w]=g:ArrayBuffer.isView(g)?E[w]=g.slice():E[w]=g.clone(),!0;{let D=E[w];if(typeof g=="number"||typeof g=="boolean"){if(D!==g)return E[w]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(D.equals(g)===!1)return D.copy(g),!0}}return!1}function p(g){let E=g.uniforms,w=0,D=16;for(let A=0,y=E.length;A<y;A++){let T=Array.isArray(E[A])?E[A]:[E[A]];for(let _=0,b=T.length;_<b;_++){let B=T[_],I=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(E[A])||Array.isArray(B.value),N=w;for(let U=0,X=I.length;U<X;U++){let Q=I[U],q=v(Q,F),oe=w%D,J=oe%q.boundary,ce=oe+J;w+=J,ce!==0&&D-ce<q.storage&&(w+=D-ce),U===0&&(N=w),w+=q.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((w-N)/Float32Array.BYTES_PER_ELEMENT),B.__offset=N}}let S=w%D;return S>0&&(w+=D-S),g.__size=w,g.__cache={},this}function v(g,E){let w={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(w.boundary=4,w.storage=4):g.isVector2?(w.boundary=8,w.storage=8):g.isVector3||g.isColor?(w.boundary=16,w.storage=12):g.isVector4?(w.boundary=16,w.storage=16):g.isMatrix3?(w.boundary=16,w.storage=48):g.isMatrix4?(w.boundary=16,w.storage=64):g.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(w.boundary=16,w.storage=g.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",g),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(g){let E=g.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:x}}function iS(){return Ss===null&&(Ss=new mr(nS,16,16,br,Fn),Ss.name="DFG_LUT",Ss.minFilter=Kn,Ss.magFilter=Kn,Ss.wrapS=ms,Ss.wrapT=ms,Ss.generateMipmaps=!1,Ss.needsUpdate=!0),Ss}var gy,xy,vy,yy,_y,wy,Ey,Sy,My,by,Ty,Dy,Cy,Ry,By,Iy,Py,Ly,Fy,Uy,Ny,Oy,zy,ky,Hy,Qy,Gy,Vy,Wy,Xy,Yy,qy,Ky,Jy,Zy,jy,$y,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,u1,h1,f1,d1,p1,m1,A1,g1,x1,v1,y1,_1,w1,E1,S1,M1,b1,T1,D1,C1,R1,B1,I1,P1,L1,F1,U1,N1,O1,z1,k1,H1,Q1,G1,V1,W1,X1,Y1,q1,K1,J1,Z1,j1,$1,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,u_,h_,f_,d_,p_,m_,A_,g_,x_,v_,y_,__,w_,E_,S_,M_,b_,T_,D_,C_,R_,B_,I_,P_,L_,F_,U_,N_,O_,z_,k_,H_,Q_,G_,V_,W_,X_,Y_,q_,K_,Bt,Ll,bh,J_,cg,Z_,Od,We,Ms,Sh,$_,Cg,ug,rw,ow,Rg,Bg,aw,lw,cw,Dh,yw,Ig,Pg,Lg,Fg,Ug,Ng,hg,fg,dg,pg,mg,zd,kd,Hd,Ud,aa,cE,uE,xg,pE,Mh,yE,wE,SE,bE,DE,BE,Gd,Vd,zE,GE,VE,WE,XE,Tg,Il,Nd,ZE,jE,Wd,Xd,$E,Og,nS,Ss,Ch,ri=yn(()=>{Fd();Fd();gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xy=`#ifdef USE_ALPHAHASH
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
#endif`,vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ey=`#ifdef USE_AOMAP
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
#endif`,Sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,My=`#ifdef USE_BATCHING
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
#endif`,by=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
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
#endif`,By=`#ifdef USE_BUMPMAP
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
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ky=`#define PI 3.141592653589793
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
} // validated`,Hy=`vec3 transformedNormal = objectNormal;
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
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l1=`#ifdef USE_ANISOTROPY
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
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,p1=`uniform sampler2D dfgLUT;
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
}`,m1=`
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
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
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,I_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,U_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,G_=`#define TOON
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
}`,V_=`uniform float size;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:gy,alphahash_pars_fragment:xy,alphamap_fragment:vy,alphamap_pars_fragment:yy,alphatest_fragment:_y,alphatest_pars_fragment:wy,aomap_fragment:Ey,aomap_pars_fragment:Sy,batching_pars_vertex:My,batching_vertex:by,begin_vertex:Ty,beginnormal_vertex:Dy,bsdfs:Cy,iridescence_fragment:Ry,bumpmap_pars_fragment:By,clipping_planes_fragment:Iy,clipping_planes_pars_fragment:Py,clipping_planes_pars_vertex:Ly,clipping_planes_vertex:Fy,color_fragment:Uy,color_pars_fragment:Ny,color_pars_vertex:Oy,color_vertex:zy,common:ky,defaultnormal_vertex:Hy,displacementmap_pars_vertex:Qy,displacementmap_vertex:Gy,emissivemap_fragment:Vy,emissivemap_pars_fragment:Wy,colorspace_fragment:Xy,colorspace_pars_fragment:Yy,envmap_fragment:qy,envmap_common_pars_fragment:Ky,envmap_pars_fragment:Jy,envmap_pars_vertex:Zy,envmap_physical_pars_fragment:l1,envmap_vertex:jy,fog_vertex:$y,fog_pars_vertex:e1,fog_fragment:t1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:c1,lights_toon_pars_fragment:u1,lights_phong_fragment:h1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:A1,lights_fragment_end:g1,lightprobes_pars_fragment:x1,logdepthbuf_fragment:v1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:S1,map_particle_fragment:M1,map_particle_pars_fragment:b1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:D1,morphinstance_vertex:C1,morphcolor_vertex:R1,morphnormal_vertex:B1,morphtarget_pars_vertex:I1,morphtarget_vertex:P1,normal_fragment_begin:L1,normal_fragment_maps:F1,normal_pars_fragment:U1,normal_pars_vertex:N1,normal_vertex:O1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:G1,opaque_fragment:V1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:Y1,dithering_fragment:q1,dithering_pars_fragment:K1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:$1,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:u_,transmission_pars_fragment:h_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:A_,background_frag:g_,backgroundCube_vert:x_,backgroundCube_frag:v_,cube_vert:y_,cube_frag:__,depth_vert:w_,depth_frag:E_,distance_vert:S_,distance_frag:M_,equirect_vert:b_,equirect_frag:T_,linedashed_vert:D_,linedashed_frag:C_,meshbasic_vert:R_,meshbasic_frag:B_,meshlambert_vert:I_,meshlambert_frag:P_,meshmatcap_vert:L_,meshmatcap_frag:F_,meshnormal_vert:U_,meshnormal_frag:N_,meshphong_vert:O_,meshphong_frag:z_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:Q_,meshtoon_frag:G_,points_vert:V_,points_frag:W_,shadow_vert:X_,shadow_frag:Y_,sprite_vert:q_,sprite_frag:K_},Ll=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ll(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:Jr});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Kn),new na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new na(1,10,null),this._boxMesh=new Ht(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===er||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};J_=256,cg=256,Z_=512,Od=class{constructor(e){this._cubeMapGenerator=new bh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(_h(6/r),16),J_),a=Math.min(2*o,cg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Th(o,!1,!1),n.texture.minFilter=Kn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=j_());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===er||e.mapping===Mr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_h(s),cg),Z_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};We={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ms={basic:{uniforms:si([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:si([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:si([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:si([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:si([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new at(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:si([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:si([We.points,We.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:si([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:si([We.common,We.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:si([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:si([We.sprite,We.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:si([We.common,We.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:si([We.lights,We.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Ms.physical={uniforms:si([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};Sh={r:0,b:0,g:0},$_=new ht,Cg=new vt;Cg.set(-1,0,0,0,1,0,0,0,1);ug=256,rw=3,ow=20,Rg=256,Bg=16,aw=3,lw=new z,cw=new at,Dh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(cw));let m=new na(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,_h(e))}_fromTexture(e,t){e.mapping===er||e.mapping===Mr?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),n=Math.log2(e)-rw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uw(),this._integrationMaterial=hw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-aw)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Rg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};yw={[ud]:"LINEAR_TONE_MAPPING",[hd]:"REINHARD_TONE_MAPPING",[fd]:"CINEON_TONE_MAPPING",[dd]:"ACES_FILMIC_TONE_MAPPING",[md]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[pd]:"CUSTOM_TONE_MAPPING"};Ig=new fi,Pg=new ls(1,1),Lg=new ul(1),Fg=new sl,Ug=new uu,Ng=new ll,hg=[],fg=[],dg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hw(t.type)}},kd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aE(t.type)}},Hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ud=/(\w+)(\])?(\[|\.)?/g;aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);lE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};cE=37297,uE=0;xg=new vt;pE={[ud]:"Linear",[hd]:"Reinhard",[fd]:"Cineon",[dd]:"ACESFilmic",[md]:"AgX",[Ad]:"Neutral",[pd]:"Custom"};Mh=new z;yE=/^[ \t]*#include +<([\w\d./]+)>/gm;wE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;SE={[Kr]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};bE={[Mr]:"ENVMAP_MODE_REFRACTION"};DE={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[FA]:"ENVMAP_BLENDING_MIX",[UA]:"ENVMAP_BLENDING_ADD"};BE=0,Gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vd(e),t.set(e,n)),n}},Vd=class{constructor(e){this.id=BE++,this.code=e,this.usedTimes=0}};zE=0;GE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VE=`uniform sampler2D shadow_pass;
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
}`,WE=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],XE=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Tg=new ht,Il=new z,Nd=new z;ZE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jE=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:ZE,fragmentShader:jE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends xs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Wd,x={},g=t.getContextAttributes(),E=null,w=null,D=[],S=[],A=new ge,y=null,T=null,_=new hi;_.viewport=new Ct;let b=new hi;b.viewport=new Ct;let B=[_,b],I=new Lu,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=D[Y];return ne===void 0&&(ne=new Xo,D[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=D[Y];return ne===void 0&&(ne=new Xo,D[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=D[Y];return ne===void 0&&(ne=new Xo,D[Y]=ne),ne.getHandSpace()};function O(Y){let ne=S.indexOf(Y.inputSource);if(ne===-1)return;let G=D[ne];G!==void 0&&(G.update(Y.inputSource,Y.frame,c||o),G.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<D.length;Y++){let ne=S[Y];ne!==null&&(S[Y]=null,D[Y].disconnect(ne))}F=null,N=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(E),d=null,h=null,f=null,s=null,w=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(A.width,A.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,fe=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=g.stencil?Es:gs,fe=g.stencil?jr:us);let Z={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Z),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new un(h.textureWidth,h.textureHeight,{format:Ji,type:Zn,depthTexture:new ls(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let G={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new un(d.framebufferWidth,d.framebufferHeight,{format:Ji,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Y){for(let ne=0;ne<Y.removed.length;ne++){let G=Y.removed[ne],fe=S.indexOf(G);fe>=0&&(S[fe]=null,D[fe].disconnect(G))}for(let ne=0;ne<Y.added.length;ne++){let G=Y.added[ne],fe=S.indexOf(G);if(fe===-1){for(let Z=0;Z<D.length;Z++)if(Z>=S.length){S.push(G),fe=Z;break}else if(S[Z]===null){S[Z]=G,fe=Z;break}if(fe===-1)break}let ie=D[fe];ie&&ie.connect(G)}}function Q(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,G=Y.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(G=m.depthFar)),I.near=b.near=_.near=ne,I.far=b.far=_.far=G,(F!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,N=I.far),I.layers.mask=Y.layers.mask|6,_.layers.mask=I.layers.mask&-5,b.layers.mask=I.layers.mask&-3;let fe=Y.parent,ie=I.cameras;Q(I,fe);for(let Z=0;Z<ie.length;Z++)Q(ie[Z],fe);I.projectionMatrix.copy(_.projectionMatrix),I.projectionMatrixInverse.copy(_.projectionMatrixInverse),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,I,fe)};function q(Y,ne,G){G===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(G.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=au*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return x[Y]};let oe=null;function J(Y,ne){if(u=ne.getViewerPose(c||o),p=ne,u!==null){let G=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let fe=!1;G.length!==I.cameras.length&&(I.cameras.length=0,fe=!0);for(let ve=0;ve<G.length;ve++){let le=G[ve],Ge=null;if(d!==null)Ge=d.getViewport(le);else{let ye=f.getViewSubImage(h,le);Ge=ye.viewport,ve===0&&(e.setRenderTargetTextures(w,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(w))}let $=B[ve];$===void 0&&($=new hi,$.layers.enable(ve),$.viewport=new Ct,B[ve]=$),$.matrix.fromArray(le.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(le.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ve===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),fe===!0&&I.cameras.push($)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let ve=f.getDepthInformation(G[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,s.renderState)}if(ie&&ie.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let ve=0;ve<G.length;ve++){let le=G[ve].camera;if(le){let Ge=x[le];Ge||(Ge=new hl,x[le]=Ge);let $=f.getCameraImage(le);Ge.sourceTexture=$}}}}for(let G=0;G<D.length;G++){let fe=S[G],ie=D[G];fe!==null&&ie!==void 0&&ie.update(fe,ne,c||o)}oe&&oe(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let ce=new Dg;ce.setAnimationLoop(J),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},$E=new ht,Og=new vt;Og.set(-1,0,0,0,1,0,0,0,1);nS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ss=null;Ch=class{constructor(e={}){let{canvas:t=YA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Qu,Hu,ku]),x=new Set([Zn,us,ra,jr,Ou,zu]),g=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,S=null,A=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1,B=null,I=null,F=null,N=null;this._outputColorSpace=ui;let O=0,U=0,X=null,Q=-1,q=null,oe=new Ct,J=new Ct,ce=null,Y=new at(0),ne=0,G=t.width,fe=t.height,ie=1,Z=null,ue=null,ve=new Ct(0,0,G,fe),le=new Ct(0,0,G,fe),Ge=!1,$=new Ar,ye=new fu,Ee=!1,Ke=!1,Le=new ht,Je=new z,He=new Ct,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function bt(){return X===null?ie:1}let V=n;function nn(R,W){return t.getContext(R,W)}let _t,$t,De,Rt,Xe,gt,L,C,K,we,me,Ce,Fe,de,pe,Re,Ze,H,he,Se,be,Te,Be;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",ze,!1),V===null){let W="webgl2";if(V=nn(W,R),V===null)throw nn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(R){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),pt("WebGLRenderer: "+R.message),R}function ft(){_t=new pw(V),_t.init(),be=new JE(V,_t),$t=new iw(V,_t,e,be),De=new qE(V,_t),$t.reversedDepthBuffer&&h&&De.buffers.depth.setReversed(!0),I=V.createFramebuffer(),F=V.createFramebuffer(),N=V.createFramebuffer(),Rt=new gw(V),Xe=new LE,gt=new KE(V,_t,De,Xe,$t,be,Rt),L=new dw(_),C=new Ay(V),Te=new tw(V,C),K=new mw(V,C,Rt,Te),we=new vw(V,K,C,Te,Rt),H=new xw(V,$t,gt),pe=new sw(Xe),me=new PE(_,L,_t,$t,Te,pe),Ce=new eS(_,Xe),Fe=new UE,de=new QE(_t),Ze=new ew(_,L,De,we,p,l),Re=new YE(_,we,$t),Be=new tS(V,Rt,$t,De),he=new nw(V,_t,Rt),Se=new Aw(V,_t,Rt),Rt.programs=me.programs,_.capabilities=$t,_.extensions=_t,_.properties=Xe,_.renderLists=Fe,_.shadowMap=Re,_.state=De,_.info=Rt}v!==Zn&&(T=new _w(v,t.width,t.height,a,s,r));let _e=new Xd(_,V);this.xr=_e,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=_t.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=_t.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(R){R===void 0||R===ie||(ie=R,this.setSize(G,fe,!1))},this.getSize=function(R){return R.set(G,fe)},this.setSize=function(R,W,ae=!0){if(_e.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,fe=W,t.width=Math.floor(R*ie),t.height=Math.floor(W*ie),ae===!0&&(t.style.width=R+"px",t.style.height=W+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(G*ie,fe*ie).floor()},this.setDrawingBufferSize=function(R,W,ae){G=R,fe=W,ie=ae,t.width=Math.floor(R*ae),t.height=Math.floor(W*ae),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(v===Zn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(ve)},this.setViewport=function(R,W,ae,ee){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,W,ae,ee),De.viewport(oe.copy(ve).multiplyScalar(bt()).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,W,ae,ee){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,W,ae,ee),De.scissor(J.copy(le).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(R){De.setScissorTest(Ge=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ae=!0){let ee=0;if(R){let se=!1;if(X!==null){let Ue=X.texture.format;se=m.has(Ue)}if(se){let Ue=X.texture.type,je=x.has(Ue),Ne=Ze.getClearColor(),ke=Ze.getClearAlpha(),nt=Ne.r,ot=Ne.g,Tt=Ne.b;je?(g[0]=nt,g[1]=ot,g[2]=Tt,g[3]=ke,V.clearBufferuiv(V.COLOR,0,g)):(E[0]=nt,E[1]=ot,E[2]=Tt,E[3]=ke,V.clearBufferiv(V.COLOR,0,E))}else ee|=V.COLOR_BUFFER_BIT}W&&(ee|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),T!==null&&T.dispose(),Ze.dispose(),Fe.dispose(),de.dispose(),gt.dispose(),Xe.dispose(),L.dispose(),we.dispose(),K.dispose(),Te.dispose(),Be.dispose(),me.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ns),_e.removeEventListener("sessionend",bn),ts.stop()};function lt(R){R.preventDefault(),il("WebGLRenderer: Context Lost."),b=!0}function $e(){il("WebGLRenderer: Context Restored."),b=!1;let R=Rt.autoReset,W=Re.enabled,ae=Re.autoUpdate,ee=Re.needsUpdate,se=Re.type;ft(),Rt.autoReset=R,Re.enabled=W,Re.autoUpdate=ae,Re.needsUpdate=ee,Re.type=se}function ze(R){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){let W=R.target;W.removeEventListener("dispose",wt),An(W)}function An(R){gi(R),Xe.remove(R)}function gi(R){let W=Xe.get(R).programs;W!==void 0&&(W.forEach(function(ae){me.releaseProgram(ae)}),(R.isShaderMaterial||R.isNodeMaterial)&&me.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ae,ee,se,Ue){W===null&&(W=it);let je=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ne=cc(R,W,ae,ee,se);De.setMaterial(ee,je);let ke=ae.index,nt=1;if(ee.wireframe===!0){if(ke=K.getWireframeAttribute(ae),ke===void 0)return;nt=2}let ot=ae.drawRange,Tt=ae.attributes.position,tt=ot.start*nt,ut=(ot.start+ot.count)*nt;Ue!==null&&(tt=Math.max(tt,Ue.start*nt),ut=Math.min(ut,(Ue.start+Ue.count)*nt)),ke!==null?(tt=Math.max(tt,0),ut=Math.min(ut,ke.count)):Tt!=null&&(tt=Math.max(tt,0),ut=Math.min(ut,Tt.count));let on=ut-tt;if(on<0||on===1/0)return;Te.setup(se,ee,Ne,ae,ke);let en,Vt=he;if(ke!==null&&(en=C.get(ke),Vt=Se,Vt.setIndex(en)),se.isMesh)ee.wireframe===!0?(De.setLineWidth(ee.wireframeLinewidth*bt()),Vt.setMode(V.LINES)):Vt.setMode(V.TRIANGLES);else if(se.isLine){let Tn=ee.linewidth;Tn===void 0&&(Tn=1),De.setLineWidth(Tn*bt()),se.isLineSegments?Vt.setMode(V.LINES):se.isLineLoop?Vt.setMode(V.LINE_LOOP):Vt.setMode(V.LINE_STRIP)}else se.isPoints?Vt.setMode(V.POINTS):se.isSprite&&Vt.setMode(V.TRIANGLES);if(se.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Vt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Tn=se._multiDrawStarts,et=se._multiDrawCounts,Bn=se._multiDrawCount,Dt=ke?C.get(ke).bytesPerElement:1,Dn=Xe.get(ee).currentProgram.getUniforms();for(let On=0;On<Bn;On++)Dn.setValue(V,"_gl_DrawID",On),Vt.render(Tn[On]/Dt,et[On])}else if(se.isInstancedMesh)Vt.renderInstances(tt,on,se.count);else if(ae.isInstancedBufferGeometry){let Tn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,et=Math.min(ae.instanceCount,Tn);Vt.renderInstances(tt,on,et)}else Vt.render(tt,on)};function Ba(R,W,ae,ee){B!==null&&R.isNodeMaterial&&B.setObject(ee,R),Ee===!0&&pe.setState(R,ae,!1),R.transparent===!0&&R.side===Ln&&R.forceSinglePass===!1?(R.side=pi,R.needsUpdate=!0,Os(R,W,ee),R.side=Er,R.needsUpdate=!0,Os(R,W,ee),R.side=Ln):Os(R,W,ee)}this.compile=function(R,W,ae=null){ae===null&&(ae=R),B!==null&&B.renderStart(R,W,ae),S=de.get(ae),S.init(W),y.push(S),ae.traverseVisible(function(se){se.isLight&&se.layers.test(W.layers)&&(S.pushLight(se),se.castShadow&&S.pushShadow(se))}),R!==ae&&R.traverseVisible(function(se){se.isLight&&se.layers.test(W.layers)&&(S.pushLight(se),se.castShadow&&S.pushShadow(se))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Ke=this.localClippingEnabled,Ee=pe.init(this.clippingPlanes,Ke),Ee===!0&&pe.setGlobalState(this.clippingPlanes,W),B!==null&&Re.render(S.state.shadowsArray,ae,W);let ee=new Set;return R.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let je=0;je<Ue.length;je++){let Ne=Ue[je];Ba(Ne,ae,W,se),ee.add(Ne)}else Ba(Ue,ae,W,se),ee.add(Ue)}),S=y.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(R,W,ae=null){let ee=this.compile(R,W,ae);return new Promise(se=>{function Ue(){if(ee.forEach(function(je){let ke=Xe.get(je).currentProgram;(ke===void 0||ke.isReady())&&ee.delete(je)}),ee.size===0){se(R);return}setTimeout(Ue,10)}_t.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let fo=null;function lc(R){fo&&fo(R)}function Ns(){ts.stop()}function bn(){ts.start()}let ts=new Dg;ts.setAnimationLoop(lc),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(R){fo=R,_e.setAnimationLoop(R),R===null?ts.stop():ts.start()},_e.addEventListener("sessionstart",Ns),_e.addEventListener("sessionend",bn),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;B!==null&&B.renderStart(R,W);let ae=_e.enabled===!0&&_e.isPresenting===!0,ee=T!==null&&(X===null||ae)&&T.begin(_,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(W),W=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,X),S=de.get(R,y.length),S.init(W),S.state.textureUnits=gt.getTextureUnits(),y.push(S),Le.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ye.setFromArrayCamera(W):$.setFromProjectionMatrix(Le,Vi,W.reversedDepth),Ke=this.localClippingEnabled,Ee=pe.init(this.clippingPlanes,Ke),D=Fe.get(R,A.length),D.init(),A.push(D),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let je=_.xr.getDepthSensingMesh();je!==null&&po(je,W,-1/0,_.sortObjects)}po(R,W,0,_.sortObjects),D.finish(),B!==null&&B.updateLights(S.state.lightsArray),_.sortObjects===!0&&D.sort(Z,ue),st=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,st&&Ze.addToRenderList(D,R),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&pe.beginShadows();let se=S.state.shadowsArray;if(Re.render(se,R,W),Ee===!0&&pe.endShadows(),(ee&&T.hasRenderPass())===!1){let je=D.opaque,Ne=D.transmissive;if(S.setupLights(),W.isArrayCamera){let ke=W.cameras;if(Ne.length>0)for(let nt=0,ot=ke.length;nt<ot;nt++){let Tt=ke[nt];Pa(je,Ne,R,Tt)}st&&Ze.render(R);for(let nt=0,ot=ke.length;nt<ot;nt++){let Tt=ke[nt];Ia(D,R,Tt,Tt.viewport)}}else Ne.length>0&&Pa(je,Ne,R,W),st&&Ze.render(R),Ia(D,R,W)}X!==null&&U===0&&(gt.updateMultisampleRenderTarget(X),gt.updateRenderTargetMipmap(X)),ee&&T.end(_),R.isScene===!0&&R.onAfterRender(_,R,W),Te.resetDefaultState(),Q=-1,q=null,y.pop(),y.length>0?(S=y[y.length-1],gt.setTextureUnits(S.state.textureUnits),Ee===!0&&pe.setGlobalState(_.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?D=A[A.length-1]:D=null,B!==null&&B.renderEnd()};function po(R,W,ae,ee){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let je=W.isArrayCamera?ye:$;if(!R.frustumCulled||R.intersectsFrustum(je)){ee&&He.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Le);let Ne=we.update(R),ke=R.material;ke.visible&&D.push(R,Ne,ke,ae,He.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let je=W.isArrayCamera?ye:$;if(!R.frustumCulled||R.intersectsFrustum(je)){let Ne=we.update(R),ke=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),He.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),He.copy(Ne.boundingSphere.center)),He.applyMatrix4(R.matrixWorld).applyMatrix4(Le)),Array.isArray(ke)){let nt=Ne.groups;for(let ot=0,Tt=nt.length;ot<Tt;ot++){let tt=nt[ot],ut=ke[tt.materialIndex];ut&&ut.visible&&D.push(R,Ne,ut,ae,He.z,tt,W)}}else ke.visible&&D.push(R,Ne,ke,ae,He.z,null,W)}}}let Ue=R.children;for(let je=0,Ne=Ue.length;je<Ne;je++)po(Ue[je],W,ae,ee)}function Ia(R,W,ae,ee){let{opaque:se,transmissive:Ue,transparent:je}=R;S.setupLightsView(ae),Ee===!0&&pe.setGlobalState(_.clippingPlanes,ae),ee&&De.viewport(oe.copy(ee)),se.length>0&&mo(se,W,ae),Ue.length>0&&mo(Ue,W,ae),je.length>0&&mo(je,W,ae),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Pa(R,W,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ee.id]===void 0){let tt=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ee.id]=new un(1,1,{generateMipmaps:!0,type:tt?Fn:Zn,minFilter:Ki,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let Ue=S.state.transmissionRenderTarget[ee.id],je=ee.viewport||oe;Ue.setSize(je.z*_.transmissionResolutionScale,je.w*_.transmissionResolutionScale);let Ne=_.getRenderTarget(),ke=_.getActiveCubeFace(),nt=_.getActiveMipmapLevel();_.setRenderTarget(Ue),_.getClearColor(Y),ne=_.getClearAlpha(),ne<1&&_.setClearColor(16777215,.5),_.clear(),st&&Ze.render(ae);let ot=_.toneMapping;_.toneMapping=ws;let Tt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),S.setupLightsView(ee),Ee===!0&&pe.setGlobalState(_.clippingPlanes,ee),mo(R,ae,ee),gt.updateMultisampleRenderTarget(Ue),gt.updateRenderTargetMipmap(Ue),_t.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ut=0,on=W.length;ut<on;ut++){let en=W[ut],{object:Vt,geometry:Tn,material:et,group:Bn}=en;if(et.side===Ln&&Vt.layers.test(ee.layers)){let Dt=et.side;et.side=pi,et.needsUpdate=!0,Ao(Vt,ae,ee,Tn,et,Bn),et.side=Dt,et.needsUpdate=!0,tt=!0}}tt===!0&&(gt.updateMultisampleRenderTarget(Ue),gt.updateRenderTargetMipmap(Ue))}_.setRenderTarget(Ne,ke,nt),_.setClearColor(Y,ne),Tt!==void 0&&(ee.viewport=Tt),_.toneMapping=ot}function mo(R,W,ae){let ee=W.isScene===!0?W.overrideMaterial:null;for(let se=0,Ue=R.length;se<Ue;se++){let je=R[se],{object:Ne,geometry:ke,group:nt}=je,ot=je.material;ot.allowOverride===!0&&ee!==null&&(ot=ee),Ne.layers.test(ae.layers)&&Ao(Ne,W,ae,ke,ot,nt)}}function Ao(R,W,ae,ee,se,Ue){B!==null&&se.isNodeMaterial&&B.setObject(R,se),R.onBeforeRender(_,W,ae,ee,se,Ue),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),se.onBeforeRender(_,W,ae,ee,R,Ue),se.transparent===!0&&se.side===Ln&&se.forceSinglePass===!1?(se.side=pi,se.needsUpdate=!0,_.renderBufferDirect(ae,W,ee,se,R,Ue),se.side=Er,se.needsUpdate=!0,_.renderBufferDirect(ae,W,ee,se,R,Ue),se.side=Ln):_.renderBufferDirect(ae,W,ee,se,R,Ue),R.onAfterRender(_,W,ae,ee,se,Ue)}function go(R){let W=0;for(let ae of R)ae.texture!==null&&W++;return W}function Os(R,W,ae){W.isScene!==!0&&(W=it);let ee=Xe.get(R),se=S.state.lights,Ue=S.state.shadowsArray,je=se.state.version,Ne=me.getParameters(R,se.state,Ue,W,ae,S.state.lightProbeGridArray),ke=me.getProgramCacheKey(Ne),nt=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;let ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=L.get(R.envMap||ee.environment,ot),ee.envMapRotation=ee.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",wt),nt=new Map,ee.programs=nt,ee.programVariants=new Map);let Tt=nt.get(ke);if(Tt!==void 0){if(ee.currentProgram===Tt&&ee.lightsStateVersion===je)return La(R,Ne),Tt}else Ne.uniforms=me.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ae,Ne),R.onBeforeCompile(Ne,_),Tt=me.acquireProgram(Ne,ke),nt.set(ke,Tt),ee.uniforms=Ne.uniforms;let tt=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=pe.uniform),La(R,Ne),ee.needsLights=Ua(R),ee.lightsStateVersion=je,ee.needsLights&&(tt.ambientLightColor.value=se.state.ambient,tt.sunLights.value=se.state.sun,tt.sunLightShadows.value=se.state.sunShadow,tt.directionalLights.value=se.state.directional,tt.directionalLightShadows.value=se.state.directionalShadow,tt.spotLights.value=se.state.spot,tt.spotLightShadows.value=se.state.spotShadow,tt.rectAreaLights.value=se.state.rectArea,tt.ltc_1.value=se.state.rectAreaLTC1,tt.ltc_2.value=se.state.rectAreaLTC2,tt.pointLights.value=se.state.point,tt.pointLightShadows.value=se.state.pointShadow,tt.hemisphereLights.value=se.state.hemi,tt.sunShadowMatrix.value=se.state.sunShadowMatrix,tt.sunShadowCascade.value=se.state.sunShadowCascade,tt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,tt.spotLightMatrix.value=se.state.spotLightMatrix,tt.spotLightMap.value=se.state.spotLightMap,tt.pointShadowMatrix.value=se.state.pointShadowMatrix),ee.numLightProbeGrids=go(S.state.lightProbeGridArray),ee.currentProgram=Tt,ee.uniformsList=null,Tt}function Nr(R,W,ae,ee,se){let Ue=Xe.get(R),je=Ue.currentProgram.id+","+ee+","+se,Ne=Ue.programVariants.get(je);return Ne===void 0?(Ne=Os(R,W,ae),Ue.programVariants.set(je,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=se),Ne}function lr(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=aa.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function La(R,W){let ae=Xe.get(R);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function cc(R,W,ae,ee,se){W.isScene!==!0&&(W=it),gt.resetTextureUnits();let Ue=W.fog,je=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,Ne=X===null?_.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:kt.workingColorSpace,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,nt=L.get(ee.envMap||je,ke),ot=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Tt=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),tt=!!ae.morphAttributes.position,ut=!!ae.morphAttributes.normal,on=!!ae.morphAttributes.color,en=ws;ee.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(en=_.toneMapping);let Vt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Tn=Vt!==void 0?Vt.length:0,et=Xe.get(ee),Bn=S.state.lights;if(Ee===!0&&(Ke===!0||R!==q)){let St=R===q&&ee.id===Q;pe.setState(ee,R,St)}let Dt=!1,Dn=!1;ee.version===et.__version?et.needsLights&&et.lightsStateVersion!==Bn.state.version||se.isBatchedMesh&&et.batching===!1||!se.isBatchedMesh&&et.batching===!0||se.isBatchedMesh&&et.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&et.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&et.instancing===!1||!se.isInstancedMesh&&et.instancing===!0||se.isSkinnedMesh&&et.skinning===!1||!se.isSkinnedMesh&&et.skinning===!0||se.isInstancedMesh&&et.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&et.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&et.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&et.instancingMorph===!1&&se.morphTexture!==null||et.envMap!==nt||ee.fog===!0&&et.fog!==Ue||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==pe.numPlanes||et.numIntersection!==pe.numIntersection)||et.vertexAlphas!==ot||et.vertexTangents!==Tt||et.morphTargets!==tt||et.morphNormals!==ut||et.morphColors!==on||et.morphTargetsCount!==Tn||et.numLightProbeGrids!==go(S.state.lightProbeGridArray)?Dt=!0:(et.outputColorSpace!==Ne||et.toneMapping!==en)&&(Dn=!0):(Dt=!0,et.__version=ee.version);let On=et.currentProgram;(Dt===!0||Dn===!0)&&(On=Dn===!0?Nr(ee,W,se,Ne,en):Os(ee,W,se),B&&ee.isNodeMaterial&&B.onUpdateProgram(ee,On,et));let Or=!1,bi=!1,xi=!1,Pt=On.getUniforms(),Cn=et.uniforms;if(De.useProgram(On.program)&&(Or=!0,bi=!0,xi=!0),ee.id!==Q&&(Q=ee.id,bi=!0),Or||q!==R){De.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(V,"projectionMatrix",R.projectionMatrix),Pt.setValue(V,"viewMatrix",R.matrixWorldInverse);let M=Pt.map.cameraPosition;M!==void 0&&M.setValue(V,Je.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&Pt.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Pt.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,bi=!0,xi=!0)}if(et.needsLights&&(Bn.state.sunShadowMap.length>0&&Pt.setValue(V,"sunShadowMap",Bn.state.sunShadowMap,gt),Bn.state.directionalShadowMap.length>0&&Pt.setValue(V,"directionalShadowMap",Bn.state.directionalShadowMap,gt),Bn.state.spotShadowMap.length>0&&Pt.setValue(V,"spotShadowMap",Bn.state.spotShadowMap,gt),Bn.state.pointShadowMap.length>0&&Pt.setValue(V,"pointShadowMap",Bn.state.pointShadowMap,gt)),se.isSkinnedMesh){Pt.setOptional(V,se,"bindMatrix"),Pt.setOptional(V,se,"bindMatrixInverse");let St=se.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Pt.setValue(V,"boneTexture",St.boneTexture,gt))}se.isBatchedMesh&&(Pt.setOptional(V,se,"batchingTexture"),Pt.setValue(V,"batchingTexture",se._matricesTexture,gt),Pt.setOptional(V,se,"batchingIdTexture"),Pt.setValue(V,"batchingIdTexture",se._indirectTexture,gt),Pt.setOptional(V,se,"batchingColorTexture"),se._colorsTexture!==null&&Pt.setValue(V,"batchingColorTexture",se._colorsTexture,gt));let Ti=ae.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&H.update(se,ae,On),(bi||et.receiveShadow!==se.receiveShadow)&&(et.receiveShadow=se.receiveShadow,Pt.setValue(V,"receiveShadow",se.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(Cn.envMapIntensity.value=W.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=iS()),bi){if(Pt.setValue(V,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&Fa(Cn,xi),Ue&&ee.fog===!0&&Ce.refreshFogUniforms(Cn,Ue),Ce.refreshMaterialUniforms(Cn,ee,ie,fe,S.state.transmissionRenderTarget[R.id]),et.needsLights&&et.numLightProbeGrids>0){let St=w,M=0;for(let dt of S.state.lightProbeGridArray)dt.texture!==null&&(St.textures[M]=dt.texture,St.min[M]=dt.boundingBox.min,St.max[M]=dt.boundingBox.max,St.resolution[M]=dt.resolution,St.intensity[M]=dt.intensity,M++);for(let dt in St)St[dt].length=M;Cn.probesSH.value=St.textures,Cn.probesMin.value=St.min,Cn.probesMax.value=St.max,Cn.probesResolution.value=St.resolution,Cn.probesIntensity.value=St.intensity}aa.upload(V,lr(et),Cn,gt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(aa.upload(V,lr(et),Cn,gt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Pt.setValue(V,"center",se.center),Pt.setValue(V,"modelViewMatrix",se.modelViewMatrix),Pt.setValue(V,"normalMatrix",se.normalMatrix),Pt.setValue(V,"modelMatrix",se.matrixWorld),ee.uniformsGroups!==void 0){let St=ee.uniformsGroups;for(let M=0,dt=St.length;M<dt;M++){let Di=St[M];Be.update(Di,On),Be.bind(Di,On)}}return On}function Fa(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Ua(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,W,ae){let ee=Xe.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Xe.get(R.texture).__webglTexture=W,Xe.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let ae=Xe.get(R);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ae=0){X=R,O=W,U=ae;let ee=null,se=!1,Ue=!1;if(R){let Ne=Xe.get(R);if(Ne.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(V.FRAMEBUFFER,Ne.__webglFramebuffer),oe.copy(R.viewport),J.copy(R.scissor),ce=R.scissorTest,De.viewport(oe),De.scissor(J),De.setScissorTest(ce),Q=-1;return}else if(Ne.__webglFramebuffer===void 0)gt.setupRenderTarget(R);else if(Ne.__hasExternalTextures)gt.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ot=R.depthTexture;if(Ne.__boundDepthTexture!==ot){if(ot!==null&&Xe.has(ot)&&(R.width!==ot.image.width||R.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(R)}}let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ue=!0);let nt=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?ee=nt[W][ae]:ee=nt[W],se=!0):R.samples>0&&gt.useMultisampledRTT(R)===!1?ee=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?ee=nt[ae]:ee=nt,oe.copy(R.viewport),J.copy(R.scissor),ce=R.scissorTest}else oe.copy(ve).multiplyScalar(ie).round(),J.copy(le).multiplyScalar(ie).round(),ce=Ge;if(ae!==0&&(ee=I),De.bindFramebuffer(V.FRAMEBUFFER,ee)&&De.drawBuffers(R,ee),De.viewport(oe),De.scissor(J),De.setScissorTest(ce),se){let Ne=Xe.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ne.__webglTexture,ae)}else if(Ue){let Ne=W;for(let ke=0;ke<R.textures.length;ke++){let nt=Xe.get(R.textures[ke]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ke,nt.__webglTexture,ae,Ne)}}else if(R!==null&&ae!==0){let Ne=Xe.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ne.__webglTexture,ae)}Q=-1};function uc(R){let W=Xe.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=$t.textureFormatReadable(R.format),W.__typeReadable=$t.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,ae,ee,se,Ue,je,Ne=0){if(!(R&&R.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je]),Array.isArray(ke)&&(ke=ke[0]),ke){let nt=De.getBoundFramebuffer(V.READ_FRAMEBUFFER);De.bindFramebuffer(V.READ_FRAMEBUFFER,ke);try{let ot=R.textures[Ne],Tt=ot.format,tt=ot.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne);let ut=uc(ot);if(ut.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-ee&&ae>=0&&ae<=R.height-se&&V.readPixels(W,ae,ee,se,be.convert(Tt),be.convert(tt),Ue)}finally{De.bindFramebuffer(V.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,W,ae,ee,se,Ue,je,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je]),Array.isArray(ke)&&(ke=ke[0]),ke)if(W>=0&&W<=R.width-ee&&ae>=0&&ae<=R.height-se){let nt=De.getBoundFramebuffer(V.READ_FRAMEBUFFER);De.bindFramebuffer(V.READ_FRAMEBUFFER,ke);let ot=R.textures[Ne],Tt=ot.format,tt=ot.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne);let ut=uc(ot);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,on),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),V.readPixels(W,ae,ee,se,be.convert(Tt),be.convert(tt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),De.bindFramebuffer(V.READ_FRAMEBUFFER,nt);let en=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await KA(V,en,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,on),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(on),V.deleteSync(en),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ae=0){let ee=Math.pow(2,-ae),se=Math.floor(R.image.width*ee),Ue=Math.floor(R.image.height*ee),je=W!==null?W.x:0,Ne=W!==null?W.y:0;gt.setTexture2D(R,0),De.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ae,0,0,je,Ne,se,Ue),De.unbindTexture()},this.copyTextureToTexture=function(R,W,ae=null,ee=null,se=0,Ue=0){let je,Ne,ke,nt,ot,Tt,tt,ut,on,en=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(ae!==null)je=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,nt=ae.min.x,ot=ae.min.y,Tt=ae.isBox3?ae.min.z:0;else{let Pt=Math.pow(2,-se);je=Math.floor(R.width*Pt),Ne=Math.floor(R.height*Pt),R.isDataArrayTexture?ke=en.depth:R.isData3DTexture?ke=Math.floor(en.depth*Pt):ke=1,nt=0,ot=0,Tt=0}ee!==null?(tt=ee.x,ut=ee.y,on=ee.z):(tt=0,ut=0,on=0);let Vt=be.convert(W.format),Tn=be.convert(W.type),et;W.isData3DTexture?(gt.setTexture3D(W,0),et=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(gt.setTexture2DArray(W,0),et=V.TEXTURE_2D_ARRAY):(gt.setTexture2D(W,0),et=V.TEXTURE_2D),De.activeTexture(V.TEXTURE0),De.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),De.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),De.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let Bn=De.getParameter(V.UNPACK_ROW_LENGTH),Dt=De.getParameter(V.UNPACK_IMAGE_HEIGHT),Dn=De.getParameter(V.UNPACK_SKIP_PIXELS),On=De.getParameter(V.UNPACK_SKIP_ROWS),Or=De.getParameter(V.UNPACK_SKIP_IMAGES);De.pixelStorei(V.UNPACK_ROW_LENGTH,en.width),De.pixelStorei(V.UNPACK_IMAGE_HEIGHT,en.height),De.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),De.pixelStorei(V.UNPACK_SKIP_ROWS,ot),De.pixelStorei(V.UNPACK_SKIP_IMAGES,Tt);let bi=R.isDataArrayTexture||R.isData3DTexture,xi=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Pt=Xe.get(R),Cn=Xe.get(W),Ti=Xe.get(Pt.__renderTarget),St=Xe.get(Cn.__renderTarget);De.bindFramebuffer(V.READ_FRAMEBUFFER,Ti.__webglFramebuffer),De.bindFramebuffer(V.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let M=0;M<ke;M++)bi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,se,Tt+M),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.get(W).__webglTexture,Ue,on+M)),V.blitFramebuffer(nt,ot,nt+je,ot+Ne,tt,ut,tt+je,ut+Ne,V.DEPTH_BUFFER_BIT,V.NEAREST);De.bindFramebuffer(V.READ_FRAMEBUFFER,null),De.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(se!==0||R.isRenderTargetTexture||Xe.has(R)){let Pt=Xe.get(R),Cn=Xe.get(W);De.bindFramebuffer(V.READ_FRAMEBUFFER,F),De.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let Ti=0;Ti<ke;Ti++)bi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,se,Tt+Ti):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,se),xi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Cn.__webglTexture,Ue,on+Ti):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Cn.__webglTexture,Ue),se!==0?V.blitFramebuffer(nt,ot,nt+je,ot+Ne,tt,ut,tt+je,ut+Ne,V.COLOR_BUFFER_BIT,V.NEAREST):xi?V.copyTexSubImage3D(et,Ue,tt,ut,on+Ti,nt,ot,je,Ne):V.copyTexSubImage2D(et,Ue,tt,ut,nt,ot,je,Ne);De.bindFramebuffer(V.READ_FRAMEBUFFER,null),De.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(et,Ue,tt,ut,on,je,Ne,ke,Vt,Tn,en.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(et,Ue,tt,ut,on,en.width,en.height,ke,Vt,en.data):V.texSubImage3D(et,Ue,tt,ut,on,je,Ne,ke,Vt,Tn,en):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ue,tt,ut,je,Ne,Vt,Tn,en.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ue,tt,ut,en.width,en.height,Vt,en.data):V.texSubImage2D(V.TEXTURE_2D,Ue,tt,ut,je,Ne,Vt,Tn,en);De.pixelStorei(V.UNPACK_ROW_LENGTH,Bn),De.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt),De.pixelStorei(V.UNPACK_SKIP_PIXELS,Dn),De.pixelStorei(V.UNPACK_SKIP_ROWS,On),De.pixelStorei(V.UNPACK_SKIP_IMAGES,Or),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(et),De.unbindTexture()},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?gt.setTextureCube(R,0):R.isData3DTexture?gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?gt.setTexture2DArray(R,0):gt.setTexture2D(R,0),De.unbindTexture()},this.resetState=function(){O=0,U=0,X=null,De.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}}});var Xg={};_o(Xg,{EDGE:()=>Ul,GLIM:()=>Lh,HOURS:()=>to,MOON:()=>Fh,dimmer:()=>ep,evening:()=>gn,holdHour:()=>uS,passEvening:()=>Uh,reach:()=>bs,setHour:()=>no});function no(i){i=(i%24+24)%24;let e=0;for(;to[e+1][0]<=i;)e++;let t=jd[to[e][1]],n=jd[to[e+1][1]],s=cS((i-to[e][0])/(to[e+1][0]-to[e][0])),r=(o,a,l)=>o.set(ha(a[0],l[0],s),ha(a[1],l[1],s),ha(a[2],l[2],s));Lh.value.forEach((o,a)=>r(o,t.glim[a],n.glim[a])),r(Fh.value,t.ice,n.ice),r(Ul.value,t.edge,n.edge),r(gn.dim,t.dim,n.dim),r(gn.sun,t.sun,n.sun),gn.sky.setRGB(...t.sky.map((o,a)=>ha(o,n.sky[a],s))),gn.fog.setRGB(...t.fog.map((o,a)=>ha(o,n.fog[a],s)));for(let o of["n","red","glass"])gn[o]=ha(t[o],n[o],s);gn.hour=i,bs.value=3.4+4.6*gn.n}function uS(i,e){Wg=i,Ph=!e,e&&no(i??$d())}function Uh(i){let e=Wg??$d();if(Ph){let t=((e-gn.hour)%24+36)%24-12;Ph=Math.abs(t)>.01,no(Ph?gn.hour+t*(1-Math.exp(-i*5)):e);return}(Vg+=i)>2&&(Vg=0,no(e))}function ep(i,e=[]){let t=new Map;return i.traverse(n=>{let s=n.material;s?.isMeshBasicMaterial&&!e.includes(s)&&t.set(s,s.color.clone())}),()=>{let n=gn.dim;for(let[s,r]of t)s.color.setRGB(r.r*n.x,r.g*n.y,r.b*n.z)}}var aS,lS,cS,ha,jd,to,Gg,Fl,gn,bs,Lh,Fh,Ul,$d,Vg,Wg,Ph,fa=yn(()=>{ri();({min:aS,max:lS}=Math),cS=i=>(i=aS(1,lS(0,i)),i*i*(3-2*i)),ha=(i,e,t)=>i+(e-i)*t,jd={night:{glim:[[.022,.026,.118],[.042,.064,.262],[.037,.07,.177],[.054,.103,.26],[.026,.05,.127]],sky:"#0c0f30",fog:"#10153e",ice:[.062,.118,.295],edge:[.17,.17,.36],dim:[.2,.26,.44],sun:[-9,10,-9],n:1,red:0,glass:.69},dawn:{glim:[[.07,.075,.21],[.15,.2,.47],[.46,.33,.42],[.74,.5,.5],[.28,.28,.5]],sky:"#5a5c98",fog:"#5b5a96",ice:[.62,.72,.8],edge:[.18,.19,.38],dim:[.62,.66,.8],sun:[12,7,-8],n:.5,red:.35,glass:.6},morning:{glim:[[.13,.17,.36],[.27,.38,.7],[.84,.68,.6],[1.06,.89,.74],[.4,.42,.6]],sky:"#93aedb",fog:"#8fa6d4",ice:[1.5,2,1.62],edge:[.26,.33,.56],dim:[1,1,1],sun:[11,9.5,-8],n:.08,red:.1,glass:.5},noon:{glim:[[.17,.25,.42],[.36,.5,.78],[.9,.9,.9],[1.05,1.02,.97],[.36,.42,.52]],sky:"#9cc4ea",fog:"#9dbfe4",ice:[2,2.9,1.95],edge:[.3,.42,.64],dim:[1,1,1],sun:[-4,14,-8],n:0,red:0,glass:.45},afternoon:{glim:[[.295,.065,.075],[.73,.205,.165],[1.18,.39,.21],[1.52,.59,.35],[.98,.35,.23]],sky:"#f7805f",fog:"#ed6f55",ice:[3.55,.82,.38],edge:[.54,.2,.2],dim:[1,.8,.66],sun:[-11,8.5,-8],n:.12,red:.65,glass:.6},evening:{glim:[[.1,.085,.27],[.2,.225,.6],[.86,.47,.5],[1.12,.77,.68],[.42,.36,.75]],sky:"#4c4288",fog:"#453d86",ice:[1,1,1],edge:[.17,.17,.36],dim:[1,1,1],sun:[-11,9.5,-9],n:.2,red:.15,glass:.69},dusk:{glim:[[.07,.05,.2],[.125,.13,.43],[.47,.19,.25],[.66,.32,.34],[.22,.19,.44]],sky:"#33284f",fog:"#30295a",ice:[.52,.42,.56],edge:[.17,.16,.35],dim:[.6,.6,.72],sun:[-12,8.5,-8],n:.62,red:.5,glass:.69}},to=[[0,"night"],[5.8,"night"],[7,"dawn"],[8,"morning"],[10,"morning"],[11.5,"noon"],[14,"noon"],[15.2,"afternoon"],[16.3,"afternoon"],[17.3,"evening"],[18.2,"evening"],[19.2,"dusk"],[20.4,"night"],[24,"night"]],Gg=i=>new at(i).toArray();for(let i of Object.values(jd))i.sky=Gg(i.sky),i.fog=Gg(i.fog);Fl=()=>new z,gn={hour:0,n:0,red:0,glass:.69,sky:new at,fog:new at,dim:Fl(),sun:Fl()},bs={value:3.4},Lh={value:Array.from({length:5},Fl)},Fh={value:Fl()},Ul={value:Fl()};$d=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600},Vg=0,Wg=null,Ph=!1;no($d())});var lp={};_o(lp,{BK:()=>Zg,BRUSH:()=>qg,DABS:()=>op,FBT:()=>hs,FIELD:()=>Oh,FULL_QUAD:()=>Ol,LAMP:()=>sp,LAMPS:()=>kh,MAX_LIGHTS:()=>Yg,NOISE:()=>io,OWN:()=>jg,SUNBEAM:()=>zh,add:()=>e0,bakeDabs:()=>vS,bakeNoise:()=>ap,ball:()=>yS,between:()=>Jg,capsule:()=>_S,grassPaint:()=>wS,lamps:()=>rp,mood:()=>ip,paint:()=>$g,reseed:()=>Kg,rnd:()=>np,smooth:()=>AS,wind:()=>Nl,wrap:()=>gS});function ap(i){let e=new un(1024,1024,{type:Fn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ki,wrapS:Ii,wrapT:Ii}),t=new Ht(new wn(2,2),new Kt({depthTest:!1,vertexShader:Ol,fragmentShader:`varying vec2 v;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 j=mod(i+1.,n)+s,k=mod(i,n)+s;return mix(mix(h21(k),h21(vec2(j.x,k.y)),f.x),mix(h21(vec2(k.x,j.y)),h21(j),f.x),f.y);}
void main(){vec2 p=v*32.;gl_FragColor=vec4(.5*pn(p,32.,.5)+.25*pn(p*2.,64.,37.5)+.125*pn(p*4.,128.,71.5)+.0625*pn(p*8.,256.,113.5));}`}));t.frustumCulled=!1;let n=new yi;n.add(t),i.setRenderTarget(e),i.render(n,new Oi),i.setRenderTarget(null),t.geometry.dispose(),t.material.dispose(),hs.value=e.texture}function vS(i){let e=new un(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ki,wrapS:Ii,wrapT:Ii,anisotropy:4}),t=new Kt({depthTest:!1,vertexShader:Ol,fragmentShader:"varying vec2 v;"+io+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new wn(2,2),t);n.frustumCulled=!1;let s=new yi;s.add(n),i.setRenderTarget(e),i.render(s,new Oi),i.setRenderTarget(null),op.value=e.texture}function $g(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1,local:r=!1,soft:o=!1}={}){let a=[i,e,t,n,s,r,o].join();if(tp[a])return tp[a];let l=new vr({color:i,emissive:e});return l.onBeforeCompile=c=>{c.uniforms.lp=rp,c.uniforms.rch=bs,c.uniforms.bk=Zg,c.uniforms.dabs=op,c.uniforms.own=jg,c.uniforms.wt=Nl.time,c.uniforms.fbt=hs,c.uniforms.md=ip,c.uniforms.fq={value:t},c.uniforms.vy={value:n},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vLP=position;vLN=normal;vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;varying vec3 vLP;varying vec3 vLN;uniform mat4 own;uniform float fq,vy;uniform float wt;vec4 DB=vec4(.5);`+io+zh+sp+xS).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},l.customProgramCacheKey=()=>"paint"+s+r+o,tp[a]=l}function e0(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function wS(i,{tip:e=.4,stiff:t=1}={}){let n=new vr({color:i,side:Ln});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{lp:rp,rch:bs,md:ip,wt:Nl.time,press:Nl.press,ring:Nl.ring,tip:{value:e},stiff:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 at,kind;uniform float wt,stiff;uniform vec3 ring;uniform sampler2D press;varying vec3 vG;varying vec3 vLamp;varying float vSun;${io}${zh}${sp}`).replace("#include <beginnormal_vertex>",`
        float ca=cos(at.w),sa=sin(at.w),h=position.y;mat2 tw=mat2(ca,sa,-sa,ca);
        vec3 g=position;g.xz=tw*g.xz*kind.y;
        vec4 PR=texture2D(press,(at.xz-vec2(${Oh.x.toFixed(2)},${Oh.z.toFixed(2)}))/${Oh.size.toFixed(1)}+.5);vec2 pd=PR.xy*2.-1.;float pr=PR.z;
        float gu=sin(at.x*.55+at.z*.32-wt*1.25)+.6*sin(at.x*.31-at.z*.71-wt*.83+1.7);gu=smoothstep(.1,1.5,gu);
        float R=distance(at.xz,ring.xy),rt=wt-ring.z,rg=smoothstep(.55,.0,abs(R-rt*2.6))*exp(-rt*1.7)*step(0.,rt);
        vec2 bend=(vec2(.86,.5)*(.14+.42*gu)+vec2(sin(wt*2.6+kind.z*6.3+at.x),cos(wt*2.1+kind.z*9.))*.05)*stiff*(1.-pr);
        bend+=pd*pr*1.05+(at.xz-ring.xy)/(R+.01)*rg*.75;
        g.y*=kind.x*(1.-.7*pr);g.xz+=bend*h*h*kind.x;g.y-=min(.5,dot(bend,bend)*.35)*h*h*kind.x;
        vec3 GP=at.xyz+g;vec3 fn=normal;fn.xz=tw*fn.xz;
        vec3 objectNormal=normalize(vec3(0.,1.,0.)+fn*.42+vec3(bend.x,0.,bend.y)*.25);
        vG=vec3(h,kind.z,gu*.7+rg);vLamp=lamp(GP);vSun=beam(at.xz);`).replace("#include <begin_vertex>","vec3 transformed=GP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec3 vLamp;varying float vSun;const float wt=0.;uniform float tip;`+io+zh).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <opaque_fragment>",`
        float Lm=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4),J=Lm+(vG.y-.5)*.2;
        float b=.62*smoothstep(.08,.2,J)+.38*smoothstep(.46,.62,J);
        vec3 dc=diffuseColor.rgb*(.62+.5*vG.x)*(.84+.32*vG.y);dc*=mix(vec3(.9,1.,1.08),vec3(1.12,.96,.98),fract(vG.y*7.3));
        vec3 sh=dc*md[5]*.89,li=dc*sunny(smoothstep(.3,.85,b),vSun);
        vec3 oc=mix(sh,li,b)+dc*mix(md[7],md[8],vSun)*b*vG.x*vG.x*(tip+.5*vG.z)+dc*vec3(.10,.09,.2)*vG.x*vG.z;
        oc+=dc*vLamp*(.5+.6*vG.x);outgoingLight=max(oc,vec3(0.));
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"grass",n}var hS,fS,dS,pS,mS,Yg,qg,Nh,Kg,np,Jg,AS,gS,io,ip,zh,Nl,kh,sp,rp,Ol,Zg,op,jg,xS,hs,tp,yS,_S,Oh,zl=yn(()=>{ri();fa();({sin:hS,cos:fS,min:dS,max:pS,atan2:mS}=Math),Yg=9,qg={look:.4,power:.165,period:4,stroke:.1},Nh=7,Kg=i=>{Nh=i},np=()=>(Nh=Nh*16807%2147483647,Nh/2147483647),Jg=(i,e)=>i+(e-i)*np(),AS=(i,e,t)=>(t=dS(1,pS(0,(t-i)/(e-i))),t*t*(3-2*t)),gS=i=>mS(hS(i),fS(i)),io=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,ip={value:Array.from({length:9},()=>new z)},zh=`
uniform vec3 md[9];
float beam(vec2 p){vec2 q=vec2(dot(p,vec2(-.616,.788)),dot(p,vec2(.788,.616)));return smoothstep(.36,.62,vn(vec2(q.x*.62+3.,q.y*.13)+vec2(wt*.012,0.))*.7+vn(vec2(q.x*1.7,q.y*.3+7.))*.3);}
vec3 sunny(float b,float m){return mix(mix(md[0],md[1],b),mix(md[2],md[3],b),m);}`,Nl={time:{value:0},press:{value:null},ring:{value:new z(0,0,-9)}},kh=Yg+2,sp=`uniform vec4 lp[${kh}];uniform float rch;
vec3 lamp(vec3 p){vec3 o=vec3(0.);for(int i=0;i<${kh};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,rp={value:Array.from({length:kh},()=>new Ct(0,-9,0,0))},Ol="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Zg={value:1.3*qg.look},op={value:null},jg={value:new ht},xS=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`,hs={value:null};tp={};yS=new Mt(1,32,22),_S=(i,e)=>new Zs(i,e,8,20);Oh={x:0,z:-.5,size:27,n:128}});function t0(i){let s=[],r=45,o=0,a=0,l=0,c=null,u=!1,f=h=>(i=h,s=[],o=a=0,r=10,h);return{get level(){return i},hold(h=10){s=[],o=0,r=Math.max(r,h)},note(h,d){if(r>0)return r--,null;if(s.push(h),s.length<30&&s.reduce((m,x)=>m+x)<2400)return null;let p=s.sort((m,x)=>m-x).slice(0,Math.ceil(s.length*.8)),v=p.reduce((m,x)=>m+x)/p.length;if(s=[],c?.down){let{from:m,was:x}=c;if(c=null,v>37&&v>x*.92)return l=m,u=!0,f(m)}return v>37?(a=0,c?.up?(l=i+1,c=null,f(l)):u||i>=ES||++o<2?null:(c={down:!0,from:i,was:v},f(i+1))):(o=0,c?.up&&a>=2&&(c=null),a=v<35?a+1:0,i>l&&a>=5&&d?(c={up:!0},f(i-1)):null)}}}var cp,ES,n0=yn(()=>{cp={fine:0,coarse:1},ES=2});function hp(i,e){let t=e?1:1-r0(-i*8);Gn.busy=Hh(_i.yaw-Gn.yaw)+Hh(_i.pitch-Gn.pitch)+Hh(_i.zoom-Gn.zoom)>.004;for(let n of["yaw","pitch","zoom"])Gn[n]=Gn.busy?Gn[n]+(_i[n]-Gn[n])*t:_i[n]}function c0(i,e){let t={x:0,z:0},n="";return Object.assign(function(r,{me:o,x:a,y:l,z:c,yaw:u,pitch:f,high:h,shift:d,dt:p,fresh:v,pan:m=[0,0],free:x=1}){let g=v?1:1-r0(-p*2.4);t.x+=(o.x-t.x)*g,t.z+=(o.z-t.z)*g,o0=[i-f,e-f];let E=Gn.yaw*x,w=Gn.pitch*x,D=Hl(0,1,(bS(E,w*.8)+1.2*Hh(MS(Gn.zoom)))/.55);D=D*D*(3-2*D);let S=33,A=u*(1-.6*D)+E,y=Hl(s0(i,f-.02),e,f+w),T=up(a,t.x+m[0],D),_=up(l,(o.y||0)+.85,D),b=up(c,t.z+m[1]-.4,D),B=h/Gn.zoom,I=[B,d?D:0,r.aspect,d].join();return I!==n&&(n=I,d&&r.setViewOffset(d[0],d[1],d[2]*(1-D),d[3]*(1-D),d[0],d[1]),r.fov=2*TS(B/66)*180/DS,r.updateProjectionMatrix()),r.position.set(T+Qh(A)*kl(y)*S,_+Qh(y)*S,b+kl(A)*kl(y)*S),r.lookAt(T,_,b),r.updateMatrixWorld(),A},{move(s,r){t.x+=s,t.z+=r}})}var s0,SS,Hh,Qh,kl,r0,MS,bS,TS,DS,Hl,up,i0,CS,RS,Gn,_i,o0,a0,l0,u0,fp=yn(()=>{({min:s0,max:SS,abs:Hh,sin:Qh,cos:kl,exp:r0,log:MS,hypot:bS,atan:TS,PI:DS}=Math),Hl=(i,e,t)=>s0(e,SS(i,t)),up=(i,e,t)=>i+(e-i)*t,i0=1.05,CS=2.3,RS=.85,Gn={yaw:0,pitch:0,zoom:1,busy:!1},_i={yaw:0,pitch:0,zoom:1},o0=[-.3,.5],a0=(i,e,t=1)=>{_i.yaw=Hl(-i0,i0,_i.yaw+i),_i.pitch=Hl(...o0,_i.pitch+e),_i.zoom=Hl(RS,CS,_i.zoom*t)},l0=()=>{_i.yaw=_i.pitch=0,_i.zoom=1};u0=([i,e])=>[i*kl(Gn.yaw)+e*Qh(Gn.yaw),e*kl(Gn.yaw)-i*Qh(Gn.yaw)]});var Ql,h0=yn(()=>{ri();Ql=class i extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new at(t.color):new at(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Bi,f=new z,h=new z,d=new z,p=new ht,v=new z(0,0,-1),m=new Ct,x=new z,g=new z,E=new Ct,w=new ht,D=new un(r,o,{samples:c,type:Fn}),S=new Kt({name:l.name!==void 0?l.name:"unspecified",uniforms:Eh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=D.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=w,this.material=S,this.onBeforeRender=function(A,y,T){let _=this.getReflectionCamera(T);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),x.subVectors(h,d),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(h),p.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),g.subVectors(h,v),g.reflect(f).negate(),g.add(h),_.position.copy(x),_.up.set(0,1,0),_.up.applyMatrix4(p),_.up.reflect(f),_.lookAt(g),_.far=T.far,_.updateMatrixWorld(),_.projectionMatrix.copy(T.projectionMatrix),_.projectionMatrix.elements[8]*=-1,_.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(_.projectionMatrix),w.multiply(_.matrixWorldInverse),w.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(_.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let B=_.projectionMatrix;_.isOrthographicCamera?(E.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],E.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],E.z=-T.far,E.w=1):(E.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],E.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],E.z=-1,E.w=(1+B.elements[10])/B.elements[14]),m.multiplyScalar(2/m.dot(E)),B.elements[2]=m.x,B.elements[6]=m.y,_.isOrthographicCamera?(B.elements[10]=m.z-a,B.elements[14]=m.w-1):(B.elements[10]=m.z+1-a,B.elements[14]=m.w),n.visible=!1;let I=A.getRenderTarget(),F=A.xr.enabled,N=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(D),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(y,_),A.xr.enabled=F,A.shadowMap.autoUpdate=N,A.setRenderTarget(I);let O=T.viewport;O!==void 0&&A.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=()=>{super.dispose(),D.dispose(),n.material.dispose()},this.getReflectionCamera=function(A){let y=this._reflectionCameras.get(A);return y===void 0&&(y=A.clone(),this._reflectionCameras.set(A,y)),y}}};Ql.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function ji(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Gl.copy(e),Gl[n]=0,Gl.normalize();let c=.5*o/(o+a),u=1-Gl.angleTo(i)/l;return Math.sign(Gl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Gl,so,dp=yn(()=>{ri();Gl=new z;so=class i extends Jn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new z,m=.5/o;for(let x=0,g=0;x<f.length;x+=3,g+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*r,f[x+1]=u.y*Math.sign(l.y)+c.y*r,f[x+2]=u.z*Math.sign(l.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/p)){case 0:v.set(1,0,0),d[g+0]=ji(v,c,"z","y",r,n),d[g+1]=1-ji(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[g+0]=1-ji(v,c,"z","y",r,n),d[g+1]=1-ji(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[g+0]=1-ji(v,c,"x","z",r,e),d[g+1]=ji(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[g+0]=1-ji(v,c,"x","z",r,e),d[g+1]=1-ji(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[g+0]=1-ji(v,c,"x","y",r,e),d[g+1]=1-ji(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[g+0]=ji(v,c,"x","y",r,e),d[g+1]=1-ji(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function It(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=f0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);let p=f0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function f0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?ii:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new pn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let v=u.getComponent(h,p);a.setComponent(h+f,p,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function A0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),f=0;for(let S of n){let A=S.itemSize;for(let y=0;y<r;y++)for(let T=0;T<A;T++){let _=Math.trunc(S.getComponent(y,T)*l+c)+0;u[y*s+f+T]=_===_?_:.5}f+=A}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(o),g=0;for(let S=0;S<o;S++){let A=t?t.getX(S):S,y=v[A];if(y===4294967295){let T=A*s,_=-2128831035;for(let B=0;B<s;B++)m0[0]=u[T+B],_^=d0[0]^d0[1],_=Math.imul(_,2654435761),_^=_>>>16;_=Math.imul(_,2246822507),_^=_>>>13,_=Math.imul(_,3266489909),_^=_>>>16;let b=_&d;for(;;){let B=p[b];if(B===4294967295){m[g]=A,y=g++,p[b]=A;break}let I=B*s,F=!0;for(let N=0;N<s;N++)if(u[I+N]!==u[T+N]){F=!1;break}if(F){y=v[B];break}b=b+1&d}v[A]=y}x[S]=y}let E=m.subarray(0,g),w=new Map,D=i.clone();for(let S in i.attributes)D.setAttribute(S,p0(i.attributes[S],E,w));for(let S in i.morphAttributes)D.morphAttributes[S]=i.morphAttributes[S].map(A=>p0(A,E,w));return D.setIndex(g>65535?new Ks(x.buffer,1):new qs(x,1)),D}function p0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var m0,d0,da=yn(()=>{ri();m0=new Float64Array(1),d0=new Int32Array(m0.buffer)});var g0,x0,v0,y0=yn(()=>{g0="mAhQIwAAbghQI3EB8QdQI9QCJQdQIxsEFAZQIzoFxgRQIyUGSgNQI9QGrQFQI0AHAABQI2QHU/5QI0AHtvxQI9QGOvtQIyUG7PlQIzoF2/hQIxsED/hQI9QCkvdQI3EBaPdQIwAAkvdQI4/+D/hQIyz92/hQI+X77PlQI8b6OvtQI9v5tvxQIyz5U/5QI8D4AABQI5z4rQFQI8D4SgNQIyz5xgRQI9v5FAZQI8b6JQdQI+X78QdQIyz9bghQI4/+lBE0IQAAPhE0IfMCPRA0IckFng40IWYIbgw0IbEKxAk0IZIMugY0IfcNbgM0IdQOAAA0IR4Pkvw0IdQORvk0IfcNPPY0IZIMkvM0IbEKYvE0IWYIw+80IckFwu40IfMCbO40IQAAwu40IQ39w+80ITf6YvE0IZr3kvM0IU/1PPY0IW7zRvk0IQnykvw0ISzxAAA0IeLwbgM0ISzxugY0IQnyxAk0IW7zbgw0IU/1ng40IZr3PRA0ITf6PhE0IQ39oxXKHwAAORXKH6ED/hPKHx8H/hHKH1cKTQ/KHygNBQzKH3kPSAjKHzEROQTKH0ASAADKH5wSx/vKH0ASuPfKHzER+/PKH3kPs/DKHygNAu7KH1cKAuzKHx8Hx+rKH6EDXerKHwAAx+rKH1/8AuzKH+H4Au7KH6n1s/DKH9jy+/PKH4fwuPfKH8/ux/vKH8DtAADKH2TtOQTKH8DtSAjKH8/uBQzKH4fwTQ/KH9jy/hHKH6n1/hPKH+H4ORXKH1/8UxWYIQAA6hSYIZQDsxOYIQUHuxGYITAKFA+YIfgM2QuYIT8PKQiYIfEQKQSYIfwRAACYIVcS1/uYIfwR1/eYIfEQJ/SYIT8P7PCYIfgMRe6YITAKTeyYIQUHFuuYIZQDreqYIQAAFuuYIWz8TeyYIfv4Re6YIdD17PCYIQjzJ/SYIcHw1/eYIQ/v1/uYIQTuAACYIantKQSYIQTuKQiYIQ/v2QuYIcHwFA+YIQjzuxGYIdD1sxOYIfv46hSYIWz8+xS4JAAAlBS4JIUDYhO4JOgGchG4JAYK1g64JMIMqAu4JAEPBwi4JKsQGAS4JLIRAAC4JAsS6Pu4JLIR+fe4JKsQWPS4JAEPKvG4JMIMju64JAYKnuy4JOgGbOu4JIUDBeu4JAAAbOu4JHv8nuy4JBj5ju64JPr1KvG4JD7zWPS4JP/w+fe4JFXv6Pu4JE7uAAC4JPXtGAS4JE7uBwi4JFXvqAu4JP/w1g64JD7zchG4JPr1YhO4JBj5lBS4JHv82BNoKQAAdxNoKVQDVRJoKYgGgBBoKXsJCA5oKREMBgtoKTEOmAdoKcQP3wNoKb0QAABoKRERIfxoKb0QaPhoKcQP+vRoKTEO+PFoKREMgO9oKXsJq+1oKYgGiexoKVQDKOxoKQAAiexoKaz8q+1oKXj5gO9oKYX2+PFoKe/z+vRoKc/xaPhoKTzwIfxoKUPvAABoKe/u3wNoKUPvmAdoKTzwBgtoKc/xCA5oKe/zgBBoKYX2VRJoKXj5dxNoKaz8OhLgLgAA4BHgLg8D1hDgLv8FJw/gLrUI4wzgLhULIArgLggN+QbgLnsOjgPgLl8PAADgLqwPcvzgLl8PB/ngLnsO4PXgLggNHfPgLhUL2fDgLrUIKu/gLv8FIO7gLg8Dxu3gLgAAIO7gLvH8Ku/gLgH62fDgLkv3HfPgLuv04PXgLvjyB/ngLoXxcvzgLqHwAADgLlTwjgPgLqHw+QbgLoXxIArgLvjy4wzgLuv0Jw/gLkv31hDgLgH64BHgLvH8nBBYNAAASxBYNMkCWQ9YNHcF0A1YNPAHvwtYNBoKOglYNOELWwZYNDMNPgNYNAMOAABYNEkOwvxYNAMOpflYNDMNxvZYNOELQfRYNBoKMPJYNPAHp/BYNHcFte9YNMkCZO9YNAAAte9YNDf9p/BYNIn6MPJYNBD4QfRYNOb1xvZYNB/0pflYNM3ywvxYNP3xAABYNLfxPgNYNP3xWwZYNM3yOglYNB/0vwtYNOb10A1YNBD4WQ9YNIn6SxBYNDf9SA/QOQAA/Q7QOZACHg7QOQgFtQzQOU0HzgrQOUsJfgjQOe4K2QXQOSQM+wLQOeQMAADQOSUNBf3QOeQMJ/rQOSQMgvfQOe4KMvXQOUsJS/PQOU0H4vHQOQgFA/HQOZACuPDQOQAAA/HQOXD94vHQOfj6S/PQObP4MvXQObX2gvfQORL1J/rQOdzzBf3QORzzAADQOdvy+wLQORzz2QXQOdzzfgjQORL1zgrQObX2tQzQObP4Hg7QOfj6/Q7QOXD9Mw5IPwAA7Q1IP2ICHg1IP6wEzgtIP8kGCgpIP6II4wdIPycKbwVIP0gLxQJIP/oLAABIPzYMO/1IP/oLkfpIP0gLHfhIPycK9vVIP6IIMvRIP8kG4vJIP6wEE/JIP2ICzfFIPwAAE/JIP5794vJIP1T7MvRIPzf59vVIP173HfhIP9n1kfpIP7j0O/1IPwb0AABIP8rzxQJIPwb0bwVIP7j04wdIP9n1CgpIP173zgtIPzf5Hg1IP1T77Q1IP579gA34QwAAPg34Q0QCeQz4Q3EEOgv4Q3MGjAn4QzYIgAf4Q6cJKwX4Q7oKogL4Q2MLAAD4Q5wLXv34Q2ML1fr4Q7oKgPj4Q6cJdPb4QzYIxvT4Q3MGh/P4Q3EEwvL4Q0QCgPL4QwAAwvL4Q7z9h/P4Q4/7xvT4Q435dPb4Q8r3gPj4Q1n21fr4Q0b1Xv34Q530AAD4Q2T0ogL4Q530KwX4Q0b1gAf4Q1n2jAn4Q8r3Ogv4Q435eQz4Q4/7Pg34Q7z9IQ3gRwAA4AzgRzQCIQzgR1IE6wrgR0YGSQngR/wHSwfgR2MJBgXgR24KkALgRxMLAADgR0oLcP3gRxML+vrgR24KtfjgR2MJt/bgR/wHFfXgR0YG3/PgR1IEIPPgRzQC3/LgRwAAIPPgR8z93/PgR677FfXgR7r5t/bgRwT4tfjgR532+vrgR5L1cP3gR+30AADgR7b0kALgR+30BgXgR5L1SwfgR532SQngRwT46wrgR7r5IQzgR6774AzgR8z9Lw1kSwAA7gxkSzYCLgxkS1cE9gpkS0wGUglkSwQIUwdkS20JCwVkS3kKkgJkSx4LAABkS1YLbv1kSx4L9fpkS3kKrfhkS20JrvZkSwQICvVkS0wG0vNkS1cEEvNkSzYC0fJkSwAAEvNkS8r90vNkS6n7CvVkS7T5rvZkS/z3rfhkS5P29fpkS4f1bv1kS+L0AABkS6r0kgJkS+L0CwVkS4f1UwdkS5P2UglkS/z39gpkS7T5LgxkS6n77gxkS8r9RA1HTv3/BQ1ITjQCSQxWTlUEGguETlYGiwmETjUIfweETqYJKgWETrkKogKETmILAACETpsLXv2ETmIL1vqETrkKgfiETqYJdfaETjUI5vSETlYGt/NWTlUE+/JITjQCvPJHTv3/+vJJTsj9tfNYTqb74/SFTqf5dfaETsv3gfiETlr21vqETkf1Xv2ETp70AACETmX0ogKETp70KgWETkf1fweETlr2iwmETsv3HQuFTqf5SwxYTqb7Bg1JTsj9iA2WUPP/TA2eUCYCnwzVUEYEfwvEUVkGpgmqUUYIugekUfIJUwWkUQ0LtwKkUbsLAACkUfYLSf2kUbsLrfqkUQ0LRvikUfIJWvaqUUYIgfTEUVkGYfPVUEYEtPKeUCYCePKWUPP/r/KhUML9VvPdUKb7c/TOUZn5V/asUbf3RvikUQ72rfqkUfP0Sf2kUUX0AACkUQr0twKkUUX0UwWkUfP0ugekUQ72qQmsUbf3jQvOUZn5qgzdUKb7UQ2hUML9OPLmUtP9NvLFUqj/XvLMUoUBSgvaVAYHqgnHVHUI0AfEVA4KYQXEVCwLvgLEVNwLAADEVBcMQv3EVNwLn/rEVCwLMPjEVA4KVvbHVHUItvTaVAYHpfINU0AD3fLRU5wEyfJnVVcFiPJ9V6AFTPK4WZkFn/TpVPD4UfbKVIn3MPjEVPL1n/rEVNT0Qv3EVCT0AADEVOnzvgLEVCT0YQXEVNT00AfEVPL1rwnKVIn3YQvpVPD4bPIjVPL6WPJDUyz8ovEZXk8DKfFhXuQB6/B+XlgANQvRVyIHmQnaV3AIyAfkVwQKXAXkVyELuwLkV9ALAADkVwwMRf3kV9ALpPrkVyELOPjkVwQKZ/baV3AIy/TRVyIH/fCDXsT+T/FaXkT9nvGyXfj7ifP3XG76R/OUWuH5svTiV9v4YvbdV4/3OPjkV/z1pPrkV9/0Rf3kVzD0AADkV/TzuwLkVzD0XAXkV9/0yAfkV/z1ngndV4/3TgviV9v4MPLLWz4FEfJZXXoEPvM9U2X6yPJLUuL7YvL+Ucj9+gqyWu4GVQnVWjIInwcEW88JQAUEW+YKrQIEW5ILAAAEW8wLU/0EW5ILwPoEW+YKYfgEW88Jq/bVWjIIBvWyWu4GQfLqUdj/c/LyUesB6/IyUtsDdPMXU2cFlvMsVRwG7fTEWhX5pfbYWs/3YfgEWzH2wPoEWxr1U/0EW270AAAEWzT0rQIEW270QAUEWxr1nwcEWzH2WwnYWs/3EwvEWhX5P/PxV6r5UfNcVcP5zvPFXLQFD/SUXsIEsvNYX2EDawpUXVgGuAiEXZgHKwfAXTkJ8ATAXUAKhALAXeEKAADAXRgLfP3AXeEKEPvAXUAK1fjAXTkJSPeEXZgHlfVUXVgGP/OTX9EBCvOjXygAKfOjX3z+iPN3X+L81vO/XnL7fvVjXbL5RPeHXWr41fjAXcf2EPvAXcD1fP3AXR/1AADAXej0hALAXR/18ATAXcD1KwfAXcf2vAiHXWr4ggpjXbL5i/O7V0sGk/NfWisGxAqCYA0AlQp6YK8BGgpQYE0DdgmlXxAFoQfNX30GJQYYYOgHOwQYYMkIKAIYYFQJAAAYYIMJ2P0YYFQJxfsYYMkI2/kYYOgHX/jNX30GivalXxAF5vVQYE0Da/V6YK8BPPWCYA0AZPV/YGn+2fVZYMj8evawX/76XPjPX4X52/kYYBj4xfsYYDf32P0YYKz2AAAYYH32KAIYYKz2OwQYYDf3JQYYYBj4pAfPX4X5hgmwX/76JwpZYMj8nAp/YGn+nAiIYQMAcwiHYWsB/Qd+YcgCQAdoYRcEFgaoYTwFyASoYScGSwOoYdYGrgGoYUIHAACoYWYHUv6oYUIHtfyoYdYGOPuoYScG6vmoYTwFwPhoYRcEA/h+YcgCjfeHYWsBZPeIYQMAjPeIYZr+APiAYTz9vfhqYez76vmoYcT6OPuoYdn5tfyoYSr5Uv6oYb74AACoYZr4rgGoYb74SwOoYSr5yASoYdn5FgaoYcT6QwdqYez7AAiAYTz9dAiIYZr+qgaYYgAAiQaYYh4BKAaYYjECigWYYi8DtgSYYg0EtAOYYsQEjQKYYksFTQGYYp8FAACYYrsFs/6YYp8Fc/2YYksFTPyYYsQESvuYYg0EdvqYYi8D2PmYYjECd/mYYh4BVvmYYgAAd/mYYuL+2PmYYs/9dvqYYtH8SvuYYvP7TPyYYjz7c/2YYrX6s/6YYmH6AACYYkX6TQGYYmH6jQKYYrX6tAOYYjz7tgSYYvP7igWYYtH8KAaYYs/9iQaYYuL+AADwIwAAAAA4YwAAPvLPVWD68PHvV0f6tPEqWoD6pfE0XAr7mu87XIz8PO/JXL/99e7vXCD/8O7kXI8AOO+6XPMBve9kXDIDTfCvWy8EuPBnWtAEJfHDWA8FpPEOV/kEIPKBVZQEcPJWVMwDffK3U5ACZfJ5UwwBRPJ2U3H/JPKlU+H9//ERVH/8vvHbVHj7SPEmVvX6ufDDV976OvB4WRr74O8OW6j7z+14Wgr9Ze3rWir+Ju0PW2//LO0BW74Afe3MWv4BDO5rWhYDuO7HWe8DYu/HWHIEE/CVV5sEzPBgVm4EefFOVe8D/fF9VB8DQfICVPsBUPLMU6UANvLPU0L/+fEIVO79mvF5VMX8E/EqVej7YfAiVnP7m+9IV1z74u59WJv7Se6dWSz8ROyWWFn90ev1WGv+mesZWZ7/pusMWdgA++vRWAACjuxqWAADTe3UV8IDH+4OVzQE/e4vVlAE3O9TVRUEp/CQVIoDSfH3U7UCr/GVU6EB1vFpU2kAwvFyUyj/c/GvU/n98fAdVPT8QPC3VDH8ae95VcP7gu5RVq37o+0tV+374ez3V3/84OqpVnv9auoAV4b+NeokV6//ReoYV98Am+rbVvwBLutzVvEC8evlVagD0+w5VRQEwu1/VCsEr+7JU+wDg+8nU1wDL/ClUocCofBOUnwB0/AnUlIAwPAyUiH/bPBvUgL+3e/aUg39He9pU1X8Ou4TVOr7SO3LVNX7XOyBVRX8ieslVqX8dOnJVHj9/OgeVYb+xuhEVbL/2Og4VeUAL+n5VAUCxemPVPsCjeoAVLQDeOtYUx8EceymUjUEZu34UfQDQu5bUWED8+7cUIgCa++HUHoBoO9hUE4Aju9tUBv/N++sUPv9oe4XUQX92e2lUUz87+xNUuH79ev/Usv7AeutUwz8JepKVJ/8cehfU3j9+ee0U4b+xOfaU7L/1ufOU+UALeiQUwUCw+glU/sCi+mWUrQDderuUR8Eb+s8UTUEY+yOUPQDP+3xT2ED8O1yT4gCaO4dT3oBne73Tk4AjO4DTxv/Ne5CT/v9n+2tTwX91+w7UEz87OvjUOH78+qVUcv7/ulDUgz8IungUp/8w+drUnj9S+fAUob+FufmUrL/J+faUuUAf+ebUgUCFegwUvsC3eihUbQDx+n6UB8EwepIUDUEteuZT/QDkez9TmEDQu1+TogCuu0pTnoB7+0DTk4A3e0PThv/hu1NTvv98Oy4TgX9KOxHT0z8PuvvT+H7ROqhUMv7UOlPUQz8dOjsUZ/8Fed2UXj9nebMUYb+Z+byUbL/eeblUeUA0OanUQUCZuc8UfsCLuitULQDGekGUB8EEupUTzUEB+ulTvQD4usITmEDlOyKTYgCDO00TXoBQe0OTU4AL+0bTRv/2OxZTfv9QuzETQX9eutTTkz8kOr6TuH7lumtT8v7ouhbUAz8xuf4UJ/8Z+aCUHj97uXYUIb+ueX+ULL/y+XxUOUAIuazUAUCuOZIUPsCgOe5T7QDaugSTx8EZOlgTjUEWeqxTfQDNOsUTWED5euWTIgCXexATHoBk+waTE4AgewnTBv/KuxlTPv9lOvQTAX9zOpfTUz84ekGTuH76Oi4Tsv78+dnTwz8GOcEUJ/8uOWOT3j9QOXkT4b+C+UKULL/HeX9T+UAdOW/TwUCCuZUT/sC0ubFTrQDvOceTh8EtuhsTTUEqum9TPQDhuogTGEDN+uiS4gCr+tMS3oB5OsmS04A0+szSxv/e+txS/v95ercSwX9HeprTEz8M+kSTeH7OejETcv7RedzTgz8aeYQT5/8CuWaTnj9kuTwTob+XeQWT7L/buQJT+UAxeTLTgUCW+VgTvsCI+bRTbQDDucqTR8EB+h3TDUE/OjJS/QD2OksS2EDiequSogCAetYSnoBNusySk4AJOs+Shv/zep9Svv9N+roSgX9b+l3S0z8hegeTOH7i+fQTMv7l+Z/TQz8u+UbTp/8XOSmTXj95OP7TYb+ruMhTrL/wOMVTuUAF+TXTQUCreRsTfsCdeXdTLQDYOY1TB8EWeeDSzUETujVSvQDKek4SmED2um5SYgCUupkSXoBiOo+SU4AdupKSRv/H+qJSfv9ien0SQX9weiCSkz81ucqS+H73ebcS8v76OWKTAz8DeUnTZ/8vuJxS3L9ReLIS4L+D+LuS7H/IeLhS+cAeeKiSwoCEOM2SwMD2uOmSr0Dx+T9SSoEw+VJSUAEuuaZSP4DmOf6R2oDS+h7R44CxOgkR34B+uj+Rk8A6OgKRxn/kOhJR/b9+Oe1R/38LudGSEP8QebvSNb7ReWjScD7TuRTSgL8cePxSpb8ZOBSSF7959+rSHf+r9/TSK//wt/GSO4AHeCFSBoCuOAWSBoDieGBR9kDfOLTRkkEgOMaRmAEfuRkRR0EY+XBRIQDG+Y+RKICl+blQ4kBz+a9Q1EAvebKQxL/YuYLROb9xuV6ROb89uQPRSf8AuS9Rbf7/+J2RqD7AOIsR+P7HOHPR3z8Nt6PRT79s93sRWT+ed0WRqv/jN0IRvkA693ERTQCjt5PRUADad+0RAkEaOD9Q34EeOE7Q5YEguJ9Qk8EcuPSQa8DM+RIQcICtuTrQJwB8OTBQFUA3eTPQAf/feQTQcz92uOIQcD8AOMjQvf7AOLaQoL78OCcQ2r75t9aRLH7994FRVH8od2hREv9Id39RGv+59wlRa3/+twYRfUAWN3VRCkC+N1jRDEDzt7KQ/YDyd8XQ2kE1OBYQoEE2uGdQTsExeL2QJ4DguNuQLUCA+QTQJUBPOTqP1MAKeT3Pwv/y+M6QNf9K+OtQM/8VeJFQQr8WuH4QZf7T+C3Qn/7Sd9yQ8X7Xt4aRGL8st0zRIX9PN2HRI3+CN2sRLT/Gd2fROAAb91iRPsBAt76Q+wCxt5uQ6EDq9/KQgoEoOAbQiAEkOFwQeADZ+LWQFADFONaQHsCiuMGQHMBvuPhP0wArePtPyD/V+MrQAX+xeKTQBT9AOIfQV/8G+HDQfb7JuByQuD7N98dQyD8X963Q7D8TN5YRNP95d2iRLv+t93CRL3/xt24RMUAEd6CRL0Bkt4mRJACPt+rQy8DCOAbQ4sD3uCCQp4DseHsQWYDbeJlQegCBuP4QC0CbeOvQEUBm+OOQEMAjOOZQDv/QOPOQEP+wOIqQXD9E+KlQdH8SuE1QnX8c+DOQmL8od9kQ5r85N7rQxj9+uAaQwAAKgy/XnL7eAx3X+L81wyjX3z+9gyjXygAwQyTX9EBTgxYX2ED8QuUXsIEMgzFXLQFbQxfWisGdQy7V0sGagwsVRwGjAwXU2cFFQ0yUtsDjQ3yUesBvw3qUdj/ng3+Ucj9OA1LUuL7wgw9U2X6rwxcVcP5wQzxV6r5uQyUWuH5dwz3XG76Yg6yXfj7sQ5aXkT9Aw+DXsT+FQ9+XlgA1w5hXuQBXg4ZXk8D7w1ZXXoE0A3LWz4FtA24WZkFeA19V6AFNw1nVVcFIw3RU5wEWw0NU0ADog3MUoUByg3FUqj/yA3mUtP9qA1DUyz8lA0jVPL6wg3PVWD6EA7vV0f6TA4qWoD6Ww40XAr7ZhA7XIz8xBDJXL/9CxHvXCD/EBHkXI8AyBC6XPMBQxBkXDIDsw+vWy8ESA9nWtAE2w7DWA8FXA4OV/kE4A2BVZQEkA1WVMwDgw23U5ACmw15UwwBvA12U3H/3A2lU+H9AQ4RVH/8Qg7bVHj7uA4mVvX6Rw/DV976xg94WRr7IBAOW6j7MRJ4Wgr9mxLrWir+2hIPW2//1BIBW74AgxLMWv4B9BFrWhYDSBHHWe8DnhDHWHIE7Q+VV5sENA9gVm4Ehw5OVe8DAw59VB8Dvw0CVPsBsA3MU6UAyg3PU0L/Bw4IVO79Zg55VMX87Q4qVej7nw8iVnP7ZRBIV1z7HhF9WJv7txGdWSz8vBOWWFn9LxT1WGv+ZxQZWZ7/WhQMWdgABRTRWAACchNqWAADsxLUV8ID4REOVzQEAxEvVlAEJBBTVRUEWQ+QVIoDtw73U7UCUQ6VU6EBKg5pU2kAPg5yUyj/jQ6vU/n9Dw8dVPT8wA+3VDH8lxB5VcP7fhFRVq37XRItV+37HxP3V3/8IBWpVnv9lhUAV4b+yxUkV6//uxUYV98AZRXbVvwB0hRzVvECDxTlVagDLRM5VRQEPhJ/VCsEURHJU+wDfRAnU1wD0Q+lUocCXw9OUnwBLQ8nUlIAQA8yUiH/lA9vUgL+IxDaUg394xBpU1X8xhETVOr7uBLLVNX7pBOBVRX8dxQlVqX8jBbJVHj9BBceVYb+OhdEVbL/KBc4VeUA0Rb5VAUCOxaPVPsCcxUAVLQDiBRYUx8EjxOmUjUEmhL4UfQDvhFbUWEDDRHcUIgClRCHUHoBYBBhUE4AchBtUBv/yRCsUPv9XxEXUQX9JxKlUUz8ERNNUuH7CxT/Usv7/xStUwz82xVKVJ/8jxdfU3j9Bxi0U4b+PBjaU7L/KhjOU+UA0xeQUwUCPRclU/sCdRaWUrQDixXuUR8EkRQ8UTUEnROOUPQDwRLxT2EDEBJyT4gCmBEdT3oBYxH3Tk4AdBEDTxv/yxFCT/v9YRKtTwX9KRM7UEz8FBTjUOH7DRWVUcv7AhZDUgz83hbgUp/8PRhrUnj9tRjAUob+6hjmUrL/2RjaUuUAgRibUgUC6xcwUvsCIxehUbQDORb6UB8EPxVIUDUESxSZT/QDbxP9TmEDvhJ+TogCRhIpTnoBERIDTk4AIxIPThv/ehJNTvv9EBO4TgX92BNHT0z8whTvT+H7vBWhUMv7sBZPUQz8jBfsUZ/86xh2UXj9YxnMUYb+mRnyUbL/hxnlUeUAMBmnUQUCmhg8UfsC0hetULQD5xYGUB8E7hVUTzUE+RSlTvQDHhQITmEDbBOKTYgC9BI0TXoBvxIOTU4A0RIbTRv/KBNZTfv9vhPETQX9hhRTTkz8cBX6TuH7ahatT8v7XhdbUAz8Ohj4UJ/8mRmCUHj9EhrYUIb+Rxr+ULL/NRrxUOUA3hmzUAUCSBlIUPsCgBi5T7QDlhcSTx8EnBZgTjUEpxWxTfQDzBQUTWEDGxSWTIgCoxNATHoBbRMaTE4AfxMnTBv/1hNlTPv9bBTQTAX9NBVfTUz8HxYGTuH7GBe4Tsv7DRhnTwz86BgEUJ/8SBqOT3j9wBrkT4b+9RoKULL/4xr9T+UAjBq/TwUC9hlUT/sCLhnFTrQDRBgeTh8EShdsTTUEVha9TPQDehUgTGEDyRSiS4gCURRMS3oBHBQmS04ALRQzSxv/hRRxS/v9GxXcSwX94xVrTEz8zRYSTeH7xxfETcv7uxhzTgz8lxkQT5/89hqaTnj9bhvwTob+oxsWT7L/khsJT+UAOxvLTgUCpRpgTvsC3RnRTbQD8hgqTR8E+Rd3TDUEBBfJS/QDKBYsS2EDdxWuSogC/xRYSnoByhQySk4A3BQ+Shv/MxV9Svv9yRXoSgX9kRZ3S0z8exceTOH7dRjQTMv7aRl/TQz8RRobTp/8pBumTXj9HBz7TYb+UhwhTrL/QBwVTuUA6RvXTQUCUxtsTfsCixrdTLQDoBk1TB8EpxiDSzUEshfVSvQD1xY4SmEDJha5SYgCrhVkSXoBeBU+SU4AihVKSRv/4RWJSfv9dxb0SQX9PxeCSkz8KhgqS+H7IxncS8v7GBqKTAz88xonTZ/8Qh1xS3L9ux3IS4L+8R3uS7H/3x3hS+cAhx2iSwoC8Bw2SwMDJhymSr0DORv9SSoEPRpJSUAERhmZSP4DaBj6R2oDtRd7R44CPBckR34BBhf+Rk8AGBcKRxn/cBdJR/b9CBi1R/380hhGSEP8vxnvSNb7uxqjScD7shtTSgL8jxzxSpb8nB9SSF79GSCrSHf+USDTSK//PiDGSO4A4x+FSBoCSB8WSBoDdx6BR9kDhB3TRkkEgBwaRmAEghtkRR0EnRrBRIQD5Rk+RKICaRnlQ4kBMRm9Q1EAQxnKQxL/nhkLROb9Ohp6ROb8ChsPRSf8/hu9Rbf7AR12RqD7AB4sR+P75B7PR3z8yiGPRT79TSLsRWT+hyIWRqv/dCIIRvkAFSLERTQCciFPRUADlyC0RAkEmB/9Q34EiB47Q5YEfh19Qk8EjhzSQa8DzRtIQcICShvrQJwBEBvBQFUAIxvPQAf/gxsTQcz9JhyIQcD8AB0jQvf7AB7aQoL7EB+cQ2r7GiBaRLH7CSEFRVH8XyKhREv93yL9RGv+GSMlRa3/BiMYRfUAqCLVRCkCCCJjRDEDMiHKQ/YDNyAXQ2kELB9YQoEEJh6dQTsEOx32QJ4DfhxuQLUC/RsTQJUBxBvqP1MA1xv3Pwv/NRw6QNf91RytQM/8qx1FQQr8ph74QZf7sR+3Qn/7tyByQ8X7oiEaRGL8TiIzRIX9xCKHRI3++CKsRLT/5yKfROAAkSJiRPsB/iH6Q+wCOiFuQ6EDVSDKQgoEYB8bQiAEcB5wQeADmR3WQFAD7BxaQHsCdhwGQHMBQhzhP0wAUxztPyD/qRwrQAX+Ox2TQBT9AB4fQV/85R7DQfb72h9yQuD7ySAdQyD8oSG3Q7D8tCFYRNP9GyKiRLv+SSLCRL3/OiK4RMUA7yGCRL0BbiEmRJACwiCrQy8D+B8bQ4sDIh+CQp4DTx7sQWYDkx1lQegC+hz4QC0CkxyvQEUBZRyOQEMAdByZQDv/wBzOQEP+QB0qQXD97R2lQdH8th41QnX8jR/OQmL8XyBkQ5r8HCHrQxj9Bh8aQwAA",x0="AAAgACEAAAAhAAEAAQAhACIAAQAiAAIAAgAiACMAAgAjAAMAAwAjACQAAwAkAAQABAAkACUABAAlAAUABQAlACYABQAmAAYABgAmACcABgAnAAcABwAnACgABwAoAAgACAAoACkACAApAAkACQApACoACQAqAAoACgAqACsACgArAAsACwArACwACwAsAAwADAAsAC0ADAAtAA0ADQAtAC4ADQAuAA4ADgAuAC8ADgAvAA8ADwAvADAADwAwABAAEAAwADEAEAAxABEAEQAxADIAEQAyABIAEgAyADMAEgAzABMAEwAzADQAEwA0ABQAFAA0ADUAFAA1ABUAFQA1ADYAFQA2ABYAFgA2ADcAFgA3ABcAFwA3ADgAFwA4ABgAGAA4ADkAGAA5ABkAGQA5ADoAGQA6ABoAGgA6ADsAGgA7ABsAGwA7ADwAGwA8ABwAHAA8AD0AHAA9AB0AHQA9AD4AHQA+AB4AHgA+AD8AHgA/AB8AHwA/ACAAHwAgAAAAIABAAEEAIABBACEAIQBBAEIAIQBCACIAIgBCAEMAIgBDACMAIwBDAEQAIwBEACQAJABEAEUAJABFACUAJQBFAEYAJQBGACYAJgBGAEcAJgBHACcAJwBHAEgAJwBIACgAKABIAEkAKABJACkAKQBJAEoAKQBKACoAKgBKAEsAKgBLACsAKwBLAEwAKwBMACwALABMAE0ALABNAC0ALQBNAE4ALQBOAC4ALgBOAE8ALgBPAC8ALwBPAFAALwBQADAAMABQAFEAMABRADEAMQBRAFIAMQBSADIAMgBSAFMAMgBTADMAMwBTAFQAMwBUADQANABUAFUANABVADUANQBVAFYANQBWADYANgBWAFcANgBXADcANwBXAFgANwBYADgAOABYAFkAOABZADkAOQBZAFoAOQBaADoAOgBaAFsAOgBbADsAOwBbAFwAOwBcADwAPABcAF0APABdAD0APQBdAF4APQBeAD4APgBeAF8APgBfAD8APwBfAEAAPwBAACAAQABgAGEAQABhAEEAQQBhAGIAQQBiAEIAQgBiAGMAQgBjAEMAQwBjAGQAQwBkAEQARABkAGUARABlAEUARQBlAGYARQBmAEYARgBmAGcARgBnAEcARwBnAGgARwBoAEgASABoAGkASABpAEkASQBpAGoASQBqAEoASgBqAGsASgBrAEsASwBrAGwASwBsAEwATABsAG0ATABtAE0ATQBtAG4ATQBuAE4ATgBuAG8ATgBvAE8ATwBvAHAATwBwAFAAUABwAHEAUABxAFEAUQBxAHIAUQByAFIAUgByAHMAUgBzAFMAUwBzAHQAUwB0AFQAVAB0AHUAVAB1AFUAVQB1AHYAVQB2AFYAVgB2AHcAVgB3AFcAVwB3AHgAVwB4AFgAWAB4AHkAWAB5AFkAWQB5AHoAWQB6AFoAWgB6AHsAWgB7AFsAWwB7AHwAWwB8AFwAXAB8AH0AXAB9AF0AXQB9AH4AXQB+AF4AXgB+AH8AXgB/AF8AXwB/AGAAXwBgAEAAYACAAIEAYACBAGEAYQCBAIIAYQCCAGIAYgCCAIMAYgCDAGMAYwCDAIQAYwCEAGQAZACEAIUAZACFAGUAZQCFAIYAZQCGAGYAZgCGAIcAZgCHAGcAZwCHAIgAZwCIAGgAaACIAIkAaACJAGkAaQCJAIoAaQCKAGoAagCKAIsAagCLAGsAawCLAIwAawCMAGwAbACMAI0AbACNAG0AbQCNAI4AbQCOAG4AbgCOAI8AbgCPAG8AbwCPAJAAbwCQAHAAcACQAJEAcACRAHEAcQCRAJIAcQCSAHIAcgCSAJMAcgCTAHMAcwCTAJQAcwCUAHQAdACUAJUAdACVAHUAdQCVAJYAdQCWAHYAdgCWAJcAdgCXAHcAdwCXAJgAdwCYAHgAeACYAJkAeACZAHkAeQCZAJoAeQCaAHoAegCaAJsAegCbAHsAewCbAJwAewCcAHwAfACcAJ0AfACdAH0AfQCdAJ4AfQCeAH4AfgCeAJ8AfgCfAH8AfwCfAIAAfwCAAGAAgACgAKEAgAChAIEAgQChAKIAgQCiAIIAggCiAKMAggCjAIMAgwCjAKQAgwCkAIQAhACkAKUAhAClAIUAhQClAKYAhQCmAIYAhgCmAKcAhgCnAIcAhwCnAKgAhwCoAIgAiACoAKkAiACpAIkAiQCpAKoAiQCqAIoAigCqAKsAigCrAIsAiwCrAKwAiwCsAIwAjACsAK0AjACtAI0AjQCtAK4AjQCuAI4AjgCuAK8AjgCvAI8AjwCvALAAjwCwAJAAkACwALEAkACxAJEAkQCxALIAkQCyAJIAkgCyALMAkgCzAJMAkwCzALQAkwC0AJQAlAC0ALUAlAC1AJUAlQC1ALYAlQC2AJYAlgC2ALcAlgC3AJcAlwC3ALgAlwC4AJgAmAC4ALkAmAC5AJkAmQC5ALoAmQC6AJoAmgC6ALsAmgC7AJsAmwC7ALwAmwC8AJwAnAC8AL0AnAC9AJ0AnQC9AL4AnQC+AJ4AngC+AL8AngC/AJ8AnwC/AKAAnwCgAIAAoADAAMEAoADBAKEAoQDBAMIAoQDCAKIAogDCAMMAogDDAKMAowDDAMQAowDEAKQApADEAMUApADFAKUApQDFAMYApQDGAKYApgDGAMcApgDHAKcApwDHAMgApwDIAKgAqADIAMkAqADJAKkAqQDJAMoAqQDKAKoAqgDKAMsAqgDLAKsAqwDLAMwAqwDMAKwArADMAM0ArADNAK0ArQDNAM4ArQDOAK4ArgDOAM8ArgDPAK8ArwDPANAArwDQALAAsADQANEAsADRALEAsQDRANIAsQDSALIAsgDSANMAsgDTALMAswDTANQAswDUALQAtADUANUAtADVALUAtQDVANYAtQDWALYAtgDWANcAtgDXALcAtwDXANgAtwDYALgAuADYANkAuADZALkAuQDZANoAuQDaALoAugDaANsAugDbALsAuwDbANwAuwDcALwAvADcAN0AvADdAL0AvQDdAN4AvQDeAL4AvgDeAN8AvgDfAL8AvwDfAMAAvwDAAKAAwADgAOEAwADhAMEAwQDhAOIAwQDiAMIAwgDiAOMAwgDjAMMAwwDjAOQAwwDkAMQAxADkAOUAxADlAMUAxQDlAOYAxQDmAMYAxgDmAOcAxgDnAMcAxwDnAOgAxwDoAMgAyADoAOkAyADpAMkAyQDpAOoAyQDqAMoAygDqAOsAygDrAMsAywDrAOwAywDsAMwAzADsAO0AzADtAM0AzQDtAO4AzQDuAM4AzgDuAO8AzgDvAM8AzwDvAPAAzwDwANAA0ADwAPEA0ADxANEA0QDxAPIA0QDyANIA0gDyAPMA0gDzANMA0wDzAPQA0wD0ANQA1AD0APUA1AD1ANUA1QD1APYA1QD2ANYA1gD2APcA1gD3ANcA1wD3APgA1wD4ANgA2AD4APkA2AD5ANkA2QD5APoA2QD6ANoA2gD6APsA2gD7ANsA2wD7APwA2wD8ANwA3AD8AP0A3AD9AN0A3QD9AP4A3QD+AN4A3gD+AP8A3gD/AN8A3wD/AOAA3wDgAMAA4AAAAQEB4AABAeEA4QABAQIB4QACAeIA4gACAQMB4gADAeMA4wADAQQB4wAEAeQA5AAEAQUB5AAFAeUA5QAFAQYB5QAGAeYA5gAGAQcB5gAHAecA5wAHAQgB5wAIAegA6AAIAQkB6AAJAekA6QAJAQoB6QAKAeoA6gAKAQsB6gALAesA6wALAQwB6wAMAewA7AAMAQ0B7AANAe0A7QANAQ4B7QAOAe4A7gAOAQ8B7gAPAe8A7wAPARAB7wAQAfAA8AAQAREB8AARAfEA8QARARIB8QASAfIA8gASARMB8gATAfMA8wATARQB8wAUAfQA9AAUARUB9AAVAfUA9QAVARYB9QAWAfYA9gAWARcB9gAXAfcA9wAXARgB9wAYAfgA+AAYARkB+AAZAfkA+QAZARoB+QAaAfoA+gAaARsB+gAbAfsA+wAbARwB+wAcAfwA/AAcAR0B/AAdAf0A/QAdAR4B/QAeAf4A/gAeAR8B/gAfAf8A/wAfAQAB/wAAAeAAAAEgASEBAAEhAQEBAQEhASIBAQEiAQIBAgEiASMBAgEjAQMBAwEjASQBAwEkAQQBBAEkASUBBAElAQUBBQElASYBBQEmAQYBBgEmAScBBgEnAQcBBwEnASgBBwEoAQgBCAEoASkBCAEpAQkBCQEpASoBCQEqAQoBCgEqASsBCgErAQsBCwErASwBCwEsAQwBDAEsAS0BDAEtAQ0BDQEtAS4BDQEuAQ4BDgEuAS8BDgEvAQ8BDwEvATABDwEwARABEAEwATEBEAExAREBEQExATIBEQEyARIBEgEyATMBEgEzARMBEwEzATQBEwE0ARQBFAE0ATUBFAE1ARUBFQE1ATYBFQE2ARYBFgE2ATcBFgE3ARcBFwE3ATgBFwE4ARgBGAE4ATkBGAE5ARkBGQE5AToBGQE6ARoBGgE6ATsBGgE7ARsBGwE7ATwBGwE8ARwBHAE8AT0BHAE9AR0BHQE9AT4BHQE+AR4BHgE+AT8BHgE/AR8BHwE/ASABHwEgAQABIAFAAUEBIAFBASEBIQFBAUIBIQFCASIBIgFCAUMBIgFDASMBIwFDAUQBIwFEASQBJAFEAUUBJAFFASUBJQFFAUYBJQFGASYBJgFGAUcBJgFHAScBJwFHAUgBJwFIASgBKAFIAUkBKAFJASkBKQFJAUoBKQFKASoBKgFKAUsBKgFLASsBKwFLAUwBKwFMASwBLAFMAU0BLAFNAS0BLQFNAU4BLQFOAS4BLgFOAU8BLgFPAS8BLwFPAVABLwFQATABMAFQAVEBMAFRATEBMQFRAVIBMQFSATIBMgFSAVMBMgFTATMBMwFTAVQBMwFUATQBNAFUAVUBNAFVATUBNQFVAVYBNQFWATYBNgFWAVcBNgFXATcBNwFXAVgBNwFYATgBOAFYAVkBOAFZATkBOQFZAVoBOQFaAToBOgFaAVsBOgFbATsBOwFbAVwBOwFcATwBPAFcAV0BPAFdAT0BPQFdAV4BPQFeAT4BPgFeAV8BPgFfAT8BPwFfAUABPwFAASABQAFgAWEBQAFhAUEBQQFhAWIBQQFiAUIBQgFiAWMBQgFjAUMBQwFjAWQBQwFkAUQBRAFkAWUBRAFlAUUBRQFlAWYBRQFmAUYBRgFmAWcBRgFnAUcBRwFnAWgBRwFoAUgBSAFoAWkBSAFpAUkBSQFpAWoBSQFqAUoBSgFqAWsBSgFrAUsBSwFrAWwBSwFsAUwBTAFsAW0BTAFtAU0BTQFtAW4BTQFuAU4BTgFuAW8BTgFvAU8BTwFvAXABTwFwAVABUAFwAXEBUAFxAVEBUQFxAXIBUQFyAVIBUgFyAXMBUgFzAVMBUwFzAXQBUwF0AVQBVAF0AXUBVAF1AVUBVQF1AXYBVQF2AVYBVgF2AXcBVgF3AVcBVwF3AXgBVwF4AVgBWAF4AXkBWAF5AVkBWQF5AXoBWQF6AVoBWgF6AXsBWgF7AVsBWwF7AXwBWwF8AVwBXAF8AX0BXAF9AV0BXQF9AX4BXQF+AV4BXgF+AX8BXgF/AV8BXwF/AWABXwFgAUABYAGAAYEBYAGBAWEBYQGBAYIBYQGCAWIBYgGCAYMBYgGDAWMBYwGDAYQBYwGEAWQBZAGEAYUBZAGFAWUBZQGFAYYBZQGGAWYBZgGGAYcBZgGHAWcBZwGHAYgBZwGIAWgBaAGIAYkBaAGJAWkBaQGJAYoBaQGKAWoBagGKAYsBagGLAWsBawGLAYwBawGMAWwBbAGMAY0BbAGNAW0BbQGNAY4BbQGOAW4BbgGOAY8BbgGPAW8BbwGPAZABbwGQAXABcAGQAZEBcAGRAXEBcQGRAZIBcQGSAXIBcgGSAZMBcgGTAXMBcwGTAZQBcwGUAXQBdAGUAZUBdAGVAXUBdQGVAZYBdQGWAXYBdgGWAZcBdgGXAXcBdwGXAZgBdwGYAXgBeAGYAZkBeAGZAXkBeQGZAZoBeQGaAXoBegGaAZsBegGbAXsBewGbAZwBewGcAXwBfAGcAZ0BfAGdAX0BfQGdAZ4BfQGeAX4BfgGeAZ8BfgGfAX8BfwGfAYABfwGAAWABgAGgAaEBgAGhAYEBgQGhAaIBgQGiAYIBggGiAaMBggGjAYMBgwGjAaQBgwGkAYQBhAGkAaUBhAGlAYUBhQGlAaYBhQGmAYYBhgGmAacBhgGnAYcBhwGnAagBhwGoAYgBiAGoAakBiAGpAYkBiQGpAaoBiQGqAYoBigGqAasBigGrAYsBiwGrAawBiwGsAYwBjAGsAa0BjAGtAY0BjQGtAa4BjQGuAY4BjgGuAa8BjgGvAY8BjwGvAbABjwGwAZABkAGwAbEBkAGxAZEBkQGxAbIBkQGyAZIBkgGyAbMBkgGzAZMBkwGzAbQBkwG0AZQBlAG0AbUBlAG1AZUBlQG1AbYBlQG2AZYBlgG2AbcBlgG3AZcBlwG3AbgBlwG4AZgBmAG4AbkBmAG5AZkBmQG5AboBmQG6AZoBmgG6AbsBmgG7AZsBmwG7AbwBmwG8AZwBnAG8Ab0BnAG9AZ0BnQG9Ab4BnQG+AZ4BngG+Ab8BngG/AZ8BnwG/AaABnwGgAYABoAHAAcEBoAHBAaEBoQHBAcIBoQHCAaIBogHCAcMBogHDAaMBowHDAcQBowHEAaQBpAHEAcUBpAHFAaUBpQHFAcYBpQHGAaYBpgHGAccBpgHHAacBpwHHAcgBpwHIAagBqAHIAckBqAHJAakBqQHJAcoBqQHKAaoBqgHKAcsBqgHLAasBqwHLAcwBqwHMAawBrAHMAc0BrAHNAa0BrQHNAc4BrQHOAa4BrgHOAc8BrgHPAa8BrwHPAdABrwHQAbABsAHQAdEBsAHRAbEBsQHRAdIBsQHSAbIBsgHSAdMBsgHTAbMBswHTAdQBswHUAbQBtAHUAdUBtAHVAbUBtQHVAdYBtQHWAbYBtgHWAdcBtgHXAbcBtwHXAdgBtwHYAbgBuAHYAdkBuAHZAbkBuQHZAdoBuQHaAboBugHaAdsBugHbAbsBuwHbAdwBuwHcAbwBvAHcAd0BvAHdAb0BvQHdAd4BvQHeAb4BvgHeAd8BvgHfAb8BvwHfAcABvwHAAaABwwHjAeQBwwHkAcQBxAHkAeUBxAHlAcUBxQHlAeYBxQHmAcYBxgHmAecBxgHnAccBxwHnAegBxwHoAcgByAHoAekByAHpAckByQHpAeoByQHqAcoBygHqAesBygHrAcsBywHrAewBywHsAcwBzAHsAe0BzAHtAc0B0wHzAfQB0wH0AdQB1AH0AfUB1AH1AdUB1QH1AfYB1QH2AdYB1gH2AfcB1gH3AdcB1wH3AfgB1wH4AdgB2AH4AfkB2AH5AdkB2QH5AfoB2QH6AdoB2gH6AfsB2gH7AdsB2wH7AfwB2wH8AdwB3AH8Af0B3AH9Ad0B4wEDAgQC4wEEAuQB5AEEAgUC5AEFAuUB5QEFAgYC5QEGAuYB5gEGAgcC5gEHAucB5wEHAggC5wEIAugB6AEIAgkC6AEJAukB6QEJAgoC6QEKAuoB6gEKAgsC6gELAusB6wELAgwC6wEMAuwB7AEMAg0C7AENAu0B8wETAhQC8wEUAvQB9AEUAhUC9AEVAvUB9QEVAhYC9QEWAvYB9gEWAhcC9gEXAvcB9wEXAhgC9wEYAvgB+AEYAhkC+AEZAvkB+QEZAhoC+QEaAvoB+gEaAhsC+gEbAvsB+wEbAhwC+wEcAvwB/AEcAh0C/AEdAv0BAwIjAiQCAwIkAgQCBAIkAiUCBAIlAgUCBQIlAiYCBQImAgYCBgImAicCBgInAgcCBwInAigCBwIoAggCCAIoAikCCAIpAgkCCQIpAioCCQIqAgoCCgIqAisCCgIrAgsCCwIrAiwCCwIsAgwCDAIsAi0CDAItAg0CEwIzAjQCEwI0AhQCFAI0AjUCFAI1AhUCFQI1AjYCFQI2AhYCFgI2AjcCFgI3AhcCFwI3AjgCFwI4AhgCGAI4AjkCGAI5AhkCGQI5AjoCGQI6AhoCGgI6AjsCGgI7AhsCGwI7AjwCGwI8AhwCHAI8Aj0CHAI9Ah0CIwJDAkQCIwJEAiQCJAJEAkUCJAJFAiUCJQJFAkYCJQJGAiYCJgJGAkcCJgJHAicCJwJHAkgCJwJIAigCKAJIAkkCKAJJAikCKQJJAkoCKQJKAioCKgJKAksCKgJLAisCKwJLAkwCKwJMAiwCLAJMAk0CLAJNAi0CMwJTAlQCMwJUAjQCNAJUAlUCNAJVAjUCNQJVAlYCNQJWAjYCNgJWAlcCNgJXAjcCNwJXAlgCNwJYAjgCOAJYAlkCOAJZAjkCOQJZAloCOQJaAjoCOgJaAlsCOgJbAjsCOwJbAlwCOwJcAjwCPAJcAl0CPAJdAj0CQwJjAmQCQwJkAkQCRAJkAmUCRAJlAkUCRQJlAmYCRQJmAkYCRgJmAmcCRgJnAkcCRwJnAmgCRwJoAkgCSAJoAmkCSAJpAkkCSQJpAmoCSQJqAkoCSgJqAmsCSgJrAksCSwJrAmwCSwJsAkwCTAJsAm0CTAJtAk0CUwJzAnQCUwJ0AlQCVAJ0AnUCVAJ1AlUCVQJ1AnYCVQJ2AlYCVgJ2AncCVgJ3AlcCVwJ3AngCVwJ4AlgCWAJ4AnkCWAJ5AlkCWQJ5AnoCWQJ6AloCWgJ6AnsCWgJ7AlsCWwJ7AnwCWwJ8AlwCXAJ8An0CXAJ9Al0CYAKAAoECYAKBAmECYQKBAoICYQKCAmICYgKCAoMCYgKDAmMCYwKDAoQCYwKEAmQCZAKEAoUCZAKFAmUCZQKFAoYCZQKGAmYCZgKGAocCZgKHAmcCZwKHAogCZwKIAmgCaAKIAokCaAKJAmkCaQKJAooCaQKKAmoCagKKAosCagKLAmsCawKLAowCawKMAmwCbAKMAo0CbAKNAm0CbQKNAo4CbQKOAm4CbgKOAo8CbgKPAm8CbwKPApACbwKQAnACcAKQApECcAKRAnECcQKRApICcQKSAnICcgKSApMCcgKTAnMCcwKTApQCcwKUAnQCdAKUApUCdAKVAnUCdQKVApYCdQKWAnYCdgKWApcCdgKXAncCdwKXApgCdwKYAngCeAKYApkCeAKZAnkCeQKZApoCeQKaAnoCegKaApsCegKbAnsCewKbApwCewKcAnwCfAKcAp0CfAKdAn0CfQKdAp4CfQKeAn4CfgKeAp8CfgKfAn8CfwKfAoACfwKAAmACgAKgAqECgAKhAoECgQKhAqICgQKiAoICggKiAqMCggKjAoMCgwKjAqQCgwKkAoQChAKkAqUChAKlAoUChQKlAqYChQKmAoYChgKmAqcChgKnAocChwKnAqgChwKoAogCiAKoAqkCiAKpAokCiQKpAqoCiQKqAooCigKqAqsCigKrAosCiwKrAqwCiwKsAowCjAKsAq0CjAKtAo0CjQKtAq4CjQKuAo4CjgKuAq8CjgKvAo8CjwKvArACjwKwApACkAKwArECkAKxApECkQKxArICkQKyApICkgKyArMCkgKzApMCkwKzArQCkwK0ApQClAK0ArUClAK1ApUClQK1ArYClQK2ApYClgK2ArcClgK3ApcClwK3ArgClwK4ApgCmAK4ArkCmAK5ApkCmQK5AroCmQK6ApoCmgK6ArsCmgK7ApsCmwK7ArwCmwK8ApwCnAK8Ar0CnAK9Ap0CnQK9Ar4CnQK+Ap4CngK+Ar8CngK/Ap8CnwK/AqACnwKgAoACAAABAMACAQACAMACAgADAMACAwAEAMACBAAFAMACBQAGAMACBgAHAMACBwAIAMACCAAJAMACCQAKAMACCgALAMACCwAMAMACDAANAMACDQAOAMACDgAPAMACDwAQAMACEAARAMACEQASAMACEgATAMACEwAUAMACFAAVAMACFQAWAMACFgAXAMACFwAYAMACGAAZAMACGQAaAMACGgAbAMACGwAcAMACHAAdAMACHQAeAMACHgAfAMACHwAAAMACoALBAqECoQLBAqICogLBAqMCowLBAqQCpALBAqUCpQLBAqYCpgLBAqcCpwLBAqgCqALBAqkCqQLBAqoCqgLBAqsCqwLBAqwCrALBAq0CrQLBAq4CrgLBAq8CrwLBArACsALBArECsQLBArICsgLBArMCswLBArQCtALBArUCtQLBArYCtgLBArcCtwLBArgCuALBArkCuQLBAroCugLBArsCuwLBArwCvALBAr0CvQLBAr4CvgLBAr8CvwLBAqACcwJSAlECcwJRAnICcgJRAlACcgJQAnECcQJQAk8CcQJPAnACcAJPAk4CcAJOAm8CbwJOAkICbwJCAm4CbgJCAkECbgJBAm0CbQJBAkACbQJAAk0CTQJAAl8CTQJfAi0CLQJfAl4CLQJeAg0CDQJeAjICDQIyAu0B7QEyAjEC7QExAs0BzQExAjACzQEwAs4BzgEwAi8CzgEvAs8BzwEvAi4CzwEuAtAB0AEuAiIC0AEiAtEB0QEiAiEC0QEhAtIB0gEhAiAC0gEgAtMB0wEgAj8C0wE/AvMB8wE/Aj4C8wE+AhMCEwI+AhICEwISAjMCMwISAhECMwIRAlMCUwIRAlICUwJSAnMCUgIQAg8CUgIPAlECUQIPAg4CUQIOAlACUAIOAgICUAICAk8CTwICAgECTwIBAk4CTgIBAgACTgIAAkICQgIAAh8CQgIfAkECQQIfAh4CQQIeAkACQAIeAvIBQALyAV8CXwLyAfEBXwLxAV4CXgLxAfABXgLwATICMgLwAe8BMgLvATECMQLvAe4BMQLuATACMALuAeIBMALiAS8CLwLiAeEBLwLhAS4CLgLhAeABLgLgASICIgLgAf8BIgL/ASECIQL/Af4BIQL+ASACIAL+AcICIALCAj8CPwLCAsMCPwLDAj4CPgLDAsQCPgLEAhICEgLEAsUCEgLFAhECEQLFAhACEQIQAlICEALGAscCEALHAg8CDwLHAsgCDwLIAg4CDgLIAskCDgLJAgICAgLJAsoCAgLKAgECAQLKAssCAQLLAgACAALLAswCAALMAh8CHwLMAs0CHwLNAh4CHgLNAs4CHgLOAvIB8gHOAs8C8gHPAvEB8QHPAtAC8QHQAvAB8AHQAtEC8AHRAu8B7wHRAtIC7wHSAu4B7gHSAtMC7gHTAuIB4gHTAtQC4gHUAuEB4QHUAtUC4QHVAuAB4AHVAtYC4AHWAv8B/wHWAtcC/wHXAv4B/gHXAtgC/gHYAsICwgLYAtkCwgLZAsMCwwLZAtoCwwLaAsQCxALaAtsCxALbAsUCxQLbAsYCxQLGAhACxgLcAt0CxgLdAscCxwLdAt4CxwLeAsgCyALeAt8CyALfAskCyQLfAuACyQLgAsoCygLgAuECygLhAssCywLhAuICywLiAswCzALiAuMCzALjAs0CzQLjAuQCzQLkAs4CzgLkAuUCzgLlAs8CzwLlAuYCzwLmAtAC0ALmAucC0ALnAtEC0QLnAugC0QLoAtIC0gLoAukC0gLpAtMC0wLpAuoC0wLqAtQC1ALqAusC1ALrAtUC1QLrAuwC1QLsAtYC1gLsAu0C1gLtAtcC1wLtAu4C1wLuAtgC2ALuAu8C2ALvAtkC2QLvAvAC2QLwAtoC2gLwAvEC2gLxAtsC2wLxAtwC2wLcAsYC3ALyAvMC3ALzAt0C3QLzAvQC3QL0At4C3gL0AvUC3gL1At8C3wL1AvYC3wL2AuAC4AL2AvcC4AL3AuEC4QL3AvgC4QL4AuIC4gL4AvkC4gL5AuMC4wL5AvoC4wL6AuQC5AL6AvsC5AL7AuUC5QL7AvwC5QL8AuYC5gL8Av0C5gL9AucC5wL9Av4C5wL+AugC6AL+Av8C6AL/AukC6QL/AgAD6QIAA+oC6gIAAwED6gIBA+sC6wIBAwID6wICA+wC7AICAwMD7AIDA+0C7QIDAwQD7QIEA+4C7gIEAwUD7gIFA+8C7wIFAwYD7wIGA/AC8AIGAwcD8AIHA/EC8QIHA/IC8QLyAtwC8gIIAwkD8gIJA/MC8wIJAwoD8wIKA/QC9AIKAwsD9AILA/UC9QILAwwD9QIMA/YC9gIMAw0D9gINA/cC9wINAw4D9wIOA/gC+AIOAw8D+AIPA/kC+QIPAxAD+QIQA/oC+gIQAxED+gIRA/sC+wIRAxID+wISA/wC/AISAxMD/AITA/0C/QITAxQD/QIUA/4C/gIUAxUD/gIVA/8C/wIVAxYD/wIWAwADAAMWAxcDAAMXAwEDAQMXAxgDAQMYAwIDAgMYAxkDAgMZAwMDAwMZAxoDAwMaAwQDBAMaAxsDBAMbAwUDBQMbAxwDBQMcAwYDBgMcAx0DBgMdAwcDBwMdAwgDBwMIA/ICCAMeAx8DCAMfAwkDCQMfAyADCQMgAwoDCgMgAyEDCgMhAwsDCwMhAyIDCwMiAwwDDAMiAyMDDAMjAw0DDQMjAyQDDQMkAw4DDgMkAyUDDgMlAw8DDwMlAyYDDwMmAxADEAMmAycDEAMnAxEDEQMnAygDEQMoAxIDEgMoAykDEgMpAxMDEwMpAyoDEwMqAxQDFAMqAysDFAMrAxUDFQMrAywDFQMsAxYDFgMsAy0DFgMtAxcDFwMtAy4DFwMuAxgDGAMuAy8DGAMvAxkDGQMvAzADGQMwAxoDGgMwAzEDGgMxAxsDGwMxAzIDGwMyAxwDHAMyAzMDHAMzAx0DHQMzAx4DHQMeAwgDHgM0AzUDHgM1Ax8DHwM1AzYDHwM2AyADIAM2AzcDIAM3AyEDIQM3AzgDIQM4AyIDIgM4AzkDIgM5AyMDIwM5AzoDIwM6AyQDJAM6AzsDJAM7AyUDJQM7AzwDJQM8AyYDJgM8Az0DJgM9AycDJwM9Az4DJwM+AygDKAM+Az8DKAM/AykDKQM/A0ADKQNAAyoDKgNAA0EDKgNBAysDKwNBA0IDKwNCAywDLANCA0MDLANDAy0DLQNDA0QDLQNEAy4DLgNEA0UDLgNFAy8DLwNFA0YDLwNGAzADMANGA0cDMANHAzEDMQNHA0gDMQNIAzIDMgNIA0kDMgNJAzMDMwNJAzQDMwM0Ax4DNANKA0sDNANLAzUDNQNLA0wDNQNMAzYDNgNMA00DNgNNAzcDNwNNA04DNwNOAzgDOANOA08DOANPAzkDOQNPA1ADOQNQAzoDOgNQA1EDOgNRAzsDOwNRA1IDOwNSAzwDPANSA1MDPANTAz0DPQNTA1QDPQNUAz4DPgNUA1UDPgNVAz8DPwNVA1YDPwNWA0ADQANWA1cDQANXA0EDQQNXA1gDQQNYA0IDQgNYA1kDQgNZA0MDQwNZA1oDQwNaA0QDRANaA1sDRANbA0UDRQNbA1wDRQNcA0YDRgNcA10DRgNdA0cDRwNdA14DRwNeA0gDSANeA18DSANfA0kDSQNfA0oDSQNKAzQDSgNgA2EDSgNhA0sDSwNhA2IDSwNiA0wDTANiA2MDTANjA00DTQNjA2QDTQNkA04DTgNkA2UDTgNlA08DTwNlA2YDTwNmA1ADUANmA2cDUANnA1EDUQNnA2gDUQNoA1IDUgNoA2kDUgNpA1MDUwNpA2oDUwNqA1QDVANqA2sDVANrA1UDVQNrA2wDVQNsA1YDVgNsA20DVgNtA1cDVwNtA24DVwNuA1gDWANuA28DWANvA1kDWQNvA3ADWQNwA1oDWgNwA3EDWgNxA1sDWwNxA3IDWwNyA1wDXANyA3MDXANzA10DXQNzA3QDXQN0A14DXgN0A3UDXgN1A18DXwN1A2ADXwNgA0oDYAN2A3cDYAN3A2EDYQN3A3gDYQN4A2IDYgN4A3kDYgN5A2MDYwN5A3oDYwN6A2QDZAN6A3sDZAN7A2UDZQN7A3wDZQN8A2YDZgN8A30DZgN9A2cDZwN9A34DZwN+A2gDaAN+A38DaAN/A2kDaQN/A4ADaQOAA2oDagOAA4EDagOBA2sDawOBA4IDawOCA2wDbAOCA4MDbAODA20DbQODA4QDbQOEA24DbgOEA4UDbgOFA28DbwOFA4YDbwOGA3ADcAOGA4cDcAOHA3EDcQOHA4gDcQOIA3IDcgOIA4kDcgOJA3MDcwOJA4oDcwOKA3QDdAOKA4sDdAOLA3UDdQOLA3YDdQN2A2ADdgOMA40DdgONA3cDdwONA44DdwOOA3gDeAOOA48DeAOPA3kDeQOPA5ADeQOQA3oDegOQA5EDegORA3sDewORA5IDewOSA3wDfAOSA5MDfAOTA30DfQOTA5QDfQOUA34DfgOUA5UDfgOVA38DfwOVA5YDfwOWA4ADgAOWA5cDgAOXA4EDgQOXA5gDgQOYA4IDggOYA5kDggOZA4MDgwOZA5oDgwOaA4QDhAOaA5sDhAObA4UDhQObA5wDhQOcA4YDhgOcA50DhgOdA4cDhwOdA54DhwOeA4gDiAOeA58DiAOfA4kDiQOfA6ADiQOgA4oDigOgA6EDigOhA4sDiwOhA4wDiwOMA3YDjAOiA6MDjAOjA40DjQOjA6QDjQOkA44DjgOkA6UDjgOlA48DjwOlA6YDjwOmA5ADkAOmA6cDkAOnA5EDkQOnA6gDkQOoA5IDkgOoA6kDkgOpA5MDkwOpA6oDkwOqA5QDlAOqA6sDlAOrA5UDlQOrA6wDlQOsA5YDlgOsA60DlgOtA5cDlwOtA64DlwOuA5gDmAOuA68DmAOvA5kDmQOvA7ADmQOwA5oDmgOwA7EDmgOxA5sDmwOxA7IDmwOyA5wDnAOyA7MDnAOzA50DnQOzA7QDnQO0A54DngO0A7UDngO1A58DnwO1A7YDnwO2A6ADoAO2A7cDoAO3A6EDoQO3A6IDoQOiA4wDogO4A7kDogO5A6MDowO5A7oDowO6A6QDpAO6A7sDpAO7A6UDpQO7A7wDpQO8A6YDpgO8A70DpgO9A6cDpwO9A74DpwO+A6gDqAO+A78DqAO/A6kDqQO/A8ADqQPAA6oDqgPAA8EDqgPBA6sDqwPBA8IDqwPCA6wDrAPCA8MDrAPDA60DrQPDA8QDrQPEA64DrgPEA8UDrgPFA68DrwPFA8YDrwPGA7ADsAPGA8cDsAPHA7EDsQPHA8gDsQPIA7IDsgPIA8kDsgPJA7MDswPJA8oDswPKA7QDtAPKA8sDtAPLA7UDtQPLA8wDtQPMA7YDtgPMA80DtgPNA7cDtwPNA7gDtwO4A6IDuAPOA88DuAPPA7kDuQPPA9ADuQPQA7oDugPQA9EDugPRA7sDuwPRA9IDuwPSA7wDvAPSA9MDvAPTA70DvQPTA9QDvQPUA74DvgPUA9UDvgPVA78DvwPVA9YDvwPWA8ADwAPWA9cDwAPXA8EDwQPXA9gDwQPYA8IDwgPYA9kDwgPZA8MDwwPZA9oDwwPaA8QDxAPaA9sDxAPbA8UDxQPbA9wDxQPcA8YDxgPcA90DxgPdA8cDxwPdA94DxwPeA8gDyAPeA98DyAPfA8kDyQPfA+ADyQPgA8oDygPgA+EDygPhA8sDywPhA+IDywPiA8wDzAPiA+MDzAPjA80DzQPjA84DzQPOA7gDzgPkA+UDzgPlA88DzwPlA+YDzwPmA9AD0APmA+cD0APnA9ED0QPnA+gD0QPoA9ID0gPoA+kD0gPpA9MD0wPpA+oD0wPqA9QD1APqA+sD1APrA9UD1QPrA+wD1QPsA9YD1gPsA+0D1gPtA9cD1wPtA+4D1wPuA9gD2APuA+8D2APvA9kD2QPvA/AD2QPwA9oD2gPwA/ED2gPxA9sD2wPxA/ID2wPyA9wD3APyA/MD3APzA90D3QPzA/QD3QP0A94D3gP0A/UD3gP1A98D3wP1A/YD3wP2A+AD4AP2A/cD4AP3A+ED4QP3A/gD4QP4A+ID4gP4A/kD4gP5A+MD4wP5A+QD4wPkA84D5AP6A/sD5AP7A+UD5QP7A/wD5QP8A+YD5gP8A/0D5gP9A+cD5wP9A/4D5wP+A+gD6AP+A/8D6AP/A+kD6QP/AwAE6QMABOoD6gMABAEE6gMBBOsD6wMBBAIE6wMCBOwD7AMCBAME7AMDBO0D7QMDBAQE7QMEBO4D7gMEBAUE7gMFBO8D7wMFBAYE7wMGBPAD8AMGBAcE8AMHBPED8QMHBAgE8QMIBPID8gMIBAkE8gMJBPMD8wMJBAoE8wMKBPQD9AMKBAsE9AMLBPUD9QMLBAwE9QMMBPYD9gMMBA0E9gMNBPcD9wMNBA4E9wMOBPgD+AMOBA8E+AMPBPkD+QMPBPoD+QP6A+QD+gMQBBEE+gMRBPsD+wMRBBIE+wMSBPwD/AMSBBME/AMTBP0D/QMTBBQE/QMUBP4D/gMUBBUE/gMVBP8D/wMVBBYE/wMWBAAEAAQWBBcEAAQXBAEEAQQXBBgEAQQYBAIEAgQYBBkEAgQZBAMEAwQZBBoEAwQaBAQEBAQaBBsEBAQbBAUEBQQbBBwEBQQcBAYEBgQcBB0EBgQdBAcEBwQdBB4EBwQeBAgECAQeBB8ECAQfBAkECQQfBCAECQQgBAoECgQgBCEECgQhBAsECwQhBCIECwQiBAwEDAQiBCMEDAQjBA0EDQQjBCQEDQQkBA4EDgQkBCUEDgQlBA8EDwQlBBAEDwQQBPoDEAQmBCcEEAQnBBEEEQQnBCgEEQQoBBIEEgQoBCkEEgQpBBMEEwQpBCoEEwQqBBQEFAQqBCsEFAQrBBUEFQQrBCwEFQQsBBYEFgQsBC0EFgQtBBcEFwQtBC4EFwQuBBgEGAQuBC8EGAQvBBkEGQQvBDAEGQQwBBoEGgQwBDEEGgQxBBsEGwQxBDIEGwQyBBwEHAQyBDMEHAQzBB0EHQQzBDQEHQQ0BB4EHgQ0BDUEHgQ1BB8EHwQ1BDYEHwQ2BCAEIAQ2BDcEIAQ3BCEEIQQ3BDgEIQQ4BCIEIgQ4BDkEIgQ5BCMEIwQ5BDoEIwQ6BCQEJAQ6BDsEJAQ7BCUEJQQ7BCYEJQQmBBAEJgQ8BD0EJgQ9BCcEJwQ9BD4EJwQ+BCgEKAQ+BD8EKAQ/BCkEKQQ/BEAEKQRABCoEKgRABEEEKgRBBCsEKwRBBEIEKwRCBCwELARCBEMELARDBC0ELQRDBEQELQREBC4ELgREBEUELgRFBC8ELwRFBEYELwRGBDAEMARGBEcEMARHBDEEMQRHBEgEMQRIBDIEMgRIBEkEMgRJBDMEMwRJBEoEMwRKBDQENARKBEsENARLBDUENQRLBEwENQRMBDYENgRMBE0ENgRNBDcENwRNBE4ENwROBDgEOAROBE8EOARPBDkEOQRPBFAEOQRQBDoEOgRQBFEEOgRRBDsEOwRRBDwEOwQ8BCYEPARSBD0EPQRSBD4EPgRSBD8EPwRSBEAEQARSBEEEQQRSBEIEQgRSBEMEQwRSBEQERARSBEUERQRSBEYERgRSBEcERwRSBEgESARSBEkESQRSBEoESgRSBEsESwRSBEwETARSBE0ETQRSBE4ETgRSBE8ETwRSBFAEUARSBFEEUQRSBDwEfQJ+AlQEfQJUBFMEfgJ/AlUEfgJVBFQEfwJgAlYEfwJWBFUEYAJhAlcEYAJXBFYEYQJiAlgEYQJYBFcEYgJjAlkEYgJZBFgEYwJDAloEYwJaBFkEQwIjAlsEQwJbBFoEIwIDAlwEIwJcBFsEAwLjAV0EAwJdBFwE4wHDAV4E4wFeBF0EwwHCAV8EwwFfBF4EwgHBAWAEwgFgBF8EwQHAAWEEwQFhBGAEwAHfAWIEwAFiBGEE3wHeAWME3wFjBGIE3gHdAWQE3gFkBGME3QH9AWUE3QFlBGQE/QEdAmYE/QFmBGUEHQI9AmcEHQJnBGYEPQJdAmgEPQJoBGcEXQJ9AlMEXQJTBGgEUwRUBGoEUwRqBGkEVARVBGsEVARrBGoEVQRWBGwEVQRsBGsEVgRXBG0EVgRtBGwEVwRYBG4EVwRuBG0EWARZBG8EWARvBG4EWQRaBHAEWQRwBG8EWgRbBHEEWgRxBHAEWwRcBHIEWwRyBHEEXARdBHMEXARzBHIEXQReBHQEXQR0BHMEXgRfBHUEXgR1BHQEXwRgBHYEXwR2BHUEYARhBHcEYAR3BHYEYQRiBHgEYQR4BHcEYgRjBHkEYgR5BHgEYwRkBHoEYwR6BHkEZARlBHsEZAR7BHoEZQRmBHwEZQR8BHsEZgRnBH0EZgR9BHwEZwRoBH4EZwR+BH0EaARTBGkEaARpBH4EaQRqBIAEaQSABH8EagRrBIEEagSBBIAEawRsBIIEawSCBIEEbARtBIMEbASDBIIEbQRuBIQEbQSEBIMEbgRvBIUEbgSFBIQEbwRwBIYEbwSGBIUEcARxBIcEcASHBIYEcQRyBIgEcQSIBIcEcgRzBIkEcgSJBIgEcwR0BIoEcwSKBIkEdAR1BIsEdASLBIoEdQR2BIwEdQSMBIsEdgR3BI0EdgSNBIwEdwR4BI4EdwSOBI0EeAR5BI8EeASPBI4EeQR6BJAEeQSQBI8EegR7BJEEegSRBJAEewR8BJIEewSSBJEEfAR9BJMEfASTBJIEfQR+BJQEfQSUBJMEfgRpBH8EfgR/BJQEfwSABJYEfwSWBJUEgASBBJcEgASXBJYEgQSCBJgEgQSYBJcEggSDBJkEggSZBJgEgwSEBJoEgwSaBJkEhASFBJsEhASbBJoEhQSGBJwEhQScBJsEhgSHBJ0EhgSdBJwEhwSIBJ4EhwSeBJ0EiASJBJ8EiASfBJ4EiQSKBKAEiQSgBJ8EigSLBKEEigShBKAEiwSMBKIEiwSiBKEEjASNBKMEjASjBKIEjQSOBKQEjQSkBKMEjgSPBKUEjgSlBKQEjwSQBKYEjwSmBKUEkASRBKcEkASnBKYEkQSSBKgEkQSoBKcEkgSTBKkEkgSpBKgEkwSUBKoEkwSqBKkElAR/BJUElASVBKoElQSWBKwElQSsBKsElgSXBK0ElgStBKwElwSYBK4ElwSuBK0EmASZBK8EmASvBK4EmQSaBLAEmQSwBK8EmgSbBLEEmgSxBLAEmwScBLIEmwSyBLEEnASdBLMEnASzBLIEnQSeBLQEnQS0BLMEngSfBLUEngS1BLQEnwSgBLYEnwS2BLUEoAShBLcEoAS3BLYEoQSiBLgEoQS4BLcEogSjBLkEogS5BLgEowSkBLoEowS6BLkEpASlBLsEpAS7BLoEpQSmBLwEpQS8BLsEpgSnBL0EpgS9BLwEpwSoBL4EpwS+BL0EqASpBL8EqAS/BL4EqQSqBMAEqQTABL8EqgSVBKsEqgSrBMAEqwSsBMIEqwTCBMEErAStBMMErATDBMIErQSuBMQErQTEBMMErgSvBMUErgTFBMQErwSwBMYErwTGBMUEsASxBMcEsATHBMYEsQSyBMgEsQTIBMcEsgSzBMkEsgTJBMgEswS0BMoEswTKBMkEtAS1BMsEtATLBMoEtQS2BMwEtQTMBMsEtgS3BM0EtgTNBMwEtwS4BM4EtwTOBM0EuAS5BM8EuATPBM4EuQS6BNAEuQTQBM8EugS7BNEEugTRBNAEuwS8BNIEuwTSBNEEvAS9BNMEvATTBNIEvQS+BNQEvQTUBNMEvgS/BNUEvgTVBNQEvwTABNYEvwTWBNUEwASrBMEEwATBBNYEwQTCBNgEwQTYBNcEwgTDBNkEwgTZBNgEwwTEBNoEwwTaBNkExATFBNsExATbBNoExQTGBNwExQTcBNsExgTHBN0ExgTdBNwExwTIBN4ExwTeBN0EyATJBN8EyATfBN4EyQTKBOAEyQTgBN8EygTLBOEEygThBOAEywTMBOIEywTiBOEEzATNBOMEzATjBOIEzQTOBOQEzQTkBOMEzgTPBOUEzgTlBOQEzwTQBOYEzwTmBOUE0ATRBOcE0ATnBOYE0QTSBOgE0QToBOcE0gTTBOkE0gTpBOgE0wTUBOoE0wTqBOkE1ATVBOsE1ATrBOoE1QTWBOwE1QTsBOsE1gTBBNcE1gTXBOwE1wTYBO4E1wTuBO0E2ATZBO8E2ATvBO4E2QTaBPAE2QTwBO8E2gTbBPEE2gTxBPAE2wTcBPIE2wTyBPEE3ATdBPME3ATzBPIE3QTeBPQE3QT0BPME3gTfBPUE3gT1BPQE3wTgBPYE3wT2BPUE4AThBPcE4AT3BPYE4QTiBPgE4QT4BPcE4gTjBPkE4gT5BPgE4wTkBPoE4wT6BPkE5ATlBPsE5AT7BPoE5QTmBPwE5QT8BPsE5gTnBP0E5gT9BPwE5wToBP4E5wT+BP0E6ATpBP8E6AT/BP4E6QTqBAAF6QQABf8E6gTrBAEF6gQBBQAF6wTsBAIF6wQCBQEF7ATXBO0E7ATtBAIF7QTuBAQF7QQEBQMF7gTvBAUF7gQFBQQF7wTwBAYF7wQGBQUF8ATxBAcF8AQHBQYF8QTyBAgF8QQIBQcF8gTzBAkF8gQJBQgF8wT0BAoF8wQKBQkF9AT1BAsF9AQLBQoF9QT2BAwF9QQMBQsF9gT3BA0F9gQNBQwF9wT4BA4F9wQOBQ0F+AT5BA8F+AQPBQ4F+QT6BBAF+QQQBQ8F+gT7BBEF+gQRBRAF+wT8BBIF+wQSBREF/AT9BBMF/AQTBRIF/QT+BBQF/QQUBRMF/gT/BBUF/gQVBRQF/wQABRYF/wQWBRUFAAUBBRcFAAUXBRYFAQUCBRgFAQUYBRcFAgXtBAMFAgUDBRgFAwUEBRoFAwUaBRkFBAUFBRsFBAUbBRoFBQUGBRwFBQUcBRsFBgUHBR0FBgUdBRwFBwUIBR4FBwUeBR0FCAUJBR8FCAUfBR4FCQUKBSAFCQUgBR8FCgULBSEFCgUhBSAFCwUMBSIFCwUiBSEFDAUNBSMFDAUjBSIFDQUOBSQFDQUkBSMFDgUPBSUFDgUlBSQFDwUQBSYFDwUmBSUFEAURBScFEAUnBSYFEQUSBSgFEQUoBScFEgUTBSkFEgUpBSgFEwUUBSoFEwUqBSkFFAUVBSsFFAUrBSoFFQUWBSwFFQUsBSsFFgUXBS0FFgUtBSwFFwUYBS4FFwUuBS0FGAUDBRkFGAUZBS4FGQUaBTAFGQUwBS8FGgUbBTEFGgUxBTAFGwUcBTIFGwUyBTEFHAUdBTMFHAUzBTIFHQUeBTQFHQU0BTMFHgUfBTUFHgU1BTQFHwUgBTYFHwU2BTUFIAUhBTcFIAU3BTYFIQUiBTgFIQU4BTcFIgUjBTkFIgU5BTgFIwUkBToFIwU6BTkFJAUlBTsFJAU7BToFJQUmBTwFJQU8BTsFJgUnBT0FJgU9BTwFJwUoBT4FJwU+BT0FKAUpBT8FKAU/BT4FKQUqBUAFKQVABT8FKgUrBUEFKgVBBUAFKwUsBUIFKwVCBUEFLAUtBUMFLAVDBUIFLQUuBUQFLQVEBUMFLgUZBS8FLgUvBUQFLwUwBUYFLwVGBUUFMAUxBUcFMAVHBUYFMQUyBUgFMQVIBUcFMgUzBUkFMgVJBUgFMwU0BUoFMwVKBUkFNAU1BUsFNAVLBUoFNQU2BUwFNQVMBUsFNgU3BU0FNgVNBUwFNwU4BU4FNwVOBU0FOAU5BU8FOAVPBU4FOQU6BVAFOQVQBU8FOgU7BVEFOgVRBVAFOwU8BVIFOwVSBVEFPAU9BVMFPAVTBVIFPQU+BVQFPQVUBVMFPgU/BVUFPgVVBVQFPwVABVYFPwVWBVUFQAVBBVcFQAVXBVYFQQVCBVgFQQVYBVcFQgVDBVkFQgVZBVgFQwVEBVoFQwVaBVkFRAUvBUUFRAVFBVoFRQVGBVwFRQVcBVsFRgVHBV0FRgVdBVwFRwVIBV4FRwVeBV0FSAVJBV8FSAVfBV4FSQVKBWAFSQVgBV8FSgVLBWEFSgVhBWAFSwVMBWIFSwViBWEFTAVNBWMFTAVjBWIFTQVOBWQFTQVkBWMFTgVPBWUFTgVlBWQFTwVQBWYFTwVmBWUFUAVRBWcFUAVnBWYFUQVSBWgFUQVoBWcFUgVTBWkFUgVpBWgFUwVUBWoFUwVqBWkFVAVVBWsFVAVrBWoFVQVWBWwFVQVsBWsFVgVXBW0FVgVtBWwFVwVYBW4FVwVuBW0FWAVZBW8FWAVvBW4FWQVaBXAFWQVwBW8FWgVFBVsFWgVbBXAFWwVcBXIFWwVyBXEFXAVdBXMFXAVzBXIFXQVeBXQFXQV0BXMFXgVfBXUFXgV1BXQFXwVgBXYFXwV2BXUFYAVhBXcFYAV3BXYFYQViBXgFYQV4BXcFYgVjBXkFYgV5BXgFYwVkBXoFYwV6BXkFZAVlBXsFZAV7BXoFZQVmBXwFZQV8BXsFZgVnBX0FZgV9BXwFZwVoBX4FZwV+BX0FaAVpBX8FaAV/BX4FaQVqBYAFaQWABX8FagVrBYEFagWBBYAFawVsBYIFawWCBYEFbAVtBYMFbAWDBYIFbQVuBYQFbQWEBYMFbgVvBYUFbgWFBYQFbwVwBYYFbwWGBYUFcAVbBXEFcAVxBYYFcQVyBYgFcQWIBYcFcgVzBYkFcgWJBYgFcwV0BYoFcwWKBYkFdAV1BYsFdAWLBYoFdQV2BYwFdQWMBYsFdgV3BY0FdgWNBYwFdwV4BY4FdwWOBY0FeAV5BY8FeAWPBY4FeQV6BZAFeQWQBY8FegV7BZEFegWRBZAFewV8BZIFewWSBZEFfAV9BZMFfAWTBZIFfQV+BZQFfQWUBZMFfgV/BZUFfgWVBZQFfwWABZYFfwWWBZUFgAWBBZcFgAWXBZYFgQWCBZgFgQWYBZcFggWDBZkFggWZBZgFgwWEBZoFgwWaBZkFhAWFBZsFhAWbBZoFhQWGBZwFhQWcBZsFhgVxBYcFhgWHBZwFhwWIBZ4FhwWeBZ0FiAWJBZ8FiAWfBZ4FiQWKBaAFiQWgBZ8FigWLBaEFigWhBaAFiwWMBaIFiwWiBaEFjAWNBaMFjAWjBaIFjQWOBaQFjQWkBaMFjgWPBaUFjgWlBaQFjwWQBaYFjwWmBaUFkAWRBacFkAWnBaYFkQWSBagFkQWoBacFkgWTBakFkgWpBagFkwWUBaoFkwWqBakFlAWVBasFlAWrBaoFlQWWBawFlQWsBasFlgWXBa0FlgWtBawFlwWYBa4FlwWuBa0FmAWZBa8FmAWvBa4FmQWaBbAFmQWwBa8FmgWbBbEFmgWxBbAFmwWcBbIFmwWyBbEFnAWHBZ0FnAWdBbIFnQWeBbQFnQW0BbMFngWfBbUFngW1BbQFnwWgBbYFnwW2BbUFoAWhBbcFoAW3BbYFoQWiBbgFoQW4BbcFogWjBbkFogW5BbgFowWkBboFowW6BbkFpAWlBbsFpAW7BboFpQWmBbwFpQW8BbsFpgWnBb0FpgW9BbwFpwWoBb4FpwW+Bb0FqAWpBb8FqAW/Bb4FqQWqBcAFqQXABb8FqgWrBcEFqgXBBcAFqwWsBcIFqwXCBcEFrAWtBcMFrAXDBcIFrQWuBcQFrQXEBcMFrgWvBcUFrgXFBcQFrwWwBcYFrwXGBcUFsAWxBccFsAXHBcYFsQWyBcgFsQXIBccFsgWdBbMFsgWzBcgFswW0BcoFswXKBckFtAW1BcsFtAXLBcoFtQW2BcwFtQXMBcsFtgW3Bc0FtgXNBcwFtwW4Bc4FtwXOBc0FuAW5Bc8FuAXPBc4FuQW6BdAFuQXQBc8FugW7BdEFugXRBdAFuwW8BdIFuwXSBdEFvAW9BdMFvAXTBdIFvQW+BdQFvQXUBdMFvgW/BdUFvgXVBdQFvwXABdYFvwXWBdUFwAXBBdcFwAXXBdYFwQXCBdgFwQXYBdcFwgXDBdkFwgXZBdgFwwXEBdoFwwXaBdkFxAXFBdsFxAXbBdoFxQXGBdwFxQXcBdsFxgXHBd0FxgXdBdwFxwXIBd4FxwXeBd0FyAWzBckFyAXJBd4FyQXKBeAFyQXgBd8FygXLBeEFygXhBeAFywXMBeIFywXiBeEFzAXNBeMFzAXjBeIFzQXOBeQFzQXkBeMFzgXPBeUFzgXlBeQFzwXQBeYFzwXmBeUF0AXRBecF0AXnBeYF0QXSBegF0QXoBecF0gXTBekF0gXpBegF0wXUBeoF0wXqBekF1AXVBesF1AXrBeoF1QXWBewF1QXsBesF1gXXBe0F1gXtBewF1wXYBe4F1wXuBe0F2AXZBe8F2AXvBe4F2QXaBfAF2QXwBe8F2gXbBfEF2gXxBfAF2wXcBfIF2wXyBfEF3AXdBfMF3AXzBfIF3QXeBfQF3QX0BfMF3gXJBd8F3gXfBfQF3wXgBfYF3wX2BfUF4AXhBfcF4AX3BfYF4QXiBfgF4QX4BfcF4gXjBfkF4gX5BfgF4wXkBfoF4wX6BfkF5AXlBfsF5AX7BfoF5QXmBfwF5QX8BfsF5gXnBf0F5gX9BfwF5wXoBf4F5wX+Bf0F6AXpBf8F6AX/Bf4F6QXqBQAG6QUABv8F6gXrBQEG6gUBBgAG6wXsBQIG6wUCBgEG7AXtBQMG7AUDBgIG7QXuBQQG7QUEBgMG7gXvBQUG7gUFBgQG7wXwBQYG7wUGBgUG8AXxBQcG8AUHBgYG8QXyBQgG8QUIBgcG8gXzBQkG8gUJBggG8wX0BQoG8wUKBgkG9AXfBfUF9AX1BQoG9QX2BQsG9gX3BQsG9wX4BQsG+AX5BQsG+QX6BQsG+gX7BQsG+wX8BQsG/AX9BQsG/QX+BQsG/gX/BQsG/wUABgsGAAYBBgsGAQYCBgsGAgYDBgsGAwYEBgsGBAYFBgsGBQYGBgsGBgYHBgsGBwYIBgsGCAYJBgsGCQYKBgsGCgb1BQsG",v0="AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAQDSAQDSAQDSAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQDSAQDSAQDSAQDSAQDSAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQDSAQDSAQDSAQDSAQDSAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQDSAQDSAQDSAAGAAQCAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQDSAQDSAAGBAAGAAQCAAAPSAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHSAQCAAQCAAAGAAAGBAAGAAAHSAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPSAQCAAAGAAAGAAAGBAAGAAAPTAAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH2AAHTAQCAAQCAAQCAAAGAAAGBAAHTAAH2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP2AAPTAQCAAQCAAAPSAAPSAAPTAAPbAAP4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH4AAHbAAHTAAHSAAHSAAHSAAHTAAHbAAH4AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP4AAPbAAPTAAPSAAP2AAP2AAP2AAP4AAP+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAH+AAH4AAH2AAH2AAH2AAH2AAH2AAH4AAH+AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAP+AAP4AAP2AAP2AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AAD/AQDSAQDSAQDSAQDSAQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD3AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQD/AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQL3AQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQLiAQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQK4AQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAQKAAgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgG4AgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgHiAgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgH3AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AgD/AAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAwCAAAOAAAOBAAOAAwCAAwCAAAOAAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwDSAwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD3AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwD/AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwT3AwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwTiAwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwS4AwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSAAwSABAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAO4BAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAPiBAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAP3BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/BAD/"});function FS(){let i=new Int16Array(pp(g0)),e=new Uint8Array(pp(v0)),t=i.length/3,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++){n[o*4]=e[o*3],n[o*4+1]=e[o*3+1],s[o*4]=e[o*3+2]/255,s[o*4+1]=1-s[o*4];let[a,l,c]=[0,1,2].map(p=>i[o*3+p]/2e4),u=wi(.74,.51,l)*wi(0,.16,Math.abs(c)),f=wi(-.12,.12,a),h=c>0?5:7,d=wi(Yh-.17,Yh+.15,l);for(let p of[0,1])!n[o*4+p]&&d&&(s[o*4+2]+=s[o*4+p]*d,s[o*4+p]*=1-d,n[o*4+2]=9);u&&Math.abs(a)<.3&&(n.set([0,h,h+1,0],o*4),s.set([1-u,u*(1-f),u*f,0],o*4))}let r=new qt().setIndex(new pn(new Uint16Array(pp(x0)),1));return r.setAttribute("position",new pn(Float32Array.from(i,o=>o/2e4),3)),r.setAttribute("skinIndex",new pn(n,4)),r.setAttribute("skinWeight",new pn(s,4)),r.computeVertexNormals(),r}function Xh(i,e=26){let t=[],n=[],s=e+1;for(let[a,l,c,u]of i)for(let f=0;f<=e;f++){let h=f/e*2*Cs,d=ma(h),p=ro(h);t.push(Math.sign(p)*Math.abs(p)**.9*u*(1+.1*d*wi(.08,.12,l)),a,c+d*l)}for(let a=0;a+1<i.length;a++)for(let l=0;l<e;l++){let c=a*s+l,u=c+s;n.push(c,c+1,u,c+1,u+1,u)}let r=new qt().setIndex(n);r.setAttribute("position",new Et(t,3)),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let l=a*s,c=l+e,u=new z().fromBufferAttribute(o,l).add(new z().fromBufferAttribute(o,c)).normalize();o.setXYZ(l,u.x,u.y,u.z),o.setXYZ(c,u.x,u.y,u.z)}return r}function US(){let i=[];for(let r=0;r+1<Gh.length;r++)for(let o of r<9?[0,.5]:[0])i.push(Gh[r].map((a,l)=>Ds(a,Gh[r+1][l],o)));i.push(Gh.at(-1));let e=Xh(i),t=e.attributes.position,n=new Uint8Array(t.count*4),s=new Float32Array(t.count*4);for(let r=0;r<t.count;r++){let o=wi(-.03,.075,t.getY(r));n[r*4+1]=1,s[r*4]=o,s[r*4+1]=1-o}return e.setAttribute("skinIndex",new pn(n,4)),e.setAttribute("skinWeight",new pn(s,4)),e}function NS(){let i=Xh([[-.08,.1,.034,.05],[-.08,.127,.036,.067],[-.092,.129,.036,.068],[-Wh,.125,.036,.065],[-Wh,.001,.036,.001]]),e=i.attributes.position;for(let t=0;t<e.count;t++)if(e.getY(t)<-.1){let n=e.getZ(t);e.setY(t,-Wh+.013*wi(-.035,-.022,n)*(1-wi(.02,.06,n)))}return i.computeVertexNormals(),i}function b0({add:i,ball:e,capsule:t,paint:n}=lp,s=!1,r=null){let o=Wh+(s?.034:0),a=pa-Ts-o,l=new xt,c=new xt,u={root:l,body:c};l.rotation.order="YXZ",l.add(c);let f=(O,U)=>"#"+new at(O).multiplyScalar(U).getHexString(),h=r?r[1]:"#c58a55",d="#3a2530",p="#f6ead8",v="#f0c4a4",m=(O,U,X,Q=c,q=e,oe,J)=>i(Q,q,n(X,{...J,own:!0}),O,oe,U);u.knee=[],u.ankle=[];let x=[];u.leg=[-1,1].map((O,U)=>{let X=new xt,Q=u.knee[U]=new xt,q=u.ankle[U]=new xt;X.rotation.order="ZYX",X.position.set(O*.085,pa,0),l.add(X),Q.position.y=-Ts,X.add(Q),q.position.y=-a,Q.add(q),m([0,0,0],1,"#2e2747",X,S0(Ts,.078,.056)),m([0,0,0],1,"#2e2747",Q,S0(a*.75,.056,.05));let[oe,J,ce]=s?["#efe4ee","#cdbfd6","#8c7fa6"]:r?[r[2],"#"+new at(r[2]).lerp(new at("#ffffff"),.14).getHexString(),f(r[2],.4)]:["#6b3d45","#8a5358","#35212c"],Y=G=>-a+G,ne=new Zo(US(),n(oe,{own:!0}));if(ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,l.add(ne),x.push([ne,Q,q]),m([0,0,0],1,ce,q,NS()),m([0,Y(.171),-.004],1,J,Q,Xh([[-.03,.069,0,.063],[-.028,.076,0,.07],[0,.079,0,.073],[.02,.078,0,.072],[.026,.072,0,.066],[.018,.06,0,.054]])),s){for(let G=0;G<5;G++){let fe=.02+G*.028,ie=[.088,.074,.064,.06,.06][G];m([0,Y(fe),ie],[.026,.006,.008],ce,Q)}for(let G of[-.05,.1])m([0,-.112,G],1,"#8f93c4",q,new Ut(.011,.011,.03,8));m([0,-.124,.03],1,"#8f93c4",q,new Jn(.014,.03,.29))}else m([0,Y(.068),-.004],1,ce,Q,Xh([[-.011,.062,0,.053],[-.009,.071,0,.062],[.009,.07,0,.061],[.011,.061,0,.053]])),m([O*.061,Y(.068),.012],[.006,.014,.014],"#d8b06a",Q);return X}),l.updateMatrixWorld(!0);for(let[O,U,X]of x){let Q=X.matrixWorld.clone(),q=Q.clone().invert();O.applyMatrix4(Q),O.updateMatrixWorld(!0),O.bind(new jo([U,X],[U,X].map(oe=>oe.matrixWorld.clone().invert())),O.matrixWorld.clone())}c.position.y=mp;let g=u.waist=new xt,E=u.top=new xt,w=new xt;g.rotation.order="YXZ",g.position.y=w.position.y=Yh,E.position.y=-Yh,g.add(E),c.add(g,w),u.bend=(O,U=0,X=0)=>{g.rotation.set(O,U,X),w.quaternion.identity().slerp(g.quaternion,.5)},m([0,0,0],[1,1,.87],r?f(h,.45):"#8a5438",w,new kn(.17,.017,8,36).rotateX(Cs/2)),u.elbow=[],u.arm=[-1,1].map((O,U)=>{let X=new xt,Q=u.elbow[U]=new xt;return X.position.set(O*.175,1.17,0),E.add(X),Q.position.set(O*.03,-.2,0),Q.rotation.order="ZYX",Q.rotation.z=O*E0,X.add(Q),m([O*.0053,-.2128,0],.045,v,Q),X});let D=[0,1,2,3].map(O=>{let U=new xt;return U.position.set(O%2?.085:-.085,pa-mp,0),c.add(U),U}),S=[c,u.arm[0],u.elbow[0],u.arm[1],u.elbow[1],...D,E];u.arm.forEach((O,U)=>{O.rotation.z=(U?1:-1)*(LS-E0)}),l.updateMatrixWorld(!0);let A=c.matrixWorld.clone().invert(),y=S.map(O=>A.clone().multiply(O.matrixWorld).invert()),T=u.coat=new Zo(FS(),n(h,{own:!0}));T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,c.add(T),T.bind(new jo(S,y),new ht),m([0,1.28,0],1,p,E,new kn(.105,.058,14,30),[Cs/2,0,0]),m([0,1.33,0],1,p,E,new kn(.095,.045,14,30),[Cs/2+.12,0,0]);let _=u.head=new xt;_.position.set(0,1.49,0),E.add(_),m([0,0,.012],[.135,.152,.138],v,_),m([0,.035,-.028],[.162,.16,.158],d,_),m([0,-.06,-.05],[.166,.115,.128],d,_);for(let O of[-1,1])m([O*.125,-.045,.03],[.045,.115,.08],d,_),m([O*.05,-.005,.143],[.0115,.017,.008],"#33202a",_),m([O*.078,-.045,.125],[.026,.016,.012],"#e88f7d",_);m([0,.095,.085],[.128,.062,.078],d,_,e,[.35,0,0]);let b=u.lantern=new xt;b.position.set(.0124,-.2341,.02),u.elbow[1].add(b),m([0,-.09,0],1,"#3a2a35",b,new kn(.05,.006,6,20));for(let O of[-.135,-.29])m([0,O,0],1,"#3a2a35",b,new Ut(.062,.062,.018,20));m([0,-.212,0],[.05,.068,.05],"#ffe0bd",b,e,[0,0,0],{glow:"#ff9440"}).castShadow=!1;let B=new Xn,I=new Xn,F=new Pi;u.hang=(O,U=0)=>{I.setFromEuler(F.set(l.rotation.x,0,l.rotation.z,"YXZ")).multiply(c.quaternion).multiply(g.quaternion).multiply(u.arm[1].quaternion).multiply(u.elbow[1].quaternion),b.quaternion.copy(I.invert()).multiply(B.setFromEuler(F.set(O,0,U,"XYZ")))};let N=new z;return u.pelvis=(O,U,X,Q=0,q=0)=>{for(let oe of u.leg)oe.position.y=pa+O,oe.position.z=U;c.rotation.set(X,Q,q),c.position.set(0,pa+O,U).sub(N.set(0,pa-mp,0).applyEuler(c.rotation))},u.slide={k:0,at:[[0,0,0,0],[0,0,0,0]]},u.foot=(O,U,X=0,Q=0,q=0)=>{if(u.slide.k){let Z=u.slide.k,ue=u.slide.at[O];U=Ds(U,ue[0],Z),X=Ds(X,ue[1],Z),Q=Ds(Q,ue[2],Z),q=Ds(q,ue[3],Z)}let oe=u.leg[O],J=Q>0?OS:zS,ce=(oe.position.y-X-o*ma(Q)-J*ro(Q))/ma(q),Y=U+J*(1-ma(Q))+o*ro(Q)-oe.position.z,ne=Vh(Ts+a-.002,Ap(.12,IS(ce,Y))),G=-PS(Y,ce)-w0((Ts*Ts+ne*ne-a*a)/(2*Ts*ne)),fe=Cs-w0((Ts*Ts+a*a-ne*ne)/(2*Ts*a));oe.rotation.set(G,0,q),u.knee[O].rotation.x=fe,u.ankle[O].rotation.x=Q-G-fe;let ie=G-c.rotation.x;D[O].rotation.set(Vh(0,ie+.4),0,q*.6),D[O+2].rotation.set(Ap(0,ie)*.8,0,q*.8)},u.gait=(O,U,X,Q)=>{let q=Ds(.6,.37,X),oe=q*U,J=Ds(.01,-.07,X);for(let ce=0;ce<2;ce++){let Y=((O/(2*Cs)+ce/2)%1+1)%1,ne=Ds(.55,.75,X),G=Ds(.3,.12,X),fe,ie=0,Z;if(Y<q){let ue=Y/q;fe=oe*(.5-ue),Z=ne*wi(.48,1.05,ue)-G*(1-wi(0,.22,ue))}else{let ue=(Y-q)/(1-q),ve=-oe*(1-q)/q*.7,le=ue*ue*(3-2*ue);fe=oe*(le-.5)+ve*(ue*(1-ue)*(1-ue)-ue*ue*(1-ue)),ie=Ds(.06,.2,X)*ro(Cs*ue**.8),Z=ne*.985*(1-wi(.1,.75,ue))+.5*X*ro(Cs*Vh(1,ue/.75))-G*wi(.6,1,ue)}u.foot(ce,(J+fe)*Q+(ce?.012:-.012)*(1-Q),ie*Q,Z*Q)}},u.pelvis(0,0,0),u.foot(0,0),u.foot(1,0),u}var Cs,Vh,Ap,ro,ma,IS,w0,PS,wi,Ds,LS,E0,pp,S0,Gh,qh,M0,pa,Ts,Wh,OS,zS,Yh,mp,T0=yn(()=>{ri();zl();y0();({PI:Cs,min:Vh,max:Ap,sin:ro,cos:ma,hypot:IS,acos:w0,atan2:PS}=Math),wi=(i,e,t)=>(t=Vh(1,Ap(0,(t-i)/(e-i))),t*t*(3-2*t)),Ds=(i,e,t)=>i+(e-i)*t,LS=.62,E0=.14,pp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;S0=(i,e,t)=>{let n=[];for(let s=0;s<=6;s++){let r=Cs/2*s/6;n.push(new ge(t*ro(r),-i-t*ma(r)))}for(let s=0;s<=6;s++){let r=Cs/2*s/6;n.push(new ge(e*ma(r),e*ro(r)))}return new xr(n,20)},Gh=[[-.088,.112,.034,.056],[-.074,.122,.036,.063],[-.052,.122,.035,.065],[-.03,.112,.028,.064],[-.008,.095,.016,.061],[.018,.079,.005,.058],[.05,.068,-.002,.056],[.085,.063,-.005,.055],[.12,.065,-.006,.058],[.155,.068,-.005,.061],[.184,.07,-.004,.064],[.188,.061,-.004,.055],[.16,.05,-.004,.046]];qh=1.5,M0=i=>i&&wi(0,.45,qh-i)*wi(0,.8,i),pa=.7577,Ts=.372,Wh=.105,OS=.145,zS=-.08,Yh=.92,mp=.086});function D0(){let i=Kh.find(t=>t[0]===+new URLSearchParams(location.search).get("look"));if(i)return i;let e=null;try{let t=+localStorage.getItem("look");e=Kh.find(n=>n[0]===t)}catch{}if(!e){e=Kh[Math.floor(Math.random()*Kh.length)];try{localStorage.setItem("look",e[0])}catch{}}return e}var Kh,C0=yn(()=>{Kh=[[89,"#f99d1b","#40456a"],[6,"#f48067","#051230"],[5,"#437742","#064f6e"],[58,"#00b49b","#793327"],[48,"#b73f74","#005b8d"],[42,"#e2b540","#4f4086"],[71,"#d8a37b","#ab2439"],[77,"#da525d","#064f6e"],[19,"#87c540","#653514"],[67,"#5a82b3","#12354e"],[103,"#c27544","#4e1d4c"],[63,"#0093a5","#6d4145"]]});function $i(i,e,t=10){let n=new Xi(i.map(l=>B0(...l))),s=14,r=new _s(n,s,1,t),o=r.attributes.position,a=B0();for(let l=0;l<=s;l++){let c=l/s,u=c*(e.length-1),f=Rs(e.length-2,Math.floor(u)),h=e[f]+(e[f+1]-e[f])*(u-f);n.getPointAt(c,a);for(let d=0;d<=t;d++){let p=l*(t+1)+d;o.setXYZ(p,a.x+(o.getX(p)-a.x)*h,a.y+(o.getY(p)-a.y)*h,a.z+(o.getZ(p)-a.z)*h)}}return r.computeVertexNormals(),r}function I0({add:i,paint:e,scene:t,glow:n,own:s,tag:r,free:o,height:a,at:l,size:c=1,red:u=!1,horn:f=0,coat:h="#cf9163",lead:d=null}){let p=h,v="#6e4442",m="#ecd6c4",x="#d8ae84",g=(G,fe,ie,Z)=>i(G,It(ie),e(fe,{own:r,vary:.5,...Z})),E=(G,fe,ie,Z)=>{let ue=new xt;return ue.position.set(fe,ie,Z),G.add(ue),ue},w=new xt;w.scale.setScalar(c),t.add(w);let D=E(w,0,0,0);g(D,p,[jt(.225,.24,.42,0,.87,0),jt(.21,.25,.23,0,.89,.25,.2),jt(.215,.235,.22,0,.89,-.25)]),g(D,m,[jt(.13,.1,.32,0,.735,.02),jt(.055,.09,.05,0,.96,-.45,-.5)]);let S=[[-1,.27],[1,.27],[-1,-.29],[1,-.29]].map(([G,fe],ie)=>{let Z=E(D,G*.115,.76,fe),ue=ie>1,ve=E(Z,0,-.36,ue?-.03:0);return g(Z,p,[$i([[0,.06,0],[0,-.14,ue?.035:0],[0,-.37,ue?-.03:0]],ue?[.105,.08,.04]:[.085,.06,.04])]),g(ve,v,[$i([[0,.02,0],[0,-.18,0],[0,-.35,0]],[.041,.032,.036]),new Ut(.038,.05,.06,12).translate(0,-.37,.008)]),{hip:Z,knee:ve,back:ue,off:[0,.5,.75,.25][ie]}}),A=E(D,0,.98,.33);g(A,p,[$i([[0,-.12,-.06],[0,.1,.07],[0,.36,.17]],[.165,.115,.085],14)]),u&&g(A,"#c4433c",[new kn(.128,.03,10,26).rotateX(Jh/2+.5).translate(0,.06,.05)]),u&&g(A,"#f0c070",[jt(.034,.036,.034,0,-.02,.185)],{glow:"#8a5210"});let y=E(A,0,.39,.19);g(y,p,[jt(.115,.118,.145,0,.015,.01),jt(.077,.072,.12,0,-.035,.14,.12)]),g(y,m,[jt(.055,.045,.07,0,-.066,.165)]);let T=[-1,1].map(G=>{let fe=E(y,G*.085,.055,-.035);return g(fe,p,[new Mt(1,14,10).scale(.09,.04,.022).translate(.075,0,0).rotateZ(.35).applyMatrix4(new ht().makeScale(G,1,1))]).material.side=Ln,fe});g(y,"#2a1c2a",[-1,1].map(G=>jt(.016,.024,.018,G*.094,.03,.08))),f&&g(y,x,[-1,1].flatMap(G=>[$i([[G*.04,.08,-.03],[G*.13,.22,-.1],[G*.24,.36,-.1],[G*.23,.54,-.02]],[.021,.019,.016,.007],8),$i([[G*.1,.17,-.08],[G*.12,.26,.02],[G*.11,.33,.07]],[.016,.013,.006],8),$i([[G*.22,.33,-.1],[G*.31,.42,-.12],[G*.34,.52,-.1]],[.015,.012,.006],8)])),g(y,u?"#ff6a55":"#3a2632",[new Mt(u?.062:.036,18,14).translate(0,u?-.008:-.012,u?.265:.245)],u?{glow:"#f02414"}:{}).castShadow=!1,f||g(y,p,[jt(.05,.035,.05,0,.12,-.03)]);let _=u&&n(.6);_&&_.material.color.set("#ff4a38");let b={x:l[0],z:l[1],y:0,a:l[2],v:0,busy:!0,root:w,size:c},B=null,I=Tr(1,6),F=0,N=0,O=0,U=0,X=0,Q=null,q=0,oe=0,J=0,ce=0,Y=0,ne=(G,fe)=>{for(let ie=1;ie<=8;ie++)if(!o(b.x+(G-b.x)*ie/8,b.z+(fe-b.z)*ie/8,.3))return!1;return!0};return b.visit=(G,fe,ie)=>{Q={x:G,z:fe},q=9,O=0;let Z=b.x>G?1:-1;for(let ue of[1.6,2.1,1.2,-1.6,-2.1,-1.2,2.8,.7]){let ve=G+Un(ue*Z)*1.2,le=fe+ir(ue*Z)*1.2;if(Aa(ve-ie.x,le-ie.z)>.85&&o(ve,le,.3)&&ne(ve,le)){B=[ve,le],ce=0,q=20;return}}},b.notice=(G,fe)=>{!B&&Aa(G-b.x,fe-b.z)<7&&(Q={x:G,z:fe},q=Tr(4,8),O=0)},b.step=(G,fe,ie,Z)=>{let ue=Aa(ie.x-b.x,ie.z-b.z);if(q=Dr(0,q-G),q||(Q=null),Y=Dr(0,Y-G),!Y&&ie.path.length&&ue<.45+.5*c){let Je=Cr(b.x-ie.x,b.z-ie.z);Y=2;for(let He of[.9,-.9,.4,-.4,1.5,-1.5]){let it=b.x+Un(Je+He)*1.5,st=b.z+ir(Je+He)*1.5;if(o(it,st,.3)&&ne(it,st)){B=[it,st],ce=0;break}}}if(B){let Je=B[0]-b.x,He=B[1]-b.z,it=Aa(Je,He),st=Zh(Cr(Je,He)-b.a);ce+=G,b.a+=Dr(-1.7*G,Rs(1.7*G,st));let bt=(it>3?1.15:.7)*R0(1.5,.3,gp(st))*R0(0,.5,it+.12);b.v+=(bt-b.v)*Rs(1,G*3),(it<.15||ce>16||ue<.8&&!Y&&gp(Zh(Cr(ie.x-b.x,ie.z-b.z)-b.a))<.8)&&(B=null,I=Tr(4,9),ce=0)}else{if(b.v+=(0-b.v)*Rs(1,G*4),I-=G,Q&&b.v<.1&&(b.a+=Dr(-.9*G,Rs(.9*G,Zh(Cr(Q.x-b.x,Q.z-b.z)-b.a)*.6))),I<0&&!Q)if(ue>2.4&&!(d&&Aa(d.x-b.x,d.z-b.z)>3)&&vp()<.55&&!O)O=1,I=Tr(4,7);else{O=0,I=Tr(3,6);for(let Je=0;Je<12;Je++){let He=d&&Aa(d.x-b.x,d.z-b.z)>2.2,it=He?Cr(d.x-b.x,d.z-b.z)+Tr(-.7,.7):b.a+Tr(-2,2),st=Tr(.8,3.2),bt=b.x+Un(it)*st,V=b.z+ir(it)*st;if(o(bt,V,.32)&&ne(bt,V)){B=[bt,V],ce=0;break}}}ue<2&&(O=0)}o(b.x+Un(b.a)*b.v*G,b.z+ir(b.a)*b.v*G,.2)?(b.x+=Un(b.a)*b.v*G,b.z+=ir(b.a)*b.v*G):B&&(B=null,I=1),b.y=a(b.x,b.z),F+=G*b.v/(.82*c);let ve=Math.floor(F*2);if(ve!==J){J=ve;let Je=ve%2?.1*c:-.1*c;Z(b.x+ir(b.a)*Je,b.z-Un(b.a)*Je,b.a,.72*c)}N+=((B?0:O)-N)*(1-xp(-G*1.7));let le=ue<3.4&&!N.toFixed(1).startsWith("1")?ie:Q,Ge=le?Dr(-1.1,Rs(1.1,Zh(Cr(le.x-b.x,le.z-b.z)-b.a))):.45*Un(fe*.37)*Un(fe*.23+1),$=le&&le!==ie?.35:0;U+=(Ge*(1-N)-U)*(1-xp(-G*2.2)),X+=($-X)*(1-xp(-G*2)),oe=vp()<G*.35?1:Dr(0,oe-G*3.5),b.busy=b.v>.03||N>.02&&N<.97||gp(Ge-U)>.1;let ye=Rs(1,b.v/.6),Ee=Un(F*Jh*4)*ye;w.position.set(b.x,b.y,b.z),w.rotation.y=b.a;let Ke=a(b.x+Un(b.a)*.3*c,b.z+ir(b.a)*.3*c),Le=a(b.x-Un(b.a)*.3*c,b.z-ir(b.a)*.3*c);D.rotation.x+=(-Cr(Ke-Le,.6*c)*.45-D.rotation.x)*Rs(1,G*5),D.position.y=.012*Ee+.004*Un(fe*1.6);for(let Je of S){let He=((F+Je.off)%1+1)%1,it=He<.62,st=it?He/.62:(He-.62)/.38,bt=it?.42*(1-2*st):.42*(2*st*st*(3-2*st)-1),V=it?0:Un(Jh*st);Je.hip.rotation.x=-bt*ye-(Je.back?-.1:.55)*V*ye+(Je.back?0:.05*N),Je.knee.rotation.x=(Je.back?.55:.95)*V*ye;let nn=Je.back?Le:Ke,_t=-Un(D.rotation.x)*(Je.back?-.29:.27);Je.hip.position.y=.76+Dr(-.12,Rs(.12,(nn-b.y)/c-_t))}A.rotation.set(1.5*N+.1*ye+.035*Ee+.25*X,U*.55,0,"YXZ"),A.position.z=.33+.04*N,y.rotation.set(.28-.75*N+(N>.8?.1*Un(fe*5):0)+.5*X,U*.5,.05*Un(fe*.5)),T.forEach((Je,He)=>{Je.rotation.z=(He?1:-1)*(.12*Un(fe*.7+He)+.6*(He===(J&1)?Un(oe*Jh):0))})},b.draw=(G,fe)=>{if(w.updateMatrixWorld(!0),s.value.copy(w.matrixWorld).invert(),!_)return;let ie=1+.12*Un(G*2.1);y.localToWorld(_.position.set(0,-.012,.28)),_.scale.setScalar((.62+.5*fe)*ie)},b}var Jh,Rs,Dr,Un,ir,gp,Aa,Cr,xp,vp,R0,Zh,Tr,B0,jt,yp=yn(()=>{ri();da();({PI:Jh,min:Rs,max:Dr,sin:Un,cos:ir,abs:gp,hypot:Aa,atan2:Cr,exp:xp,random:vp}=Math),R0=(i,e,t)=>(t=Rs(1,Dr(0,(t-i)/(e-i))),t*t*(3-2*t)),Zh=i=>Cr(Un(i),ir(i)),Tr=(i,e)=>i+(e-i)*vp(),B0=(...i)=>new z(...i),jt=(i,e,t,n,s,r,o=0)=>new Mt(1,22,16).scale(i,e,t).rotateX(o).translate(n,s,r)});function kS(i,e,t){i(e,t,[jt(.135,.14,.2,0,.165,-.02,-.18),jt(.105,.115,.12,0,.19,.13),...[-1,1].flatMap(s=>[jt(.06,.1,.115,s*.1,.115,-.1),jt(.042,.03,.1,s*.1,.03,-.03),jt(.032,.075,.036,s*.055,.07,.19)])]),i(e,"#fff3ea",[jt(.066,.066,.06,0,.2,-.235),jt(.07,.075,.05,0,.17,.215)]);let n=Wl(e,0,.3,.2);return i(n,t,[jt(.092,.088,.112,0,.02,.02),...[-1,1].map(s=>new Mt(1,12,12).scale(.036,.135,.022).translate(0,.12,0).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03))]),i(n,"#f2b6ac",[...[-1,1].map(s=>new Mt(1,10,10).scale(.02,.1,.012).translate(0,.118,.015).rotateX(-.22).rotateZ(-s*.2).translate(s*.042,.085,-.03)),jt(.016,.012,.012,0,.022,.13)]),i(n,"#2a1c2a",[-1,1].map(s=>jt(.013,.02,.017,s*.08,.04,.055))),{head:n,legs:[],tail:null}}function HS(i,e,t){let n="#f6e6d8",s="#4a2c3a";i(e,t,[jt(.13,.145,.29,0,.43,-.02),jt(.125,.15,.15,0,.45,.18,.3),$i([[0,.47,.2],[0,.56,.3],[0,.62,.36]],[.12,.1,.085])]),i(e,n,[jt(.085,.13,.07,0,.44,.29,-.35)]);let r=[[-1,.2],[1,.2],[-1,-.2],[1,-.2]].map(([l,c],u)=>{let f=Wl(e,l*.075,.4,c);return i(f,(u<2,s),[$i([[0,.02,0],[0,-.18,u<2?0:-.025],[0,-.385,0]],[.052,.034,.032])]),i(f,t,[$i([[0,.04,0],[0,-.05,0],[0,-.17,u<2?0:-.02]],[.066,.06,.036])]),{g:f,off:[0,.5,.5,0][u]}}),o=Wl(e,0,.66,.38);i(o,t,[jt(.115,.1,.115,0,.01,0),new cs(.066,.19,14).rotateX(Vl/2).translate(0,-.022,.15),...[-1,1].map(l=>new cs(.052,.14,10).scale(1,1,.55).rotateZ(-l*.18).translate(l*.07,.12,-.02))]),i(o,n,[...[-1,1].map(l=>jt(.05,.05,.07,l*.06,-.035,.06)),jt(.04,.024,.08,0,-.055,.14)]),i(o,s,[jt(.022,.02,.02,0,-.018,.245),...[-1,1].map(l=>jt(.012,.019,.014,l*.062,.03,.1)),...[-1,1].map(l=>new cs(.026,.065,8).scale(1,1,.6).rotateZ(-l*.18).translate(l*.077,.162,-.02))]);let a=Wl(e,0,.46,-.27);return i(a,t,[$i([[0,0,.03],[0,-.05,-.16],[0,-.03,-.34],[0,.06,-.48]],[.04,.09,.12,.085])]),i(a,n,[$i([[0,.035,-.44],[0,.1,-.54],[0,.19,-.61]],[.087,.068,.012])]),{head:o,legs:r,tail:a}}function U0({add:i,paint:e,scene:t,own:n,tag:s,free:r,height:o,kind:a,fur:l,at:c,scale:u=1}){let f=new xt,h=Wl(f,0,0,0),d=a==="rabbit",p=(U,X,Q)=>i(U,It(Q),e(X,{own:s,vary:.5}));f.scale.setScalar(u),t.add(f);let{head:v,legs:m,tail:x}=(d?kS:HS)(p,h,l),g={x:c[0],z:c[1],y:o(c[0],c[1]),a:c[2],v:0,busy:!0,root:f,size:d?.3:.6},E=null,w=!1,D=oo(.5,4),S=0,A=0,y=0,T=0,_=0,b=0,B=0,I=null,F=0,N=(U,X)=>{for(let Q=1;Q<=6;Q++)if(!r(g.x+(U-g.x)*Q/6,g.z+(X-g.z)*Q/6,.22))return!1;return!0},O=(U,X,Q,q)=>{for(let oe=0;oe<12;oe++){let J=U+oo(-X,X),ce=oo(Q,q),Y=g.x+zi(J)*ce,ne=g.z+xa(J)*ce;if(r(Y,ne,.3)&&N(Y,ne))return E=[Y,ne],b=0,!0}return!1};return g.notice=(U,X)=>{!E&&wp(U-g.x,X-g.z)<6&&(I={x:U,z:X},F=oo(3,6),T=0)},g.step=(U,X,Q,q)=>{let oe=wp(Q.x-g.x,Q.z-g.z);if(F=ga(0,F-U),F||(I=null),B=ga(0,B-U),!B&&oe<(d?1.25:.8)&&(B=1.5,O(va(g.x-Q.x,g.z-Q.z),1.3,1.6,3)&&(w=!0)),E){let le=E[0]-g.x,Ge=E[1]-g.z,$=wp(le,Ge),ye=Ep(va(le,Ge)-g.a);b+=U,g.a+=ga(-4*U,Bs(4*U,ye)),g.v+=((w?d?2.4:2:d?1.1:.85)*L0(1.6,.4,_p(ye))*L0(0,.4,$+.1)-g.v)*Bs(1,U*5),($<.15||b>9)&&(E=null,w=!1,D=d?oo(1,5):oo(2,6),T=F0()<.6?1:0)}else g.v+=(0-g.v)*Bs(1,U*6),D-=U,I&&(g.a+=ga(-1.5*U,Bs(1.5*U,Ep(va(I.x-g.x,I.z-g.z)-g.a)*.8))),D<0&&!I&&(D=oo(1,3),T=0,O(g.a,2.2,d?.7:1.4,d?2:4));let J=zi(g.a)*g.v*U,ce=xa(g.a)*g.v*U;r(g.x+J,g.z+ce,.16)?(g.x+=J,g.z+=ce):E&&(E=null,D=.6),g.y=o(g.x,g.z),S+=U*g.v/(d?.5:.62)/u;let Y=P0(d?S:S*2);Y!==_&&(_=Y,q(g.x,g.z,g.a,.42*u));let ne=Bs(1,g.v/.4),G=S-P0(S),fe=d?zi(Vl*Bs(1,G/.7))*ne:0;y+=((E||oe<3?0:T)-y)*Bs(1,U*3);let ie=oe<3.2?Q:I,Z=ie?ga(-1,Bs(1,Ep(va(ie.x-g.x,ie.z-g.z)-g.a))):.5*zi(X*.6+c[0])*zi(X*.37);A+=(Z*(1-y)-A)*Bs(1,U*4),g.busy=g.v>.03||y>.02&&y<.97||_p(Z-A)>.1,f.position.set(g.x,g.y,g.z),f.rotation.y=g.a;let ue=.16,ve=o(g.x+zi(g.a)*ue,g.z+xa(g.a)*ue)-o(g.x-zi(g.a)*ue,g.z-xa(g.a)*ue);h.position.y=d?.15*fe:.012*_p(zi(S*Vl*2))*ne,h.rotation.x=-va(ve,ue*2)*.7+(d?.32*ne*(G<.7?xa(Vl*G/.7)*-1:1-(G-.7)/.15)*(G>.85?0:1):0),v.rotation.set((d?.3:.95)*y+(y>.8?.06*zi(X*9):0),A*.8,.1*zi(X*.7+c[1])*(1-ne)),d||(v.position.y=.66-.2*y,v.position.z=.38+.07*y);for(let le of m)le.g.rotation.x=.55*zi((S+le.off)*Vl*2)*ne;x&&x.rotation.set(.12*ne-.25*(1-ne),.28*zi(X*1.5+S*5),0)},g.draw=()=>{f.updateMatrixWorld(!0),n.value.copy(f.matrixWorld).invert()},g}var Vl,Bs,ga,zi,xa,_p,wp,va,ED,F0,P0,Ep,oo,L0,Wl,N0=yn(()=>{ri();da();yp();({PI:Vl,min:Bs,max:ga,sin:zi,cos:xa,abs:_p,hypot:wp,atan2:va,exp:ED,random:F0,floor:P0}=Math),Ep=i=>va(zi(i),xa(i)),oo=(i,e)=>i+(e-i)*F0(),L0=(i,e,t)=>(t=Bs(1,ga(0,(t-i)/(e-i))),t*t*(3-2*t)),Wl=(i,e,t,n)=>{let s=new xt;return s.position.set(e,t,n),i.add(s),s}});function O0(){let i=[],e=[],t=[],n=[],s=new Sp,r=new Sp,o=new Sp;return{leaf(a,l,c,u,f,h,d,p,v=.3){let m=WS[a],x=a!=="plain",g=i.length/3,E=a==="petal"?-.25:.28;s.crossVectors(u,c).normalize(),r.crossVectors(c,s).normalize();let w=(D,S,A)=>{let y=(Math.abs(S)*E-D*D*.16)*h;o.copy(f).addScaledVector(r,v).addScaledVector(s,-S*v).normalize(),i.push(l.x+c.x*D*h+s.x*S*d+r.x*y,l.y+c.y*D*h+s.y*S*d+r.y*y,l.z+c.z*D*h+s.z*S*d+r.z*y),e.push(o.x,o.y,o.z),t.push(p[0]*A,p[1]*A,p[2]*A)};if(x){w(.5,0,.8),m.forEach(([S,A])=>w(S,A,1.05));let D=m.length;for(let S=0;S<D;S++)n.push(g,g+1+S,g+1+(S+1)%D)}else m.forEach(([D,S])=>w(D,S,1)),n.push(g,g+1,g+2,g,g+2,g+3)},done(){let a=new qt;a.setIndex(n);for(let[l,c]of[["position",i],["normal",e],["color",t]])a.setAttribute(l,new Et(c,3));return a}}}var QS,GS,VS,Sp,WS,Mp,z0=yn(()=>{ri();zl();({sin:QS,cos:GS,PI:VS}=Math),Sp=z,WS={oval:[[0,0],[.22,.36],[.5,.5],[.78,.3],[1,0],[.78,-.3],[.5,-.5],[.22,-.36]],maple:[[0,0],[.12,.5],[.34,.24],[.62,.62],[.66,.2],[1,0],[.66,-.2],[.62,-.62],[.34,-.24],[.12,-.5]],petal:Array.from({length:10},(i,e)=>{let t=e/10*2*VS,n=e%2?.3:.56;return[.5-GS(t)*n,QS(t)*n]}),plain:[[0,0],[.45,.5],[1,0],[.45,-.5]]};Mp=new Js({colorWrite:!1,depthWrite:!1,side:Ln})});function H0({scene:i,add:e,paint:t,height:n,present:s,wreath:r,snowSlab:o,hang:a,block:l,screen:c,SNOW:u}){let f=(T,_,b,B)=>o(T,_,b,B,T*_>4?5:3),h=new xt,d=[],p=(T,_,b,B=0,I=1,F=.02)=>(T.position.set(_,n(_,b)-F,b),T.rotation.y=B,T.scale.setScalar(I),h.add(T),T.updateMatrixWorld(!0),T),v=(T,_,b,B=.03)=>new so(T,_,b,2,B),m=t(u,{vary:.25});function x(T){let _=new xt,b=3.3,B=2.9,I=1.95,F=1.6,N=.125,O=[],U=[];for(let G=0;G<8;G++){let fe=N+G*.245;for(let ie of[-1,1])O.push(new Ut(N,N,b+.34,9).rotateZ(Ei/2).translate(0,fe,ie*(B/2-N)),new Ut(N,N,B+.3,9).rotateX(Ei/2).translate(ie*(b/2-N),fe+.12,0)),U.push(new Ut(.085,.085,.02,9).rotateX(Ei/2).translate(ie*(b/2-N),fe+.12,B/2+.16))}for(let G=0;G<6;G++){let fe=I+.1+G*.245,ie=b*(1-(fe-I)/F)+.1;if(ie>.3)for(let Z of[-1,1])O.push(new Ut(N,N,ie,9).rotateZ(Ei/2).translate(0,fe,Z*(B/2-N)))}e(_,It(O),t(KS)),e(_,It(U),t("#d8a583"));let X=YS(F,b/2),Q=qS(F,b/2)+.5;for(let G of[-1,1]){let fe=new xt;fe.position.set(0,I+F+.06,0),fe.rotation.z=-G*X,_.add(fe),e(fe,v(Q,.1,B+.7),t(ya),[G*Q/2,0,0]),e(fe,f(Q+.1,B+.86,.3,3+G),m,[G*Q/2,.17,0])}e(_,new Zs(.17,B+.5,6,12).rotateX(Ei/2),m,[0,I+F+.26,0]);let q=[];for(let G=0;G<7;G++)q.push(v(.5+.05*bp(G*5),.21,.5+.05*XS(G*3),.05).rotateY(.12*bp(G*7)).translate(.95,2.45+G*.2,-.55));e(_,It(q),t("#8c7aa8")),e(_,v(.62,.16,.62,.07),m,[.95,3.9,-.55]);let oe=B/2+.02,J=t("#ffc56a",{glow:"#e08a26"}),ce=t(ao);e(_,v(.98,1.68,.1),ce,[-.55,.86,oe]),e(_,v(.8,1.54,.1),t(T),[-.55,.82,oe+.05]),e(_,new Mt(.04,8,6),t(Is),[-.27,.8,oe+.13]);let Y=r();Y.position.set(-.55,1.2,oe+.11),Y.scale.setScalar(1.05),_.add(Y);let ne=(G,fe,ie,Z,ue=.74,ve=.66)=>{let le=new xt;le.position.set(G,fe,ie),le.rotation.y=Z,_.add(le),e(le,v(ue+.16,ve+.16,.08),ce),e(le,new Jn(ue,ve,.06),J,[0,0,.03]),e(le,new Jn(.045,ve,.05),ce,[0,0,.05]),e(le,new Jn(ue,.045,.05),ce,[0,0,.05]),e(le,f(ue+.3,.24,.13,G),m,[0,-ve/2-.08,.1])};ne(.78,1.1,oe,0);for(let G of[-1,1])ne(G*(b/2+.02),1.1,.1,G*Ei/2);return e(_,new Ut(.3,.3,.1,18).rotateX(Ei/2),ce,[0,2.62,oe]),e(_,new Ut(.21,.21,.1,18).rotateX(Ei/2),J,[0,2.62,oe+.03]),e(_,v(1.3,.14,.6),t(ya),[-.55,.04,oe+.3]),e(_,f(1.36,.3,.12,5),m,[-.55,.13,oe+.5]),e(_,v(.13,.2,.13,.02),J,[.14,1.45,oe+.14]),{g:_,eaves:[-1,1].map(G=>[lo(G*(b/2+.3),I+F-g(b/2+.3,F,b),B/2+.42),lo(0,I+F-.02,B/2+.42)]),W:b,D:B}}let g=(T,_,b)=>T*_/(b/2)+.02;function E(T){let _=new xt,b=60,B=10,I=Xl([[0,0,0],[0,T*.4,0],[0,T*.76,0],[.05*T,T*.93,0],[.17*T,T,0],[.3*T,T*.92,0],[.33*T,T*.78,0]],.075,b,B).toNonIndexed(),F=I.attributes.position,N=I.attributes.normal,O=[[[],[]],[[],[]]];for(let U=0;U<F.count;U+=6){let X=U/6,Q=k0(X/B),q=X%B,oe=k0((Q/5+q/B)*1)%2;for(let J=U;J<U+6;J++)O[oe][0].push(F.getX(J),F.getY(J),F.getZ(J)),O[oe][1].push(N.getX(J),N.getY(J),N.getZ(J))}O.forEach(([U,X],Q)=>{let q=new qt;q.setAttribute("position",new Et(U,3)),q.setAttribute("normal",new Et(X,3)),e(_,q,t(Q?mi:ao,{vary:.3}))});for(let U of[-1,1])e(_,new Mt(1,10,8).scale(.13,.075,.05),t(Yl),[U*.1,T*.6,.07],[0,0,U*.45]);return e(_,new Mt(.055,10,8),t(Is),[0,T*.6,.1]),e(_,new Mt(1,14,8).scale(.26,.1,.24),m),_}function w(){let T=new xt,_=new ys;_.moveTo(-.95,.4),_.bezierCurveTo(-1.2,.8,-1.3,1.15,-1.18,1.45),_.bezierCurveTo(-.95,1.5,-.8,1.3,-.68,1.02),_.bezierCurveTo(-.45,.78,.3,.72,.55,.86),_.bezierCurveTo(.8,1.02,.82,1.25,1.02,1.28),_.bezierCurveTo(1.3,1.2,1.18,.62,.8,.4),_.closePath();let b=(I,F)=>new js(_,{depth:I,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:16}).translate(0,0,F);e(T,It([b(.05,.42),b(.05,-.47)]),t(mi)),e(T,v(1.75,.12,.9),t("#8e2f38"),[-.05,.45,0]),e(T,v(.1,.85,.88),t("#8e2f38"),[-1,.92,0],[0,0,.12]),e(T,v(.1,.6,.88),t(mi),[.9,.85,0],[0,0,-.25]);let B=[];for(let I of[-1,1]){B.push(Xl([[-1.35,.1,I*.4],[-.6,.05,I*.4],[.7,.05,I*.4],[1.3,.16,I*.4],[1.58,.5,I*.4],[1.45,.78,I*.4],[1.28,.66,I*.4]],.038,40),Xl([[-1.17,1.5,I*.46],[-.95,1.5,I*.46],[-.7,1.08,I*.46],[-.1,.8,I*.46],[.5,.88,I*.46],[.78,1.2,I*.46],[1.02,1.33,I*.46]],.034,40));for(let F of[-.65,.55])B.push(new Ut(.03,.03,.38,8).translate(F,.24,I*.4))}e(T,It(B),t("#e8b45a",{glow:"#4a2c08"})),e(T,new Mt(1,20,16).scale(.44,.5,.38),t("#b5835f"),[-.5,1,0]),e(T,new Ut(.2,.1,.22,14),t("#b5835f"),[-.5,1.56,0]),e(T,new kn(.12,.03,8,16).rotateX(Ei/2),t(mi),[-.5,1.47,0]);for(let[I,F,N,O,U,X,Q,q]of[[.4,.32,Yl,Is,.15,.5,-.14,.3],[.34,.42,"#f1e4dc",mi,.5,.5,.15,-.3],[.3,.24,"#8a6cb0",ao,.16,.82,-.12,-.2]]){let oe=s(I,F,N,O);oe.position.set(U,X,Q),oe.rotation.y=q,T.add(oe)}return e(T,f(.3,.96,.12,2),m,[-1.08,1.5,0]),T}function D(T){let _=new xt,b=(I,F,N,O,U,X=0)=>new Ut(I,F,N,14).translate(O,U,X),B="#2f2748";return e(_,new Ut(.36,.4,.14,20),t(ya),[0,.1,0]),e(_,It([b(.09,.1,.36,-.12,.34),b(.09,.1,.36,.12,.34),b(.29,.21,.36,0,1.92),b(.3,.3,.05,0,1.74)]),t(B)),e(_,It([b(.09,.09,.24,-.12,.62),b(.09,.09,.24,.12,.62)]),t(ao)),e(_,It([b(.25,.29,.66,0,1.03),b(.075,.085,.56,-.34,1.08),b(.075,.085,.56,.34,1.08)]),t(T)),e(_,It([b(.295,.295,.07,0,.86),...[-1,1].map(I=>new Mt(1,12,8).scale(.14,.07,.13).translate(I*.33,1.38,0)),b(.23,.23,.04,0,2.02),...[.98,1.12,1.26].map(I=>new Mt(.034,8,6).translate(0,I,.27)),new Mt(.07,10,8).translate(0,1.92,.27)]),t("#e8b45a",{glow:"#4a2c08"})),e(_,b(.2,.2,.36,0,1.55),t("#f0b08c")),e(_,It([new Mt(1,14,10).scale(.15,.17,.08).translate(0,1.42,.17),...[-1,1].map(I=>new Mt(1,10,8).scale(.07,.16,.1).translate(I*.2,1.56,-.02))]),t(u)),e(_,It([...[-1,1].map(I=>new Mt(.028,8,6).translate(I*.075,1.63,.19)),...[-1,1].map(I=>new Mt(1,8,6).scale(.08,.025,.03).rotateZ(-I*.3).translate(I*.065,1.52,.2))]),t(B)),e(_,new Mt(1,16,8).scale(.28,.09,.28),m,[0,2.11,0]),_}let S=(T,_)=>{let b=new xt;return e(b,new Mt(T,24,18),t(_,{vary:.3}),[0,T*.82,0]),e(b,new kn(T*.985,T*.06,8,28).rotateX(Ei/2+.25),t(ao),[0,T*.82,0]),e(b,new Ut(T*.22,T*.22,T*.24,12),t("#e8b45a",{glow:"#4a2c08"}),[0,T*1.86,0]),e(b,new kn(T*.13,T*.035,6,14),t(Is),[0,T*2.08,0]),b},A=lo();for(let[T,_,b,B,I]of ql){let{g:F,eaves:N}=x(I);p(F,T,_,b,B,.06),l.push([T,_,2.15*B]),c.push([T,_,2.1*B,-.5,5.2*B]);for(let[O,U]of N)for(let X=0;X<=9;X++)F.localToWorld(A.copy(O).lerp(U,X/9)),(X<9||O.x<0)&&a(A.x,A.y-.05*bp(X/9*Ei*3)**2,A.z,1.5);d.push({x:T,z:_,lamp:F.localToWorld(lo(.3,1.35,2.3)),smoke:F.localToWorld(lo(.95,4.05,-.55))})}{let[T,_,b]=jn.sleigh;p(w(),T,_,b,1.12),l.push([T,_,1.15]),c.push([T,_,1.4,0,1.6])}jn.nut.forEach(([T,_],b)=>{p(D(b?"#3f6f8f":mi),T,_,.5,.92,.05),l.push([T,_,.34])}),jn.cane.forEach(([T,_,b],B)=>{p(E(1.35+.15*(B%3)),T,_,b,1,.05),l.push([T,_,.16])});for(let[T,_,b,B]of jn.ball)p(S(b,B),T,_,T*3).rotateZ(.16),l.push([T,_,b]);jn.gifts.forEach(([T,_],b)=>{for(let[B,I,F,N,O,U,X,Q]of[[.52,.4,mi,ao,0,0,0,.3],[.4,.5,Yl,Is,.5,.14,0,-.4],[.34,.28,"#8a6cb0",Is,.04,0,.4,.8],[.3,.24,"#f1e4dc",mi,.3,.5,0,.2]]){let q=p(s(B,I,F,N),T+O,_+U,Q+b);q.position.y=n(T,_)+X-.01}l.push([T+.22,_+.15,.6])});{let[T,_,b]=jn.sled,B=new xt;for(let F of[-1,0,1])e(B,v(.15,.035,1.15),t("#c98a5e"),[F*.17,.24,0]);for(let F of[-1,1])e(B,Xl([[F*.2,.04,-.6],[F*.2,.03,.4],[F*.2,.12,.72],[F*.2,.3,.72]],.026,20),t(mi));for(let F of[-.35,.3])e(B,v(.5,.05,.07),t(ya),[0,.2,F]);e(B,Xl([[-.2,.28,.72],[0,.16,1.05],[.2,.28,.72]],.014,16,6),t(ao));let I=s(.36,.28,Is,mi);I.position.set(0,.25,-.2),B.add(I),p(B,T,_,b,1.1),l.push([T,_,.5])}{let[T,_,b]=jn.wood,B=new xt,I=[],F=[];for(let N=0;N<4;N++)for(let O=0;O<6-N;O++){let U=(O-(5-N)/2)*.24,X=.13+N*.2;I.push(new Ut(.115,.115,.8,10).rotateX(Ei/2).translate(U,X,0)),F.push(new Ut(.09,.09,.02,10).rotateX(Ei/2).translate(U,X,.4))}e(B,It(I),t("#7a4a4a")),e(B,It(F),t("#d8a583")),e(B,f(1.1,.86,.18,4),m,[0,.86,0],[0,0,0]),p(B,T,_,b,1.1),l.push([T,_,.75])}for(let T of jn.posts){let _=T.map(([b,B])=>{let I=new xt;return e(I,new Ut(.045,.06,1.75,9),t(ya),[0,.85,0]),e(I,new Mt(1,12,8).scale(.11,.075,.11),m,[0,1.75,0]),e(I,new kn(.065,.024,6,14).rotateX(Ei/2),t(mi),[0,1.4,0]),p(I,b,B,0,1,.04),l.push([b,B,.12]),lo(b,n(b,B)+1.62,B)});for(let b=1;b<_.length;b++){let B=_[b-1],I=_[b],F=Math.round(B.distanceTo(I)/.27),N=O=>B.clone().lerp(I,O).setY(B.y+(I.y-B.y)*O-.42*4*O*(1-O));e(h,new _s(new Xi(Array.from({length:9},(O,U)=>N(U/8))),24,.011,5),t(ya));for(let O=1;O<F;O++){let U=N(O/F);a(U.x,U.y-.05,U.z,1.35)}}}h.updateMatrixWorld(!0);let y=new Map;h.traverse(T=>{if(!T.isMesh)return;let _=T.geometry.index?T.geometry.toNonIndexed():T.geometry.clone();for(let b of Object.keys(_.attributes))b!=="position"&&b!=="normal"&&_.deleteAttribute(b);_.applyMatrix4(T.matrixWorld),y.has(T.material)?y.get(T.material).push(_):y.set(T.material,[_])});for(let[T,_]of y)e(i,It(_),T);return d}var Ei,bp,XS,YS,qS,k0,lo,Xl,KS,ya,mi,Is,ao,Yl,_a,Ai,ql,JS,jn,Q0=yn(()=>{ri();dp();da();({PI:Ei,sin:bp,cos:XS,atan2:YS,hypot:qS,floor:k0}=Math),lo=(...i)=>new z(...i),Xl=(i,e,t=20,n=8)=>new _s(new Xi(i.map(s=>lo(...s))),t,e,n),KS="#8f5550",ya="#5a3440",mi="#c4433c",Is="#f0c070",ao="#f6ead8",Yl="#4f8572",_a=1.304,Ai=([i,e,...t])=>[i*_a,e*_a,...t],ql=[[-10.2,-2.5,.6,1,mi],[2.5,-9.3,-.12,1.08,Yl],[-2.5,-10.1,.1,1.05,"#b8683f"],[11.3,2.2,-.55,1,mi]].map(Ai),JS={sleigh:[2.3,-5.9,-.75],nut:[[-10.2,.45],[-8.35,-.2]],sled:[8.7,4.1,.5],wood:[-11.4,3.4,.5],cane:[[1.3,-7.25,.4],[3.55,-7.35,-.4],[8.8,3.15,.7],[10,4.6,.2],[-6.4,.5,-.3],[7.2,6.4,.3]],gifts:[[-.6,-7.7],[9.5,4.7]],ball:[[1.1,-4.8,.34,mi],[.75,-5.25,.22,Is],[.3,-5.5,.3,Yl],[8.3,2.3,.3,"#c97fae"],[7.95,2.8,.2,Is],[-9.9,2.9,.3,Is],[6.8,7.3,.28,mi]],posts:[[[-11.4,1.7],[-9.3,1.8],[-7.6,1.1],[-5.4,1.1]],[[6.3,7.5],[7.6,5.6],[8.2,3.5]],[[.5,-4.5],[1.9,-3.8],[3.1,-6.1]]]},jn=Object.fromEntries(Object.entries(JS).map(([i,e])=>[i,i==="posts"?e.map(t=>t.map(Ai)):typeof e[0]=="number"?Ai(e):e.map(Ai)]))});function G0(i){let e={yaw:0,pitch:0,breath:0,calm:0,sway:0,what:null},t=1.2,n=0,s=0,r=0,o=0,a=0,l=(f,h)=>tM(Cp(h.x-f.x,h.z-f.z)-f.a),c=(f,h)=>jS(h.x-f.x,h.z-f.z),u=(f,h)=>c(f,h)+Tp(l(f,h));return e.step=(f,h,d,p,v)=>{s+=((p?0:v)-s)*Kl(1,f*(p?.22:.5)),n+=f*(1.55+2.6*s),e.breath=Jl(n)*(.75+.5*s),e.calm+=((p?1:0)-e.calm)*(1-$S(-f*(p?1.6:6))),e.sway=Jl(h*.43)*e.calm;let m=0,x=0;if(!p)e.what=null,t=1;else{if(t-=f,e.what&&(a=Tp(l(d,e.what))>1.75||c(d,e.what)>(e.what.big||6.5)?a+f:0,a>.5&&(e.what=null,t=Kl(t,.4))),t<0){let w=i().filter(D=>D!==e.what&&c(d,D)<(D.big||5.5)&&c(d,D)>.5&&Tp(l(d,D))<1.5).sort((D,S)=>u(d,D)-u(d,S));e.what=jh()<.16?null:w[eM(jh()**1.8*Kl(4,w.length))]||null,t=e.what?3+jh()*3.5:1.4+jh()*1.6,a=0}e.what?(m=Dp(-1.05,Kl(1.05,l(d,e.what))),x=Dp(-.32,Kl(.3,.7*Cp(1.4+(d.y||0)-e.what.y,c(d,e.what))))):(m=.3*Jl(h*.31),x=-.08*Dp(0,Jl(h*.23)))}let g=p?13:40,E=p?7:12;r+=((m-e.yaw)*g-r*E)*f,e.yaw+=r*f,o+=((x-e.pitch)*g-o*E)*f,e.pitch+=o*f},e}var Jl,ZS,Tp,Kl,Dp,jS,Cp,$S,jh,eM,tM,V0=yn(()=>{({sin:Jl,cos:ZS,abs:Tp,min:Kl,max:Dp,hypot:jS,atan2:Cp,exp:$S,random:jh,floor:eM}=Math),tM=i=>Cp(Jl(i),ZS(i))});function Y0({scene:i,add:e,paint:t,height:n,snowSlab:s,glow:r,glowTex:o,block:a,SNOW:l,far:c}){let[u,f]=co,h=n(u,f),d=t(l,{vary:.25}),p=(B,I,F,N=0)=>B.translate(u+I,n(u+I,f+F)+N,f+F);a.push(...Rp),e(i,p(new Ut(.5,.56,.05,24),0,0,.01),t("#4a3550"));let v=[],m=[];for(let B=0;B<10;B++){let I=B/10*2*Zl+.1*sr(B*5),F=.125+.025*sr(B*7),N=.6*W0(I),O=.6*sr(I);v.push(p(new gr(F,1).scale(1.15,.85,.95).rotateY(B*1.7),N,O,.06)),B%3!==1&&m.push(p(new Mt(F*.82,10,7).scale(1.1,.4,.95),N*1.05,O*1.05,.06+F*.68))}e(i,It(v),t("#7d6f9c")),e(i,It(m),d);let x=[],g=[];for(let B=0;B<6;B++){let I=B/6*2*Zl+.3,F=.62+.06*sr(B*3),N=O=>O.rotateX(-F).translate(0,.3,.25).rotateY(I).translate(u,h+.02,f);x.push(N(new Ut(.052,.072,.86,9))),g.push(N(new Ut(.044,.044,.02,9).translate(0,.435,0)))}e(i,It(x),t("#6d3f3c",{glow:"#2a0a04"})),e(i,It(g),t("#d8a583")),e(i,new Mt(1,16,8).scale(.3,.1,.3).translate(u,h+.05,f),t("#ff7a2a",{glow:"#e0561a"}));let E=[],w=[],D=[];for(let[B,I,F]of X0){let N=O=>p(O.rotateY(F),B,I,.15);E.push(N(new Ut(.18,.19,1.15,12).rotateZ(Zl/2)));for(let O of[-1,1])w.push(N(new Ut(.145,.145,.02,12).rotateZ(Zl/2).translate(O*.578,0,0)));D.push(N(s(1.02,.3,.1,3+B).translate(0,.18,0)))}e(i,It(E),t("#7a4a4a")),e(i,It(w),t("#d8a583")),e(i,It(D),d);let S={depthWrite:!1,transparent:!0,blending:Yi,blendSrcAlpha:qi,blendDstAlpha:En},A={t:{value:0},at:{value:new z(u,h+.06,f)},size:{value:1}},y=new Ht(new wn(2,1).translate(0,.5,0),new Kt({...S,uniforms:A,blendSrc:Sr,blendDst:$s,vertexShader:"uniform vec3 at;uniform float size;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(at+vec3(0.,q.y*1.75*size,0.),1.);v.x+=q.x*.62;v.z+=.3;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=q.y,x=q.x+(n(vec2(y*2.6-t*2.1,3.))-.5)*1.1*y,tall=.52+.5*n(vec2(x*2.6+7.,t*1.7)),u=y/tall;
 float w=.74*sqrt(min(1.,u*4.+.3))*pow(max(0.,1.-u),.7),f=1.-abs(x)/max(w,1e-3);f+=(n(vec2(x*4.5,y*4.5-t*3.2))-.5)*.9*u;f*=smoothstep(1.02,.8,u);
 float a=smoothstep(.02,.2,f),g=f-u*.42;vec3 c=mix(vec3(.86,.12,.03),vec3(1.25,.33,.05),smoothstep(-.12,.12,g));c=mix(c,vec3(1.5,.66,.14),smoothstep(.16,.3,g));c=mix(c,vec3(1.7,1.2,.5),smoothstep(.42,.58,g));
 gl_FragColor=vec4(c,a*.96*smoothstep(0.,.05,y));}`}));y.frustumCulled=!1,y.renderOrder=3,i.add(y);let T=r(3),_=new Ht(new wn(2,2).rotateX(-Zl/2).scale(2.7,1,2.7).translate(u,h+.05,f),new Kt({...S,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blendSrc:En,blendDst:En,uniforms:{map:{value:o},k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float k;varying vec2 q;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}));_.renderOrder=2,_.layers.set(c),i.add(_),T.position.set(u,h+.55,f);let b=0;return{x:u,z:f,lamp:new z(u,h+.8,f+.15),power:1,draw(B,I){let F=this.power=1+.09*sr(B*7.1)+.06*sr(B*11.7+1)+.05*sr(B*17.3);A.t.value=B,A.size.value=.97+.06*sr(B*2.3),T.scale.setScalar(2.5*F*(1+.4*I)),T.material.opacity=.55+.4*I,_.material.uniforms.k.value=F*(.16+.34*I)},sparks(B,I){Math.random()<B*9&&I(1,[u,h+.55,f],[.12,1.5,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.07,.13],light:2.4,life:[.9,2.1],fall:-.1,wide:.38,spot:.14}),(b-=B)<0&&(b=.7,I(1,[u,h+1.35,f],[.2,.6,.05],{color:["#cfc3ea"],shape:"mist",size:[.2,.32],life:[2.2,3.4],fall:-.04,wide:.1,spot:.06}))}}}var Zl,sr,W0,co,X0,Rp,q0=yn(()=>{ri();da();({PI:Zl,sin:sr,cos:W0}=Math),co=[-1.3,-.75],X0=[[-1.5,.15,1.45],[-.5,-1.42,.3],[1.12,-1.05,-.75]],Rp=[[...co,.62],...X0.flatMap(([i,e,t])=>[-.32,.32].map(n=>[co[0]+i+n*W0(t),co[1]+e-n*sr(t),.24]))]});function K0(i,{LAMP:e,LAMPS:t,lamps:n,ambient:s,embers:r=6}){let o={t:{value:0},cx:{value:0},dark:{value:0},day:{value:new z(1,1,1)},lp:n,rch:bs},a=new Kt({uniforms:o,vertexShader:rM(e),fragmentShader:oM,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:En,blendDst:$s,blendSrcAlpha:qi,blendDstAlpha:En}),l=new at,c=(v,m)=>{let x=new ta,g=new wn(2,2);x.index=g.index,x.setAttribute("position",g.attributes.position),x.instanceCount=v.length;let E={};for(let[S,A]of[["base",3],["tint",3],["vel",4],["look",4],["seed",4]]){let y=E[S]=new as(new Float32Array(v.length*A),A);m&&(y.usage=yh),x.setAttribute(S,y)}let w=(S,{at:A,color:y,light:T=1,move:_,shape:b,size:B,vel:I,when:F=0,seed:N=[Rr(),Rr(),Rr(),Rr()]})=>{l.set(y),E.base.set(A,S*3),E.tint.set([l.r*T,l.g*T,l.b*T],S*3),E.vel.set(I,S*4),E.look.set([sM[b],B,iM[_],F],S*4),E.seed.set(N,S*4)};v.forEach((S,A)=>w(A,S));let D=new Ht(x,a);return D.frustumCulled=!1,D.renderOrder=4,i.add(D),{put:w,at:E}},u=[];for(let{n:v,at:m,color:x,size:g,vel:E,...w}of s)for(let D=0;D<v;D++)u.push({...w,at:m?m():[Sn(-13,13),Sn(0,9),Sn(-7.5,5)],color:[].concat(x)[D%[].concat(x).length],size:Sn(...g),vel:E()});for(let v=0;v<t;v++)for(let m=0;m<r;m++)u.push({at:[0,0,0],color:m%3?"#ff9a3c":"#ffd27a",light:2.2,move:"ember",shape:"glow",size:Sn(.09,.15),vel:[v,0,0,0]});c(u);let f=96,h=c(Array.from({length:f},()=>({at:[0,-9,0],color:"#fff",move:"toss",shape:"dot",size:0,vel:[0,0,0,-99]})),!0),d=0,p=!1;return{toss(v,[m,x,g],[E,w,D],{color:S,shape:A="flake",size:y=[.03,.05],wide:T=.6,life:_=[.8,1.5],fall:b=1.2,light:B=1,spot:I=.16}){for(let F=0;F<v;F++)h.put(d,{at:[m+Sn(-I,I),x,g+Sn(-I,I)],color:[].concat(S)[nM(Rr()*[].concat(S).length)],light:B,move:"toss",shape:A,size:Sn(...y),vel:[E+Sn(-T,T),w*Sn(.6,1.3),D+Sn(-T,T),o.t.value],seed:[Sn(..._),Rr(),Rr(),b]}),d=(d+1)%f;p=!0},draw(v,m){o.t.value=v,o.cx.value=m;let x=o.dark.value=gn.n,g=gn.red*.35;if(o.day.value.set(1-.8*x,1-.74*x-.12*g,1-.56*x-.3*g),p){p=!1;for(let E of Object.values(h.at))E.needsUpdate=!0}}}}var Rr,nM,Sn,iM,sM,rM,oM,J0=yn(()=>{ri();fa();({random:Rr,floor:nM}=Math),Sn=(i,e)=>i+(e-i)*Rr(),iM={drift:0,hover:1,ember:2,toss:3},sM={glow:0,flake:1,fluff:2,star:3,dot:4,mist:5},rM=i=>`attribute vec3 base,tint;attribute vec4 vel,look,seed;uniform float t,cx,dark;uniform vec3 day;varying vec2 q;varying vec3 c;varying vec2 k;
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
 vec4 v=viewMatrix*vec4(p,1.);v.xy+=o*s*(a>0.?1.:0.);gl_Position=projectionMatrix*v;}`,oM=`varying vec2 q;varying vec3 c;varying vec2 k;
void main(){float r=length(q),a=0.,g=0.;if(r>1.||k.y<=0.)discard;
 if(k.x<.5){g=exp(-r*r*16.)*1.5+exp(-r*r*4.)*.28*(1.-r);}
 else if(k.x<1.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.65)));}
 else if(k.x<2.5){vec2 d=q-vec2(0.,-.15);float n=atan(d.x,d.y),l=length(d),fan=smoothstep(1.35,1.1,abs(n)),ray=smoothstep(.35,.95,cos(n*8.));a=fan*smoothstep(1.,.8,l)*(ray*.8+.22);a=max(a,fan*smoothstep(.17,.05,abs(l-.88))*.7);
  a=max(a,smoothstep(.075,.03,abs(q.x))*step(-.9,q.y)*step(q.y,-.1)*.8);a=max(a,smoothstep(1.,.6,length((q-vec2(0.,-.84))*vec2(9.,6.))));}
 else if(k.x<3.5){vec2 e=abs(q);g=exp(-r*r*40.)*1.3+(exp(-e.x*26.)*exp(-e.y*4.)+exp(-e.y*26.)*exp(-e.x*4.))*(1.-r);}
 else if(k.x<4.5){a=smoothstep(1.,.55,r);}
 else a=.3*smoothstep(1.,.0,r);
 gl_FragColor=vec4(c*(a+g)*k.y,a*k.y);}`});var cx={};_o(cx,{make:()=>SM});function dM(i){let e=new un(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ki,wrapS:Ii,wrapT:Ii,anisotropy:4}),t=new Kt({depthTest:!1,vertexShader:Fp,fragmentShader:"varying vec2 v;"+Ea+`
void main(){vec2 p=v*16.;vec4 o=vec4(.5,.5,.5,1.);vec2 c=floor(p);
 float e0=(mix(vn(p*7.),vn((p-vec2(16.,0.))*7.),smoothstep(15.,16.,p.x))-.5)*.5*smoothstep(0.,.4,min(p.y,16.-p.y));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),t=mod(g,16.);float r=h21(t+.5),s=h21(t+17.3),q=h21(t+41.7);
  vec2 d=p-g-.5-(vec2(r,s)-.5)*.7;float a=(q-.5)*1.3,x=cos(a),y=sin(a);d=vec2(d.x*x+d.y*y,d.y*x-d.x*y);
  o.rgb=mix(o.rgb,vec3(r,s,q),smoothstep(1.,.9,length(d/vec2(1.12,.46))+e0));}
 gl_FragColor=o;}`}),n=new Ht(new wn(2,2),t);n.frustumCulled=!1;let s=new yi;s.add(n),i.setRenderTarget(e),i.render(s,new Oi),i.setRenderTarget(null),Qp.value=e.texture}function Ft(i,{glow:e=0,freq:t=1.3,vary:n=.6,own:s=!1}={}){let r=[i,e,t,n,s].join();if(Ip[r])return Ip[r];let o=new vr({color:i,emissive:e});return o.onBeforeCompile=a=>{a.uniforms.lp=Br,a.uniforms.wv=Lp,a.uniforms.wk=tf,a.uniforms.edge=Ul,a.uniforms.rch=bs,a.uniforms.wm=Lh,a.uniforms.bk=ox,a.uniforms.dabs=Qp,a.uniforms.own=s===!0||!s?ax:Up[s-2],a.uniforms.fbt=hs,a.uniforms.fq={value:t},a.uniforms.vy={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 q=vec4(transformed,1.);vec3 qn=objectNormal;
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
        #endif
        vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*qn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 wm[5];uniform mat4 own;uniform float fq,vy;vec4 DB=vec4(.5);`+Ea+Hp+lx+rx).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
gl_FragColor.a=0.;`:""}`)},o.customProgramCacheKey=()=>"ice"+(s>1?"deer":s),Ip[r]=o}function Ot(i,e,t,n=[0,0,0],s=[0,0,0],r=1){let o=new Ht(e,t);return o.position.set(...n),o.rotation.set(...s),typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function j0(i,e,t,n=0,s=6){let r=new so(i,t,e,s,t*.48),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a),u=o.getZ(a),f=ct(Rn(l)/i,Rn(u)/e)*2;o.setY(a,c+(c>0?.12*t*kp(l*2+n,u*2):-.55*t*ct(0,f-.72)*(1.1+qe(l*5+u*4+n)*1.3)))}return r.computeVertexNormals(),r}function Np(i,e){Ls=i;let t=[],n=[];for(let r=0;r<8;r++){let o=r*2.4,a=r?Yt(.25,.62):0,l=Yt(-.2,.45)+(r?0:.3),c=Yt(.42,.62),u=new gr(c,e),f=u.attributes.position;for(let h=0;h<f.count;h++){let d=f.getX(h),p=f.getY(h),v=f.getZ(h),m=1+.09*kp(d*6+r,v*6+p*5);f.setXYZ(h,d*m,p*m,v*m)}t.push(u.translate(cn(o)*a,1.25+l,qe(o)*a)),n.push(u.clone().scale(.93,.62,.93).translate(0,(1.25+l)*.38+c*.47,0))}let s=r=>{let o=A0(It(r.map(a=>(a.deleteAttribute("normal"),a.deleteAttribute("uv"),a))),1e-4);return o.computeVertexNormals(),o};return[s(t),s(n)]}function mM(i,e){let t=new xt,[n,s]=Np(e,4);return Ot(t,new Ut(.08,.12,.9,8),Ft("#6a3a3c"),[0,.4,0]),Ot(t,n,Ft("#5f68b8")),Ot(t,s,Ft(Ir,{vary:.3})),t.scale.setScalar(i),t}function AM(i,e,t,n,s,r=o=>o){let o=[];for(let a=0;a<e;a++){let l=a/(e-1),c=i*.345*(1-l*.7),u=i*(e>5?.25:.28),f=i*(.075+.665*l),h=Yt(0,6.28),d=m=>new xr(m.map(x=>new ge(...x)),t);n.push(r(d([[c*.5,.035*u],[c*.93,-.035*u],[c,.015*u],[c*.965,.075*u],[c*.5,.52*u],[.001,u]]).translate(0,f,0)));let p=d([[c*.72,.27*u],[c*.83,.215*u],[c*.82,.265*u],[c*.47,.62*u],[.001,1.05*u]]),v=p.attributes.position;for(let m=0;m<v.count;m++){let x=v.getX(m),g=v.getZ(m),E=zp(g,x),w=Gt(.45,.8,At(x,g)/c),D=1+.055*w*(qe(E*5+h)+.7*qe(E*8+h*2));v.setX(m,x*D),v.setZ(m,g*D),v.setY(m,v.getY(m)-w*.05*u*qe(E*5+h))}p.computeVertexNormals(),s.push(r(p.translate(0,f,0))),o.push([c,f,u])}return o}function gM(i,e){Ls=e;let t=new xt,n=[],s=[],r=[],o=i>3;AM(i,o?6:5,o?64:36,n,s).forEach(([c,u,f],h)=>{let d=(o?17:10)-h*(o?2:1);for(let p=0;p<d;p++){let v=p*6.283/d+h+Yt(-.07,.07),m=c*Yt(.74,.97);r.push([cn(v)*m,u+(c-m)/c*f+.075*f+.02,qe(v)*m])}}),Ot(t,new Ut(.03*i,.036*i,i*.16,10).translate(0,i*.05,0),Ft("#6a3a3c")),Ot(t,It(n),Ft($0.green)),Ot(t,It(s),Ft($0.snow,{vary:1})).castShadow=!1;let l=new ys(Array.from({length:10},(c,u)=>{let f=u*hn/5+hn/2,h=(u%2?.42:1)*.085*i**.6;return new ge(cn(f)*h,qe(f)*h)}));return Ot(t,new js(l,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ft("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:t,bulbs:r}}function xM(i,e){Ls=e;let t=O0(),n=[],s=[],r=new mn,o=new mn,a=new mn,l=new mn,c=new mn,u=new mn,f=new xt,h=[],d=[],p=[],v=ct(5,Math.round(i*1.9)),m=i*.33;for(let D=0;D<v;D++){let S=D/v,A=m*(1-S)**.85+.05,y=i*(.12+.8*S),T=i*.9/v*1.75,_=Yt(0,6.28),b=22;{let F=new cs(A*.72,T,18,2,!0).translate(0,y+T*.5,0);h.push(F),d.push(new cs(A*.95,T*.7,14,1,!0).translate(0,y+T*.2,0))}let B=Math.round(4+A*9);for(let[F,N]of[[0,0],[1,.5]])for(let O=0;O<B;O++){let U=_+(O+.35*D+N)/B*6.283,X=A*(F?.8:1+.1*qe(U*7+_)),Q=y+T*(F?.52:.36),q=.16*i/3*(.6+A*.5),oe=i>3?1:.6,J=ne=>r.set(cn(U)*X*ne,Q-(q+T*.3)*ne+q*.75*ne*ne*ne,qe(U)*X*ne),ce=Math.round((5+X*9)*oe),Y=(.09+.055*A)*(i>3?1:.8);if(!(qe(U)<-.45)){l.set(cn(U),.75,qe(U)).normalize(),c.set(cn(U),-.25,qe(U)).normalize(),u.set(-qe(U),0,cn(U));for(let ne=0;ne<=ce;ne++)for(let G of ne===ce?[0]:[-1,1,.25]){let fe=.22+.78*ne/ce,ie=(.55+.6*fe)*Yt(.82,1.2);J(fe),o.copy(c).multiplyScalar(G===.25?.8:.75).addScaledVector(u,G===.25?Yt(-.4,.4):G).add(a.set(0,G===.25?.55:Yt(-.28,.08),0)).normalize();let Z=Y*Yt(.85,1.3)*(1.25-.45*fe);t.leaf("plain",r,o,a.set(0,1,0),l,Z*1.25,Z*.36,[ie*.95,ie,ie*Yt(.85,1.02)],.45)}if(Ps()<.85){let ne=Yt(.3,.5),G=Yt(.82,1),fe=4,ie=Y*Yt(.75,1.1),Z=n.length/3;for(let ue=0;ue<=fe;ue++){let ve=ne+(G-ne)*ue/fe,le=qe(hn*(.12+.82*ue/fe))*ie*Yt(.85,1.15);J(ve);for(let[Ge,$]of[[-1,0],[-.45,.72],[.45,.72],[1,0]])n.push(r.x+u.x*Ge*le,r.y+.02+$*le*.55,r.z+u.z*Ge*le)}for(let ue=0;ue<fe;ue++)for(let ve=0;ve<3;ve++){let le=Z+ue*4+ve;s.push(le,le+1,le+4,le+1,le+5,le+4)}}}}let I=Math.round(4+A*9);for(let F=0;F<I;F++){let N=_+(F+.35*D)/I*6.283,O=1+.1*qe(N*7+_);p.push([cn(N)*A*O*.97,y+T*.36-(.16*i/3*(.6+A*.5)*.25+T*.3)+.05*qe(F*2.4)-.02,qe(N)*A*O*.97])}}Ot(f,new Ut(.05*i/3,.07*i/3,i*.3,8).translate(0,i*.1,0),Ft("#5a3440"));let x=new qt().setAttribute("position",new Et(n,3));x.setIndex(s),x.computeVertexNormals(),Ot(f,It(h),Ft("#23483f",{vary:.8}));let g=Ft("#478270",{vary:.8});g.side=Ln,g.vertexColors=!0,Ot(f,t.done(),g).castShadow=!1,Ot(f,It(d),Mp);let E=Ot(f,x,Ft(Ir,{vary:.31}));E.material.side=Ln,E.castShadow=!1;let w=new ys(Array.from({length:10},(D,S)=>{let A=S*hn/5+hn/2,y=(S%2?.42:1)*.085*i**.6;return new ge(cn(A)*y,qe(A)*y)}));return Ot(f,new js(w,{depth:.05,bevelEnabled:!1}).translate(0,0,-.025),Ft("#ffe2a0",{glow:"#ffb03c"}),[0,i*1.03,0]).castShadow=!1,{g:f,bulbs:p}}function Op(i,e,t,n){let s=new xt;Ot(s,new so(i,e,i,2,.02),Ft(t,{vary:.3}),[0,e/2,0]);for(let[r,o]of[[i*1.02,i*.18],[i*.18,i*1.02]])Ot(s,new Jn(r,e*1.03,o),Ft(n),[0,e/2,0]);for(let r of[-1,1])Ot(s,new kn(i*.15,i*.045,6,14),Ft(n),[r*i*.13,e+i*.1,0],[0,0,r*.7]);return s}function vM(){let i=new xt,e=[[.075,.035],[.118,.075],[.142,.14],[.146,.2],[.134,.265],[.1,.325],[.07,.345]].map(n=>new ge(...n));Ot(i,new xr(new Xr(e).getPoints(18),20),Ft("#ffd9ae",{glow:"#ff8f3e",vary:.5}));let t=[new Ut(.092,.104,.042,18).translate(0,.021,0),new Ut(.062,.086,.036,18).translate(0,.358,0),new kn(.05,.009,6,18).translate(0,.418,0)];for(let n=0;n<6;n++)t.push(new _s(new Xi(e.map(s=>new mn(s.x*1.02,s.y,0))),14,.0055,5).rotateY(n*hn/3+.3));return Ot(i,It(t.map(n=>n.toNonIndexed())),Ft("#5a3440")),i}function yM(){let i=Op(.3,.23,"#c97fae","#ffd9a0");return Ot(i,new Mt(.045,12,8),Ft("#ffe6cc",{glow:"#ff9c50"}),[0,.27,0]),i}function ex(i,e,t){e.updateMatrixWorld(!0);let n=[];return e.traverse(s=>{if(!s.isMesh)return;let r=new Fi(s.geometry.clone().applyMatrix4(s.matrixWorld),s.material,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,i.add(r),n.push(r)}),{set(s,r){for(let o of n)o.setMatrixAt(s,r)},done(s){for(let r of n)r.count=s,r.visible=s>0,r.instanceMatrix.needsUpdate=!0}}}function _M(){let i=new xt,e=[],t=[];for(let n=0;n<46;n++){let s=n/46*6.283,r=.17+Yt(-.03,.03);e.push(new Mt(1,6,5).scale(.055,.026,.03).rotateZ(s+Yt(.4,1.6)).translate(cn(s)*r,qe(s)*r,Yt(-.02,.035))),n%7===0&&t.push(new Mt(.022,8,6).translate(cn(s)*.17,qe(s)*.17,.05))}Ot(i,It(e),Ft("#3f7564")),Ot(i,It(t),Ft("#ff8f78",{glow:"#a82a20"}));for(let n of[-1,1])Ot(i,new Mt(1,10,8).scale(.07,.04,.025),Ft("#c4433c"),[n*.055,-.17,.05],[0,0,n*.5]);return i}function tx(i){let e=[],t=[],n=0;for(let r=-44;r<=44.01;r+=.25,n++){let o=ix(r),a=sx(r)+i;for(let l of[o-a,o+a])e.push(fn.x+r*fn.c+l*fn.s,-(fn.z-r*fn.s+l*fn.c),0);if(n){let l=(n-1)*2;t.push(l+1,l+3,l+2,l+1,l+2,l)}}let s=new qt;return s.setAttribute("position",new Et(e,3)),s.setIndex(t),s.computeVertexNormals(),s}async function EM(i,e,t=12,n=6e3){let s=new Map,r=new mn,o=new vt;i.updateMatrixWorld(!0),i.traverseVisible(a=>{let l=a.material;if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||!(l.isMeshLambertMaterial||l===Mp)||l.transparent||a.matrixWorld.determinant()<=0)return;let c=[l.uuid,a.castShadow,a.receiveShadow,a.layers.mask,a.renderOrder].join(),u=s.get(c);u||s.set(c,u=[]),u.push(a)});for(let a of s.values()){await e();let[l]=a,c=l.material.vertexColors,u=a.reduce((E,w)=>E+w.geometry.attributes.position.count,0),f=new Float32Array(u*3),h=new Float32Array(u*3),d=c&&new Float32Array(u*3).fill(1),p=new Map,v=0,m=a.reduce((E,w)=>E+(w.geometry.index||w.geometry.attributes.position).count,0),x=m>n*3;for(let E of a){let{position:w,normal:D,color:S}=E.geometry.attributes,A=E.geometry.index;o.getNormalMatrix(E.matrixWorld);for(let y=0;y<w.count;y++)r.fromBufferAttribute(w,y).applyMatrix4(E.matrixWorld).toArray(f,(v+y)*3),r.fromBufferAttribute(D,y).applyMatrix3(o).normalize().toArray(h,(v+y)*3),d&&S&&(d[(v+y)*3]=S.getX(y),d[(v+y)*3+1]=S.getY(y),d[(v+y)*3+2]=S.getZ(y));for(let y=0,T=(A||w).count;y<T;y+=3){let _=v+(A?A.getX(y):y),b=v+(A?A.getX(y+1):y+1),B=v+(A?A.getX(y+2):y+2),I=x?ln((f[_*3]+f[b*3]+f[B*3])/3/t)*1e3+ln((f[_*3+2]+f[b*3+2]+f[B*3+2])/3/t):0,F=p.get(I);F||p.set(I,F=[]),F.push(_,b,B)}v+=w.count,E.removeFromParent()}let g={position:new pn(f,3),normal:new pn(h,3),...d&&{color:new pn(d,3)}};for(let E of p.values()){let w=new qt,D=new Li;for(let A in g)w.setAttribute(A,g[A]);w.setIndex(u>65535?new Ks(E,1):new qs(E,1));for(let A of E)D.expandByPoint(r.fromArray(f,A*3));w.boundingBox=D,w.boundingSphere=D.getBoundingSphere(new Wi);let S=new Ht(w,l.material);S.castShadow=l.castShadow,S.receiveShadow=l.receiveShadow,S.renderOrder=l.renderOrder,S.layers.mask=l.layers.mask,S.matrixAutoUpdate=!1,i.add(S)}}}async function SM(i,e,t,n={}){let s=n.rest||(()=>{});dM(i);let r=new yi;r.background=new at("#b48bb4"),r.fog=new rl("#a585bd",35,56);let o=new El("#fff",hn*1.12);o.position.set(-11,9.5,-9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(o,o.target),await s();let a=new wn(2,2,260,194).rotateX(-hn/2),l=a.attributes.position;await s();for(let P=0;P<l.count;P++){let k=l.getX(P),j=l.getZ(P),te=44*k*(.4+.6*k*k),re=34*j*(.33+.67*j*j);l.setX(P,te),l.setZ(P,re),l.setY(P,Nn(te,re))}await s(),a.computeVertexNormals();{let P=Ot(r,a,Ft(Ir,{freq:.6,vary:.35}));P.castShadow=!1,P.renderOrder=1}let c=[[an[0],an[1]-1,2.9,0,7]],u=[],f=(P,k,j,te=0,re=1)=>(P.position.set(k,Nn(k,j)-.02,j),P.rotation.y=te,P.scale.setScalar(re),r.add(P),P),h=[[2.1,23,-9.9,4.9],[1.8,29,9.8,7.3],[2.2,31,-9.4,-7.4],[2,41,5.9,-10.9],[1.9,53,11.2,-1.9]].map(([P,k,j,te])=>[P,k,j*_a,te*_a]),d=(P,k,j)=>rr(P,k)>.9&&!Rp.some(([te,re])=>At(P-te,k-re)<1)&&At(P-co[0],k-co[1])>2&&At(P-oi[0],k-oi[1])>j&&At(P-an[0],k-an[1])>4.6&&At(P-Bp[0],k-Bp[1])>1.8&&!ql.some(([te,re])=>At(P-te,k-re)<3.1||k>re&&k-re<6&&Rn(P-te)<2.4)&&!h.some(([,,te,re])=>At(P-te,k-re)<1.7)&&![jn.sleigh,jn.sled,jn.wood,...jn.nut,...jn.cane,...jn.gifts,...jn.ball,...jn.posts.flat()].some(([te,re])=>At(P-te,k-re)<1.5),p=0;for(let[P,k,j]of[[-13.4,-4.6,1.35],[-10.4,-5.2,1.15],[-7.6,-5.6,1.3],[4.4,-4.6,1.15],[7.4,-4.8,1.4],[10.4,-4.7,1.25],[13.6,-5.4,1.45],[16.8,-4.9,1.3],[20,-5.6,1.4],[-12,4.7,1.3],[-8.6,4.5,1.2],[-4.8,5.4,1.05],[2.2,4.6,1.05],[7.8,4.7,1.15],[10.6,5.4,1.4],[13.8,4.7,1.3],[17,5.6,1.45],[2.6,9.4,1.35],[8.6,8.6,1.3],[12,8.4,1.35]]){let te=P*_a,re=k*1.15,Ie=fn.x+te*fn.c+re*fn.s,Ve=fn.z-te*fn.s+re*fn.c;d(Ie,Ve,1.8)&&(await s(),f(mM(j,16+p*3),Ie,Ve,p*1.7),u.push([Ie,Ve,.42*j]),c.push([Ie,Ve,1.05*j,.5*j,2.6*j]),p++)}{let P=[[],[],[]],k=[[],[],[]],j=[],te=[];for(let re=0;re<5;re++)await s(),te.push([Np(301+re*7,3),Np(301+re*7,2)]);Ls=2718;for(let re=0,Ie=0;re<104&&Ie<9e3;Ie++){let Ve=Yt(-31,31),Ae=Yt(-29,6),Me=1.5+2.9*Ps()**1.5,Ye=Me*1.1,Pe=Yt(.55,.98);if(!(Ae<-14.5||Rn(Ve)>17.4)||rr(Ve,Ae)<.9+Ye||!d(Ve,Ae,3)||ql.some(([vn,In])=>At(Ve-vn,Ae-In)<3.6+Ye)||u.some(([vn,In,ns])=>At(Ve-vn,Ae-In)<ns+Ye*.6)||j.some(([vn,In,ns])=>At(Ve-vn,Ae-In)<(ns+Ye)*Pe))continue;let Qe=Ae<-19||Rn(Ve)>23,rt=Nn(Ve,Ae)-.16*Me,Qt=Yt(0,6.28),sn=Yt(.92,1.2),Nt=te[ln(Ps()*5)][Qe?1:0],rn=vn=>vn.scale(Me,Me*sn,Me).rotateY(Qt).translate(Ve,rt,Ae),[xn,Qi,vi]=Qe?k:P;vi.push(rn(new Ut(.08,.12,.9,7).translate(0,.4,0))),xn.push(rn(Nt[0].clone())),Qi.push(rn(Nt[1].clone())),j.push([Ve,Ae,Ye]),u.push([Ve,Ae,.3+Me*.2]),re++,re%8===0&&await s()}for(let[re,Ie,Ve]of[P,k])for(let Ae of[Ot(r,It(Ve),Ft("#6a3a3c")),Ot(r,It(re),Ft("#525aa8")),Ot(r,It(Ie),Ft(Ir,{vary:.3}))])Ae.castShadow=re===P[0]&&Ae.material!==Ft("#6a3a3c"),re===k[0]&&Ae.layers.set(uo)}Ls=99,await s();{let P=[],k=new Mt(1,14,9);for(let j=0;j<300;j++){let te=Yt(-21,21),re=Yt(-13,14),Ie=Yt(.08,.3),Ve=Ps()*3;rr(te,re)>.75&&!ql.some(([Ae,Me])=>At(te-Ae,re-Me)<2.2)&&P.push(k.clone().scale(Ie*1.4,Ie*.7,Ie).rotateY(Ve).translate(te,Nn(te,re)+Ie*.1,re))}Ot(r,It(P),Ft(Ir)).layers.set(uo)}{let[P,k]=Bp,j=Nn(P,k),te=new xt;te.position.set(P,j-.05,k),te.rotation.y=.35,r.add(te);for(let[re,Ie]of[[.46,.4],[.33,1.03],[.23,1.5]])Ot(te,ef,Ft(Ir,{vary:.25}),[0,Ie,0],[0,0,0],re);for(let re of[-1,1])Ot(te,ef,Ft("#2a2346"),[re*.075,1.56,.2],[0,0,0],.028);for(let re of[.95,1.1])Ot(te,ef,Ft("#2a2346"),[0,re,.325],[0,0,0],.03);Ot(te,new cs(.04,.2,10).rotateX(hn/2),Ft("#ff8a4a",{glow:"#a83a10"}),[0,1.5,.31]),Ot(te,new kn(.25,.055,8,20).rotateX(hn/2),Ft("#c4433c"),[0,1.3,0]),u.push([P,k,.5])}let v=Pp.map(()=>[]),m=[],x=(P,k,j,te=1)=>v[ln(Ps()*10)%7%4].push([P,k,j,te]),g=new xt,E=Pp.map(()=>[]),w=[];r.add(g),g.position.set(an[0],Nn(...an)-.04,an[1]),g.scale.setScalar($l),await s();for(let[P,k,j,te]of[[5.9,7,...an],...h]){await s();let{g:re,bulbs:Ie}=P>3?xM(P,k):gM(P,k),Ve=Nn(j,te)-.04;if(u.push([j,te,P>3?3.1:P*.2]),P>3){g.add(re);for(let Ae of Ie)E[ln(Ps()*10)%7%4].push([...Ae,1.55]);w.push([0,P*1.03,0,P]);continue}re.position.set(j,Ve,te),r.add(re),c.push([j,te,P*.36,0,P*1.1]);for(let Ae of Ie)x(Ae[0]+j,Ae[1]+Ve,Ae[2]+te,1);m.push([j,Ve+P*1.03,te,P])}await s();let D=H0({scene:r,add:Ot,paint:Ft,height:Nn,present:Op,wreath:_M,snowSlab:j0,hang:x,block:u,screen:c,SNOW:Ir}),S={value:0};await s();for(let[P,k,j]of[[r,v,m],[g,E,w]]){let te=k.flatMap((Qe,rt)=>Qe.map(Qt=>[...Qt,...Pp[rt]])),re=te.length,Ie=new Float32Array(re+j.length).map(()=>Ps()),Ve="uniform float t;attribute float ph;float tw(){float a=.5+.5*sin(t*(2.1+2.6*fract(ph*7.3))+ph*6.283),b=.5+.5*sin(t*.63+ph*23.);return .12+.88*pow(a,2.2)*(.55+.45*b);}",Ae=new Fi(new Mt(1,8,6),new Kt({uniforms:{t:S},vertexShader:Ve+"varying vec3 c;varying float k;void main(){k=tw();c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c*.42,c*1.25+.42*k,k),1.);}"}),re),Me=new Fi(new wn(2,2),new Kt({uniforms:{t:S},transparent:!0,depthWrite:!1,blending:Yi,blendSrc:En,blendDst:En,blendSrcAlpha:qi,blendDstAlpha:En,vertexShader:Ve+"varying vec3 c;varying float k;varying vec2 q;void main(){k=tw();c=instanceColor;q=position.xy;float s=length(instanceMatrix[0].xyz);vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=q*s*(.75+.35*k);v.z+=.12;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 c;varying float k;varying vec2 q;void main(){float r=length(q),e=smoothstep(1.,.35,r);vec2 a=abs(q);float g=exp(-r*r*8.)*.85,x=exp(-a.x*34.)*exp(-a.y*3.4)+exp(-a.y*34.)*exp(-a.x*3.4);gl_FragColor=vec4((c*g*k+mix(c,vec3(1.,.95,.8),.5)*x*smoothstep(.4,.9,k)*1.7)*e,0.);}"}),re+j.length),Ye=new ht,Pe=new at;te.forEach(([Qe,rt,Qt,sn,Nt,rn],xn)=>{Ae.setMatrixAt(xn,Ye.makeScale(.042*sn,.048*sn,.042*sn).setPosition(Qe,rt,Qt)),Ae.setColorAt(xn,Pe.set(rn).lerp(new at(Nt),.35)),Me.setMatrixAt(xn,Ye.makeScale(.2*sn,.2*sn,.2*sn).setPosition(Qe,rt,Qt)),Me.setColorAt(xn,Pe.set(rn))}),j.forEach(([Qe,rt,Qt,sn],Nt)=>{let rn=.19*sn;Me.setMatrixAt(re+Nt,Ye.makeScale(rn,rn,rn).setPosition(Qe,rt,Qt)),Me.setColorAt(re+Nt,Pe.set("#ffb848"))});for(let Qe of[Ae,Me])Qe.geometry.setAttribute("ph",new as(Ie,1)),Qe.frustumCulled=!1,P.add(Qe);Me.renderOrder=3}await s();for(let[P,k,j,te,re,Ie,Ve]of[[.56,.42,"#b8434a","#f6e2c4",-1.9,1.5,.3],[.42,.56,"#4f8572","#f0c98a",-1.25,1.75,-.4],[.48,.32,"#f1e4dc","#c4433c",1.85,1.5,.7]]){let Ae=Op(P,k,j,te);Ae.position.set(re,Nn(an[0]+re,an[1]+Ie)-Nn(...an)+.02,Ie),Ae.rotation.y=Ve,g.add(Ae),u.push([an[0]+re*$l,an[1]+Ie*$l,P*$l*.75])}let A=320,y=new Fi(new Mt(1,10,5).scale(.058,.01,.115),Ft("#b3a6dc"),A),T=new ht,_=new Pi,b=new Xn,B=new mn(1,1,1),I=new mn,F=new mn(0,0,0),N=new mn;for(let P=0;P<A;P++)y.setMatrixAt(P,T.compose(N.set(0,-9,0),b.identity(),F));y.frustumCulled=!1,y.layers.set(uo),r.add(y);let O=0,U=new Xn,X=new mn(0,1,0),Q=new mn,q=(P,k,j,te=1)=>{if(rr(P,k)<.26)return;let re=Nn(P,k);Q.set(re-Nn(P+.1,k),.1,re-Nn(P,k+.1)).normalize(),U.setFromUnitVectors(X,Q),y.setMatrixAt(O++%A,T.compose(N.set(P,re+.001,k),b.setFromEuler(_.set(0,j,0)).premultiply(U),I.setScalar(te))),y.instanceMatrix.needsUpdate=!0};await s();let oe=new Ql(tx(.25),{textureWidth:256,textureHeight:256,clipBias:.002,shader:{name:"ice",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lp:{value:null},rp:{value:new mn(0,0,-9)},bk:{value:0},dabs:{value:null},fbt:{value:null},rch:{value:3.4},moon:{value:null},edge:{value:null},wv:{value:null},wk:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:wM}});oe.rotation.x=-hn/2,oe.material.side=Ln,oe.frustumCulled=!1,r.add(oe);let J=oe.material.uniforms;J.lp.value=Br.value,J.bk.value=ox.value,J.dabs.value=Qp.value,J.fbt.value=hs.value,J.moon.value=Fh.value,J.edge.value=Ul.value,J.wv.value=Lp.value;let ce=new Ht(tx(.25),new yl({color:"#15124a",opacity:.42,depthWrite:!1,fog:!1}));ce.rotation.x=-hn/2,ce.position.y=.005,ce.receiveShadow=!0,ce.frustumCulled=!1,r.add(ce),await s();let Y=(()=>{let P=document.createElement("canvas");P.width=P.height=128;let k=P.getContext("2d"),j=k.createRadialGradient(64,64,0,64,64,64);j.addColorStop(0,"rgba(255,214,140,1)"),j.addColorStop(.12,"rgba(255,170,80,.55)"),j.addColorStop(.4,"rgba(255,120,60,.14)"),j.addColorStop(1,"rgba(255,100,60,0)"),k.fillStyle=j,k.fillRect(0,0,128,128);let te=new cl(P);return te.colorSpace=ui,te})(),ne=P=>{let k=new al(new Ko({map:Y,blending:Yi,blendSrc:Sr,blendDst:En,blendSrcAlpha:qi,blendDstAlpha:En,depthWrite:!1,transparent:!0,fog:!1}));return k.scale.setScalar(P),r.add(k),k};await s();let G=Y0({scene:r,add:Ot,paint:Ft,height:Nn,snowSlab:j0,glow:ne,glowTex:Y,block:u,SNOW:Ir,far:uo}),fe=[...D,G];await s(),await EM(r,s),await s();let ie=60,Z=8,ue={lamp:ex(r,vM(),ie),gift:ex(r,yM(),ie)},ve=new Fi(new wn(2,2),new Kt({uniforms:{map:{value:Y}},transparent:!0,depthWrite:!1,blending:Yi,blendSrc:En,blendDst:En,blendSrcAlpha:qi,blendDstAlpha:En,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=instanceMatrix[1].y;vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*instanceMatrix[0].x;v.z+=.2;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ie);ve.frustumCulled=!1,ve.renderOrder=3,ve.count=0,r.add(ve);let le=new Fi(new wn(2,2).rotateX(-hn/2),new Kt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:Yi,blendSrc:En,blendDst:En,blendSrcAlpha:qi,blendDstAlpha:En,uniforms:{map:{value:Y}},vertexShader:"varying vec2 q;varying float k;void main(){q=uv;k=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,0.,position.z,1.);}",fragmentShader:"uniform sampler2D map;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);gl_FragColor=vec4(c.rgb*c.a*k,0.);}"}),ie);le.frustumCulled=!1,le.renderOrder=2,le.count=0,le.layers.set(uo),r.add(le);let Ge=new Ht(new wn(1,1).rotateX(-hn/2),new Kt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{k:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(.07,.05,.24,k*smoothstep(1.,.1,length(q)));}",blending:Yi,blendSrc:Sr,blendDst:$s,blendSrcAlpha:qi,blendDstAlpha:En}));Ge.renderOrder=2,r.add(Ge),await s();let $=b0({add:Ot,ball:ef,capsule:pM,paint:Ft},!1,D0());$.root.scale.setScalar(1.06),r.add($.root);let ye=ne(1.25),Ee=[],Ke=P=>(k,j,te)=>rr(k,j)>.35&&Rn(k)<Vn.x&&Rn(j)<Vn.z&&!u.some(([re,Ie,Ve])=>At(k-re,j-Ie)<Ve+te)&&![...zn,...Ee].some(re=>{if(re===P())return!1;let Ie=At(k-re.x,j-re.z);return Ie<(re.size?.95:.55)&&Ie<At(P().x-re.x,P().z-re.z)});for(let[P,k]of[{at:Ai([-.4,-2.3,.9]),red:!0,horn:1},{at:Ai([-3.1,.9,1.7]),size:.9},{at:Ai([-4.2,1.3,2.4]),size:.62,lead:1},{at:Ai([6.6,5.2,-1.2]),size:1.06,horn:1,coat:"#b97c5c"},{at:Ai([8.8,5.7,-2]),size:.92,coat:"#d6a077"},{at:Ai([8.2,6.6,-2.4]),size:.6,lead:4,coat:"#dba982"}].entries()){await s();let j=I0({add:Ot,paint:Ft,scene:r,glow:ne,tag:P+2,own:Up[P],height:fs,free:Ke(()=>j),...k,lead:k.lead&&Ee[k.lead]});Ee.push(j)}for(let P of[{kind:"rabbit",fur:"#a9785f",at:Ai([6,5.6,-2])},{kind:"rabbit",fur:"#e0bd9a",at:Ai([6.9,4.4,-1.2]),scale:.9},{kind:"rabbit",fur:"#8d82ad",at:Ai([-7.6,3.6,1]),scale:1.05},{kind:"fox",fur:"#dc7a3e",at:Ai([-.6,-6.3,.4]),scale:1.1}]){await s();let k=Ee.length,j=U0({add:Ot,paint:Ft,scene:r,tag:k+2,own:Up[k],height:fs,free:Ke(()=>j),...P});Ee.push(j)}let Le=Ee[0],Je=9,He=40,it=Array.from({length:Je},(P,k)=>new mn(oi[0],Nn(...oi)+1.4-k*.07,oi[1])),st=new Fi(new Mt(1,12,8),Ft("#f6ead8",{own:!0}),He);st.castShadow=!0,st.frustumCulled=!1,r.add(st),Ls=5;let bt=new Js({color:"#fff4e6",fog:!1,depthWrite:!1});await s();let V=Array.from({length:600},()=>[Yt(-11,11),Yt(0,11),Yt(-11,11),.014+.034*Ps()**2.2,Yt(.45,.95),Yt(0,6)]),nn=new Fi(new gr(1,0),bt,V.length);nn.frustumCulled=!1,nn.layers.set(uo),r.add(nn);let _t=Array.from({length:60},()=>({p:new mn(0,-9,0),v:new mn,life:0})),$t=0,De=new Fi(new Mt(1,6,4),new Js({color:"#e9e2ff",fog:!1}),_t.length);De.frustumCulled=!1,r.add(De);let Rt=new hi(27,1,1,90);Rt.layers.enable(uo),oe.getReflectionCamera(Rt).layers.set(0);let Xe=new Kt({depthTest:!1,uniforms:{a:{value:null},d:{value:null},bl:{value:null},bs:{value:1},px:{value:new ge},f:{value:33},size:{value:new ge},fbt:hs},vertexShader:Fp,fragmentShader:"uniform sampler2D a,d,bl;uniform vec2 px,size;uniform float f,bs;varying vec2 v;"+Ea+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){vec4 A=texture2D(a,v),B=texture2D(bl,v);vec3 s=mix(A.rgb,B.rgb,max(smoothstep(.3,1.5,coc(z(v))),smoothstep(.14,.5,B.a)));gl_FragColor=vec4(s,A.a);}`}),gt=new yi,L=new Oi,C=new Ht(new wn(2,2),Xe);C.frustumCulled=!1,gt.add(C);let K=P=>new un(1,1,{type:Fn,depthBuffer:!1,...P}),we=K(),me=K(),Ce=K(),Fe=K(),de=K(),pe=K(),Re=K({type:Zn}),Ze=K({minFilter:Zt,magFilter:Zt}),H=K({minFilter:Zt,magFilter:Zt}),he=K({type:Zn,minFilter:Zt,magFilter:Zt});Xe.uniforms.bl.value=Fe.texture;let Se=de,be=pe,Te=(P,k,j={})=>new Kt({depthTest:!1,depthWrite:!1,defines:j,uniforms:k,vertexShader:Fp,fragmentShader:P}),Be=(P,k)=>{C.material=P,i.setRenderTarget(k),i.render(gt,L)},ft={value:tc.look},_e=Te(`uniform sampler2D a,d;uniform vec2 px;uniform float f,bs;varying vec2 v;
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 void main(){float z0=z(v),c0=coc(z0);vec3 s=texture2D(a,v).rgb;float w=1.;
 for(int i=1;i<BLUR;i++){float r=sqrt(float(i)/float(BLUR)),g=float(i)*2.39996;vec2 u=v+vec2(cos(g),sin(g))*r*px*6.5*bs;float zi=z(u),c=coc(zi);
  float k=smoothstep(r*6.5-1.,r*6.5+.5,zi>z0+1.?min(c,c0):c);s+=min(texture2D(a,u).rgb,vec3(2.5))*k;w+=k;}
 gl_FragColor=vec4(s/w,(w-1.)/float(BLUR-1));}`,{a:Xe.uniforms.a,d:Xe.uniforms.d,px:Xe.uniforms.px,f:Xe.uniforms.f,bs:Xe.uniforms.bs},{BLUR:18}),lt={a:{value:we.texture},d:Xe.uniforms.d,px:Xe.uniforms.px,size:Xe.uniforms.size,f:Xe.uniforms.f,bs:Xe.uniforms.bs,m:{value:null},look:ft,fbt:hs},$e="uniform sampler2D a,d,m;uniform vec2 px,size;uniform float f,look,bs;varying vec2 v;"+Ea+`
 float z(vec2 u){float k=texture2D(d,u).x*2.-1.;return 180./(91.-k*89.);}
 float coc(float q){q-=f;float g=6.*(1.-bs);return q>0.?clamp((q-3.2-g)/7.,0.,1.)*4.6:clamp((-q-3.-g)/5.,0.,1.)*6.5;}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 soft(vec3 c){return clamp(c,vec3(0.),vec3(2.5));}
 `,ze=Te($e+`float L(float x,float y){return sqrt(lum(soft(texture2D(a,v+vec2(x,y)*px*1.5).rgb)));}
 void main(){float A=L(-1.,-1.),B=L(0.,-1.),C=L(1.,-1.),D=L(-1.,0.),E=L(1.,0.),F=L(-1.,1.),G=L(0.,1.),H=L(1.,1.);
 float x=C+2.*E+H-A-2.*D-F,y=F+2.*G+H-A-2.*B-C;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,lt),wt=Te($e+"uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/11.);s+=texture2D(m,v+dir*px*float(i)*1.7)*k;w+=k;}gl_FragColor=s/w;}",{...lt,dir:{value:new ge}}),An=Te("uniform sampler2D m,old;uniform vec2 shift;uniform float k;varying vec2 v;void main(){gl_FragColor=mix(texture2D(old,v-shift),texture2D(m,v),k);}",{m:lt.m,old:{value:null},shift:{value:new ge},k:{value:1}}),gi=`vec4 t=texture2D(m,v);float q=sqrt((t.x-t.y)*(t.x-t.y)+4.*t.z*t.z),l1=.5*(t.x+t.y+q),an=l1>1e-5?q/(t.x+t.y+1e-5):0.;
 vec2 e=vec2(l1-t.x,-t.z);e=length(e)>1e-5?normalize(e):vec2(.8,.6);if(e.x<0.)e=-e;
 vec2 rest=normalize(vec2(.88,-.47));e=normalize(mix(rest*sign(dot(e,rest)+1e-4),e,smoothstep(.004,.05,l1)));
 float me=1.-texture2D(a,v).a,R=look*mix(2.09,4.62,clamp(coc(z(v))/5.,0.,1.))*mix(1.,.38,me),A=1.+an*1.1;vec2 X=e*R*A*bs,Y=vec2(-e.y,e.x)*R/A*bs;
`,Ba=Te($e+"void main(){"+gi+` vec4 sum=vec4(0.);
 for(int k=0;k<6;k++){vec3 mu=vec3(0.),s2=vec3(0.);float w=0.;
  for(int i=0;i<TAPS;i++){float fi=float(i),r=(fi+.35)/float(TAPS),th=(float(k)+(fract(fi*.618+.2)-.5)*.9)*1.0472;
   vec2 o=(X*cos(th)+Y*sin(th))*sqrt(r);vec3 c=sqrt(soft(texture2D(a,v+o*px).rgb));mu+=c;s2+=c*c;w+=1.;}
  mu/=w;s2=abs(s2/w-mu*mu);float g=1./(1.+pow(700.*(s2.r+s2.g+s2.b),4.));g+=1e-6;sum+=vec4(mu,1.)*g;}
 vec3 o=sum.rgb/sum.w;o*=o;
 vec3 pt=soft(texture2D(a,v).rgb);o=mix(o,pt*1.1,smoothstep(.75,1.15,pt.r)*smoothstep(1.35,1.9,pt.r/(pt.b+.05))); // 작은 불빛은 뭉개지 않는다
 o=mix(vec3(lum(o)),o,1.12);o*=mix(vec3(1.),vec3(.72,.66,.9),smoothstep(.55,1.15,length((v-.5)*vec2(1.3,1.5))*1.25));
 o=clamp(o,0.,1.);o=mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031,o));gl_FragColor=vec4(o,1.-me);}`,lt,{TAPS:2}),fo=Te($e+"void main(){"+gi+" gl_FragColor=vec4(e,R,1.);}",lt),lc=new Uint8Array(65536);Ls=19;for(let P=0;P<65536;P++)lc[P]=Ps()*256;let Ns=new mr(lc,256,256,oa);Ns.wrapS=Ns.wrapT=Ii,Ns.magFilter=Ns.minFilter=Kn,Ns.needsUpdate=!0;let bn={c0:{value:Re.texture},f0:{value:Ze.texture},b:{value:3},k:{value:tc.power},gr:{value:tc.stroke},ice:{value:new ge},body:{value:new ge},size:lt.size,px:lt.px,tx:{value:new ge},grit:{value:Ns},look:ft,fbt:hs,st:{value:H.texture},fr:{value:he.texture},ice0:{value:new ge},body0:{value:new ge},ice1:{value:new ge},body1:{value:new ge}},ts="uniform sampler2D c0,f0,grit,st,fr;uniform float b,k,gr,look;uniform vec2 size,px,ice,body,tx,ice0,body0,ice1,body1;varying vec2 v;"+Ea+`
 float gn(vec2 p){return texture2D(grit,p/256.).r;}
`,po=Te(ts+`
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
 layer(P,at,here,30.*cell,0.,1.);layer(P,at,here,17.*cell,7.,2.2);gl_FragColor=S/(Sw+1e-6)*Se;}`,bn),Ia=Te(ts+`
 vec2 bristle(vec2 P,vec2 e,vec2 n,float wd){float h=0.,g=0.;for(int i=-3;i<=3;i++){vec2 s=P+e*float(i)*2.9;h+=gn(s*.62*wd);g+=gn((s+n*1.1)*.62*wd);}return vec2(h,h-g)/7.;}
 void main(){vec4 here=texture2D(c0,v),F=texture2D(f0,v);float me=step(here.a,.5);
 vec2 at=mix(ice,body,me),P=v*size-at,e=normalize(F.xy+1e-5),n=vec2(-e.y,e.x);
 vec4 D=texture2D(st,v);
 float wd=mix(1.,.55,clamp((F.z/max(look,.01)-2.3)/6.,0.,1.));
 // 새로 그을 때 털 자국이 바뀌는 정도도 강도를 따른다(35%에서 전부 바뀜). 섞으면서 옅어진 만큼 되살린다
 float nw=min(1.,k/.385);vec2 h=bristle(P+floor(D.xy*41.)*13.,e,n,wd);
 if(nw<1.){h=(mix(bristle(P,e,n,wd),h,nw)-vec2(.5,0.))/sqrt(nw*nw+(1.-nw)*(1.-nw))+vec2(.5,0.);}
 gl_FragColor=vec4((h.x+.25)/1.5,h.y+.5,0.,1.);}`,bn),Pa=Te(ts+`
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
 o+=(fb(P*.45)-.47)*.05;gl_FragColor=vec4(o,1.);}`,bn);function mo(P,k,j){let te=ct(1,ln(P*ec.pic)),re=ct(1,ln(k*ec.pic));for(let Ie of[we,Re,Ze])Ie.setSize(te,re);Fe.setSize(ct(1,te>>1),ct(1,re>>1));for(let Ie of[me,Ce,de,pe])Ie.setSize(ct(1,te>>2),ct(1,re>>2));_e.defines.BLUR!==j.blur&&(_e.defines.BLUR=j.blur,_e.needsUpdate=!0),bn.tx.value.set(1/te,1/re),he.setSize(P,k),H.setSize(ct(1,ln(Dt*j.marks)),ct(1,ln(Dn*j.marks)))}let Ao=(P,k)=>(P.project(Rt),k.set((P.x*.5+.5)*Dt,(P.y*.5+.5)*Dn)),go=new mn,Os=new ge,Nr=new mn(oi[0],0,oi[1]-3),lr=new ge,La=new ge,cc=new ge,Fa=0,Ua=0,uc=0,R=!1,W=null;function ae(P,k){let j=k||!P,te=uc++%3;if(Fa+=P,Ua+=P,Ao(go.copy(Nr),lr),At(Nr.x-Wt.x,Nr.z-Wt.z)>7&&(cc.copy(lr),Nr.set(Wt.x,0,Wt.z-1.5),Ao(go.copy(Nr),lr),La.add(cc).sub(lr)),bn.ice.value.copy(lr).add(La),Ao(go.set(M.x,M.y+.8,M.z),bn.body.value),Be(_e,Fe),Be(Xe,we),j||te===0){Be(ze,me),lt.m.value=me.texture,wt.uniforms.dir.value.set(1,0),Be(wt,Ce),lt.m.value=Ce.texture,wt.uniforms.dir.value.set(0,1),Be(wt,me),lt.m.value=me.texture;let re=An.uniforms;re.old.value=be.texture,re.k.value=k?1:1-jl(-Ua*5),re.shift.value.set((bn.ice.value.x-Os.x)/Dt,(bn.ice.value.y-Os.y)/Dn),Be(An,Se),[Se,be]=[be,Se],Os.copy(bn.ice.value),Ua=0,lt.m.value=be.texture,Be(fo,Ze)}lt.m.value=be.texture,Be(Ba,Re),lt.m.value=null,(j||te===1)&&(bn.b.value+=Fa/tc.period,Fa=0,bn.ice0.value.copy(bn.ice.value),bn.body0.value.copy(bn.body.value),Be(po,H)),(j||te===2)&&(bn.ice1.value.copy(bn.ice.value),bn.body1.value.copy(bn.body.value),Be(Ia,he)),Be(Pa,W)}let ee=new un(8,2,{depthBuffer:!1}),se=Te("uniform sampler2D c;uniform vec4 r;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(c,r.xy+v*r.zw).rgb,1.);}",{c:{value:Re.texture},r:{value:new Ct}}),Ue=new Uint8Array(64),je=async(P,k,j,te)=>(se.uniforms.r.value.set(P,k,j,te),Be(se,ee),i.setRenderTarget(null),await i.readRenderTargetPixelsAsync(ee,0,0,8,2,Ue),Ue),Ne=(P,k)=>{let j=cn(Tn),te=qe(Tn),re=(Pe,Qe)=>{let rt=Pe*j-Qe*te,Qt=33-(Pe*te+Qe*j);return[rt,Qt]},Ie=[Nn(...an)+6.35*$l,an[1]],Ve=[M.y,ct(M.z,1.5)],Ae=0,Me=22;for(let Pe=0;Pe<12;Pe++){let Qe=([sn,Nt])=>{let[rn,xn]=re(sn-.4,Nt-Ae);return rn/xn*66/Me},rt=Qe(Ie),Qt=Qe(Ve);Me*=(rt-Qt)/(P-k),Me=ct(16,yt(40,Me)),Ae-=((Qe(Ie)+Qe(Ve))/2-(P+k)/2)*Me/2/te}let Ye=wa(an[0],M.x,.5);return{x:Ye,z:Ae+1.4,size:ct(Me,(ct(Rn(M.x-Ye),Rn(an[0]-Ye)+1.6)+1.9+.45*ct(0,Rn(an[0]-Ye)-6))*2/Rt.aspect)}},ke=t()?0:1,nt=null,ot=null,Tt=!1,tt=!1,ut,on=18,en=null,Vt=!1,Tn=.66,et=.1,Bn=0,Dt=0,Dn=0,On=()=>{let P=getComputedStyle(document.documentElement);return[P.scrollPaddingTop,P.scrollPaddingRight,P.scrollPaddingBottom,P.scrollPaddingLeft].map(k=>parseFloat(k)||0)},Or=[0,0,0,0];function bi(P=Bn){Bn=P,Or=On(),Dt=ot?540:ct(1,e.clientWidth),Dn=ot?960:ct(1,e.clientHeight);let k=Z0[Bn],j=ot?2:n.dpr||yt(ec.dpr,ct(1,devicePixelRatio||1)),te=yt(j,nx(26e5/(Dt*Dn))),re=ct(1,ln(Dt*te)),Ie=ct(1,ln(Dn*te));(e.width!==re||e.height!==Ie)&&i.setDrawingBufferSize(Dt,Dn,te);let Ve=ct(1,ln(re*ec.pic)),Ae=ct(1,ln(Ie*ec.pic)),Me=!R&&ut&&ut.width===Ve&&ut.height===Ae&&ut.samples===k.edge;R=!1,Me||(ut&&(ut.depthTexture.dispose(),ut.dispose()),ut=new un(Ve,Ae,{type:Fn,samples:k.edge,depthTexture:new ls(Ve,Ae)})),oe.getRenderTarget().setSize(ct(1,ln(re*k.mirror)),ct(1,ln(Ie*k.mirror))),Xe.uniforms.a.value=ut.texture,Xe.uniforms.d.value=ut.depthTexture,Xe.uniforms.px.value.set(1/Dt,1/Dn),Xe.uniforms.size.value.set(Dt,Dn),mo(re,Ie,k),Rt.aspect=Dt/Dn,Vt=Rt.aspect>1.15;let Ye=Vt?10:12*ct(1,.6/Rt.aspect);Tn=Vt?.6:.66,en=null,Rt.clearViewOffset(),on=Ye,Xe.uniforms.bs.value=ct(.55,yt(1,Dn/Ye/85)),Me||(Di=!0),ki=!0}let xi=K0(r,{LAMP:Hp,LAMPS:nc,lamps:Br,ambient:[{n:170,shape:"star",move:"hover",color:["#ffffff","#ffe6f0","#cfe0ff"],light:1.5,size:[.12,.22],at:()=>[Sn(-14,14),Sn(.3,3.4),Sn(-10,8)],vel:()=>[Sn(.2,.5),Sn(.2,.5),Sn(.2,.5),.3]},{n:90,shape:"dot",move:"drift",color:["#ffffff","#e6ddff"],size:[.02,.036],vel:()=>[Sn(1,2),Sn(-.06,.04),0,Sn(.7,1.3)]}]}),Pt=0,Cn=!1,Ti=ep(r),St=G0(()=>[{x:G.x,z:G.z,y:G.lamp.y,big:7},{x:an[0],z:an[1],y:5.5,big:12},...zn.map(P=>({x:P.x,z:P.z,y:P.y+.2+P.up})),...Ee.map(P=>({x:P.x,z:P.z,y:P.y+1.1*P.size,big:7})),...u.filter(([P,k])=>At(P-M.x,k-M.z)<9).map(([P,k])=>({x:P,z:k,y:Nn(P,k)+1,big:9}))]),M={x:oi[0],z:oi[1],y:Nn(...oi),vx:0,vz:0,a:hn,yaw:0,ph:0,spin:0,spinV:0,spinT:0,give:0,path:[],ice:0,drop:!1,run:!1,runK:0,fall:0,wasIce:!1,glide:!1,careK:0,skid:0,skidK:0,foot:0,next:1,hurry:0,hurryK:0,dash:0,doom:!1,nerve:1,best:99,stuck:0,tries:0,cap:0,ax:0,az:0,turn:0},dt=2,Di=!0,um=1,ki=!0,hc=!1,fc=null,Wx=new mn(0,1,0),zn=[],dc=Array.from({length:Z},()=>({w:null,k:0})),hm=(P,k,j,te,re)=>{let Ie=j-an[0],Ve=te-an[1],Ae=At(Ie,Ve);Ae<3.8&&Ae>.01&&(j=an[0]+Ie/Ae*3.8,te=an[1]+Ve/Ae*3.8);for(let[Ye,Pe,Qe,rt,Qt]of c){let sn=Pe-te,Nt=j-Ye;sn>rt&&sn<Qt&&Rn(Nt)<Qe&&(j=Ye+(Nt<0?-Qe:Qe))}[j,te]=cf(j,te,.15);let Me={id:P,kind:k,x:j,z:te,y:fs(j,te),turn:(j*7.3+te*3.1)%.9,born:re,mark:-9,lit:re<0,up:0};if(k!=="gift"){let Ye=Rn(qe(j*12.9+te*78.2)*437.5)%1,Pe=.3;Me.tall=1.5+.45*Ye,Me.beat=Ye*6.283,Me.lean=new Xn().setFromUnitVectors(Wx,new mn(fs(j-Pe,te)-fs(j+Pe,te),2*Pe,fs(j,te-Pe)-fs(j,te+Pe)).normalize())}return zn.push(Me),ki=!0,Me},Xx=P=>{for(let k=zn.length-1;k>=0;k--)zn[k].id!=null&&!P.some(j=>j.id===zn[k].id)&&zn.splice(k,1);for(let k of P.slice(-ie+1)){if(zn.some(te=>te.id===k.id))continue;let j=zn.find(te=>te.id==null&&At(te.x-k.x,te.z-k.z)<.02);j?j.id=k.id:hm(k.id,k.kind,k.x,k.z,k.fresh?dt:-9)}for(let k of dc)k.w&&!zn.includes(k.w)&&(k.w=null,k.k=0);ki=!0,t()&&(dt+=2,ur(.03))},cf=(P,k,j=.25)=>{[P,k]=fM(P,k);for(let[te,re,Ie]of u){let Ve=P-te,Ae=k-re,Me=At(Ve,Ae),Ye=Ie+j;if(Me<Ye){let Pe=Me>1e-4?Ye/Me:1;P=te+(Me>1e-4?Ve:Ye)*Pe,k=re+(Me>1e-4?Ae:0)*Pe}}return[P,k]},xo=.24,Hi=ln(Vn.x*2/xo)+1,fm=ln(Vn.z*2/xo)+1,uf=P=>[P%Hi*xo-Vn.x,ln(P/Hi)*xo-Vn.z],hf=(P,k,j=.27)=>Rn(P)<=Vn.x&&Rn(k)<=Vn.z&&!u.some(([te,re,Ie])=>At(P-te,k-re)<Ie+j),cr=Array.from({length:Hi*fm},(P,k)=>hf(...uf(k)));{let P=new Uint8Array(cr.length),k=[ln((oi[1]+Vn.z)/xo)*Hi+ln((oi[0]+Vn.x)/xo)];for(P[k[0]]=1;k.length;){let j=k.pop(),te=j%Hi;for(let re of[te&&j-1,te<Hi-1&&j+1,j-Hi,j+Hi])re!==!1&&cr[re]&&!P[re]&&(P[re]=1,k.push(re))}P.forEach((j,te)=>{cr[te]=!!j})}let pc=(P,k)=>!u.some(([j,te,re])=>{let Ie=k[0]-P[0],Ve=k[1]-P[1],Ae=ct(0,yt(1,((j-P[0])*Ie+(te-P[1])*Ve)/(Ie*Ie+Ve*Ve||1)));return At(P[0]+Ie*Ae-j,P[1]+Ve*Ae-te)<re+.27}),dm=(P,k,j)=>{let te=-1,re=1e9;for(let Ie=0;Ie<cr.length;Ie++)if(j(Ie)){let[Ve,Ae]=uf(Ie),Me=At(Ve-P,Ae-k);Me<re&&(re=Me,te=Ie)}return te},pm=(P,k)=>{let j=[M.x,M.z];if(hf(P,k,.27)&&pc(j,[P,k]))return[[P,k]];let te=dm(...j,Qe=>cr[Qe]),re=new Float32Array(cr.length).fill(1e9),Ie=new Int32Array(cr.length).fill(-1),Ve=[[te]];re[te]=0;for(let Qe=0;Qe<Ve.length;Qe++)for(let rt of Ve[Qe]||[]){if(ln(re[rt]*2)!==Qe)continue;let Qt=rt%Hi,sn=ln(rt/Hi);for(let Nt=-1;Nt<=1;Nt++)for(let rn=-1;rn<=1;rn++){let xn=Qt+Nt,Qi=sn+rn,vi=Qi*Hi+xn;if(xn<0||Qi<0||xn>=Hi||Qi>=fm||!cr[vi])continue;let vn=re[rt]+(Nt&&rn?1.414:1);vn<re[vi]-.001&&(re[vi]=vn,Ie[vi]=rt,(Ve[ln(vn*2)]||=[]).push(vi))}}let Ae=dm(P,k,Qe=>re[Qe]<1e9),Me=[];for(let Qe=Ae;Qe>=0;Qe=Ie[Qe])Me.unshift(uf(Qe));hf(P,k,.27)&&pc(Me.at(-1),[P,k])&&Me.push([P,k]);let Ye=[],Pe=j;for(let Qe=0;Qe<Me.length;){let rt=Me.length-1;for(;rt>Qe&&!pc(Pe,Me[rt]);)rt--;Ye.push(Pe=Me[rt]),Qe=rt+1}return Ye},ff=(P,k,j=!0)=>{[P,k]=cf(P,k,.45),M.a=$h(M.a+M.spin),M.spin=M.spinV=0,M.run=At(P-M.x,k-M.z)>Yn.far,M.path=pm(P,k),M.best=99,M.stuck=M.tries=0,M.drop=hc,hc=!1,j&&rr(P,k)<0&&J.rp.value.set(P,k,dt)},mm="lamp",zr=(P,k,j,te,re)=>{for(let Ie=0;Ie<P;Ie++){let Ve=_t[$t++%_t.length];Ve.p.set(k,M.y+.03,j),Ve.v.set(te+(Math.random()-.5)*.7,.35+Math.random()*.7,re+(Math.random()-.5)*.7),Ve.life=.5+Math.random()*.3}},Am=()=>{let P=qe(M.a),k=cn(M.a),j=P>=-.2?1:-1,te=hm(null,mm,M.x+P*.28-k*j*.46,M.z+k*.28+P*j*.46,dt);fc={x:te.x,z:te.z},Le.visit(te.x,te.z,M);for(let re of Ee)re!==Le&&re.notice(te.x,te.z)},gm=()=>{M.drop&&(mm=M.drop,M.drop=!1,rr(M.x,M.z)<-.1?(M.spinV=M.yaw>=0?1:-1,M.spinT=0,M.spin=0,zr(8,M.x,M.z,M.vx*.6,M.vz*.6)):(M.give=qh,Am()))};function xm(P){let k=rr(M.x,M.z)<-.1;M.ice+=((k?1:0)-M.ice)*yt(1,P*5);let j=0,te=0;if(M.path.length&&!M.spinV&&!M.give&&!M.fall){let[Ae,Me]=M.path[0],Ye=Ae-M.x,Pe=Me-M.z,Qe=At(Ye,Pe),rt=M.path.length===1,Qt=At(M.vx,M.vz);if(Qe<(rt?k?.4:.12:pc([M.x,M.z],M.path[1])?ct(k?.8:.3,Qt*.34):.3)&&(!rt||!k||Qt<.4))M.path.shift(),M.best=99,M.stuck=0,rt&&gm();else{let sn=k?M.glide?ct(Yn.top,Qt):M.hurry?Yn.rush:Yn.careful:M.cap+=((M.run?Yn.run:Yn.walk)-M.cap)*yt(1,P*3.2),Nt=rt?yt(sn,k?.15+Qe*.5:.16+Qe*1.55):sn;j=Ye/Qe*Nt,te=Pe/Qe*Nt}if(M.path.length){let sn=At(M.path[0][0]-M.x,M.path[0][1]-M.z);sn<M.best-.05?(M.best=sn,M.stuck=0):(M.stuck+=P)>1.2&&(M.stuck=0,M.best=99,++M.tries>6?(M.path=[],gm()):M.path=pm(...M.path.at(-1)))}}else M.stuck=0;if((!M.path.length||k)&&(M.cap=yt(Yn.run,At(M.vx,M.vz))),M.hurry=M.fall?0:ct(0,M.hurry-P),M.hurryK+=((k&&M.hurry?1:0)-M.hurryK)*yt(1,P*6),M.glide=k&&(!M.hurry||M.fall>0)&&(M.run||At(M.vx,M.vz)>Yn.glide||M.fall>0),k&&!M.fall&&!M.spinV&&!M.give){let Ae=At(M.vx,M.vz),Me=(!M.wasIce&&Ae>4?40:0)+ct(0,Ae-2.4)*.1;Math.random()<Me*P&&(M.fall=1e-4,M.glide=!0,zr(14,M.x,M.z,M.vx*.5,M.vz*.5))}if(k&&!M.wasIce&&(M.next=.8+Math.random()*.9),M.skid){let Ae=M.skid;M.skid+=P,M.skid>Yn.skid?M.skid=0:Ae<.42&&M.skid>=.42&&k&&!M.spinV&&!M.fall&&(M.doom||Math.random()<1/8)&&(M.fall=1e-4,M.glide=!0,M.doom=!1,zr(12,M.x,M.z,M.vx*.5,M.vz*.5));let Me=1+.5*Gt(.3,0,M.skid)-.75*Gt(.3,.6,M.skid)*Gt(1.25,.85,M.skid);M.skid&&!M.glide&&(j*=Me,te*=Me)}else if(k&&!M.fall&&!M.spinV&&!M.give&&M.path.length&&!M.hurry){let Ae=At(M.vx,M.vz),Me=M.path.at(-1),Ye=ln(M.ph/hn);if(M.next-=Ae*P,M.next<0&&Ae>.55&&At(Me[0]-M.x,Me[1]-M.z)>1.4&&(M.glide||Ye!==Pt)){M.skid=1e-4,M.next=2.8+Math.random()*2.4,M.foot=Ye%2?1:0,M.glide||(M.vx*=1.4,M.vz*=1.4);let Pe=M.foot?1:-1;zr(9,M.x+qe(M.a)*.3+cn(M.a)*.09*Pe,M.z+cn(M.a)*.3-qe(M.a)*.09*Pe,M.vx*.9,M.vz*.9)}}if(M.dash=k&&M.hurry&&!M.fall&&At(M.vx,M.vz)>1.3?M.dash+P:0,M.dash>M.nerve&&!M.skid&&!M.spinV&&!M.give&&(M.skid=1e-4,M.doom=!0,M.dash=0,M.nerve=.8+Math.random()*.8,M.foot=ln(M.ph/hn)%2?1:0,zr(10,M.x,M.z,M.vx*.8,M.vz*.8)),M.skid||(M.doom=!1),M.skidK=Gt(0,.15,M.skid)*Gt(.84,.42,M.skid),k&&!M.glide){let Ae=1-jl(-P*2.6);M.vx+=(j-M.vx)*Ae,M.vz+=(te-M.vz)*Ae}else if(k){let Ae=j-M.vx,Me=te-M.vz,Ye=At(Ae,Me),Pe=M.path.length&&!M.spinV&&!M.fall?yt(Ye,Yn.push*P):0;Ye>1e-4&&(M.vx+=Ae/Ye*Pe,M.vz+=Me/Ye*Pe);let Qe=jl(-P*(M.fall?.9:Yn.slip));M.vx*=Qe,M.vz*=Qe}else{let Ae=M.fall?3:5,Me=yt(1,P*15);M.ax+=((j-M.vx)*Ae-M.ax)*Me,M.az+=((te-M.vz)*Ae-M.az)*Me,M.vx+=M.ax*P,M.vz+=M.az*P}if(k&&(M.ax=M.az=0),M.wasIce=k,M.fall&&(M.fall+=P,M.fall>Yn.fall&&(M.fall=0)),M.spinV){M.spinT+=P/1.4;let Ae=yt(1,M.spinT),Me=1-(1-Ae)**2.4;M.spin=M.spinV*Me*hn*2,Ae>=1&&(M.a=$h(M.a+M.spin),M.spin=M.spinV=0,M.give=qh,Am())}let re=At(M.vx,M.vz),Ie=M.a;{let Ae=re>.08&&!M.spinV&&!M.fall?$h(zp(M.vx,M.vz)-M.a)*(k?1.7:6.5):0;M.turn+=(Ae-M.turn)*yt(1,P*14),M.a+=M.turn*P}M.yaw+=($h(M.a-Ie)/ct(P,1e-4)-M.yaw)*yt(1,P*4),M.x+=M.vx*P,M.z+=M.vz*P;{let[Ae,Me]=cf(M.x,M.z);if(M.tries<2)for(let Ye of Ee){let Pe=Ae-Ye.x,Qe=Me-Ye.z,rt=At(Pe,Qe),Qt=.2+.42*Ye.size;rt<Qt&&rt>.01&&(Ae=Ye.x+Pe/rt*Qt,Me=Ye.z+Qe/rt*Qt)}{let Ye=Ae-M.x,Pe=Me-M.z,Qe=At(Ye,Pe);if(Qe>1e-6){let rt=yt(0,(M.vx*Ye+M.vz*Pe)/Qe);M.vx-=rt*Ye/Qe,M.vz-=rt*Pe/Qe}}M.x=Ae,M.z=Me}M.y+=(fs(M.x,M.z)-M.y)*yt(1,P*14),M.runK+=((M.ice<.5&&!M.fall?Gt(2.7,4.2,re):0)-M.runK)*yt(1,P*4);let Ve=(1-M.ice)*yt(1,re/.5)*(M.fall?0:1);M.careK+=((M.ice>.5&&!M.glide&&re>.06?1:0)-M.careK)*yt(1,P*5),M.ph+=P*hn*2*re*(M.fall?0:M.ice<.5?1/(1.4+1.2*M.runK):M.careK/(.62+.5*M.hurryK))*(1-M.skidK),M.give=ct(0,M.give-P);{St.step(P,dt,M,re<.08&&!M.spinV&&!M.give&&!M.fall&&!M.skid,yt(1,re/Yn.walk));let Ae=ln(M.ph/hn),Me=M.a+M.spin;if(Ae!==Pt&&M.careK>.5&&(Pt=Ae,zr(2,M.x,M.z,0,0)),Ae!==Pt&&(Pt=Ae,Ve>.3)){let Pe=Ae%2?1:-1,Qe=M.x+cn(Me)*.1*Pe,rt=M.z-qe(Me)*.1*Pe;q(Qe,rt,Me),xi.toss(3,[Qe,M.y+.04,rt],[-M.vx*.2,.5,-M.vz*.2],{color:["#ffffff","#ece6f4"],shape:"dot",size:[.02,.035],life:[.4,.7],fall:2.6,wide:.3})}let Ye=St.breath<-.2;if(Ye!==Cn&&(Cn=Ye,Ye&&St.calm>.5)){let Pe=Me+St.yaw;xi.toss(3,[M.x+qe(Pe)*.24,M.y+1.5,M.z+cn(Pe)*.24],[qe(Pe)*.32,.1,cn(Pe)*.32],{color:"#e9e6ff",shape:"mist",size:[.13,.2],life:[1.2,1.8],fall:-.05,wide:.06,spot:.03})}}M.ice>.5&&re>.7&&Math.random()<P*6*re&&zr(1,M.x,M.z,M.vx*.5,M.vz*.5);for(let Ae of Ee)Ae.step(P,dt,M,q);At(G.x-Wt.x,G.z-Wt.z)<14&&G.sparks(P,xi.toss);for(let Ae of D)At(Ae.x-Wt.x,Ae.z-Wt.z)<13&&Math.random()<P*2.2&&xi.toss(1,Ae.smoke.toArray(),[.22,.5,.05],{color:["#d9cdf0","#efe6fa"],shape:"mist",size:[.26,.42],life:[3,4.6],fall:-.04,wide:.12,spot:.06});tt||(ke=ct(0,ke-P/(Tt?1.6:8))),_m(),$.top.updateWorldMatrix(!0,!1),vm.copy($.top.matrixWorld).invert(),$.top.localToWorld(it[0].copy(Yx));for(let Ae=1;Ae<Je;Ae++){let Me=it[Ae],Ye=Ae/8;Me.x+=P*(.4+.3*qe(dt*1.7+Ae*.5))*Ye,Me.y+=P*(-2.3+.5*qe(dt*2.6-Ae*.9)+yt(.6,re*.45))*Ye,Me.z+=P*.25*qe(dt*2.1-Ae*.7)*Ye;for(let Pe=0;Pe<2;Pe++){Me.applyMatrix4(vm);let Qe=At(Me.x,Me.z)||1,rt=Me.y>1.2?.15:.21+.1*Gt(1.1,.5,Me.y);Qe<rt&&(Me.x*=rt/Qe,Me.z*=rt/Qe),Me.applyMatrix4($.top.matrixWorld),N.copy(Me).sub(it[Ae-1]),Me.copy(it[Ae-1]).addScaledVector(N,.085/(N.length()||1))}}for(let Ae of _t)Ae.life>0&&(Ae.life-=P,Ae.v.y-=3.2*P,Ae.p.addScaledVector(Ae.v,P),Ae.p.y<M.y+.01&&(Ae.life=0))}let Yx=new mn(0,1.29,-.115),vm=new ht,li={x:oi[0],z:oi[1]},Wt={x:oi[0],z:oi[1]},Xt={px:0,pz:0,zoom:1},ym=c0(.34,1.2);function _m(){let P=At(M.vx,M.vz),k=M.fall,j=M.ice,te=M.runK,re=yt(1,P/.5)*(1-j)*(k?0:1),Ie=qe(M.ph)*re,Ve=M.spinV?qe(yt(1,M.spinT)*hn)**.5:0,Ae=$.root,Me=M0(M.give),Ye=St.breath*St.calm,Pe=k?Gt(.08,.5,k)*(1-Gt(Yn.fall-1.1,Yn.fall-.15,k)):0,Qe=k?qe(yt(1,k/.55)*hn):0,rt=k?qe(Gt(Yn.fall-1.4,Yn.fall-.1,k)*hn):0,Qt=j*(1-Pe)*(qe(dt*3.1)*.55+qe(dt*5.3)*.3)*yt(1,.25+P/1.6+.5*M.careK),sn=te*re*(.035*Rn(cn(M.ph))-.045)+M.careK*(.012*Rn(cn(M.ph))-.05),Nt=M.skid,rn=M.skidK*(1-Pe),xn=M.foot?1:-1,Qi=1-Pe,vi=Gt(0,.18,Nt)*Gt(.7,.36,Nt)*Qi,vn=Gt(.56,.84,Nt)*Gt(1.28,.92,Nt)*Qi,In=Gt(0,.12,Nt)*Gt(Yn.skid,.9,Nt)*Qi,ns=In*qe(Nt*8.5)*xn,vo=M.hurryK*M.careK*(1-M.skidK)*Qi;$.slide.k=rn,$.slide.at[M.foot]=[.44,.035+.09*Gt(0,.2,Nt)*Gt(.62,.3,Nt),-.42,.1*xn],$.slide.at[1-M.foot]=[-.15,0,.3,-.08*xn],Ae.position.set(M.x,M.y,M.z),Ae.rotation.set((.06+.14*te)*re*yt(1,P/1.5)-.04*j*yt(1,P)*(1-Pe)-.35*Qe-.1*vi+.05*vn,M.a+M.spin,.05*Qt+.12*Qe*qe(k*9)+.13*ns),$.pelvis(-.06*j*(1-Pe)-.015*re+sn+Ye*.004-(aM-.14)*Pe-.085*rn-.03*vn,.1*Pe-.05*rn,.02*re+.03*te*re+.04*j*(1-Pe)+.01*Me-Ye*.008-.58*Pe+.75*rt-.26*vi+.16*vn+.04*vo,St.yaw*.2*St.calm-.3*xn*rn,.018*St.sway+.03*Qt+.1*ns);let xe=M.careK*(1-Pe),zt=qe(M.ph),tn=re*(.13+.13*te+(.05+.03*te)*cn(M.ph*2-.5))+j*(1-Pe)*(.17+.045*qe(dt*1.9))+.045*xe*cn(M.ph*2)+.26*Me+.025*Ye+.045*St.calm*qe(dt*.37)+.22*Pe-.12*rt-.24*vi+.22*vn+.1*vo,zs=-(.14+.08*te)*Ie-.1*xe*zt+St.yaw*.16*St.calm+.16*xn*rn,yo=.055*Ie-.08*St.sway-.06*Qt-.14*ns;if($.bend(tn,zs,yo),$.body.scale.set(1+.012*Ye,1+.009*Ye,1+.026*Ye),Pe>.02||rt>.02){let Hs=.52*Pe*(1-.6*rt);$.foot(0,wa(.12,Hs-.03,ct(Pe,rt)),0,-.35*Pe,-.12*Pe),$.foot(1,wa(-.12,Hs+.06,ct(Pe,rt)),0,-.35*Pe,.12*Pe)}else if(j<.5)$.gait(M.ph,1.4+1.2*te,.15+.85*te,re/ct(.5,1-j));else if(M.careK>.05&&!M.spinV)$.gait(M.ph,.62+.5*M.hurryK,.3*M.hurryK,M.careK);else{let Hs=M.spinV?0:.25+.75*yt(1,P/.9);$.foot(0,.13*Hs,0,0,-.09),$.foot(1,-.13*Hs,0,0,.09)}let Ac=.38+.55*te,ks=Qe*(1-Pe);$.arm[0].rotation.set(-.7*tn+Ac*Ie-2*ks+.85*Pe-1.1*rt-In*(1.25+1.05*qe(Nt*12.5))+.7*vo*qe(M.ph),0,-.09-.7*j*(1-Pe)-.75*Ve-.022*Ye+.12*Qt-.5*ks-.25*Pe-.75*In),$.elbow[0].rotation.x=-.25-.2*Rn(Ie)-.25*j*(1-Pe)-.9*te*re+.2*Pe+.3*In,$.arm[1].rotation.set(-.04-.85*tn-.12*Ie-.38*Me-1.4*ks+.7*Pe-.6*rt-In*(.95-.8*qe(Nt*12.5))-.35*vo*qe(M.ph),0,.13+.35*j*(1-Pe)+.6*Ve+.022*Ye-.08*Qt+.45*ks+.3*Pe+.8*In),$.elbow[1].rotation.x=-.96+.4*Me+.45*Ve+.5*ks+.3*Pe+.6*In,$.hang(.12*Ie+.1*yt(1,P/2)+qe(dt*2)*.05+.4*Qe*qe(k*11)+.45*In*qe(Nt*11),-.22*Ve+.1*Qt+.25*ns),$.head.rotation.x=.04-.6*tn+.14*Me+St.pitch-.02*Ye+.25*Pe-.2*Qe+.16*vi-.2*vn,$.head.rotation.y=St.yaw*(1-.36*St.calm)*(1-Pe)+(.12+.07*te)*Ie+.08*xe*zt,$.head.rotation.z=-.6*yo}let wm=-1;function ur(P){xi.draw(dt,Wt.x),Ti(),r.background.copy(gn.sky),r.fog.color.copy(gn.fog),J.rch.value=bs.value,_m(),Rn(gn.hour-wm)>.03&&(wm=gn.hour,ki=!0);let k=gn.n,j=$.root,te=At(M.vx,M.vz),re=new Xi(it);for(let xe=0;xe<He;xe++){let zt=xe/(He-1);re.getPoint(zt,N),st.setMatrixAt(xe,T.makeScale(.04+.012*zt,.045,.04+.012*zt).setPosition(N))}st.instanceMatrix.needsUpdate=!0,j.updateMatrixWorld(!0),$.lantern.localToWorld(N.set(0,-.212,0));let Ie=1+.07*qe(dt*7.3)+.05*qe(dt*11.9);ye.position.copy(N),ye.scale.setScalar(1.3*Ie*(1+.55*k)),Br.value[0].set(N.x,N.y,N.z,.5*Ie*(1+.5*k));let Ve=yt(1,te/.6);Ge.visible=!M.fall,Ge.position.set(M.x,M.y+.012,M.z),Ge.rotation.y=M.a+M.spin,Ge.scale.set(.62,1,.5+.3*Ve),Ge.material.uniforms.k.value=(.3+.3*M.ice)*(1-.4*k);let Ae={lamp:0,gift:0},Me=0,Ye=t();zn.forEach((xe,zt)=>{xe.lit||(xe.lit=!0,ki=!0,xi.toss(xe.kind==="gift"?14:26,[xe.x,xe.y+.3,xe.z],[0,1.05,0],{color:["#ff9a3c","#ffd27a"],shape:"glow",size:[.1,.17],light:2,life:[.9,2],fall:-.12,wide:.95,spot:.05}));let tn=dt-xe.born,zs=tn>1.6?1:Gt(0,.55,tn)*(1+.16*qe(yt(1,tn/1.6)*hn)),yo=dt-xe.mark,Ac=yo<3.2?qe(yo/3.2*hn)*(.75+.25*cn(yo*7)):0;tn<4.4&&(ki=!0);let ks=0,Hs=0;if(xe.tall){let Oa=Ye?1:Gt(.5,4.2,tn);xe.up=Oa*(xe.tall+(Ye?0:.07*qe(dt*.9+xe.beat))),Ye||(ks=Oa*.05*qe(dt*.55+xe.beat*2),Hs=Oa*.06*qe(dt*.8+xe.beat*3))}let Zx=xe.kind==="gift"?.55:1,gc=tn>=0&&tn<3?Zx*Gt(.12,.5,tn)*Gt(2.8,.6,tn):0;if(gc>Me){Me=gc;let Oa=yt(1,ct(0,tn-.12)/2.4);Lp.value.set(xe.x,xe.y+.3,xe.z,5.2*(1-(1-Oa)**2.2)),tf.value=1.15*gc}xe.glow=zs*(1+1.1*gc)*(1+.9*Ac)*(1+.06*qe(dt*2.7+xe.z*3)),ue[xe.kind].set(Ae[xe.kind]++,T.compose(N.set(xe.x+ks,xe.y-.012+xe.up,xe.z),b.setFromEuler(_.set(Hs,xe.turn,-Hs*.7)),I.setScalar(1.18*zs+.001)));let jx=(xe.kind==="gift"?.52:.62)*(1+.75*k)*yt(xe.glow,2);T.makeScale(jx,1,1).setPosition(xe.x+ks,xe.y+.25+xe.up,xe.z),T.elements[5]=(xe.kind==="gift"?.6:.8)+.5*Ac,ve.setMatrixAt(zt,T),xe.tall&&le.setMatrixAt(Ae.lamp-1,T.compose(N.set(xe.x,xe.y+.02,xe.z),xe.lean,I.set(1.15,ct(.001,.34*(.45+.75*k)*yt(xe.glow,1.8)*yt(1,xe.up)),1.15)))}),le.count=Ae.lamp,le.visible=Ae.lamp>0,le.instanceMatrix.needsUpdate=!0,Me||(tf.value=0),J.wk.value=tf.value;for(let xe in ue)ue[xe].done(Ae[xe]);ve.count=zn.length,ve.visible=zn.length>0,ve.instanceMatrix.needsUpdate=!0;for(let xe of Ee)xe.root.visible=At(xe.x-Wt.x,xe.z-Wt.z)<9+on/Xt.zoom*(.6+.5*Rt.aspect)||ot||ke>0,xe.draw(dt,k);for(let xe=1;xe<nc;xe++)Br.value[xe].w=0;let Pe=xe=>At(xe.x-Wt.x,xe.z-Wt.z)-(dc.some(zt=>zt.w===xe)?1:0),Qe=[...zn].sort((xe,zt)=>Pe(xe)-Pe(zt)).slice(0,Z),rt=Qe.filter(xe=>!dc.some(zt=>zt.w===xe)),Qt=P?yt(1,P*1.6):1;dc.forEach((xe,zt)=>{xe.w&&!Qe.includes(xe.w)?(xe.k=ct(0,xe.k-Qt),xe.k||(xe.w=null)):xe.w&&(xe.k=yt(1,xe.k+Qt)),!xe.w&&rt.length&&(xe.w=rt.shift(),xe.k=xe.w.born<0&&!Di&&P?0:1);let tn=Br.value[zt+1];xe.w?tn.set(xe.w.x,xe.w.y+.3+xe.w.up*.5,xe.w.z,ct(1e-4,(xe.w.kind==="gift"?.3:.4)*(1+.9*k)*xe.k*xe.w.glow)):tn.set(0,-9,0,1e-4)}),V.forEach((xe,zt)=>{let tn=((xe[1]-dt*xe[4]*.7)%11+11)%11;nn.setMatrixAt(zt,T.makeScale(xe[3],xe[3],xe[3]).setPosition(Wt.x+xe[0]+qe(dt*.5+xe[5])*.4,M.y+tn,Wt.z+xe[2]+qe(dt*.37+xe[5]*2)*.3))}),nn.instanceMatrix.needsUpdate=!0,_t.forEach((xe,zt)=>{let tn=xe.life>0?.02*yt(1,xe.life*3):0;De.setMatrixAt(zt,T.makeScale(tn,tn,tn).setPosition(xe.p))}),De.instanceMatrix.needsUpdate=!0;let sn=Di?1:1-jl(-P*1.5),Nt=M.path.at(-1),rn=0,xn=0;if(Nt){rn=Nt[0]-M.x,xn=Nt[1]-M.z;let xe=At(rn,xn),zt=yt(1,3/ct(xe,1e-4))*.35;rn*=zt,xn*=zt}li.x+=(M.x+rn-li.x)*sn,li.z+=(M.z+xn-li.z)*sn;let Qi=-.06+qe(dt*.17)*.06,vi=Tn+qe(dt*.13)*.02;if(nt){let xe=Di||!P?1:1-jl(-P*2.6);Xt.px+=(nt.x-li.x-Xt.px)*xe,Xt.pz+=(nt.z-li.z-Xt.pz)*xe}Wt.x=li.x+Xt.px,Wt.z=li.z+Xt.pz;let vn=on/Xt.zoom,In=ot?1:Gt(0,1,ke);if(In>0){let xe=ot?Ne(.5,-.5):Ne(Vt?.62:.66,Vt?-.55:-.42);Wt.x=wa(Wt.x,xe.x,In),Wt.z=wa(Wt.z,xe.z,In),vn=vn*(xe.size/vn)**In}Xe.uniforms.bs.value=ct(.55,yt(1,Dn/vn/85)),ym(Rt,{me:M,x:Wt.x,y:fs(Wt.x,Wt.z)+.4,z:Wt.z-1.4,yaw:Qi,pitch:vi,high:vn,shift:en,dt:P,fresh:Di,pan:[Xt.px,Xt.pz],free:1-In}),o.target.position.set(Wt.x,0,Wt.z),o.position.set(Wt.x,0,Wt.z).add(gn.sun),o.target.updateMatrixWorld(),Xe.uniforms.f.value=wa(Rt.position.distanceTo(j.position),33,Gt(1,4,At(Xt.px,Xt.pz))),J.t.value=dt,S.value=dt,Br.value[Z+1].set(an[0],Nn(...an)+2.4,an[1]+3.2,2.2+.2*qe(dt*2.1)+.14*qe(dt*3.7)),G.draw(dt,k);{let xe=fe.map(zt=>[At(zt.x-Wt.x,zt.z-Wt.z),zt]).sort((zt,tn)=>zt[0]-tn[0]);for(let zt=0;zt<2;zt++){let[tn,zs]=xe[zt];Br.value[Z+2+zt].set(zs.lamp.x,zs.lamp.y,zs.lamp.z,(zs===G?1.5*G.power:1.5)*(1+.5*k)*Gt(15,9,tn)*(zt?Gt(0,2.5,xe[2][0]-tn):1)*(1+.04*qe(dt*3.3+zt*2))+1e-4)}}mc=!mc,oe.onBeforeRender=Di||mc||!P?Kx:()=>{},um=te>.015||M.spinV||M.give||M.fall||M.skid||Ee.some(xe=>xe.busy&&At(xe.x-Wt.x,xe.z-Wt.z)<14),ki||=um;let ns=Di||!P||ki&&(Z0[Bn].shade<2||!mc);i.shadowMap.needsUpdate=ns,ns&&(ki=!1);let vo=Di;Di=!1,ax.value.copy(j.matrixWorld).invert(),i.setRenderTarget(ut),i.render(r,Rt),ae(P,vo)}function qx(P){let k=ct(1,Math.round(P/.0167));for(let j=0;j<k;j++)dt+=P/k,xm(P/k);ur(P)}let mc=!1,Kx=oe.onBeforeRender;bi(),ff(5.1,6.5,!1),M.path.push([2.7,2.3]);let df=new qr,pf=new ge,mf=()=>{for(let P=0;P<1200&&(M.path.length||M.spinV||M.give||M.fall||M.skid);P++)dt+=.0167,xm(.0167);dt+=2,Di=!0,ur(.03)},Na=[],Jx=P=>{let k=e.getBoundingClientRect();pf.set((P.clientX-k.left)/k.width*2-1,1-(P.clientY-k.top)/k.height*2);let j=Em(P.clientX-k.left,P.clientY-k.top,k);if(j){if(M.fall)Na.length=0;else{for(Na.push(dt);Na[0]<dt-2.2;)Na.shift();Na.length>2&&(M.hurry=2)}Sm(),ff(...j),t()&&mf()}},Em=(P,k,j=e.getBoundingClientRect())=>{pf.set(P/j.width*2-1,1-k/j.height*2),df.setFromCamera(pf,Rt);let te=df.ray.origin,re=df.ray.direction;if(re.y>-.001)return null;let Ie=-te.y/re.y;for(let Ve=0;Ve<4;Ve++)Ie=(fs(te.x+re.x*Ie,te.z+re.z*Ie)-te.y)/re.y;return Ie>0?[te.x+re.x*Ie,te.z+re.z*Ie]:null},Sm=()=>{nt=null,Tt=!0,li.x+=Xt.px,li.z+=Xt.pz,ym.move(Xt.px,Xt.pz),Xt.px=Xt.pz=0},Mm=()=>{let P=li.x+Xt.px,k=li.z+Xt.pz,j=Vn.x+2,te=Vn.z+3;Xt.px+=ct(-j,yt(j,P))-P,Xt.pz+=ct(-te,yt(te,k))-k,ki=!0,t()&&ur(.03)},Af=new mn,gf=new mn,bm={show(P,k){Tt=!0,nt={x:P,z:k+.6},t()&&(ki=!0,ur(.03))},pan(P,k){nt=null,Tt=!0,Af.setFromMatrixColumn(Rt.matrixWorld,0).setY(0).normalize(),gf.setFromMatrixColumn(Rt.matrixWorld,1).setY(0).normalize();let j=on/Xt.zoom/ct(1,Dn),te=1/ct(.34,Rt.matrixWorld.elements[9]);Xt.px+=-Af.x*P*j+gf.x*k*j*te,Xt.pz+=-Af.z*P*j+gf.z*k*j*te,Mm()},zoom(P,k,j){nt=null,Tt=!0;let te=e.getBoundingClientRect(),re=k==null?null:Em(k-te.left,j-te.top,te),Ie=Xt.zoom;Xt.zoom=ct(.55,yt(2.6,Ie*P));let Ve=Xt.zoom/Ie;if(Ve!==1){if(re){let Ae=li.x+Xt.px,Me=li.z+Xt.pz;Xt.px+=re[0]+(Ae-re[0])/Ve-Ae,Xt.pz+=re[1]+(Me-re[1])/Ve-Me}Mm()}},get zoomed(){return Xt.zoom}};return{ear:{get kind(){return M.ice>.5?"ice":"dry"},get x(){return(M.x-li.x)/4},get speed(){return At(M.vx,M.vz)},get push(){return M.careK},get spin(){return!!M.spinV||M.skidK>.5},step:()=>ln(M.ph/hn),river:0,wind:.75,get fire(){let P=At(M.x-G.x,M.z-G.z);return Gt(9,1.2,P)**1.6},get fireX(){return(G.x-M.x)/5}},gaze:St,prepare:async()=>{let P=new yi;for(let re of[_e,Xe,Ia,ze,wt,An,Ba,fo,po])P.add(new Ht(C.geometry,re));i.setRenderTarget(ut);let k=i.compileAsync(r,Rt),j=i.compileAsync(P,L);i.setRenderTarget(null);let te=i.compileAsync(new yi().add(new Ht(C.geometry,Pa)),L);await Promise.all([k,j,te]).catch(()=>{})},colorAt:je,deer:Le,herd:Ee,get picture(){return ut},advance:qx,draw:ur,settle:mf,resize:bi,sleep:()=>{R=!0;for(let P of[we,me,Ce,Fe,he,de,pe,Re,Ze,H])P.setSize(1,1);ut.dispose(),ut.depthTexture.dispose(),oe.getRenderTarget().setSize(1,1),o.shadow.map?.dispose(),o.shadow.map=null},tap:Jx,key:P=>{let k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[P.key];k&&(P.preventDefault(),[k[0],k[1]]=u0(k),Sm(),ff(M.x+k[0]*3,M.z+k[1]*3),t()&&mf())},cam:bm,scene:r,camera:Rt,me:M,wishes:zn,show:Xx,mark(P){let k=zn.find(j=>j.id===P);k&&(k.mark=dt,bm.show(k.x,k.z))},take(){let P=fc;return fc=null,P},cancel(){M.drop=hc=!1,fc=null},undo(){for(let P=zn.length-1;P>=0;P--)zn[P].id==null&&zn.splice(P,1);ki=!0},photo(P){ot=!0;try{bi(),ur(0),P(e)}finally{ot=null,bi(),ur(0)}},height:fs,field:Vn,set drop(P){hc=P},set shut(P){tt=P},stale:()=>On().join()!==Or.join(),set out(P){W=P}}}var qe,cn,Rn,yt,ct,hn,At,jl,ln,nx,zp,mn,Vn,Yn,aM,wa,oi,an,$l,Bp,lM,Ir,uo,tc,ec,Z0,Ls,Ps,Yt,Gt,$h,fn,cM,ix,uM,sx,rr,hM,kp,Nn,fs,fM,Ea,nc,Hp,Lp,tf,rx,Br,Fp,ox,Qp,ax,Up,lx,Ip,ef,pM,$0,Pp,wM,ux=yn(()=>{ri();h0();dp();da();zl();T0();C0();yp();N0();z0();Q0();fa();V0();q0();J0();fp();({sin:qe,cos:cn,abs:Rn,min:yt,max:ct,PI:hn,hypot:At,exp:jl,floor:ln,sqrt:nx,atan2:zp}=Math),mn=z,Vn={x:15.6,z:10.2},Yn={walk:2.2,run:5.4,far:5,top:3.1,push:2,slip:.22,fall:3.4,careful:1.05,glide:1.8,skid:1.35,rush:2.7},aM=.7577,wa=(i,e,t)=>i+(e-i)*t,oi=[5.7,9.2],an=[-6,-4.7],$l=1.7,Bp=[-8.7,3.3],lM=9,Ir="#ece6f4",uo=1,tc={look:.4,power:.165,period:4,stroke:.1},ec={dpr:2,pic:.72},Z0=[{marks:.7,mirror:.36,shade:1,blur:18,edge:4},{marks:.6,mirror:.28,shade:2,blur:14,edge:4},{marks:.45,mirror:.2,shade:2,blur:10,edge:2}],Ls=7,Ps=()=>(Ls=Ls*16807%2147483647,Ls/2147483647),Yt=(i,e)=>i+(e-i)*Ps(),Gt=(i,e,t)=>(t=yt(1,ct(0,(t-i)/(e-i))),t*t*(3-2*t)),$h=i=>zp(qe(i),cn(i)),fn={x:3.82,z:2.74,c:cn(.94),s:qe(.94)},cM=(i,e)=>[(i-fn.x)*fn.c-(e-fn.z)*fn.s,(i-fn.x)*fn.s+(e-fn.z)*fn.c],ix=i=>-.2+.75*qe(i*.32+.6)+.3*qe(i*.8+1.3),uM=i=>.75*.32*cn(i*.32+.6)+.3*.8*cn(i*.8+1.3),sx=i=>2.6+.3*qe(i*.5+2),rr=(i,e)=>{let[t,n]=cM(i,e);return(Rn(n-ix(t))-sx(t))/nx(1+uM(t)**2)},hM=`float bend(float x){return -.2+.75*sin(x*.32+.6)+.3*sin(x*.8+1.3);}
float bendD(float x){return .75*.32*cos(x*.32+.6)+.3*.8*cos(x*.8+1.3);}
float halfW(float x){return 2.6+.3*sin(x*.5+2.);}
float rdist(vec2 w){w-=vec2(${fn.x},${fn.z});vec2 p=vec2(w.x*${fn.c.toFixed(5)}-w.y*${fn.s.toFixed(5)},w.x*${fn.s.toFixed(5)}+w.y*${fn.c.toFixed(5)});float d=bendD(p.x);return (abs(p.y-bend(p.x))-halfW(p.x))/sqrt(1.+d*d);}
`,kp=(i,e)=>qe(i*1.1+e*.7)*.5+qe(i*.43-e*1.3+2)*.6+qe(i*2.3+e*2.1)*.18,Nn=(i,e)=>{let t=rr(i,e),n=Gt(.3,1.6,t),s=ct(Rn(i)/Vn.x,Rn(e)/Vn.z),r=Gt(-13,-23,e);return-.5+Gt(0,.22,t)*.6+n*(.14+.1*kp(i*1.6,e*1.6))+Gt(1.5,5,t)*(.12+.1*qe(i*.5+e*.4))+Gt(1,1.8,s)*(1.6+1.4*r)*Gt(.2,4.5,t)},fs=(i,e)=>ct(0,Nn(i,e)),fM=(i,e)=>[ct(-Vn.x,yt(Vn.x,i)),ct(-Vn.z,yt(Vn.z,e))],Ea=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D fbt;
float fb(vec2 p){return texture2D(fbt,p/32.).r;}`,nc=lM+3,Hp=`uniform vec4 lp[${nc}];uniform float rch,wk;uniform vec4 wv;
vec3 lamp(vec3 p){vec3 o=vec3(0.);if(wk>0.){float d=length((p-wv.xyz)*vec3(1.,.6,1.))+.16*sin(p.x*2.3+p.z*1.3)+.1*sin(p.z*4.1-p.x*1.7);o+=wk*vec3(1.5,.7,.24)*(smoothstep(1.25,0.,abs(d-wv.w))*.3+smoothstep(wv.w,0.,d)*.36);} // 막 켜진 소원에서 번져 나가는 빛
 for(int i=0;i<${nc};i++){if(lp[i].w<=0.)break;vec3 d=(lp[i].xyz-p)*vec3(1.,1.25,1.);float q=dot(d,d);
 o+=lp[i].w*vec3(1.5,.62,.17)/(.22+q*2.2)*smoothstep(rch,.2,q);}return o;}`,Lp={value:new Ct(0,-9,0,0)},tf={value:0},rx=`uniform vec3 edge;
vec3 rim(vec2 p){vec2 q=(p+vec2(0.,2.6))/vec2(19.5,15.5);float e=smoothstep(.8,1.42,length(q)+(fb(p*.35)-.47)*.22);return mix(vec3(1.),edge,e);}`,Br={value:Array.from({length:nc},()=>new Ct(0,-9,0,0))},Fp="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ox={value:1.3*tc.look},Qp={value:null},ax={value:new ht},Up=Array.from({length:10},()=>({value:new ht})),lx=`uniform float bk;uniform sampler2D dabs;
vec4 dab(vec2 p,float an){float x=cos(an),y=sin(an);return texture2D(dabs,vec2(p.x*x+p.y*y,p.y*x-p.x*y)/16.);}
vec2 face(vec3 p,vec3 n){n=abs(n);return n.y>max(n.x,n.z)?p.xz:n.x>n.z?p.zy+7.:p.xy+13.;}
`;Ip={};ef=new Mt(1,32,22),pM=(i,e)=>new Zs(i,e,8,20);$0={green:"#4a4f98",snow:"#a9a3dc"};Pp=[["#ffd9a0","#ffab4a"],["#ff9a86","#d8402c"],["#ffe9b8","#e8b45a"],["#a9d8c0","#2f8f6a"]];wM="uniform sampler2D tDiffuse;uniform float t;uniform vec3 moon;uniform vec3 rp;varying vec4 u;varying vec3 w;"+Ea+Hp+lx+hM+rx+`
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
 gl_FragColor=vec4(col,1.);}`});var fx={};_o(fx,{start:()=>DM});function DM(i,{seasons:e,first:t=e[0],manual:n=!1,dpr:s,onSeason:r,onReady:o,onFrame:a,probe:l}={}){let c=new Ch({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n});c.shadowMap.enabled=!0,c.shadowMap.type=Kr,c.shadowMap.autoUpdate=!1,ap(c);let u=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u.matches&&!n,h={},d={},p=t,v=null,m=!n&&matchMedia("(pointer: coarse)").matches?cp.coarse:cp.fine,x=i.clientWidth,g=i.clientHeight,E=0,w=0,D=0,S=t,A=t0(m),y=new Kt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},turn:{value:0},way:{value:1},size:{value:new ge},fbt:hs},vertexShader:Ol,fragmentShader:"uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;"+io+`
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`}),T=new Ht(new wn(2,2),y),_=new yi().add(T),b=new Oi;T.frustumCulled=!1;let B=()=>{let Z=c.getDrawingBufferSize(new ge);return new un(Z.x,Z.y,{depthBuffer:!1})},I=()=>new Promise(Z=>setTimeout(Z,60)),F=()=>{let Z=performance.now();return async()=>{let ue=S!==p;performance.now()-Z<(ue?30:5)||(await new Promise(ve=>setTimeout(ve,ue?0:24)),Z=performance.now())}};async function N(Z){let ue=[],ve=new un(16,16,{type:Fn,samples:4});Z.scene.traverse(le=>{(le.isMesh||le.isSprite)&&le.visible&&ue.push([le,le.frustumCulled])});for(let[le]of ue)le.visible=!1;for(let le=0;le<ue.length;){let Ge=performance.now(),$=[];for(;le<ue.length&&$.length<(S!==p?20:5);)$.push(ue[le++]);for(let[ye]of $)ye.visible=!0,ye.frustumCulled=!1;c.shadowMap.needsUpdate=!1,c.setRenderTarget(ve),c.render(Z.scene,Z.camera),c.setRenderTarget(null);for(let[ye,Ee]of $)ye.visible=!1,ye.frustumCulled=Ee;await new Promise(ye=>setTimeout(ye,S!==p?0:24))}for(let[le]of ue)le.visible=!0;ve.dispose()}let O=Promise.resolve();function U(Z){return d[Z]||=O=O.catch(()=>{}).then(async()=>{D++;let ue=await MM[Z](),ve=Z!==t;ve&&await I();let le=await ue(c,i,f,{dpr:s,rest:ve&&!n?F():null});if(ve&&await I(),le.resize(m),await le.prepare(),ve){if(n||await N(le),!v){let Ge=B();le.out=Ge,le.draw(0),le.out=null,Ge.dispose()}le.sleep()}return h[Z]=le}).catch(ue=>{throw delete d[Z],ue}).finally(()=>{D--})}let X=0,Q=()=>{clearTimeout(X),n||(X=setTimeout(()=>{if(v)return Q();U(e[(e.indexOf(p)+1)%e.length]).catch(Z=>console.error(Z))},1500))};function q(){v&&(h[v.from].sleep(),h[p].out=null,v.a.dispose(),v.b.dispose(),v=null,A.hold(),Q())}async function oe(Z,ue=1){if(S=Z,r?.(Z),!h[Z])try{await U(Z)}catch(ye){console.error(ye),S===Z&&(S=p,r?.(p));return}if(S!==Z||(q(),Z===p))return;let ve=p,le=h[Z];if(f()){h[ve].sleep(),p=Z,le.resize(m),le.settle(),Q();return}let Ge=B(),$=B();h[ve].out=Ge,h[ve].draw(0),h[ve].out=null,p=Z,le.resize(m),le.out=$,v={from:ve,a:Ge,b:$,t:0},y.uniforms.a.value=Ge.texture,y.uniforms.b.value=$.texture,y.uniforms.way.value=ue,y.uniforms.size.value.set(x,g),w=performance.now(),n||(cancelAnimationFrame(E),E=requestAnimationFrame(ne))}function J(Z){if(n||Uh(Z),hp(Z*hx),h[p].advance(Z*hx),a?.(Z,h[p],p,gn),v){if(v.t+=Z/TM,v.t>=1){q(),h[p].draw(0);return}let ue=v.t;y.uniforms.turn.value=ue*ue*(3-2*ue),c.setRenderTarget(null),c.render(_,b)}}function ce(){h[p]&&(x=i.clientWidth,g=i.clientHeight,q(),h[p].resize(m),f()&&h[p].draw(.03))}let Y=0;function ne(Z){E=requestAnimationFrame(ne);let ue=Z-w;if(ue<30)return;if(w=Z,Z-Y>1e3&&(Y=Z,h[p].stale()&&ce()),v||D||ue>1500)A.hold();else{let le=A.note(ue,!h[p].me.path.length&&!Gn.busy);le!=null&&(m=le,ce())}let ve=l&&performance.now();J(bM(.09,ue/1e3)),l?.({gap:ue,work:performance.now()-ve,season:p,level:m,busy:!!(v||D)})}let G=()=>{f()&&h[p]&&!v&&(hp(0,!0),h[p].draw(.03))},fe={orbit:Gn,look(Z,ue,ve){a0(Z,ue,ve),G()},front(){l0(),G()},go:oe,step:Z=>oe(e[(e.indexOf(S)+Z+e.length)%e.length],Z),get season(){return p},world:()=>h[p],tap:Z=>{v||h[p].tap(Z)},key:Z=>{v||h[p].key(Z)}};if(n)return Object.assign(fe,{evening:gn,setHour:no,passEvening:Uh,worlds:h,renderer:c,frame:J,load:U,ready:U(t).then(()=>{h[t].draw(0)}),run(Z,ue=.033){for(let ve=0;ve<Z;ve+=ue)J(ue)},quality(Z){m=Z,ce()}});l&&Object.assign(fe,{renderer:c,frame:J,me:()=>h[p].me,hold:()=>cancelAnimationFrame(E),resume:()=>{w=performance.now(),A.hold(),E=requestAnimationFrame(ne)}});let ie=()=>{cancelAnimationFrame(E),w=performance.now(),A.hold(45),f()?(q(),h[p].settle()):E=requestAnimationFrame(ne)};return new ResizeObserver(()=>{(i.clientWidth!==x||i.clientHeight!==g)&&ce()}).observe(i),u.addEventListener("change",ie),U(t).then(()=>{h[t].draw(0),o?.(),ie(),Q()}).catch(Z=>{console.error(Z),o?.(Z)}),fe}var MM,bM,eC,hx,TM,dx=yn(()=>{ri();zl();n0();fa();fp();MM={spring:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./spring.js")]);return(...t)=>i.make(...t,e.theme)},summer:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./summer.js")]);return(...t)=>i.make(...t,e.theme)},autumn:async()=>{let[i,e]=await Promise.all([import("./field.js"),import("./autumn.js")]);return(...t)=>i.make(...t,e.theme)},winter:async()=>(await Promise.resolve().then(()=>(ux(),cx))).make},{min:bM,max:eC}=Math,hx=1.2,TM=1.5});var px={};_o(px,{makeSound:()=>BM});function BM(i){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=null,n=null,s=!0,r,o,a,l,c,u,f,h,d,p,v,m=null,x=0,g=1,E,w=0,D="",S=-1e9,A=0,y=-1,T=0,_=0,b=(J,ce)=>{let Y=t.createGain();return Y.gain.value=J,Y.connect(ce),Y},B=(J,ce,Y,ne)=>{let G=t.createBiquadFilter();return G.type=J,G.frequency.value=ce,G.Q.value=Y,G.connect(ne),G},I=(J,ce,Y=1)=>{let ne=t.createBufferSource();return ne.buffer=J,ne.loop=!0,ne.playbackRate.value=Y,ne.connect(ce),ne.start(0,Fs()*3),ne},F=(J,ce,Y=.3)=>J.setTargetAtTime(ce,t.currentTime,Y);function N(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}t=new e({latencyHint:"interactive"}),t.resume().catch(()=>{}),r=t.createDynamicsCompressor(),r.threshold.value=-14,r.ratio.value=5,r.connect(t.destination),o=b(0,r);let J=ce=>{let Y=t.sampleRate*5,ne=t.sampleRate*.5|0,G=new Float32Array(Y+ne),fe=0,ie=0,Z=0;for(let le=0;le<Y+ne;le++){let Ge=Fs()*2-1;ce?(fe=.997*fe+.03*Ge,ie=.97*ie+.06*Ge,Z=.8*Z+.09*Ge,G[le]=(fe+ie+Z)*1.3):G[le]=Ge*.5}let ue=t.createBuffer(1,Y,t.sampleRate),ve=ue.getChannelData(0);ve.set(G.subarray(0,Y));for(let le=0;le<ne;le++){let Ge=le/ne;ve[le]=G[le]*Math.sqrt(Ge)+G[Y+le]*Math.sqrt(1-Ge)}return ue};l=[J(!1),J(!0)],c=b(0,o),u=B("bandpass",320,.7,c),I(l[1],u),f=b(0,o),v=B("bandpass",2400,.5,f),I(l[0],v,.8),h=b(0,o),I(l[1],B("bandpass",620,.6,b(1.5,h)),1.1),d=b(.2,h),I(l[0],B("bandpass",1900,.8,d),.7),E=b(0,o),I(l[1],B("lowpass",260,.5,E),.9),n=i?.(t,o),a=b(0,o),p=B("bandpass",2600,1.1,a),I(l[0],p)}function O({soft:J=0,type:ce="bandpass",f:Y,q:ne=.8,to:G=Y,v:fe,up:ie=.006,len:Z,at:ue=0,pan:ve=0}){let le=t.currentTime+ue,Ge=t.createBufferSource(),$=t.createGain(),ye=t.createBiquadFilter();Ge.buffer=l[J],ye.type=ce,ye.Q.value=ne,ye.frequency.setValueAtTime(Y,le),ye.frequency.exponentialRampToValueAtTime(G,le+Z),$.gain.setValueAtTime(0,le),$.gain.linearRampToValueAtTime(fe,le+ie),$.gain.exponentialRampToValueAtTime(4e-4,le+ie+Z),Ge.connect(ye),ye.connect($),U($,ve),Ge.start(le,Fs()*4),Ge.stop(le+ie+Z+.03)}function U(J,ce){if(t.createStereoPanner){let Y=t.createStereoPanner();Y.pan.value=CM(-.7,nf(.7,ce)),J.connect(Y),Y.connect(o)}else J.connect(o)}function X({f:J,to:ce,v:Y,len:ne,at:G=0,pan:fe=0}){let ie=t.currentTime+G,Z=t.createOscillator(),ue=t.createGain();Z.frequency.setValueAtTime(J,ie),Z.frequency.exponentialRampToValueAtTime(ce,ie+ne),ue.gain.setValueAtTime(0,ie),ue.gain.linearRampToValueAtTime(Y,ie+.008),ue.gain.exponentialRampToValueAtTime(4e-4,ie+ne),Z.connect(ue),U(ue,fe),Z.start(ie),Z.stop(ie+ne+.02)}let Q=(J,ce,Y,ne,G,fe)=>{for(let ie=0;ie<J;ie++)O({f:es(ne,G),q:2.2,v:Y*es(.35,1),up:.002,len:es(.012,.035),at:Fs()**1.4*ce,pan:fe})},q={grass(J,ce){X({f:105,to:52,v:.16*J,len:.09,pan:ce}),O({soft:1,type:"lowpass",f:700,to:240,v:.34*J,len:.11,pan:ce}),O({f:es(2100,3e3),to:1500,q:.6,v:.1*J,up:.03,len:.13,at:.02,pan:ce})},dry(J,ce){q.grass(J*.85,ce),Q(7,.11,.17*J,2600,5600,ce)},water(J,ce){O({f:900,to:420,q:.7,v:.34*J,up:.015,len:.24,pan:ce}),O({f:3200,to:1800,q:.6,v:.1*J,up:.03,len:.2,pan:ce});for(let Y=0;Y<3;Y++){let ne=es(420,900);X({f:ne,to:ne*1.7,v:.05*J,len:.07,at:.06+Fs()*.18,pan:ce})}},ice(J,ce){O({soft:1,f:480,to:300,q:1,v:.7*J,up:.03,len:.17,pan:ce}),Q(16,.24,.36*J,1300,3400,ce),O({f:3400,to:5200,q:1.4,v:.07*J,up:.06,len:.26,at:.04,pan:ce})}},oe={get on(){return s},get ready(){return!!t&&t.state==="running"},get state(){return t?t.state:"none"},get context(){return t},get tap(){return r},wake(){if(!s||document.hidden)return;t&&t.state!=="running"&&performance.now()-T>1500&&++_>2&&(t.close().catch(()=>{}),t=null),t||(N(),S=performance.now(),_=0),t.state==="running"&&(_=0),T=performance.now();let J=performance.now(),ce=t.state==="running"&&J-A>800&&t.currentTime===y;J-A>800&&(A=J,y=t.currentTime),ce&&t.suspend().catch(()=>{}),(ce||t.state!=="running")&&t.resume().catch(()=>{}),F(o.gain,RM,.8)},get fresh(){return performance.now()-S<1500},set(J){if(s=J,J)return oe.wake();t&&(F(o.gain,0,.08),setTimeout(()=>{s||t.suspend().catch(()=>{})},500))},hide(J){t&&(J?t.suspend().catch(()=>{}):oe.wake())},frame(J,ce,Y){if(!t||!s||t.state!=="running")return;n?.step(),x+=J;let ne=ce.x*.6,G=ce.speed,fe=.5+.3*Pr(x*.37)+.2*Pr(x*.83+1.3),ie=.5+.5*Pr(x*.61+2)*Pr(x*.23);if(F(c.gain,ce.wind*(.12+.3*fe*fe)),F(u.frequency,210+260*fe),F(f.gain,(Y==="winter"?.012:.03)*ce.wind*(.25+ie)),F(v.frequency,1700+1500*ie),F(h.gain,ce.river*.25,.5),ce.river&&(F(d.gain,.13+.07*Pr(x*1.9)*Pr(x*.7)),(g-=J)<0)){g=Fs()**2*.5;let le=es(380,1150);X({f:le,to:le*es(1.3,1.9),v:es(.006,.026),len:es(.04,.11),pan:es(-.6,.6)})}let Z=ce.fire||0;if(F(E.gain,Z*(.2+.06*Pr(x*5.3)*Pr(x*1.7)),.25),Z>.02&&(w-=J)<0){w=Fs()**2*.55+.04;let le=Fs()**3,Ge=ce.fireX*.6;O({f:es(1100,3600),q:1.6,v:Z*(.1+.4*le),up:.001,len:es(.012,.04),pan:Ge}),le>.35&&Q(4,.12,Z*.22,1800,5200,Ge)}let ue=ce.kind==="ice";F(a.gain,ue?nf(.075,G*.035)+(ce.spin?.05:0):0,.08),ue&&F(p.frequency,1900+620*G,.1);let ve=ce.step();D!==Y&&(D=Y,m=ve),ve!==m&&(m=ve,(ue?ce.push>.12:G>.2)&&q[ce.kind](1.5*(ue?.5+.6*nf(1,ce.push):.5+.5*nf(1,G/2.4)+Fs()*.12),ne))}};return oe}var nf,CM,Fs,Pr,tC,nC,es,RM,mx=yn(()=>{({min:nf,max:CM,random:Fs,sin:Pr,exp:tC,PI:nC}=Math),es=(i,e)=>i+(e-i)*Fs(),RM=.95});var Sx={};_o(Sx,{makeCarol:()=>VM,notes:()=>WM});function QM({name:i,key:e,beat:t,meter:n,pick:s="",tune:r,under:o}){let a=[],l=r.split("|").map(yx),c=o.split(" ").map(h=>h.split("+").map(d=>kM[d])),u=0,f=s?yx(s):[];for(let[h,d]of f)a.push([u,e+h,d,.74]),u+=d;return l.forEach((h,d)=>{let p=u+d*n,v=c[d],m=d===l.length-1,x=0;for(let[g,E]of h)a.push([p+x,e+g,E+(m&&x+E>=n-.5?1:0),x===0?.9:.74]),x+=E;for(let g=0;g<n;g++){let E=v[g]||v[0],w=g===0||v[g]&&v[g]!==v[g-1];m&&g&&!w||a.push(w?[p+g,e-24+E[0],n-g,.46]:[p+g,e-12+E[g%2?1:2],1.5,.22])}}),{name:i,beat:t,bars:l,chords:c,meter:n,list:a.sort((h,d)=>h[0]-d[0]),beats:u+l.length*n+1}}function GM(){let i=[],e=0;for(let[t,n,s]of[[Ax,gx,0],[Ax,gx,1],[UM,zM,1]]){let r=e;t.forEach(([o,a],l)=>{let c=l===t.length-1;i.push([r,Lr+o,a+(c?1:0),l&&(r-e-1)%3===0?.92:.74]),r+=a}),n.forEach((o,a)=>{let l=e+1+a*3,c=f=>Array.isArray(o[0])?o[f]:o,u=a===n.length-1;i.push([l,Lr-24+c(0)[0],3,.5]),u?i.push([l+.5,Lr-12+7,2,.2],[l+1,Lr-12+12,2,.2]):(i.push([l+1,Lr-12+c(1)[1],2,.24],[l+2,Lr-12+c(2)[2],1.5,.24]),s&&i.push([l+.5,Lr-12+c(0)[2],2,.15],[l+1.5,Lr-12+c(1)[0]+12,2,.15]))}),e+=24}return{name:"The First Noel",beat:.74,list:i.sort((t,n)=>t[0]-n[0]),beats:e+1}}function VM(i,e){let t=Ex(),n=i.createGain();n.gain.value=LM,n.connect(e);let s=i.createConvolver(),r=i.sampleRate*2.2|0,o=i.createBuffer(2,r,i.sampleRate),a=i.createGain();a.gain.value=.3;for(let h=0;h<2;h++){let d=o.getChannelData(h),p=0;for(let v=0;v<r;v++)p+=(Gp()*2-1-p)*.35,d[v]=p*_x(1-v/r,3.2)}s.buffer=o,a.connect(s),s.connect(n);let l=(h,d,p,v)=>{let m=FM(d),x=IM(1,(d-50)/36),g=1.1+1.5*(1-x)+.35*p,E=i.createGain();E.connect(n),E.connect(a);for(let[w,D,S]of[[1,1,1],[2.004,.16,.5],[3.01,.13*(1.3-x),.34],[5.42,.05,.09]]){if(m*w>9e3)continue;let A=i.createOscillator(),y=i.createGain();A.frequency.value=m*w,y.gain.setValueAtTime(0,h),y.gain.linearRampToValueAtTime(v*D*.2,h+.004),y.gain.exponentialRampToValueAtTime(8e-5,h+g*S),A.connect(y),y.connect(E),A.start(h),A.stop(h+g*S+.02),w===1&&(A.onended=()=>E.disconnect())}},c=null,u=0,f=0;return{step(){let h=i.currentTime;for(c==null&&(c=h+1.6);;){let{list:d,beats:p,beat:v}=t[u];if(f>=d.length){f=0,c+=p*v+PM,u=(u+1)%t.length;continue}let[m,x,g,E]=d[f],w=m>p-7?(m-p+7)**2*.012:0,D=c+(m+w)*v;if(D>h+.35)return;f++,D>h-.25&&l(Math.max(h,D)+Gp()*.008,x,g,E*(.93+.1*Gp()))}}}}var IM,Gp,_x,PM,LM,FM,Lr,Ax,UM,Si,NM,OM,Sa,ic,wx,gx,zM,kM,Vp,xx,vx,HM,yx,Ex,WM,Mx=yn(()=>{({min:IM,random:Gp,pow:_x}=Math),PM=5,LM=.9,FM=i=>440*_x(2,(i-69)/12),Lr=74,Ax=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,2],[9,.5],[11,.5],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],UM=[[4,.5],[2,.5],[0,1.5],[2,.5],[4,.5],[5,.5],[7,2],[12,.5],[11,.5],[9,2],[9,1],[7,3],[12,1],[11,1],[9,1],[7,1],[9,1],[11,1],[12,1],[7,1],[5,1],[4,2]],Si=[0,4,7],NM=[2,5,9],OM=[4,7,11],Sa=[5,9,12],ic=[7,11,14],wx=[9,12,16],gx=[Si,Si,Sa,Si,Sa,[Si,Sa,ic],[Si,Si,ic],Si],zM=[Si,OM,Sa,Si,wx,[Si,Sa,ic],[Si,Si,ic],Si],kM={I:Si,ii:NM,II:[2,6,9],IV:Sa,V:ic,vi:wx},Vp="0:.75 0:.25 0:1 2:1 | 4:.75 4:.25 4:1.5 4:.5 | 2:.5 4:.5 5:1 -1:1 | 2:1 0:1.5",xx="7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 2:.5 4:.5 5:.5 2:.5 4:1.5 2:.5 | 0:1 -1:1 0:2",vx="4:1 4:1 4:2 | 4:1 4:1 4:2 | 4:1 7:1 0:1.5 2:.5 | 4:4 | 5:1 5:1 5:1.5 5:.5 | 5:1 4:1 4:1 4:.5 4:.5",HM=[{name:"Silent Night",key:69,beat:.66,meter:3,tune:"7:1.5 9:.5 7:1 | 4:3 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 11:3 | 12:2 12:1 | 7:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 9:2 9:1 | 12:1.5 11:.5 9:1 | 7:1.5 9:.5 7:1 | 4:3 | 14:2 14:1 | 17:1.5 14:.5 11:1 | 12:3 | 16:3 | 12:1 7:1 4:1 | 7:1.5 5:.5 2:1 | 0:3",under:"I I I I V V I I IV IV I I IV IV I I V V I I I V I"},{name:"Jingle Bells",key:79,beat:.43,meter:4,tune:`-5:1 4:1 2:1 0:1 | -5:3 -5:.5 -5:.5 | -5:1 4:1 2:1 0:1 | -3:4 | -3:1 5:1 4:1 2:1 | -1:4 | 7:1 7:1 5:1 2:1 | 4:4 | -5:1 4:1 2:1 0:1 | -5:4 | -5:1 4:1 2:1 0:1 | -3:3 -3:1 | -3:1 5:1 4:1 2:1 | 7:1 7:1 7:1 7:1 | 9:1 7:1 5:1 2:1 | 0:2 7:2 | ${vx} | 4:1 2:1 2:1 4:1 | 2:2 7:2 | ${vx} | 7:1 7:1 5:1 2:1 | 0:4`,under:"I I I IV ii V V I I I I IV ii V V I+I+V+V I I I I IV IV+I+I+I II V I I I I IV IV+I+I+I V I"},{name:"O Tannenbaum",key:77,beat:.72,meter:3,pick:"-5:.5",tune:`${Vp} -5:.5 | ${Vp} 7:.5 | 7:.5 4:.5 9:1.5 7:.5 | 7:.5 5:.5 5:1.5 5:.5 | 5:.5 2:.5 7:1.5 5:.5 | 5:.5 4:.5 4:1.5 -5:.5 | ${Vp}`,under:"I I V V+I+I I I V V+I+I I+IV+IV ii V I I I V V+I+I"},{name:"Deck the Halls",key:74,beat:.5,meter:4,tune:`${xx} | ${xx} | 2:1.5 4:.5 5:1 2:1 | 4:1.5 5:.5 7:1 2:1 | 4:.5 6:.5 7:1 9:.5 11:.5 12:1 | 11:1 9:1 7:2 | 7:1.5 5:.5 4:1 2:1 | 0:1 2:1 4:1 0:1 | 9:.5 9:.5 9:.5 9:.5 7:1.5 5:.5 | 4:1 2:1 0:2`,under:"I I V+V+I+I I+V+I+I I I V+V+I+I I+V+I+I V I+I+V+V I+V+V+I V+II+V+V I I IV+IV+I+I I+V+I+I"},{name:"Joy to the World",key:74,beat:.86,meter:2,tune:"12:1 11:.75 9:.25 | 7:1.5 5:.5 | 4:1 2:1 | 0:1.5 7:.5 | 9:1.5 9:.5 | 11:1.5 11:.5 | 12:1.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 12:.5 | 12:.5 11:.5 9:.5 7:.5 | 7:.75 5:.25 4:.5 4:.5 | 4:.5 4:.5 4:.5 4:.25 5:.25 | 7:1.5 5:.25 4:.25 | 2:.5 2:.5 2:.5 2:.25 4:.25 | 5:1.5 4:.25 2:.25 | 0:.5 12:1 9:.5 | 7:.75 5:.25 4:.5 5:.5 | 4:1 2:1 | 0:2",under:"I I I+V I IV V I I I I I I I V V I+IV I I+V I"}],yx=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number));Ex=()=>[GM(),...HM.map(QM)];WM=Ex});ri();var Yd="https://vgkmoxogtehhzrncoaej.supabase.co",qd="sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx";var Kd=3e4,sS=6e4,ua=!!(Yd&&qd),eo=null,Jd=()=>{if(eo)return eo;try{eo=localStorage.getItem("device")}catch{}if(!/^[a-f0-9]{32}$/.test(eo||"")){eo=[...crypto.getRandomValues(new Uint8Array(16))].map(i=>i.toString(16).padStart(2,"0")).join("");try{localStorage.setItem("device",eo)}catch{}}return eo};async function Ih(i,e){let t=await fetch(`${Yd}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:qd,"content-type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout?.(12e3)}),n=await t.json().catch(()=>null);if(!t.ok)throw Object.assign(new Error(n?.message||"HTTP "+t.status),{why:n?.code==="P0001"?n.message:"offline"});return n}var rS=i=>Ih("winter_read",{p_path:i}),zg=i=>Ih("winter_leave",{p_path:i.path,p_text:i.text,p_kind:i.kind,p_x:i.x,p_z:i.z,p_device:Jd()}),kg=i=>Ih("winter_remove",{p_id:i,p_device:Jd()}),Zd=(i=null,e=null)=>Ih("winter_admin",{p_pass:i,p_ticket:e,p_device:Jd()});function Hg(i,e,t){let n=!0,s=0,r=!1,o="",a=Kd,l=async()=>{if(clearTimeout(s),!(!n||r)){r=!0;try{if(!document.hidden){let u=await rS(i),f=JSON.stringify(u);a=f===o?Math.min(sS,a*1.4):Kd,n&&f!==o&&(e(u),o=f)}}catch(u){n&&t(u)}r=!1,n&&(s=setTimeout(l,a))}},c=()=>{document.hidden||(a=Kd,l())};return document.addEventListener("visibilitychange",c),l(),()=>{n=!1,clearTimeout(s),document.removeEventListener("visibilitychange",c)}}function Qg(){let i=null,e=0;return{frame(t){let n=performance.now();n-e<120||(e=n,(i==null||Math.abs(t-i)>.02)&&(i=t,self.paintBand(t)))}}}var XM=location.origin+location.pathname,Cx="hello",Us="everyone",Rx=40,sf=200,Oe=i=>document.getElementById(i),$n=Oe("view"),YM=Oe("lamps"),Ur={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Bx=i=>{let e=Math.max(0,(Date.now()-i)/1e3);if(e<60)return"방금";if(e<3600)return Math.floor(e/60)+"분 전";if(e<86400)return Math.floor(e/3600)+"시간 전";let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},Ix={slow_down:"조금 천천히 두고 가 주세요. 잠시 뒤에 다시 해 주세요",refused:"링크나 전화번호, 거친 말은 둘 수 없어요",no_path:"이 길을 찾을 수 없어요",bad_text:"글을 다시 확인해 주세요"},af=i=>String(i??"").replace(/\s+/g," ").trim().slice(0,sf),bx=0,ai=i=>{let e=Oe("toast");e.textContent=i,e.classList.add("show"),clearTimeout(bx),bx=setTimeout(()=>e.classList.remove("show"),2600)},Px=i=>oc.has(i.id)?"익명 (나)":"익명",Lx={lamp:"등불",gift:"선물 상자"},qM=i=>`<svg viewBox="0 0 34 42" aria-hidden="true"><use href="#${i==="gift"?"giftShape":"lampShape"}"/></svg>`,Ca=i=>{Ra();let e=Oe(i);e.classList.add("show"),e.setAttribute("aria-hidden","false")},Ra=()=>document.querySelectorAll(".sheet.show").forEach(i=>{i.classList.remove("show"),i.setAttribute("aria-hidden","true")});document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-close]"))&&Ra()}));addEventListener("keydown",i=>{i.key==="Escape"&&(Ra(),ar(),lm())});var qn=null,Wp=!0,Mn={id:Us,name:""},rf=!1,ei=[],oc=new Set(Ur.get("mine",[])),Jp=()=>Ur.get("myPath",null),nm=()=>Ur.get("local",[]),ho=new Map;function lf(){let i=Mn.id!==Us;Oe("title").hidden=!i,document.body.classList.toggle("named",i),Oe("name").textContent=i?Mn.name+"의 겨울 길":"";let e=ei.length;Oe("tally").innerHTML=e?`불빛 <b>${e}</b>개`:"아직 불빛이 없어요";let t=Oe("ask"),n=Mn.id===Us?rf:Jp()?.id!==Mn.id;t.classList.toggle("show",n&&!ei.some(s=>oc.has(s.id))),Oe("askText").textContent=Mn.id===Us?"친구가 소원을 남겨 달래요.":(Mn.name==="친구"?"친구가":Mn.name+"님이")+" 이 길에 불빛 하나 두고 가 달래요."}function im(){let i=new Set(ei.slice(-Rx).map(e=>e.id));for(let[e,t]of ho)i.has(e)||(t.remove(),ho.delete(e));for(let e of ei){if(!i.has(e.id)||ho.has(e.id))continue;let t=document.createElement("button");t.type="button",t.className="lamp",t.setAttribute("aria-label",(Lx[e.kind]||"등불")+": "+e.text),t.addEventListener("click",n=>{n.stopPropagation(),Fx(e)}),YM.append(t),ho.set(e.id,t)}lf(),sm(),Zp()}function sm(){qn?.world?.()?.show(ei.slice(-Rx))}var Fr=new z;function Zp(){let i=qn?.world?.();if(!i)return;let e=i.camera,t=$n.clientWidth,n=$n.clientHeight;for(let s of i.wishes){let r=ho.get(s.id);if(!r)continue;Fr.set(s.x,s.y+.24+s.up,s.z).project(e);let o=Fr.z>1||Math.abs(Fr.x)>1.05||Math.abs(Fr.y)>1.05;if(r.hidden=o,o)continue;let a=Math.max(1,Math.min(2.4,33/e.position.distanceTo(Fr.set(s.x,s.y+s.up,s.z))*n/(66*Math.tan(e.fov*Math.PI/360))*.62/44));Fr.set(s.x,s.y+.24+s.up,s.z).project(e);let l=`translate(${((Fr.x+1)/2*t).toFixed(1)}px,${((1-Fr.y)/2*n).toFixed(1)}px) scale(${a.toFixed(2)})`;r.at!==l&&(r.style.transform=r.at=l)}}function Fx(i){Oe("cardWho").textContent=Px(i),Oe("cardText").textContent=i.text,Oe("cardWhen").textContent=Bx(i.at)+(i.local?" · 이 기기에만 남아 있어요":""),of=i,ac=0,kx(),Oe("card").classList.add("show"),qn?.world?.()?.mark(i.id)}var ar=()=>Oe("card").classList.remove("show");document.addEventListener("pointerdown",i=>{i.target.closest("#card,.lamp")||ar()},!0);var Ux,KM=new Promise(i=>{Ux=i}),Xp=(i,e)=>Promise.race([i,new Promise(t=>setTimeout(t,e))]),JM=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()});async function Yp(i){i&&(i.shut=!0,await Promise.all([Xp(KM,2500),Xp(Promise.resolve(self.letters).then(()=>document.fonts.ready),1500),Xp(JM(12),3e3)]),i.shut=!1),self.lift?.()}var qp=null,ba=[];function ZM(){qp?.(),qp=null,ei=[];for(let n of ho.values())n.remove();ho.clear();let i=n=>{ba=ba.filter(r=>performance.now()-r.since<15e3);let s=[...nm(),...ba].filter(r=>r.path===Mn.id);ei=[...n,...s.filter(r=>!n.some(o=>o.id===r.id))].sort((r,o)=>r.at-o.at),im(),Ux()};if(!ua){i([]);return}Oe("tally").textContent="불빛을 불러오는 중";let e=n=>n.map(s=>({id:s.id,path:Mn.id,text:af(s.text),kind:s.kind==="gift"?"gift":"lamp",x:+s.x,z:+s.z,at:+s.at||0})).filter(s=>isFinite(s.x)&&isFinite(s.z)),t=!1;qp=Hg(Mn.id,n=>{t=!0,n.name&&(Mn.name=n.name),i(e(n.wishes))},()=>{t||(i([]),Oe("tally").textContent="불빛을 아직 불러오지 못했어요")})}function Nx(i){let e=/^p-[a-z0-9]{12,24}$/.test(i)?i:Us;if(rf=i===Cx,Mn={id:e,name:""},e!==Us){let t=Jp()?.id===e?Jp().name:null;Mn.name=t||"친구"}lf(),ZM()}addEventListener("hashchange",()=>{let i=location.hash.slice(1);i.startsWith("admin")?Qx(i):Nx(i)});var Wn=Oe("wishText");Wn.maxLength=sf;var rm=()=>{Oe("wishCount").textContent=Wn.value.length+" / "+sf,Oe("wishCount").classList.toggle("near",Wn.value.length>=sf-20),Oe("send").setAttribute("aria-disabled",!af(Wn.value))};Wn.addEventListener("input",rm);var Ma=window.visualViewport,om=()=>{if(!Ma||Ma.scale>1.01)return;let i=Oe("write").style;i.setProperty("--top",Ma.offsetTop+"px"),i.setProperty("--tall",Ma.height+"px"),i.setProperty("--full",innerHeight+"px")};Ma?.addEventListener("resize",om);Ma?.addEventListener("scroll",om);Oe("leave").addEventListener("click",()=>{ar(),Oe("writeSub").textContent=ua?Mn.id===Us?"이름 없이 남아요.":(Mn.name==="친구"?"친구의":Mn.name+"님의")+" 길에 이름 없이 남아요.":"지금은 저장할 수 없어 이 기기에만 남아요.",Oe("writeSub").textContent+=" 남기기를 누르면 자리를 고르고, 편지지 바깥을 누르면 닫혀요.",rm(),om(),Ca("write"),ua||ai("지금은 저장할 수 없어 이 기기에만 남아요"),setTimeout(()=>Wn.focus({preventScroll:!0}),300)});Oe("askGo").addEventListener("click",()=>Oe("leave").click());var Ox=()=>{rf&&(rf=!1,lf())};Oe("leave").addEventListener("click",Ox);$n.addEventListener("pointerdown",Ox);var Mi=null;function Da(){let i=af(Wn.value);!i||!Oe("write").classList.contains("show")||(qn?.world?.()?.take(),Mi={text:i,kind:Math.random()<.5?"lamp":"gift"},Ra(),Wn.blur(),Oe("hint").classList.add("show"),Oe("bar").style.visibility="hidden")}var jM=i=>/[ㄱ-ㆎ가-힣]$/.test(i??""),jp=!1,zx=0,am="";Wn.addEventListener("keydown",i=>{am=i.key,i.key==="Enter"&&(!i.isComposing&&i.keyCode!==229?(i.preventDefault(),Da()):jM(Wn.value.slice(0,Wn.selectionEnd))&&(i.isComposing?jp=!0:setTimeout(Da)))});Wn.addEventListener("compositionend",()=>{jp&&setTimeout(Da),jp=!1});Wn.addEventListener("beforeinput",i=>{(i.inputType==="insertLineBreak"||i.inputType==="insertParagraph")&&(i.preventDefault(),setTimeout(Da))});addEventListener("pointerdown",()=>{zx=performance.now(),am=""},!0);Wn.addEventListener("blur",()=>{performance.now()-zx>600&&am!=="Tab"&&document.visibilityState==="visible"&&document.hasFocus()&&Da()});{let i=11,e=()=>(i=i*16807%2147483647)/2147483647,t=(r,o)=>{let a=e()*6,l=e()*6,c=0;return Array.from({length:r},(u,f)=>(c=e()<.05?1.6+e()*1.8:c*.45,[f/r*100,1.7+.8*Math.sin(f*o+a)+.5*Math.sin(f*o*2.7+l)+e()*1.1+c,.7+e()*1.3]))},n=[t(70,.21),t(56,.24),t(70,.19),t(56,.22)],s=r=>"polygon("+n.map((o,a)=>o.slice(1).map(([l,c,u])=>{let f=(c+u*r).toFixed(2)+"px",h=`calc(100% - ${f})`,d=l.toFixed(2)+"%",p=(100-l).toFixed(2)+"%";return[`${d} ${f}`,`${h} ${d}`,`${p} ${h}`,`${f} ${p}`][a]}).join()).join()+")";Oe("paper").style.setProperty("--torn",s(0)),Oe("paper").style.setProperty("--face",s(1))}Oe("send").addEventListener("mousedown",i=>i.preventDefault());Oe("send").addEventListener("click",()=>af(Wn.value)?Da():Wn.focus({preventScroll:!0}));Oe("write").firstElementChild.addEventListener("click",i=>{i.target!==Wn&&i.target!==Oe("send")&&Wn.focus({preventScroll:!0})});function lm(){Mi&&qn?.world?.()?.cancel(),Mi=null,Oe("hint").classList.remove("show"),Oe("bar").style.visibility=""}Oe("unhint").addEventListener("click",lm);function $M(i){if(!Mi)return;let e=qn?.world?.();if(!e)return;Mi.at=performance.now(),Oe("hint").classList.remove("show");let t=$n.getBoundingClientRect(),n=new qr;n.setFromCamera(new ge((i.clientX-t.left)/t.width*2-1,1-(i.clientY-t.top)/t.height*2),e.camera);let s=n.ray.origin,r=n.ray.direction,o=-s.y/r.y;Mi.tapped=o>0?[s.x+r.x*o,s.z+r.z*o]:[0,0]}function eb(){if(!Mi?.at)return;let i=qn?.world?.();if(!i)return;let e=i.take(),t=performance.now()-Mi.at>34e3;if(!e&&!t)return;let[n,s]=e?[e.x,e.z]:[Math.max(-i.field.x,Math.min(i.field.x,Mi.tapped[0])),Math.max(-i.field.z,Math.min(i.field.z,Mi.tapped[1]))],r={path:Mn.id,text:Mi.text,kind:Mi.kind,x:+n.toFixed(3),z:+s.toFixed(3),at:Date.now()};lm(),tb(r)}async function tb(i){let e=null,t="";if(ua)try{e=await zg(i)}catch(s){t=Ix[s.why]||"불빛을 두지 못했어요. 잠시 뒤 다시 해 주세요"}if(t){qn?.world?.()?.undo(),sm(),ai(t);return}let n=e?{...i,id:e.id,text:e.text,at:e.at}:{...i,id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),local:!0};oc.add(n.id),Ur.set("mine",[...oc].slice(-200)),Wn.value="",rm(),e||Ur.set("local",[...nm(),n].slice(-60)),e&&ba.push({...n,since:performance.now()}),n.path===Mn.id&&!ei.some(s=>s.id===n.id)&&(ei.push(n),im()),ai(e?(Lx[i.kind]+"을 두고 왔어요").replace("상자을","상자를"):"이 기기에만 남겨 두었어요"),lf()}var of=null,ac=0,$p=!1;function kx(){Oe("cardDo").hidden=!$p&&(of.local||oc.has(of.id)),Oe("cardDo").textContent=$p?ac?"정말 지우기":"지우기":ac?"신고 보내기":"신고"}Oe("cardDo").addEventListener("click",async()=>{let i=of;if(!i)return;if(!ac){ac=1,kx();return}ar();let e="removed";if(!i.local)try{e=await kg(i.id)}catch(t){ai(Ix[t.why]?"조금 뒤에 다시 해 주세요":"지금은 할 수 없어요. 잠시 뒤 다시 해 주세요");return}if(e==="reported"){ai("신고했어요. 여러 사람이 신고하면 가려져요");return}i.local&&Ur.set("local",nm().filter(t=>t.id!==i.id)),ba=ba.filter(t=>t.id!==i.id),ei=ei.filter(t=>t.id!==i.id),im(),ai("지웠어요")});var Ta=null,Hx=i=>{$p=i,Ur.set("admin",i)};Ur.get("admin",!1)&&ua&&Zd().then(i=>Hx(i==="ok")).catch(()=>{});function Qx(i){let e=/^admin(?:-([a-f0-9]{32}))?$/.exec(i);e&&(Ta=e[1]||null,history.replaceState(null,"",location.pathname+location.search),Oe("adminSub").textContent=Ta?"관리자 비밀번호를 새로 정해 주세요. 8자 이상이면 돼요.":"관리자 비밀번호를 넣으면 이 기기에서 소원을 지울 수 있어요.",Oe("adminPass").autocomplete=Ta?"new-password":"current-password",Oe("adminPass").value="",Ca("admin"))}Oe("adminForm").addEventListener("submit",async i=>{i.preventDefault();let e=Oe("adminPass").value,t=Oe("adminGo");if(e.length<8){ai("비밀번호는 8자 이상이에요");return}t.disabled=!0;try{await Zd(e,Ta)==="ok"?(Hx(!0),Ta=null,Oe("adminPass").value="",Oe("adminPass").blur(),Ra(),ai("이제 이 기기에서 소원을 지울 수 있어요")):ai(Ta?"이미 썼거나 기한이 지난 주소예요":"비밀번호가 맞지 않아요")}catch(n){ai(n.why==="slow_down"?"여러 번 틀렸어요. 10분 뒤에 다시 해 주세요":"지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요")}t.disabled=!1});var em=null,or=null,Tx=parseFloat(new URLSearchParams(location.search).get("hour")),Kp=i=>{let e=Math.round(i*60)%1440,t=e/60|0;return`${t<6?"새벽":t<12?"오전":t<18?"오후":"밤"} ${t%12||12}:${String(e%60).padStart(2,"0")}`};function cm(i,e=!1){if(i===or&&i==null)return;or=i;let t=matchMedia("(prefers-reduced-motion:reduce)").matches;em?.holdHour(i,e||t),t&&qn?.world?.()?.draw(.03),Gx()}function Gx(){let i=new Date,e=or??i.getHours()+i.getMinutes()/60;Oe("timeNow").textContent=or==null?`실제 시간 ${Kp(e)}`:Kp(e),Oe("timeBar").value=e,Oe("timeBar").setAttribute("aria-valuetext",Kp(e)),Oe("timeBtn").classList.toggle("set",or!=null);for(let t of Oe("times").children)t.setAttribute("aria-pressed",String(t.value===""?or==null:or===+t.value))}Oe("timeBtn").addEventListener("click",()=>{ar(),Ca("time"),Gx()});Oe("times").addEventListener("click",i=>{let e=i.target.closest("button");e&&cm(e.value===""?null:+e.value)});Oe("timeBar").addEventListener("input",i=>cm(+i.target.value,!0));isFinite(Tx)&&cm(Tx,!0);Oe("seeBtn").addEventListener("click",()=>{ar();let i=Oe("seeList");if(i.textContent="",Oe("seeH").textContent=Mn.id===Us?"남겨진 소원":Mn.name+"님의 길에 남겨진 소원",Oe("seeSub").textContent=(ei.length?`불빛 ${ei.length}개 · `:"")+"누가 썼는지는 보이지 않아요.",!ei.length){let e=document.createElement("li");e.className="empty",e.textContent=/중$|못했/.test(Oe("tally").textContent)?Oe("tally").textContent:"아직 불빛이 없어요. 첫 불빛을 두고 가 보세요.",i.append(e)}for(let e of[...ei].reverse()){let t=document.createElement("li"),n=document.createElement("button"),s=document.createElement("q"),r=document.createElement("small"),o=document.createElement("div");n.type="button",n.innerHTML=qM(e.kind),s.textContent=e.text,r.textContent=Px(e)+" · "+Bx(e.at)+(e.local?" · 이 기기에만":""),o.append(s,r),n.append(o),t.append(n),i.append(t),n.addEventListener("click",()=>{Ra(),Fx(e)})}Ca("see")});var tm=XM+"#"+Cx,Vx="겨울 들판에 소원 하나 남겨 줘";Oe("askBtn").addEventListener("click",async()=>{if(ar(),matchMedia("(pointer:coarse)").matches&&navigator.share)try{await navigator.share({title:document.title,text:Vx,url:tm});return}catch(i){if(i?.name==="AbortError")return}Oe("linkText").value=tm,Ca("share")});Oe("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(Vx+`
`+tm),ai("메시지와 링크를 복사했어요")}catch{let i=Oe("linkText");i.focus(),i.select(),ai("링크를 길게 눌러 복사해 주세요")}});var rc=null,sc="";async function nb(){let i=qn?.world?.();if(!i){ai("장면이 아직 준비 중이에요");return}try{await document.fonts.load('700 64px "Gowun Batang"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");i.photo(s=>t.drawImage(s,0,0,1080,1920));let n=t.createLinearGradient(0,0,0,520);n.addColorStop(0,"rgba(36,22,58,.78)"),n.addColorStop(1,"rgba(36,22,58,0)"),t.fillStyle=n,t.fillRect(0,0,1080,520),n=t.createLinearGradient(0,1600,0,1920),n.addColorStop(0,"rgba(36,22,58,0)"),n.addColorStop(1,"rgba(36,22,58,.55)"),t.fillStyle=n,t.fillRect(0,1600,1080,320),t.textAlign="center",t.fillStyle="#fff3e6",t.shadowColor="rgba(30,16,50,.45)",t.shadowBlur=22,t.font='700 76px "Gowun Batang", serif',t.fillText(Mn.id===Us?"두고 가는 저녁":Oe("name").textContent,540,250),t.font='400 42px "Gowun Batang", serif',t.fillStyle="#ffd2a6",t.fillText(ei.length?`불빛 ${ei.length}개가 놓였어요`:"첫 불빛을 기다리는 중",540,330),t.font='400 34px "Gowun Batang", serif',t.fillStyle="rgba(255,243,230,.85)",Mn.id!==Us&&t.fillText("두고 가는 저녁",540,1830),rc=await new Promise(s=>e.toBlob(s,"image/png")),sc&&URL.revokeObjectURL(sc),sc=rc?URL.createObjectURL(rc):e.toDataURL("image/png"),Oe("shotImg").src=sc,Oe("shotSub").textContent="1080 × 1920 크기예요. 미리보기를 길게 눌러도 저장할 수 있어요.",Ca("shot")}Oe("shotBtn").addEventListener("click",()=>{ar(),nb().catch(i=>{console.error(i),ai("장면을 담지 못했어요")})});Oe("saveShot").addEventListener("click",async()=>{if(!rc)return;let i="두고가는저녁_겨울길.png",e=new File([rc],i,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=sc,t.download=i,t.click()});var Dx="",ib=i=>{let e=i.glass.toFixed(2);e!==Dx&&document.documentElement.style.setProperty("--glass",Dx=e)},sb=Qg(),rb=(()=>{let i=n=>(n/255)**2.2,e=0,t=!1;return async n=>{let s=performance.now();if(!(t||s-e<600||!n?.colorAt)){e=s,t=!0;try{let r=Oe("leave").getBoundingClientRect(),o=$n.getBoundingClientRect();if(!r.width||!o.width)return;let a=await n.colorAt((r.left+r.width*.25-o.left)/o.width,1-(r.bottom-o.top)/o.height,r.width*.5/o.width,r.height/o.height),l=document.documentElement,c=l.classList.contains("band")?.6:0,u=c?l.style.getPropertyValue("--floor").match(/\d+/g).map(Number):[],f=0;for(let h=0;h<64;h+=4){let d=p=>i((a[h+p]*(1-c)+(u[p]||0)*c)*.7+76.5);f+=(.2126*d(0)+.7152*d(1)+.0722*d(2))/16}Oe("leave").classList.toggle("day",f>(Oe("leave").classList.contains("day")?.25:.29))}catch{}finally{t=!1}}}})();(async()=>{try{let[{start:i},{makeSound:e},{makeCarol:t},n]=await Promise.all([Promise.resolve().then(()=>(dx(),fx)),Promise.resolve().then(()=>(mx(),px)),Promise.resolve().then(()=>(Mx(),Sx)),Promise.resolve().then(()=>(fa(),Xg))]),s=e(t);em=n,or!=null&&em.holdHour(or,!0),qn=i($n,{seasons:["winter"],first:"winter",onFrame:(g,E,w,D)=>{Wp=!0,s?.frame(g,E.ear,w),ib(D),sb.frame(D.hour),rb(qn?.world?.())},onReady:g=>{if(g){$n.remove(),Yp();return}$n.classList.add("on"),sm(),Zp(),Yp(qn.world())}});let r=Oe("sound");if(!s)r.remove();else{let g=()=>r.setAttribute("aria-pressed",s.on);try{localStorage.getItem("sound2")==="off"&&s.set(!1)}catch{}g();for(let E of["touchend","pointerup","click","keydown"])addEventListener(E,()=>s.wake(),{capture:!0,passive:!0});r.addEventListener("click",()=>{s.set(s.on&&s.fresh||!s.on),g();try{localStorage.setItem("sound2",s.on?"on":"off")}catch{}ai(s.on?"소리를 켰어요":"소리를 껐어요"),s.on&&setTimeout(()=>{s.on&&!s.ready&&!document.hidden&&ai(`소리를 켜지 못했어요 (${s.state})`)},2500)}),document.addEventListener("visibilitychange",()=>s.hide(document.hidden))}let o=new Map,a=null,l=0,c=null,u=0,f=0,h=()=>qn.world?.()?.cam,d=(g,E,w=0)=>qn.look(w-g*.0062,E*.005,1);for(let g of[$n,Oe("lamps")])g.addEventListener("pointerdown",E=>{if(o.set(E.pointerId,[E.clientX,E.clientY]),g===$n)try{$n.setPointerCapture(E.pointerId)}catch{}o.size===1?(a=[E.clientX,E.clientY],l=0,u=performance.now()):(l=2,c=null)});addEventListener("pointermove",g=>{let E=o.get(g.pointerId);if(!E)return;let w=[g.clientX,g.clientY],D=h();if(o.set(g.pointerId,w),!D)return;if(o.size>=2){let[T,_]=[...o.values()],b=(T[0]+_[0])/2,B=(T[1]+_[1])/2,I=Math.max(1,Math.hypot(T[0]-_[0],T[1]-_[1])),F=Math.atan2(_[1]-T[1],_[0]-T[0]);if(!c){c={x:b,y:B,gap:I,lean:F,x0:b,y0:B,gap0:I,spun:0,turning:!1,pinching:!1};return}let N=Math.atan2(Math.sin(F-c.lean),Math.cos(F-c.lean));c.spun+=N,!c.turning&&(Math.hypot(b-c.x0,B-c.y0)>12||Math.abs(c.spun)>.14)?c.turning=!0:c.turning&&d(b-c.x,B-c.y,N),!c.pinching&&Math.abs(Math.log(I/c.gap0))>.09?c.pinching=!0:c.pinching&&D.zoom(I/c.gap,b,B),Object.assign(c,{x:b,y:B,gap:I,lean:F});return}if(l===2)return;let S=!l;if(S&&Math.hypot(w[0]-a[0],w[1]-a[1])<=6)return;l=1;let[A,y]=S?[w[0]-a[0],w[1]-a[1]]:[w[0]-E[0],w[1]-E[1]];g.buttons&2?d(A,y):D.pan(A,y)});let p=g=>{o.has(g.pointerId)&&(f=performance.now(),o.delete(g.pointerId),o.size<2&&(c=null),!o.size&&l&&(l=performance.now()))};addEventListener("pointerup",p),addEventListener("pointercancel",p),$n.addEventListener("contextmenu",g=>g.preventDefault()),$n.addEventListener("wheel",g=>{g.preventDefault(),h()?.zoom(Math.exp(-g.deltaY*(g.ctrlKey?.01:.0015)),g.clientX,g.clientY)},{passive:!1});let v=()=>l>2&&performance.now()-l<400;Oe("lamps").addEventListener("click",g=>{v()&&(g.stopPropagation(),g.preventDefault())},!0),$n.addEventListener("click",g=>{if(v()||f-u>450&&g.pointerType!=="mouse")return;ar();let E=qn.world?.();E&&(E.drop=Mi?Mi.kind:!1),$M(g),qn.tap(g)}),$n.addEventListener("keydown",g=>qn.key(g)),$n.addEventListener("webglcontextlost",()=>{let g=()=>{if(!(document.hidden||self.writing())){clearInterval(E);try{if(Date.now()-(+sessionStorage.getItem("renewed")||0)<6e4)return;sessionStorage.setItem("renewed",Date.now())}catch{return}location.reload()}},E=setInterval(g,1e3)});let m=matchMedia("(prefers-reduced-motion: reduce)"),x=()=>{requestAnimationFrame(x),!(!Wp&&!m.matches)&&(Wp=!1,Zp(),eb())};requestAnimationFrame(x)}catch(i){console.error(i),$n.remove(),Yp()}})();Nx(location.hash.slice(1));Qx(location.hash.slice(1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
